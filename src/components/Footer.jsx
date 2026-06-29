import React from "react";

function Footer() {
    return (
        <footer className="border-t border-slate-300">
            <div className="width-full max-w-360 mx-auto px-4 md:px-12 py-12 flex flex-col sm:flex-row gap-6 sm:gap-0 sm:justify-between items-center">
                <div>
                    <div className="logo flex font-black items-center text-xl">
                        <img
                            src="/icons/terminal.svg"
                            alt="logo"
                            className="h-6"
                        />
                        &nbsp;Mudabbir Alam
                    </div>
                </div>
                <p>Copyright &copy; {new Date().getFullYear()} Mudabbir Alam</p>
                <div className="flex gap-4">
                    <a
                        href="https://www.github.com/mudabbir-alam/"
                        target="_blank"
                        className="h-8 w-8 bg-[url(/icons/github.svg)] bg-center bg-cover"
                    ></a>
                    <a
                        href="https://www.instagram.com/mudabbir_alam_arain"
                        target="_blank"
                        className="h-8 w-8 bg-[url(/icons/instagram.svg)] bg-center bg-cover"
                    ></a>
                    <a
                        href="https://www.linkedin.com/in/mudabbir-alam-7a229b381/"
                        target="_blank"
                        className="h-8 w-8 bg-[url(/icons/linkedin.svg)] bg-center bg-cover"
                    ></a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
