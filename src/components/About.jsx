import React, { useEffect, useState } from "react";
import { getAbout, getEducation } from "../admin/services/personal-info";

function About() {
    const [aboutText, setAboutText] = useState("");
    const [educationInfo, setEducationInfo] = useState({
        degree: "",
        institute: "",
        from: "",
        to: ""
    });

    useEffect(() => {
        const load = async () => {
            setAboutText(await getAbout());
            setEducationInfo(await getEducation());
        }

        load();
    }, []);

    return (
        <section
            className="w-full max-w-360 mx-auto px-4 md:px-12 py-20 lg:py-24"
            id="about"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 md:gap-24">
                <div id="about-left" className="lg:col-span-3">
                    <h2 className="heading">About Me</h2>
                    <p className="text-lg my-4">{aboutText}</p>
                </div>
                <div
                    id="about-right"
                    className="bg-white rounded-xl lg:col-span-2 p-6 md:p-10 h-fit shadow-lg"
                >
                    <h3 className="text-[1.7rem] font-heading flex items-center gap-2">
                        <span className="h-6 w-6 bg-[url(/icons/graduation-cap.svg)] bg-cover bg-center"></span>
                        Education
                    </h3>
                    <h4 className="text-lg mt-4">{educationInfo.degree}</h4>
                    <p className="text-slate-600 mt-1">{educationInfo.institute}</p>
                    <p className="text-secondary font-semibold mt-2 text-sm">{educationInfo.from + " - " + educationInfo.to}</p>
                </div>
            </div>
        </section>
    );
}

export default About;
