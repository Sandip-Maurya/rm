import React from "react";
import { PracticesRoot } from "./roots/PracticesRoot";
import { ProjectsRoot } from "./roots/ProjectsRoot";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <ProjectsRoot />
      <PracticesRoot />
    </>
  );
};
