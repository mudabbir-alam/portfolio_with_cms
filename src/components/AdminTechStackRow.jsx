import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEllipsisVertical,
  faPen,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { icons } from "../admin/services/iconsService.js";
import { faTrashAlt } from "@fortawesome/free-regular-svg-icons";

function AdminTechStackRow({
  skill,
  openDropdown,
  onToggleDropdown,
  onOpenDeleteModal,
  onEdit
}) {
  const { id, title, level, experience } = skill;
  const isDropdownOpen = (openDropdown.id === id && openDropdown.type === "skill");
  return (
    <div className="relative flex items-center py-4 border-b border-slate-300 max-h-116">
      <FontAwesomeIcon
        icon={icons[title]}
        className="text-3xl text-secondary mr-4"
      />
      <div className="flex flex-col">
        <div className="text font-bold">{title}</div>
        <div className="text-slate-500">
          {level + " "}
          <span className="bg-slate-400 rounded-full h-2 w-2 inline-block"></span>{" "}
          {experience}
        </div>
      </div>
      <FontAwesomeIcon
        icon={faEllipsisVertical}
        className="ml-auto text-xl cursor-pointer text-primary"
        onClick={(e) => {
          e.stopPropagation();
          onToggleDropdown("skill",id);
        }}
      />
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${isDropdownOpen ? "" : "hidden"} z-10 absolute space-y-2 top-10 right-5 w-32 py-2 text-sm bg-white shadow-lg border-slate-300 border rounded`}
      >
        <button onClick={()=> onEdit(skill)} className="cursor-pointer flex items-center gap-1 px-3 hover:bg-primary/10 w-full py-0.5">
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

export default AdminTechStackRow;
