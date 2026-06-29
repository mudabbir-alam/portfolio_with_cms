import { useState } from "react";
import Button from "./Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloudArrowUp } from "@fortawesome/free-solid-svg-icons";
import { addProject } from "../admin/services/projectsService";
import toast from "react-hot-toast";
import { requireInternet } from "../admin/services/noInternetError";

function AddNewProjectForm({ onCloseProjectForm, onProjectAdded }) {
  const [projectName, setProjectName] = useState("");
  const [projectTags, setProjectTags] = useState("");
  const [projectDesc, setProjectDesc] = useState("");
  const [thumbnailImage, setThumbnailImage] = useState(null);
  const [sourceURL, setSourceURL] = useState("");
  const [liveDemoURL, setLiveDemoURL] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function handleImageUpload() {
    if (!thumbnailImage) return;
    const data = new FormData();
    data.append("file", thumbnailImage);
    data.append("upload_preset", "project_thumbnail");
    data.append("cloud_name", import.meta.env.VITE_CLOUD_NAME);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
      { method: "POST", body: data },
    );

    const url = (await response.json()).url;
    return url;
  }

  async function addNewProject(e) {
    e.preventDefault();

    try {

      requireInternet();
      setIsSaving(true);
      const imageURL = await handleImageUpload();
      if (!imageURL) throw new Error("Please Select a Thumbnail Image");
      const project = {
        title: projectName,
        desc: projectDesc,
        tags: projectTags.split(",").map((tag) => tag.trim()),
        thumbnailURL: imageURL,
        liveDemoURL,
        sourceURL,
      };

      
      const addedProject = await addProject(project);
      await onProjectAdded(addedProject);
      toast.success("Project Added Successfully");
      onCloseProjectForm();
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <div
        onClick={onCloseProjectForm}
        className="fixed inset-0 w-screen h-screen z-20 bg-slate-600/40"
      ></div>
      <form
        onSubmit={addNewProject}
        className="fixed w-[92vw] max-w-lg bg-white z-30 -translate-1/2 left-1/2 top-1/2 px-4 py-6 md:py-8 md:px-12 max-h-[96vh] overflow-auto scrollbar-none min-h-[70vh] rounded-3xl"
      >
        <h3 className="text-3xl font-heading mb-6">Add New Project</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
          <div className="flex flex-col">
            <label
              htmlFor="new-project-name"
              className="ml-1 mb-2 text-slate-600 grow"
            >
              Project Name *
            </label>
            <input
              type="text"
              name="project_name"
              id="new-project-name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="p-3 rounded-lg border border-slate-400 outline-secondary"
              required
            />
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="new-project-tags"
              className="ml-1 mb-2 text-slate-600"
            >
              Tags (comma-separated) *
            </label>
            <input
              type="text"
              name="project_tags"
              id="new-project-tags"
              value={projectTags}
              onChange={(e) => setProjectTags(e.target.value)}
              className="p-3 rounded-lg border border-slate-400 outline-secondary"
              required
            />
          </div>
          <div className="flex flex-col md:col-span-2">
            <label
              htmlFor="new-project-desc"
              className="ml-1 mb-2 text-slate-600"
            >
              Description
            </label>
            <textarea
              id="new-project-desc"
              name="project_desc"
              value={projectDesc}
              onChange={(e) => setProjectDesc(e.target.value)}
              rows="3"
              className="p-3 rounded-lg border border-slate-400 outline-secondary resize-none"
              required
            ></textarea>
          </div>
          <div className="flex flex-col md:col-span-2">
            <label
              htmlFor="thumbnail-image"
              className="ml-1 mb-2 text-slate-600"
            >
              Thumbnail Image *
            </label>
            <input
              type="file"
              accept="image/png, image/jpeg"
              className="hidden"
              id="choose-image"
              onChange={(e) => setThumbnailImage(e.target.files[0])}
            />
            <label
              htmlFor="choose-image"
              className="border-2 border-dashed border-slate-400 rounded-lg py-4 items-center cursor-pointer flex flex-col text-lg hover:bg-secondary/5"
            >
              <FontAwesomeIcon icon={faCloudArrowUp} className="text-xl mb-1" />
              Click to Upload Image{" "}
              <span className="text-xs text-slate-400 mt-1">
                JPG, PNG UPTO 2MB
              </span>
            </label>
          </div>
          <div className="flex flex-col">
            <label htmlFor="source-url" className="ml-1 mb-2 text-slate-600">
              Source URL
            </label>
            <input
              type="text"
              name="source_url"
              id="source-url"
              value={sourceURL}
              onChange={(e) => setSourceURL(e.target.value)}
              className="p-3 rounded-lg border border-slate-400 outline-secondary"
            />
          </div>
          <div className="flex flex-col mb-4">
            <label htmlFor="live-demo-url" className="ml-1 mb-2 text-slate-600">
              Live Demo URL
            </label>
            <input
              type="text"
              name="source_url"
              id="live-demo-url"
              value={liveDemoURL}
              onChange={(e) => setLiveDemoURL(e.target.value)}
              className="p-3 rounded-lg border border-slate-400 outline-secondary"
            />
          </div>
          <Button
            label={`${isSaving ? "Adding..." : "Add Project"}`}
            isDisabled={isSaving}
            className={`${isSaving ? "bg-primary/80" : "bg-primary"} button-md text-white`}
          />
          <Button
            onClick={onCloseProjectForm}
            type="button"
            label="Cancel"
            className="button-md border-slate-400 border"
            isDisabled={isSaving}
          />
        </div>
      </form>
    </div>
  );
}

export default AddNewProjectForm;
