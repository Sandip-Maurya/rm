import { serve } from "bun";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import index from "./index.html";
import type {
  ProjectSummary,
  StoryboardDoc,
  VoiceoverAudioFile,
  VoiceoverConfig,
  VoiceoverResponse,
  VoiceoverSceneItem,
} from "./studio/types";

const WORKSPACE_ROOT = path.resolve(import.meta.dir, "..");
const PROJECTS_DIR = path.join(WORKSPACE_ROOT, "src", "projects");
const PROJECT_ID_RE = /^[a-z0-9-]+$/;

const ALLOWED_MEDIA_ROOTS = [
  path.join(WORKSPACE_ROOT, "public"),
  path.join(WORKSPACE_ROOT, "src", "projects"),
  path.join(WORKSPACE_ROOT, "out", "stills"),
  path.join(WORKSPACE_ROOT, "tools", "tts", "out"),
  path.join(WORKSPACE_ROOT, "tools", "tts", "voices"),
];

const ALLOWED_MEDIA_EXTS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".svg",
  ".wav",
  ".mp3",
  ".mp4",
]);

const MIME_BY_EXT: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".wav": "audio/wav",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
};

function isValidProjectId(id: string): boolean {
  return PROJECT_ID_RE.test(id);
}

async function fileExists(targetPath: string): Promise<boolean> {
  try {
    const info = await stat(targetPath);
    return info.isFile();
  } catch {
    return false;
  }
}

async function countStills(projectId: string): Promise<number> {
  const stillsDir = path.join(WORKSPACE_ROOT, "out", "stills", projectId);
  try {
    const entries = await readdir(stillsDir, { withFileTypes: true });
    return entries.filter(
      (entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".png")
    ).length;
  } catch {
    return 0;
  }
}

function toRepoRelative(absPath: string): string {
  return path.relative(WORKSPACE_ROOT, absPath).replaceAll("\\", "/");
}

function resolveProjectAssetPath(raw: string, cfgDir: string): string {
  if (path.isAbsolute(raw)) return raw;
  const fromRoot = path.resolve(WORKSPACE_ROOT, raw);
  return fromRoot || path.resolve(cfgDir, raw);
}

async function inspectWavFile(
  absPath: string,
  fps: number
): Promise<VoiceoverAudioFile | null> {
  const file = Bun.file(absPath);
  if (!(await file.exists())) return null;

  const sizeBytes = file.size;
  let sampleRate = 0;
  let channels = 0;
  let byteRate = 0;
  let dataSize = 0;

  try {
    // Read up to 256 KB header window (handles INFO/LIST/JUNK metadata chunks cleanly).
    const readBytes = Math.min(sizeBytes, 256 * 1024);
    const buffer = await file.slice(0, readBytes).arrayBuffer();
    const view = new DataView(buffer);

    if (
      buffer.byteLength >= 12 &&
      String.fromCharCode(
        view.getUint8(0),
        view.getUint8(1),
        view.getUint8(2),
        view.getUint8(3)
      ) === "RIFF" &&
      String.fromCharCode(
        view.getUint8(8),
        view.getUint8(9),
        view.getUint8(10),
        view.getUint8(11)
      ) === "WAVE"
    ) {
      let offset = 12;
      while (offset + 8 <= buffer.byteLength) {
        const chunkId = String.fromCharCode(
          view.getUint8(offset),
          view.getUint8(offset + 1),
          view.getUint8(offset + 2),
          view.getUint8(offset + 3)
        );
        const chunkSize = view.getUint32(offset + 4, true);
        if (chunkId === "fmt " && offset + 24 <= buffer.byteLength) {
          channels = view.getUint16(offset + 10, true);
          sampleRate = view.getUint32(offset + 12, true);
          byteRate = view.getUint32(offset + 16, true);
        } else if (chunkId === "data") {
          dataSize = chunkSize;
          break;
        }
        offset += 8 + chunkSize + (chunkSize % 2);
      }
    }
  } catch {
    // Return basic existence info if header parsing fails.
  }

  const durationSec = byteRate > 0 && dataSize > 0 ? dataSize / byteRate : 0;
  const frames = Math.round(durationSec * fps);

  return {
    exists: true,
    path: toRepoRelative(absPath),
    sizeBytes,
    durationSec: Math.round(durationSec * 1000) / 1000,
    frames,
    sampleRate,
    channels,
  };
}

