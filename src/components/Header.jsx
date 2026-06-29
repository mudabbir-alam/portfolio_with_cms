import React from "react";
import Navbar from "./Navbar";

function Header() {
    return (
        <header className="w-full h-16 md:h-20 bg-background/90 backdrop-blur-lg border-b border-slate-400 sticky top-0 z-50">
            <Navbar />
        </header>
    );
}

export default Header;
