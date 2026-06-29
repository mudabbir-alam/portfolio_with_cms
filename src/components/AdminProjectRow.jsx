import React from "react";

function AdminProjectRow({ project, onDelete, onEdit }) {
  const { id, title, thumbnailURL, desc, tags } = project;
  return (
    <tr className="border-b border-slate-300">
      <td className="px-3 py-4 md:px-6 md:py-4">
        <img
          src={thumbnailURL}
          className="h-14 aspect-video bg-center bg-cover border border-black"
          
        />
      </td>
      <td className="px-3 py-4 md:p-6 font-bold">{title}</td>
      <td className="px-3 py-4 md:p-6 hidden md:table-cell" title={desc}>
        {desc.substring(0, 42) + "..."}
      </td>
      <td className="px-3 py-4 md:p-6 hidden lg:table-cell">
        {tags.slice(0, 2).map((tag, i) => (
          <div
            className="inline-block mr-2 text-sm px-1.5 py-0.5 bg-primary/5 rounded"
            key={i}
          >
            {tag}
          </div>
        ))}

        {tags.length > 2 && <span className="text-sm">+{tags.length - 2}</span>}
      </td>
      <td className="px-3 py-4 md:p-6">
        <div className="flex gap-3 items-center">
          <button
            onClick={() => onEdit(project)}
            className="h-7 w-7 hover:scale-105 cursor-pointer bg-[url(/icons/edit.svg)] bg-center bg-cover"
          ></button>
          <button
            className="h-7 w-7 hover:scale-105 cursor-pointer bg-[url(/icons/trash.svg)] bg-center bg-cover"
            onClick={() => {
              onDelete(id);
            }}
          ></button>
        </div>
      </td>
    </tr>
  );
}

export default AdminProjectRow;