async function buildVoiceoverResponse(
  projectId: string,
  config: VoiceoverConfig,
  cfgDir: string
): Promise<VoiceoverResponse> {
  const fps = typeof config.fps === "number" && config.fps > 0 ? config.fps : 30;
  const outDirRaw = typeof config.out_dir === "string" ? config.out_dir : `public/audio/${projectId}`;
  const previewDirRaw = typeof config.preview_dir === "string" ? config.preview_dir : "tools/tts/out";

  const outDir = resolveProjectAssetPath(outDirRaw, cfgDir);
  const previewDir = resolveProjectAssetPath(previewDirRaw, cfgDir);

  let referenceAudio: VoiceoverAudioFile | null = null;
  if (typeof config.ref_audio === "string" && config.ref_audio.trim()) {
    const refAbs = path.isAbsolute(config.ref_audio)
      ? config.ref_audio
      : path.resolve(WORKSPACE_ROOT, config.ref_audio);
    if (await fileExists(refAbs)) {
      referenceAudio = await inspectWavFile(refAbs, fps);
    } else {
      const refFromCfg = path.resolve(cfgDir, config.ref_audio);
      if (await fileExists(refFromCfg)) {
        referenceAudio = await inspectWavFile(refFromCfg, fps);
      }
    }
  }

  const sceneEntries = Object.entries(config.scenes ?? {});
  const scenes: VoiceoverSceneItem[] = [];
  let totalDurationSec = 0;
  let totalFrames = 0;
  let readyCount = 0;

  for (const [key, sc] of sceneEntries) {
    const outName = typeof sc.out === "string" ? sc.out : `scene_${key}.wav`;
    const liveAbs = path.join(outDir, outName);
    const previewAbs = path.join(previewDir, `preview_${outName}`);

    const [live, preview] = await Promise.all([
      inspectWavFile(liveAbs, fps),
      inspectWavFile(previewAbs, fps),
    ]);

    if (live) {
      totalDurationSec += live.durationSec;
      totalFrames += live.frames;
      readyCount += 1;
    }

    scenes.push({
      key,
      out: outName,
      text: typeof sc.text === "string" ? sc.text : "",
      instruct: typeof sc.instruct === "string" ? sc.instruct : undefined,
      live,
      preview,
    });
  }

  return {
    projectId,
    config,
    referenceAudio,
    totalDurationSec: Math.round(totalDurationSec * 1000) / 1000,
    totalFrames,
    readyCount,
    scenes,
  };
}

async function listProjects(): Promise<ProjectSummary[]> {
  let entries;
  try {
    entries = await readdir(PROJECTS_DIR, { withFileTypes: true });
  } catch {
    return [];
  }

  const summaries: ProjectSummary[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory() || !isValidProjectId(entry.name)) {
      continue;
    }

    const projectId = entry.name;
    const contentDir = path.join(PROJECTS_DIR, projectId, "content");
    const storyboardPath = path.join(contentDir, "storyboard.json");
    const voicePath = path.join(contentDir, "voice.json");
    const metadataPath = path.join(contentDir, "metadata.md");

    const [hasVoiceJson, hasMetadata, stillCount] = await Promise.all([
      fileExists(voicePath),
      fileExists(metadataPath),
      countStills(projectId),
    ]);

    let hasStoryboard = false;
    let title = projectId;
    let format: ProjectSummary["format"] = null;
    let sceneCount = 0;
    let approvedScenes = 0;
    let revisionScenes = 0;
    let assetCount = 0;
    let approvedAssets = 0;
    let updatedAt: string | null = null;

    const storyboardFile = Bun.file(storyboardPath);
    if (await storyboardFile.exists()) {
      try {
        const parsed = (await storyboardFile.json()) as Partial<StoryboardDoc>;
        if (
          parsed &&
          parsed.schemaVersion === 1 &&
          parsed.brief &&
          Array.isArray(parsed.scenes) &&
          Array.isArray(parsed.assets)
        ) {
          hasStoryboard = true;
          title = parsed.brief.title || projectId;
          format = parsed.brief.format ?? null;
          sceneCount = parsed.scenes.length;
          approvedScenes = parsed.scenes.filter(
            (scene) => scene.status === "approved"
          ).length;
          revisionScenes = parsed.scenes.filter(
            (scene) => scene.status === "needs-revision"
          ).length;
          assetCount = parsed.assets.length;
          approvedAssets = parsed.assets.filter(
            (asset) => asset.status === "approved"
          ).length;
          updatedAt = typeof parsed.updatedAt === "string" ? parsed.updatedAt : null;
        }
      } catch {
        // Gracefully ignore malformed storyboard files so other projects still load.
      }
    }

    summaries.push({
      id: projectId,
      title,
      format,
      hasStoryboard,
      hasVoiceJson,
      hasMetadata,
      stillCount,
      sceneCount,
      approvedScenes,
      revisionScenes,
      assetCount,
      approvedAssets,
      updatedAt,
    });
  }

  return summaries.sort((a, b) => {
    if (a.hasStoryboard !== b.hasStoryboard) {
      return a.hasStoryboard ? -1 : 1;
    }
    return a.id.localeCompare(b.id);
  });
}

