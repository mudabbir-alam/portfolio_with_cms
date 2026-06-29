import { useEffect, useState } from "react";
import Button from "./Button";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../admin/services/firebase";
import toast from "react-hot-toast";
import { requireInternet } from "../admin/services/noInternetError";

function AdminResume() {
  const [resume, setResume] = useState({
    fileName: null,
    fileURL: null,
    updatedOn: null,
  });

  useEffect(() => {
    async function loadResume() {
      const resumeRef = doc(db, "settings", "resume");
      const resumeSnap = await getDoc(resumeRef);
      setResume(resumeSnap.data());
    }
    loadResume();
  }, []);

  async function updateResume(e) {
    try {
      requireInternet();
      const file = e.target.files[0];
      if (!file) return;
      console.log(file);
      const data = new FormData();
      data.append("file", file);
      data.append("upload_preset", "resume");
      data.append("cloud_name", import.meta.env.VITE_CLOUD_NAME);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/auto/upload`,
        {
          method: "POST",
          body: data,
        },
      );

      const resumeData = await response.json();

      console.log(resumeData);
      console.log(resumeData.display_name);
      console.log(resumeData.secure_url);
      console.log(resumeData.created_at);
      console.log(resumeData.format);

      const newResume = {
        fileName: resumeData.display_name + "." + resumeData.format,
        fileURL: resumeData.secure_url,
        updatedOn: new Date(resumeData.created_at).toLocaleDateString("en-GB"),
      };

      setResume(newResume);
      console.log(newResume);
      const resumeRef = doc(db, "settings", "resume");
      await setDoc(resumeRef, newResume);
      toast.success("Resume Updated Successfully");
    } catch (error) {
        toast.error(error.message);
    }
  }
  return (
    <div className="bg-white rounded-2xl px-4 py-6 md:p-8 shadow border border-slate-300">
      <div className="p-4 rounded-xl bg-primary/15 flex items-center gap-4">
        <div className="bg-cover bg-center h-10 w-10 bg-[url(/icons/document.svg)]"></div>
        <p className="flex flex-col text-lg">
          {resume.fileName}
          <span className="text-sm text-secondary">
            Last Updated on: {resume.updatedOn}
          </span>
        </p>
      </div>
      <input
        type="file"
        accept=".pdf"
        name="resume"
        id="resume"
        className="hidden"
        onChange={updateResume}
      />
      <label
        htmlFor="resume"
        className="py-3 px-4 rounded-lg text-lg md:text-base text-white bg-primary w-full inline-block text-center mt-6 cursor-pointer"
      >
        Upload New Version
      </label>
    </div>
  );
}

export default AdminResume;
