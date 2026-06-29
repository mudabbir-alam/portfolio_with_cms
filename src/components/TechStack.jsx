import React, { useState, useEffect } from "react";
import TechStackCard from "./TechStackCard";
import { getSkills } from "../admin/services/techStackService";

function TechStack() {
    const [techStack, setTechStack] = useState([]);
    useEffect(() => {
        const loadStack = async () => {
            setTechStack(await getSkills());
        }

        loadStack();
        
    }, []);

    

    return <section id="skills" className=" py-20 lg:py-24 text-center bg-secondary/5">
        <div className="w-full max-w-360 mx-auto px-4 md:px-12">
            <h2 className="heading">Tech Stack</h2>
        <p className="text-lg md:text-xl mt-4 text-secondary">Technologies I work with</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {
                techStack.map(skill => <TechStackCard key={skill.id} label={skill.title} level={skill.level} experience={skill.experience}/>)
            }
        </div>
        </div>
    </section>;
}

export default TechStack;
