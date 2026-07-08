import { useState } from "react";
import AddNewProjectForm from "./AddNewProjectForm";
import Button from "./Button";
import { updateProject } from "../admin/services/projectsService";
import { requireInternet } from "../admin/services/noInternetError";
import toast from "react-hot-toast";

function EditProjectForm({ project, onCloseEditForm, onConfirm }) {
  const { id, title, desc, thumbnailURL, tags, liveDemoURL, sourceURL } = project;
  const [projectTitle, setProjectTitle] = useState(title);
  const [projectDesc, setProjectDesc] = useState(desc);
  const [projectTags, setProjectTags] = useState(tags.join());
  const [projectThumbnailURL, setProjectThumbnailURL] = useState(thumbnailURL);
  const [projectSourceURL, setProjectSourceURL] = useState(sourceURL);
  const [projectLiveDemoURL, setProjectLiveDemoURL] = useState(liveDemoURL);
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    e.stopPropagation();

    const newData = {
        title: projectTitle,
        desc: projectDesc,
        thumbnailURL: projectThumbnailURL,
        tags: projectTags.split(","),
        sourceURL: projectSourceURL,
        liveDemoURL: projectLiveDemoURL
    }

    try {
      requireInternet();
        setIsSaving(true);
        await updateProject(id, newData);
        toast.success("Project Updated");
        onCloseEditForm();
        await onConfirm();

    } catch (error) {
      toast.error(error.message);
        console.log(error);
    }
    finally {
        setIsSaving(false);
    }
    
  }

  return (
    <div>
      <div
        onClick={onCloseEditForm}
        className="fixed inset-0 w-screen h-screen z-20 bg-slate-600/40"
      ></div>
      <form
        onSubmit={handleSubmit}
        className="fixed w-[92vw] max-w-lg bg-white z-30 -translate-1/2 left-1/2 top-1/2 px-4 py-6 md:py-8 md:px-12 max-h-[96vh] overflow-auto scrollbar-none min-h-[70vh] rounded-3xl"
      >
        <h3 className="font-heading text-3xl mb-8">Edit Project</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label htmlFor="project-title" className="ml-1 mb-2 grow text-slate-600">
              Project Title
            </label>
            <input
              type="text"
              name="project-title"
              id="project-title"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              className="p-2 border border-slate-300 rounded-lg outline-secondary"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="project-tags" className="ml-1 mb-2 grow text-slate-600">
              Tags (Separated by Comma)
            </label>
            <input
              type="text"
              name="project-tags"
              id="project-tags"
              value={projectTags}
              onChange={(e) => setProjectTags(e.target.value)}
              className="p-2 border border-slate-300 rounded-lg outline-secondary"
            />
          </div>
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="project-title" className="ml-1 mb-2 text-slate-600">
              Project Description
            </label>
            <textarea
              name="project-desc"
              id="project-desc"
              value={projectDesc}
              onChange={(e) => setProjectDesc(e.target.value)}
              className="p-2 border border-slate-300 rounded-lg outline-secondary resize-none"
              rows="3"
            ></textarea>
          </div>
          <div className="flex flex-col">
            <label htmlFor="source-url" className="ml-1 mb-2 grow text-slate-600">
              Source URL
            </label>
            <input
              type="text"
              name="source-url"
              id="source-url"
              value={projectSourceURL}
              onChange={(e) => setProjectSourceURL(e.target.value)}
              className="p-2 border border-slate-300 rounded-lg outline-secondary"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="demo-url" className="ml-1 mb-2 grow text-slate-600">
              Demo URL
            </label>
            <input
              type="text"
              name="demo-url"
              id="demo-url"
              value={projectLiveDemoURL}
              onChange={(e) => setProjectLiveDemoURL(e.target.value)}
              className="p-2 border border-slate-300 rounded-lg outline-secondary"
            />
          </div>
          <Button
            isDisabled={isSaving}
            label="Cancel"
            onClick={onCloseEditForm}
            className="button-md border-slate-300 border"
            type="button"
          />
          <Button
            isDisabled={isSaving}
            label={isSaving ? "Saving..." : "Save Changes"}
            type="submit"
            className={`${isSaving ? "bg-primary/80" : "bg-primary"} button-md text-white`}
          />
        </div>
      </form>
    </div>
  );
}

export default EditProjectForm;
