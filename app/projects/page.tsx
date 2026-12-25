import type { Metadata } from "next";
import ProjectsArchiveClient from "./ProjectsArchiveClient";

export const metadata: Metadata = {
  title: "Project Archive — EMMIR PORTO",
  description:
    "Complete archive of Backend, GIS, Fullstack, and AI/Game projects built by Emmir Fahrezi.",
};

export default function ProjectsArchivePage() {
  return <ProjectsArchiveClient />;
}
