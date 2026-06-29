import { faEllipsisVertical } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import AdminExperienceRow from "./AdminExperienceRow";
import Button from "./Button";

function AdminExperiences({
  onOpenExperienceForm,
  experiences,
  openDropdown,
  onToggleDropdown,
  onOpenDeleteModal,
  onEdit,
}) {
  return (
    <div
      id="experience"
      className="relative overflow-y-auto section px-4 md:px-8 rounded-2xl bg-white border border-slate-300 flex flex-col shadow h-fit min-h-48 max-h-120"
    >
      <div className="flex justify-between items-center mb-4 sticky top-0 z-10 bg-white py-6 md:py-10 border-b border-slate-300">
        <h3 className="text-3xl font-heading mb-2">Professional Experience</h3>
        <button
          onClick={onOpenExperienceForm}
          className="hover:text-secondary cursor-pointer text-slate-600"
        >
          + Add Role
        </button>
      </div>

      {experiences.length > 0 ? (
        <div className="flex flex-col gap-6 ml-2">
          {experiences.map((exp) => (
            <AdminExperienceRow
              key={exp.id}
              experience={exp}
              openDropdown={openDropdown}
              onToggleDropdown={onToggleDropdown}
              onOpenDeleteModal={onOpenDeleteModal}
              onEdit={onEdit}
            />
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center grow">
          <Button
            label={"+ Add New Role"}
            className="button-md w-fit mx-auto bg-primary text-white hover:bg-primary/90"
            onClick={onOpenExperienceForm}
            type="button"
          />
        </div>
      )}
    </div>
  );
}

export default AdminExperiences;
