import { useState } from "react";
import { updateExperience } from "../admin/services/experiencesService";
import Button from "./Button";
import toast from "react-hot-toast";
import { requireInternet } from "../admin/services/noInternetError";

function EditExperienceForm({ experience, onCloseEditForm, onConfirm }) {
  const [company, setCompany] = useState(experience.company);
  const [role, setRole] = useState(experience.role);
  const [jobDesc, setJobDesc] = useState(experience.jobDesc);
  const [startYear, setStartYear] = useState(experience.startYear);
  const [endYear, setEndYear] = useState(experience.endYear);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.stopPropagation();
    e.preventDefault();

    const newData = {
      company,
      role,
      jobDesc,
      startYear,
      endYear,
    };

    try {
      requireInternet();
      setIsSubmitting(true);
      await updateExperience(experience.id, newData);
      onConfirm();
      toast.success("Experience Updated!")
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
      onCloseEditForm();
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
        className="fixed w-[92vw] max-w-lg bg-white z-30 min-w- -translate-1/2 left-1/2 top-1/2 px-4 py-6 md:py-8 md:px-12 max-h-[96vh] overflow-auto scrollbar-none min-h-[70vh] rounded-3xl"
      >
        <h3 className="text-3xl font-heading">Edit Experience</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <div className="flex flex-col">
            <label htmlFor="company" className="mb-1 ml-1 text-slate-600">
              Company
            </label>
            <input
              type="text"
              name="company"
              id="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="p-3 rounded-lg border border-slate-400 outline-secondary"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="role" className="mb-1 ml-1 text-slate-600">
              Role
            </label>
            <input
              type="text"
              name="role"
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="p-3 rounded-lg border border-slate-400 outline-secondary"
            />
          </div>
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="job-desc" className="mb-1 ml-1 text-slate-600">
              Job Description
            </label>
            <input
              type="text"
              name="job-desc"
              id="job-desc"
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              className="p-3 rounded-lg border border-slate-400 outline-secondary"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="start-year" className="mb-1 ml-1 text-slate-600">
              Start Year
            </label>
            <input
              type="text"
              name="start-year"
              id="start-year"
              value={startYear}
              onChange={(e) => setStartYear(e.target.value)}
              className="p-3 rounded-lg border border-slate-400 outline-secondary"
            />
          </div>
          <div className="flex flex-col mb-8">
            <label htmlFor="end-year" className="mb-1 ml-1 text-slate-600">
              End Year
            </label>
            <input
              type="text"
              name="end-year"
              id="end-year"
              value={endYear}
              onChange={(e) => setEndYear(e.target.value)}
              className="p-3 rounded-lg border border-slate-400 outline-secondary"
            />
          </div>
          <Button
            type="button"
            isDisabled={isSubmitting}
            onClick={onCloseEditForm}
            label="Cancel"
            className="button-md border-slate-300 border hover:bg-slate-100"
          />
          <Button
            isDisabled={isSubmitting}
            label={`${isSubmitting ? "Saving..." : "Save Changes"}`}
            className={`${isSubmitting ? "bg-primary/70" : "bg-primary"} text-white button-md hover:bg-primary/90`}
          />
        </div>
      </form>
    </div>
  );
}

export default EditExperienceForm;
