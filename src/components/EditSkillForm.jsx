import { useState } from "react";
import { updateSkill } from "../admin/services/techStackService";
import Button from "./Button";
import toast from "react-hot-toast";
import { requireInternet } from "../admin/services/noInternetError";

function EditSkillForm({ skill, onCloseEditForm, onConfirm }) {
  const [skillTitle, setSkillTitle] = useState(skill.title);
  const [skillLevel, setSkillLevel] = useState(skill.level);
  const [skillExperience, setSkillExperience] = useState(skill.experience);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    e.stopPropagation();

    const newData = {
      title: skillTitle,
      level: skillLevel,
      experience: skillExperience,
    };

    try {
      requireInternet();
      setIsSubmitting(true);
      await updateSkill(skill.id, newData);
      toast.success("Skill Updated");
      onCloseEditForm();
      await onConfirm();
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <div>
      <div
        className="fixed inset-0 w-screen h-screen z-20 bg-slate-600/40"
        onClick={onCloseEditForm}
      ></div>
      <form
        onSubmit={handleSubmit}
        className="fixed w-[92vw] max-w-lg bg-white z-30 -translate-1/2 left-1/2 top-1/2 px-4 py-6 md:py-8 md:px-12 max-h-[96vh] overflow-auto scrollbar-none min-h-[70vh] rounded-3xl"
      >
        <h3 className="text-2xl font-heading">Edit Skill</h3>
        <div className="space-y-3">
          <div className="flex flex-col mt-8">
            <label htmlFor="skill-title" className="text-slate-600 ml-1">
              Skill Title
            </label>
            <select
              name="skill-name"
              id="skill-name"
              value={skillTitle}
              className="rounded-lg p-3 border border-slate-400 outline-secondary mt-1"
              onChange={(e) => {
                setSkillTitle(e.target.value);
              }}
              required
            >
              <option value="ReactJS">ReactJS</option>
              <option value="Github">Github</option>
              <option value="TypeScript">TypeScript</option>
              <option value="JavaScript">JavaScript</option>
              <option value="TailwindCSS">TailwindCSS</option>
              <option value="NodeJS">NodeJS</option>
              <option value="HTML5">HTML5</option>
              <option value="CSS3">CSS3</option>
            </select>
          </div>
          <div className="flex flex-col mt-8">
            <label htmlFor="skill-level" className="text-slate-600 ml-1">
              Level
            </label>
            <select
              name="skill-level"
              value={skillLevel}
              onChange={(e) => setSkillLevel(e.target.value)}
              id="skill-level"
              className="rounded-lg p-3 border border-slate-400 outline-secondary mt-1"
              required
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
          </div>
          <div className="flex flex-col mt-8">
            <label htmlFor="skill-experience">Experience</label>
            <input
              type="text"
              name="skill-experience"
              value={skillExperience}
              onChange={(e) => setSkillExperience(e.target.value)}
              id="skill-experience"
              className="rounded-lg p-3 border border-slate-400 outline-secondary mt-1"
              required
            />
          </div>
          <div className="flex justify-center gap-4 w-full items-center mt-12">
            <Button
              label="Cancel"
              className="button-md basis-1/2 md:basis-auto"
              onClick={onCloseEditForm}
            />
            <Button
              label={isSubmitting ? "Saving..." : "Save Changes"}
              className={`${isSubmitting ? "bg-primary/80" : "bg-primary"} basis-1/2 md:basis-auto button-md text-white`}
              isDisabled={isSubmitting}
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export default EditSkillForm;
