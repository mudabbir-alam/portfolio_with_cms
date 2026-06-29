import Button from "./Button";
import AdminProjectRow from "./AdminProjectRow";

function AdminProjectsSection({
  onOpenProjectForm,
  projects,
  onOpenDeleteModal,
  onOpenEditForm
}) {
  return (
    <section id="projects" className="section py-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-heading text-3xl mb-2">Projects</h2>
          <p className="hidden sm:block">Curate your top-tier work for public viewing.</p>
        </div>
        <Button
          label="New Project"
          type="button"
          onClick={onOpenProjectForm}
          className="bg-primary button-md h-fit text-white"
        />
      </div>
      <div className="mt-8 border rounded-2xl border-slate-300 max-h-96 overflow-auto bg-white">
        <table className="text-left">
          <thead>
            <tr className="border-b border-slate-300 text-slate-600">
              <th className="px-3 py-4 md:p-6">THUMBNAIL</th>
              <th className="px-3 py-4 md:p-6">PROJECT TITLE</th>
              <th className="px-3 py-4 md:p-6 hidden md:table-cell">DESCRIPTION</th>
              <th className="px-3 py-4 md:p-6 hidden lg:table-cell">TAGS</th>
              <th className="px-3 py-4 md:p-6">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <AdminProjectRow
                key={project.id}
                project={project}
                onDelete={onOpenDeleteModal}
                onEdit={onOpenEditForm}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AdminProjectsSection;
