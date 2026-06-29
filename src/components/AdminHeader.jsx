import { faPowerOff } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";

function AdminHeader() {
  const fullDate = new Date();
  const [date, setDate] = useState("");
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    setDate(fullDate.getDate());
    setDay(fullDate.toLocaleString("en-US", { weekday: "long" }));
    setMonth(fullDate.toLocaleString("en-US", { month: "short" }));
    setYear(fullDate.getFullYear());
  }, []);

  return (
    <header className="flex flex-col md:flex-row md:justify-between md:items-center border-b border-slate-300 pt-6 md:pt-16 pb-8">
    
      <div>
        <h1 className="font-heading text-3xl md:text-4xl">
          Welcome Back, Mudabbir
        </h1>
        <p className="text-lg mt-2 md:mt-3 text-secondary ml-1">
          Manage your portfolio content without code.
        </p>
      </div>

      <p className="mt-2 ml-auto md:mt-0 w-fit px-3 py-1 bg-secondary/10 rounded-full h-fit text-sm">
        {day + ", " + month + " " + date + ", " + year}
      </p>
    </header>
  );
}

export default AdminHeader;
