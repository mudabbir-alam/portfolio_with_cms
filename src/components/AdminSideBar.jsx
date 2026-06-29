import {
  faArrowRightFromBracket,
  faBusinessTime,
  faGear,
  faInfoCircle,
  faLaptopCode,
  faRocket,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";

function AdminSideBar({handleLogout}) {
  const [activeSection, setActiveSection] = useState("profile");
  useEffect(() => {
    const sections = document.querySelectorAll(".section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.8,
      },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <aside className="hidden sticky xl:flex flex-col items-start min-w-72 z-10 left-0 top-0 bg-slate-900/10 py-8 h-screen">
        <h3 className="text-2xl font-heading mb-12 px-6">Admin Console</h3>
        <nav className="flex flex-col gap-4 w-full">
          <a
            href="#profile"
            className={`${activeSection === "profile" ? "admin-navlink-active" : "admin-navlink-inactive"}`}
          >
            <FontAwesomeIcon icon={faUser} className="text-lg" /> Profile
          </a>
          <a
            href="#about"
            className={`${activeSection === "about" ? "admin-navlink-active" : "admin-navlink-inactive"}`}
          >
            <FontAwesomeIcon icon={faInfoCircle} className="text-lg" /> About
            and Education
          </a>
          <a
            href="#projects"
            className={`${activeSection === "projects" ? "admin-navlink-active" : "admin-navlink-inactive"}`}
          >
            {" "}
            <FontAwesomeIcon icon={faRocket} className="text-lg" /> Projects
          </a>
          <a
            href="#tech-stack"
            className={`${activeSection === "tech-stack" ? "admin-navlink-active" : "admin-navlink-inactive"}`}
          >
            <FontAwesomeIcon icon={faLaptopCode} className="text-lg" /> Tech
            Stack
          </a>
          <a
            href="#experience"
            className={`${activeSection === "experience" ? "admin-navlink-active" : "admin-navlink-inactive"}`}
          >
            <FontAwesomeIcon icon={faBusinessTime} className="text-lg" />{" "}
            Experience
          </a>
          <a
            href="#settings"
            className={`${activeSection === "settings" ? "admin-navlink-active" : "admin-navlink-inactive"}`}
          >
            <FontAwesomeIcon icon={faGear} className="text-lg" /> Settings
          </a>
        </nav>
        <button type="button" onClick={handleLogout} className="mt-auto mb-8 mx-auto w-9/10 flex px-6 py-2 border border-slate-400 rounded-lg text-red-600 text-lg hover:bg-red-600/10 items-center gap-x-4 cursor-pointer">
          <FontAwesomeIcon icon={faArrowRightFromBracket} />
          Logout
        </button>
      </aside>
    </>
  );
}

export default AdminSideBar;
