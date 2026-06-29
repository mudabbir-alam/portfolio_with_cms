import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { icons } from "../admin/services/iconsService";

function TechStackCard({ experience, label, level }) {
    return (
        <div className="bg-white rounded-lg shadow-xl text-left p-6 hover:-translate-y-1.5 border border-slate-200">
            <FontAwesomeIcon icon={icons[label]} className="text-secondary text-2xl" />
            <h4 className="font-heading text-2xl mt-3">{label}</h4>
            <p className="text-slate-600 mt-2">{level + " - " + experience}</p>
        </div>
    );
}

export default TechStackCard;
