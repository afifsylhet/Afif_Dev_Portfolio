import { PageHeader } from "@/components/dashboard/ui";
import { ProjectForm } from "@/components/dashboard/project-form";

export default function NewProjectPage() {
  return (
    <div>
      <PageHeader title="New project" description="Add a project to the portfolio." />
      <ProjectForm />
    </div>
  );
}
