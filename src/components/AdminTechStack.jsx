import React from "react";

import AdminTechStackRow from "./AdminTechStackRow";
import Button from "./Button";

function AdminTechStack({onOpenSkillForm, skills, onOpenDeleteModal, openDropdown, onToggleDropdown, onEdit}) {
    return (
        <div id="tech-stack" className="section overflow-y-auto px-4 md:px-8 rounded-2xl bg-white border border-slate-300 shadow max-h-120 min-h-48 overflow-auto flex flex-col">
            <div className="flex justify-between items-center mb-4 sticky top-0 z-10 bg-white py-6 md:py-10 border-b border-slate-300">
                <h3 className="font-heading text-3xl">Tech Stack</h3>
                <button className="hover:text-secondary cursor-pointer text-slate-600" onClick={onOpenSkillForm}>
                    + Add Skill
                </button>
            </div>
            {skills.length > 0 ? (
                <div className="flex flex-col">
                    {skills.map((stack) => (
                        <AdminTechStackRow key={stack.id} onEdit={onEdit} skill={stack} openDropdown={openDropdown} onToggleDropdown={onToggleDropdown} onOpenDeleteModal={onOpenDeleteModal} />
                    ))}
                </div>
            ) : (
                <div className="flex items-center justify-center grow">
                    <Button
                        onClick={onOpenSkillForm}
                        label={"+ Add New Skill"}
                        className="button-md w-fit mx-auto bg-primary text-white hover:bg-primary/90"
                    />
                </div>
            )}
        </div>
    );
}

export default AdminTechStack;
