import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "./Button";
import { getProfile } from "../admin/services/personal-info";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../admin/services/firebase";

function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [resumeURL, setResumeURL] = useState("#");
  const [name, setName] = useState("");
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6,
      },
    );
    sections.forEach((section) => observer.observe(section));

    const loadResume = async () => {
      const resumeRef = doc(db, "settings", "resume");
      const resume = (await getDoc(resumeRef)).data();
      setResumeURL(
        resume.fileURL.replace("/upload/", "/upload/fl_attachment/"),
      );
    };

    const loadName = async () => {
      const profileRef = doc(db, "settings", "basicInfo");
      const profile = (await getDoc(profileRef)).data();
      setName(profile.name);
    };
    
    loadResume();
    loadName();

    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full h-full max-w-360 flex justify-between items-center px-4 md:px-12 mx-auto">
      <a href="#" className="logo flex font-black text-2xl">
        <img src="/icons/terminal.svg" alt="logo" className="h-8" />
        &nbsp;{name}
      </a>
      <nav className="hidden md:flex gap-8 items-center h-full ">
        <a
          href="#about"
          className={`${activeSection === "about" ? "active-nav" : "inactive-nav"} h-3/5 flex items-center`}
        >
          About
        </a>
        <a
          href="#skills"
          className={`${activeSection === "skills" ? "active-nav" : "inactive-nav"} h-3/5 flex items-center`}
        >
          Skills
        </a>
        <a
          href="#projects"
          className={`${activeSection === "projects" ? "active-nav" : "inactive-nav"} h-3/5 flex items-center`}
        >
          Projects
        </a>
        <a
          href="#contact"
          className={`${activeSection === "contact" ? "active-nav" : "inactive-nav"} h-3/5 flex items-center`}
        >
          Contact
        </a>
        <a
          href={resumeURL}
          target="_blank"
          className="bg-secondary button-sm hover:bg-secondary/90 text-white ml-12"
        >
          Download Resume
        </a>
      </nav>
    </div>
  );
}

export default Navbar;
