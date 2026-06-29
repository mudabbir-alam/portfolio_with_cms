import React, { useState, useEffect } from "react";
import Button from "./Button";
import {
  getAbout,
  getEducation,
  setAbout,
  setEducation,
} from "../admin/services/personal-info";
import toast from "react-hot-toast";
import { requireInternet } from "../admin/services/noInternetError";

function AdminAbout() {
  const [isAboutUpdating, setIsAboutUpdating] = useState(false);
  const [isEducationUpdating, setIsEducationUpdating] = useState(false);
  const [aboutInfo, setAboutInfo] = useState("");
  const [educationInfo, setEducationInfo] = useState({
    degree: "",
    institute: "",
    from: "",
    to: "",
  });

  async function updateEducation() {
    try {
      requireInternet();
      setIsEducationUpdating(true);
      await setEducation(educationInfo);
      
      toast.success("Educational Details Updated!");
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }

    finally {
      setIsEducationUpdating(false);
    }
  }

  async function updateAbout() {
    try {
      requireInternet();
      setIsAboutUpdating(true);
      await setAbout(aboutInfo);
      toast.success("About Info Updated Successfully")
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setIsAboutUpdating(false);
    }
  }

  useEffect(() => {
    const loadAbout = async () => {
      setAboutInfo(await getAbout());
    };

    const loadEducation = async () => {
      setEducationInfo(await getEducation());
    };

    loadAbout();
    loadEducation();
  }, []);

  return (
    <section id="about" className="section py-12">
      <div className="bg-white shadow border border-slate-300 rounded-2xl py-6 md:py-12 px-4 md:px-8">
        <h2 className="font-heading text-3xl mb-8 text-secondary">
          About and Academic Background
        </h2>
        <div className="grid lg:grid-cols-7 gap-16">
          <div className="flex flex-col h-full lg:col-span-4">
            <label htmlFor="edit-about" className="text-slate-600 ml-1">
              Edit About
            </label>
            <textarea
              name="about"
              value={aboutInfo}
              onChange={(e) => setAboutInfo(e.target.value)}
              id="edit-about"
              className="resize-none p-2 outline-secondary border rounded-lg grow mt-1 min-h-32"
            ></textarea>
            <Button
              label={isAboutUpdating ? "Updating..." : "Update About"}
              className={`${isAboutUpdating ? "bg-primary/80" : "bg-primary"} button-md w-fit self-end text-white mt-4`}
              onClick={updateAbout}
              isDisabled={isAboutUpdating}
            />
          </div>

          <div className="lg:col-span-3 px-4 py-6 md:p-8 bg-primary/5 rounded-2xl">
            <h3 className="mb-4 font-heading text-2xl">Education</h3>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-4">
              <div className="flex flex-col gap-1 md:col-span-2">
                <label htmlFor="degree" className="text-slate-600 ml-1">
                  Degree Title
                </label>
                <input
                  type="text"
                  name="degree"
                  value={educationInfo.degree}
                  onChange={(e) =>
                    setEducationInfo({
                      ...educationInfo,
                      degree: e.target.value,
                    })
                  }
                  id="degree"
                  className="p-2 rounded-lg outline-secondary border border-primary"
                />
              </div>
              <div className="flex flex-col gap-1 md:col-span-2">
                <label htmlFor="institute" className="text-slate-600 ml-1">
                  Institute
                </label>
                <input
                  type="text"
                  name="institute"
                  value={educationInfo.institute}
                  onChange={(e) =>
                    setEducationInfo({
                      ...educationInfo,
                      institute: e.target.value,
                    })
                  }
                  id="institute"
                  className="p-2 rounded-lg outline-secondary border border-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="from" className="text-slate-600 ml-1">
                  From
                </label>
                <input
                  type="text"
                  name="from"
                  value={educationInfo.from}
                  onChange={(e) =>
                    setEducationInfo({ ...educationInfo, from: e.target.value })
                  }
                  id="from"
                  className="p-2 rounded-lg outline-secondary border border-primary"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="to" className="text-slate-600 ml-1">
                  To
                </label>
                <input
                  type="text"
                  name="to"
                  value={educationInfo.to}
                  onChange={(e) =>
                    setEducationInfo({ ...educationInfo, to: e.target.value })
                  }
                  id="to"
                  className="p-2 rounded-lg outline-secondary border border-primary"
                />
              </div>
              <Button
                type="button"
                className={`${isEducationUpdating ? "bg-primary/80" : "bg-primary"} md:col-span-2 button-md text-white mt-4`}
                label={isEducationUpdating ? "Saving..." : "Save Changes"}
                onClick={updateEducation}
                isDisabled={isEducationUpdating}
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AdminAbout;
