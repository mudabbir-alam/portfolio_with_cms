import { useEffect, useState } from "react";
import { setProfile } from "../admin/services/personal-info";
import { requireInternet } from "../admin/services/noInternetError";
import toast from "react-hot-toast";

function AdminProfilePicture({ name, imageURL, setProfilePhotoURL }) {
  const [image, setImage] = useState(imageURL);

  useEffect(() => {
    setImage(imageURL);
  }, [imageURL]);

  async function changeProfilePicture(e) {
    try {
      requireInternet();
      const file = e.target.files[0];
      if (!file) return;

      const data = new FormData();
      data.append("file", file);
      data.append("upload_preset", "portfolio_profile_image");
      data.append("cloud_name", import.meta.env.VITE_CLOUD_NAME);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: data,
        },
      );

      const uploadedImageURL = (await response.json()).url;

      await setProfile({ profilePhotoURL: uploadedImageURL });

      setImage(uploadedImageURL);

      setProfilePhotoURL(uploadedImageURL);

      toast.success("Profile Photo Updated");
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <div className="bg-white rounded-2xl px-4 py-6 md:p-10 mb-8 shadow border border-slate-300">
      <img
        src={image}
        className="h-32 w-32 border-2 border-secondary mx-auto rounded-full bg-center bg-cover"
      />
      <p className="text-3xl font-heading text-center mt-4">{name}</p>
      <p className="text-slate-600 text-lg text-center">Profile Photo</p>
      <input
        type="file"
        accept="image/*"
        name="profile_pic"
        id="profile-pic-upload"
        className="hidden"
        onChange={changeProfilePicture}
      />
      <label
        htmlFor="profile-pic-upload"
        className="px-4 py-3 text-lg md:text-base w-full inline-block text-center text border border-slate-600 mt-4 rounded-xl font-semibold cursor-pointer hover:bg-primary hover:text-white"
      >
        Change Photo
      </label>
    </div>
  );
}

export default AdminProfilePicture;
