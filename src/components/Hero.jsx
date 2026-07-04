import React, { useEffect, useState } from "react";
import Button from "./Button";
import { getProfile } from "../admin/services/personal-info";

function Hero() {
    const [profilePhoto, setProfilePhoto] = useState(null);
    useEffect(() => {
        const loadProfilePhoto = async () => {
            setProfilePhoto((await getProfile()).profilePhotoURL);
        }
        loadProfilePhoto();
    }, []);
    return (
        <section className="relative min-h-180 py-20 lg:py-24">
            <div className="absolute inset-0 z-0">
                <img
                    src={"/images/hero.png"}
                    alt="Hero Image"
                    className="w-full h-full aspect-square object-cover absolute z-0"
                />
                <div className="overlay absolute inset-0 z-10 bg-slate-900/50 backdrop-blur-sm"></div>
            </div>
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center w-full max-w-360 mx-auto px-4 md:px-12">
                <div id="hero-left" className="text-white">
                    <h1 className="font-heading text-5xl lg:text-6xl leading-tight">
                        Building Fast, Modern &{" "}
                        <span className="text-secondary">User-Focused </span>
                        Websites
                    </h1>
                    <p className="mt-4 md:text-lg">
                        Hi, I'm Mudabbir Alam, a web developer passionate about
                        creating responsive, high-performance websites and web
                        applications that help businesses establish a strong
                        online presence.
                    </p>
                    <div className="flex flex-col sm:flex-row lg:w-3/4 gap-6 mt-8">
                        <Button
                            href="#projects"
                            className="bg-secondary button-lg hover:bg-secondary/90 sm:grow"
                            label="View Projects"
                        />
                        <Button
                            href="#contact"
                            className="bg-transparent hover:bg-white border-slate-400 border hover:text-primary button-lg sm:grow"
                            label="Contact Me"
                        />
                    </div>
                </div>
                <div id="hero-right" className="flex items-center justify-center relative">
                    <div className="absolute w-9/10 lg:w-4/5 aspect-square bg-background z-0 rounded-2xl -rotate-3"></div>
                    <img
                        src={profilePhoto}
                        alt="Profile Picture"
                        className="text-white w-9/10 aspect-square lg:w-4/5 rounded-2xl z-10"
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;
