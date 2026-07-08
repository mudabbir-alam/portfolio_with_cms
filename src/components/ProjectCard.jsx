import React from "react";
import Button from "./Button";

function ProjectCard({ title = "", tags = [], desc = "", image = "", liveDemoURL, sourceURL}) {
    return (
        <div className="rounded-lg bg-white shadow hover:shadow-xl group overflow-hidden flex flex-col h-full">
            <div className="overflow-hidden">
                <div
                className="aspect-video bg-cover bg-center group-hover:scale-105"
                style={{ backgroundImage: `url(${image})`}}
            ></div>
            </div>
            <div className="px-6 py-10 flex flex-col grow">
                <h3 className="font-heading text-2xl">{title}</h3>
                <div className="flex gap-2 mt-4">
                    {tags.slice(0,3).map((tag, i) => (
                        <span
                            key={i}
                            className="text-xs px-2 py-1 rounded text-secondary bg-primary/10"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
                <p className="my-4">{desc}</p>
                <div className="flex gap-4 mt-auto">
                    <Button isDisabled={!liveDemoURL} href={liveDemoURL} target="_blank" label="Live Demo" className="button-md text-white bg-primary"/>
                    <Button isDisabled={!sourceURL} href={sourceURL} target="_blank" label="Source" className="button-md bg-background text-primary"/>
                </div>
            </div>
        </div>
    );
}

export default ProjectCard;
