import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEllipsisVertical,
  faPen,
  faTrashAlt,
} from "@fortawesome/free-solid-svg-icons";

function AdminExperienceRow({
  experience,
  openDropdown,
  onToggleDropdown,
  onOpenDeleteModal,
  onEdit,
}) {
  const { id, role, company, startYear, endYear } = experience;
  const isDropdownOpen =
    openDropdown.id === id && openDropdown.type === "experience";
  return (
    <div className="relative flex items-center gap-2 md:pl-4 md:border-slate-400 md:border-l-2">
      <div className="hidden md:flex absolute -top-1.5 -left-1.5 h-3 w-3 bg-slate-400 rounded-full"></div>
      <div>
        <p className="font-semibold text-lg">{role}</p>
        <div className="flex items-center text-slate-600">
          {company}
          <div className="h-2 w-2 mx-2 bg-slate-500 rounded-full"></div>{" "}
          {startYear != endYear ? (
            <span>
              {startYear} - {endYear}
            </span>
          ) : (
            <span>{startYear}</span>
          )}
        </div>
      </div>
      <button className="ml-auto cursor-pointer">
        <FontAwesomeIcon
          onClick={(e) => {
            e.stopPropagation();
            onToggleDropdown("experience", id);
          }}
          icon={faEllipsisVertical}
          className="text-xl"
        />
      </button>
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${isDropdownOpen ? "" : "hidden"} z-10 absolute space-y-2 top-10 right-5 w-32 py-2 text-sm bg-white shadow-lg border-slate-300 border rounded`}
      >
        <button
          onClick={() => onEdit(experience)}
          className="cursor-pointer flex items-center gap-1 px-3 hover:bg-primary/10 w-full py-0.5"
        >
          <FontAwesomeIcon icon={faPen} className="text-xs" /> Edit
        </button>
        <button
          onClick={() => onOpenDeleteModal(id)}
          className="text-red-500 cursor-pointer flex items-center gap-1 px-3 hover:bg-primary/10 w-full py-0.5"
        >
          <FontAwesomeIcon icon={faTrashAlt} className="text-xs" /> Delete
        </button>
      </div>
    </div>
  );
}

export default AdminExperienceRow;
