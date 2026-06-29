import { useState } from "react";
import Button from "./Button";
import { addSkill } from "../admin/services/techStackService";
import toast from "react-hot-toast";
import { requireInternet } from "../admin/services/noInternetError";

function AddNewSkillForm({ onCloseSkillForm, onSkillAdded }) {
  const [skillTitle, setSkillTitle] = useState("ReactJS");
  const [skillLevel, setSkillLevel] = useState("Beginner");
  const [skillExperience, setSkillExperience] = useState("1 month");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function addNewSkill(e) {
    e.preventDefault();

    const skill = {
      title: skillTitle,
      level: skillLevel,
      experience: skillExperience,
    };

    try {
      requireInternet();
      setIsSubmitting(true);
      const addedSkill = await addSkill(skill);
      await onSkillAdded(addedSkill);
      toast.success("Skill Added Successfully");
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    } finally {
      setIsSubmitting(false);
      onCloseSkillForm();
    }
  }
  return (
    <div>
      <div
        onClick={onCloseSkillForm}
        className="fixed inset-0 w-screen h-screen z-20 bg-slate-600/40"
      ></div>
      <form
        onSubmit={addNewSkill}
        className="fixed w-[92vw] max-w-lg bg-white z-30 min-w- -translate-1/2 left-1/2 top-1/2 px-4 py-6 md:py-8 md:px-12 max-h-[96vh] overflow-auto scrollbar-none min-h-[70vh] rounded-3xl"
      >
        <h3 className="text-2xl font-heading">Add New Skill</h3>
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
          <div className="flex justify-center gap-4 items-center mt-12">
            <Button
              label="Cancel"
              className="button-md basis-1/2 md:basis-auto"
              onClick={onCloseSkillForm}
            />
            <Button
              label={isSubmitting ? "Adding..." : "Add Skill"}
              className={`${isSubmitting ? "bg-primary/80" : "bg-primary"} basis-1/2 md:basis-auto button-md text-white`}
              isDisabled={isSubmitting}
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddNewSkillForm;
