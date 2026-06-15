import { DEFAULT_PROJECT_TAB } from "@/lib/project/constants";
import { redirect } from "next/navigation";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectIndexPage({ params }: PageProps) {
  const { projectId } = await params;
  redirect(`/projects/${projectId}/${DEFAULT_PROJECT_TAB}`);
}