function isValidStoryboardPayload(payload: unknown): payload is StoryboardDoc {
  if (!payload || typeof payload !== "object") return false;
  const candidate = payload as Partial<StoryboardDoc>;
  return (
    candidate.schemaVersion === 1 &&
    typeof candidate.projectId === "string" &&
    Boolean(candidate.brief) &&
    typeof candidate.brief === "object" &&
    Boolean(candidate.gates) &&
    typeof candidate.gates === "object" &&
    Array.isArray(candidate.scenes) &&
    Array.isArray(candidate.assets)
  );
}

function resolveSafeMediaPath(rawPath: string | null): string | null {
  if (!rawPath) return null;
  const trimmed = rawPath.trim();
  if (!trimmed || trimmed.includes("\0")) return null;
  if (path.isAbsolute(trimmed) || /^[a-zA-Z]:/.test(trimmed)) return null;

  const normalized = trimmed.replaceAll("\\", "/");
  if (normalized.split("/").includes("..")) return null;

  const resolved = path.resolve(WORKSPACE_ROOT, normalized);
  const insideAllowedRoot = ALLOWED_MEDIA_ROOTS.some((root) => {
    const relative = path.relative(root, resolved);
    return (
      relative.length > 0 &&
      !relative.startsWith("..") &&
      !path.isAbsolute(relative)
    );
  });

  if (!insideAllowedRoot) return null;

  const ext = path.extname(resolved).toLowerCase();
  if (!ALLOWED_MEDIA_EXTS.has(ext)) return null;

  return resolved;
}

const port = Number(process.env.PORT ?? 3000);

