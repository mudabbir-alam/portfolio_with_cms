import React, { useEffect, useState } from "react";
import Button from "./Button";
import { getProfile, setProfile } from "../admin/services/personal-info";
import AdminProfilePicture from "./AdminProfilePicture";
import AdminResume from "./AdminResume";
import toast from "react-hot-toast";
import { requireInternet } from "../admin/services/noInternetError";

function AdminProfile() {
  const [profileInfo, setProfileInfo] = useState({
    name: "",
    professionalTitle: "",
    email: "",
    phone: "",
    address: "",
    profilePhotoURL: null,
  });

  const [isSaving, setIsSaving] = useState(false);

  async function setProfilePhotoURL(url) {
    setProfileInfo(p => ({...p, profilePhotoURL: url}))
  }

  async function updateProfile() {
    try {
      requireInternet();
      setIsSaving(true);
      await setProfile(profileInfo);
      toast.success("Profile Updated Successfully");
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    } finally {
      setIsSaving(false);
    }
  }

  useEffect(() => {
    const loadProfile = async () => {
      setProfileInfo(await getProfile());
    };
    loadProfile();
  }, []);

  return (
    <section
      id="profile"
      className="section py-12 grid lg:grid-cols-12 md:grid-cols-2 gap-8"
    >
      <form className="bg-white lg:col-span-8 md:col-span-2 px-4 py-6 md:py-12 md:px-8 rounded-2xl max-h-fit border shadow border-slate-300">
        <div className="flex justify-between mb-6 items-center">
          <h3 className="text-3xl font-heading">Core Profile</h3>
          <Button
            label={isSaving ? "Updating..." : "Save Changes"}
            className={`${isSaving ? "bg-primary/80" : "bg-primary"} min-w-fit button-md text-white`}
            type="button"
            onClick={updateProfile}
            isDisabled={isSaving}
          />
        </div>
        <div
          id="admin-profile-inputs"
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
        >
          <div>
            <label htmlFor="name" className="ml-1 text-slate-600">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={profileInfo.name}
              onChange={(e) =>
                setProfileInfo({ ...profileInfo, name: e.target.value })
              }
              id="name"
            />
          </div>
          <div>
            <label htmlFor="professional-title" className="ml-1 text-slate-600">
              Professional Title
            </label>
            <input
              type="text"
              name="professionalTitle"
              value={profileInfo.professionalTitle}
              onChange={(e) =>
                setProfileInfo({
                  ...profileInfo,
                  professionalTitle: e.target.value,
                })
              }
              id="professional-title"
            />
          </div>
          <div>
            <label htmlFor="email" className="ml-1 text-slate-600">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={profileInfo.email}
              onChange={(e) =>
                setProfileInfo({
                  ...profileInfo,
                  email: e.target.value,
                })
              }
            />
          </div>
          <div>
            <label htmlFor="phone" className="ml-1 text-slate-600">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              id="phone"
              value={profileInfo.phone}
              onChange={(e) =>
                setProfileInfo({
                  ...profileInfo,
                  phone: e.target.value,
                })
              }
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="address" className="ml-1 text-slate-600">
              Address
            </label>
            <input
              type="text"
              name="address"
              id="address"
              value={profileInfo.address}
              onChange={(e) =>
                setProfileInfo({
                  ...profileInfo,
                  address: e.target.value,
                })
              }
            />
          </div>
        </div>
      </form>
      <div className="lg:col-start-9 lg:col-span-4">
        <AdminProfilePicture
          name={profileInfo.name}
          imageURL={profileInfo.profilePhotoURL}
          setProfilePhotoURL={setProfilePhotoURL}
        />
        <AdminResume />
      </div>
    </section>
  );
}

export default AdminProfile;
