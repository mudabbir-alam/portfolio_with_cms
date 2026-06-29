import React from "react";
import Hero from "./Hero";
import About from "./About";
import Projects from "./Projects";
import TechStack from "./TechStack";
import ContactSection from "./ContactSection";

function Main() {
    return (
        <main className="">
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <ContactSection />
        </main>
    );
}

export default Main;