const server = serve({
  port,
  routes: {
    "/*": index,

    "/api/projects": {
      async GET() {
        const projects = await listProjects();
        return Response.json(
          { projects },
          { headers: { "Cache-Control": "no-store" } }
        );
      },
    },

    "/api/storyboard/:projectId": {
      async GET(req) {
        const projectId = req.params.projectId;
        if (!isValidProjectId(projectId)) {
          return Response.json({ error: "Invalid projectId" }, { status: 400 });
        }

        const filePath = path.join(
          PROJECTS_DIR,
          projectId,
          "content",
          "storyboard.json"
        );
        const file = Bun.file(filePath);
        if (!(await file.exists())) {
          return Response.json(
            { error: "Storyboard not found for this project." },
            { status: 404 }
          );
        }

        try {
          const doc = (await file.json()) as StoryboardDoc;
          return Response.json(doc, {
            headers: { "Cache-Control": "no-store" },
          });
        } catch {
          return Response.json(
            { error: "storyboard.json could not be parsed." },
            { status: 500 }
          );
        }
      },

      async PUT(req) {
        const projectId = req.params.projectId;
        if (!isValidProjectId(projectId)) {
          return Response.json({ error: "Invalid projectId" }, { status: 400 });
        }

        const filePath = path.join(
          PROJECTS_DIR,
          projectId,
          "content",
          "storyboard.json"
        );

        let body: unknown;
        try {
          body = await req.json();
        } catch {
          return Response.json({ error: "Invalid JSON body." }, { status: 400 });
        }

        if (!isValidStoryboardPayload(body)) {
          return Response.json(
            {
              error:
                "Invalid storyboard payload. Expected schemaVersion 1 with brief, gates, scenes[], and assets[].",
            },
            { status: 400 }
          );
        }

        const projectDir = path.join(PROJECTS_DIR, projectId);
        try {
          const info = await stat(projectDir);
          if (!info.isDirectory()) {
            return Response.json({ error: "Project not found." }, { status: 404 });
          }
        } catch {
          return Response.json({ error: "Project not found." }, { status: 404 });
        }

        const savedDoc: StoryboardDoc = {
          ...body,
          projectId,
          updatedAt: new Date().toISOString(),
        };

        await Bun.write(filePath, `${JSON.stringify(savedDoc, null, 2)}\n`);
        return Response.json(savedDoc, {
          headers: { "Cache-Control": "no-store" },
        });
      },
    },

    "/api/voiceover/:projectId": {
      async GET(req) {
        const projectId = req.params.projectId;
        if (!isValidProjectId(projectId)) {
          return Response.json({ error: "Invalid projectId" }, { status: 400 });
        }

        const cfgDir = path.join(PROJECTS_DIR, projectId, "content");
        const voicePath = path.join(cfgDir, "voice.json");
        const file = Bun.file(voicePath);
        if (!(await file.exists())) {
          return Response.json(
            { error: "voice.json not found for this project." },
            { status: 404 }
          );
        }

        try {
          const config = (await file.json()) as VoiceoverConfig;
          const payload = await buildVoiceoverResponse(projectId, config, cfgDir);
          return Response.json(payload, {
            headers: { "Cache-Control": "no-store" },
          });
        } catch {
          return Response.json(
            { error: "voice.json could not be parsed." },
            { status: 500 }
          );
        }
      },

      async PUT(req) {
        const projectId = req.params.projectId;
        if (!isValidProjectId(projectId)) {
          return Response.json({ error: "Invalid projectId" }, { status: 400 });
        }

        let body: unknown;
        try {
          body = await req.json();
        } catch {
          return Response.json({ error: "Invalid JSON body." }, { status: 400 });
        }

        if (
          !body ||
          typeof body !== "object" ||
          !(body as Partial<VoiceoverConfig>).scenes ||
          typeof (body as Partial<VoiceoverConfig>).scenes !== "object"
        ) {
          return Response.json(
            { error: "Invalid voice.json payload (expected scenes object)." },
            { status: 400 }
          );
        }

        const cfgDir = path.join(PROJECTS_DIR, projectId, "content");
        const voicePath = path.join(cfgDir, "voice.json");
        if (!(await fileExists(voicePath))) {
          return Response.json({ error: "voice.json not found." }, { status: 404 });
        }

        const config = body as VoiceoverConfig;
        await Bun.write(voicePath, `${JSON.stringify(config, null, 2)}\n`);
        const payload = await buildVoiceoverResponse(projectId, config, cfgDir);
        return Response.json(payload, {
          headers: { "Cache-Control": "no-store" },
        });
      },
    },

    "/api/media": {
      async GET(req) {
        const url = new URL(req.url);
        const requested = url.searchParams.get("path");
        const resolved = resolveSafeMediaPath(requested);

        if (!resolved) {
          return Response.json(
            { error: "Forbidden or invalid media path." },
            { status: 403 }
          );
        }

        const file = Bun.file(resolved);
        if (!(await file.exists())) {
          return Response.json({ error: "Media file not found." }, { status: 404 });
        }

        const ext = path.extname(resolved).toLowerCase();
        const contentType = MIME_BY_EXT[ext] ?? file.type ?? "application/octet-stream";
        const totalSize = file.size;
        const rangeHeader = req.headers.get("range");

        if (rangeHeader && rangeHeader.startsWith("bytes=")) {
          const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
          if (!match) {
            return new Response("Invalid Range header", {
              status: 416,
              headers: { "Content-Range": `bytes */${totalSize}` },
            });
          }

          const startRaw = match[1] ?? "";
          const endRaw = match[2] ?? "";
          let start = startRaw ? Number(startRaw) : 0;
          let end = endRaw ? Number(endRaw) : totalSize - 1;

          if (!startRaw && endRaw) {
            const suffixLen = Number(endRaw);
            start = Math.max(0, totalSize - suffixLen);
            end = totalSize - 1;
          }

          if (
            Number.isNaN(start) ||
            Number.isNaN(end) ||
            start < 0 ||
            end >= totalSize ||
            start > end
          ) {
            return new Response("Requested range not satisfiable", {
              status: 416,
              headers: { "Content-Range": `bytes */${totalSize}` },
            });
          }

          const chunk = file.slice(start, end + 1);
          return new Response(chunk, {
            status: 206,
            headers: {
              "Content-Type": contentType,
              "Content-Length": String(end - start + 1),
              "Content-Range": `bytes ${start}-${end}/${totalSize}`,
              "Accept-Ranges": "bytes",
              "Cache-Control": "no-cache",
            },
          });
        }

        return new Response(file, {
          headers: {
            "Content-Type": contentType,
            "Content-Length": String(totalSize),
            "Accept-Ranges": "bytes",
            "Cache-Control": "no-cache",
          },
        });
      },
    },
  },

  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`Story Studio running at http://localhost:${server.port}`);
