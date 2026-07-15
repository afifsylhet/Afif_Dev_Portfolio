import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db/mongoose";
import { ProjectModel } from "@/lib/db/models";
import { SavedToast } from "@/components/dashboard/saved-toast";
import { PageHeader } from "@/components/dashboard/ui";
import { ProjectForm } from "@/components/dashboard/project-form";
import type { Project } from "@/lib/types";

export default async function EditProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const { saved } = await searchParams;

  let project: Project | null = null;
  try {
    await connectDB();
    const doc = await ProjectModel.findById(id).lean();
    if (doc) {
      project = JSON.parse(JSON.stringify(doc));
      if (project) {
        project.id = String((doc as { _id: unknown })._id);
      }
    }
  } catch {
    // handled below
  }

  if (!project) notFound();

  return (
    <div>
      <SavedToast show={saved === "1"} />
      <PageHeader title="Edit project" description={project.title} />
      <ProjectForm project={project} />
    </div>
  );
}
