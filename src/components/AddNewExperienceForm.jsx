import { useState } from "react";
import Button from "./Button";
import { addExperience } from "../admin/services/experiencesService";
import { requireInternet } from "../admin/services/noInternetError";
import toast from "react-hot-toast";

function AddNewExperienceForm({ onCloseExperienceForm, onExpAdded}) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    e.stopPropagation();

    const expData = {
      company,
      role,
      jobDesc,
      startYear,
      endYear,
    };

    
    try {
      requireInternet();
      setIsSubmitting(true);
        const addedExperience = await addExperience(expData);
        toast.success("New Experience Added!");
        onExpAdded(addedExperience);
    } catch (error) {
      toast.error(error.message);
        console.log(error);
    }
    finally{
        setIsSubmitting(false);
        onCloseExperienceForm();
    }
  }
  return (
    <div>
      <div
        onClick={() => {
            if (isSubmitting) return;
            onCloseExperienceForm();
        }}
        className="fixed inset-0 w-screen h-screen z-20 bg-slate-600/40"
      ></div>
      <form
        onSubmit={handleSubmit}
        className="fixed w-[92vw] max-w-lg bg-white z-30 min-w- -translate-1/2 left-1/2 top-1/2 px-4 py-6 md:py-8 md:px-12 max-h-[96vh] overflow-auto scrollbar-none min-h-[70vh] rounded-3xl"
      >
        <h3 className="text-3xl font-heading">Add New Experience</h3>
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
            onClick={onCloseExperienceForm}
            label="Cancel"
            className="button-md border-slate-300 border hover:bg-slate-100"
          />
          <Button
            isDisabled={isSubmitting}
            label={`${isSubmitting ? "Adding..." : "Add Experience"}`}
            className={`${isSubmitting ? "bg-primary/70" : "bg-primary"} text-white button-md hover:bg-primary/90`}
          />
        </div>
      </form>
    </div>
  );
}

export default AddNewExperienceForm;
