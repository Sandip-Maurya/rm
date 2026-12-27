import { serve } from "bun";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import index from "./index.html";
import type { ProjectSummary, StoryboardDoc } from "./studio/types";

const WORKSPACE_ROOT = path.resolve(import.meta.dir, "..");
const PROJECTS_DIR = path.join(WORKSPACE_ROOT, "src", "projects");
const PROJECT_ID_RE = /^[a-z0-9-]+$/;

const ALLOWED_MEDIA_ROOTS = [
  path.join(WORKSPACE_ROOT, "public"),
  path.join(WORKSPACE_ROOT, "src", "projects"),
  path.join(WORKSPACE_ROOT, "out", "stills"),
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

        return new Response(file, {
          headers: {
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
