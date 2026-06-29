import React, { useContext, useEffect, useState } from "react";
import Button from "./Button";
import { AuthContext } from "../AuthContext";
import { EmailAuthProvider } from "firebase/auth/web-extension";
import {
  reauthenticateWithCredential,
  updateEmail,
  updatePassword,
  verifyBeforeUpdateEmail,
} from "firebase/auth";
import { requireInternet } from "../admin/services/noInternetError";
import toast from "react-hot-toast";

function AdminAccountSettings() {
  const { user } = useContext(AuthContext);
  const [adminEmail, setAdminEmail] = useState(user.email);
  const [emailPassword, setEmailPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleEmailChange(e) {
    e.preventDefault();

    try {
      requireInternet();
      if (adminEmail === user.email) {
        toast.error("Email is same as the previous email!");
        return;
      }
      const credential = EmailAuthProvider.credential(
        user.email,
        emailPassword,
      );
      await reauthenticateWithCredential(user, credential);
      await verifyBeforeUpdateEmail(user, adminEmail);
      toast.success("Email Changed Successfully!");
    } catch (error) {
      console.error(error);

      switch (error.code) {
        case "auth/invalid-credential":
          toast.error("Invalid Password");
          break;
        case "auth/email-already-in-use":
          toast.error("Email is already in use. Try a different email.");
          break;
        case "auth/invalid-email":
          toast.error("Invalid Email Address!");
          break;
        case "auth/requires-recent-login":
          toast.error("Please sign in again and retry");
          break;
        default:
          toast.error(error.message);
      }
    }
  }

  async function handlePasswordChange(e) {
    e.preventDefault();
    try {
      requireInternet();
      if (newPassword !== confirmPassword) {
        toast.error("Passwords do not match!");
        return;
      }
      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword,
      );
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);
      toast.success("Password Changed Successfully!");
    } catch (error) {
      console.error(error);

      switch (error.code) {
        case "auth/invalid-credential":
          toast.error("Wrong Password");
          break;
        case "auth/weak-password":
          toast.error("Password should be at least 6 characters");
          break;
        case "auth-requires-recent-login":
          toast.error("Please Sign in Again to reset Password");
          break;
        default:
          toast.error(error.message);
      }
    }
  }

  return (
    <section id="settings" className="section py-8">
      <div className="px-4 py-6 md:p-8 rounded-2xl bg-white border border-slate-300 shadow">
        <h2 className="font-heading text-3xl mb-8 border-b border-slate-300 pb-4">Account Settings</h2>
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col max-w-xl mb-8 lg:pr-6">
            <h3 className="font-heading text-2xl mb-4">Change Email</h3>
            <div className="grid gap-y-6">
              <div className="flex flex-col">
                <label htmlFor="admin-email" className="ml-1 mb-1 text-600">
                  Admin Email
                </label>
                <input
                  type="email"
                  name="admin-email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  id="admin-email"
                  className="p-3 border border-primary rounded-lg outline-secondary"
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="email-password" className="ml-1 mb-1 text-600">
                  Current Password
                </label>
                <input
                  type="password"
                  name="email-password"
                  value={emailPassword}
                  onChange={(e) => setEmailPassword(e.target.value)}
                  id="email-password"
                  className="p-3 border border-primary rounded-lg outline-secondary"
                />
              </div>
            </div>
            <Button
              label="Update Email"
              className="ml-auto button-md mt-6 bg-primary hover:bg-primary/80 text-white"
              onClick={handleEmailChange}
            />
          </div>

          <div className="pt-8 lg:pl-6 lg:pt-0 border-t lg:border-l lg:border-t-0 border-slate-300">
            <h3 className="font-heading text-2xl mb-4">Change Password</h3>
            <div className="max-w-xl flex flex-col">
              <div className="flex flex-col">
                <label
                  htmlFor="current-password"
                  className="ml-1 mb-1 text-600"
                >
                  Current Password
                </label>
                <input
                  type="password"
                  name="current-password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  id="current-password"
                  className="p-3 border border-primary rounded-lg outline-secondary"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="flex flex-col">
                  <label htmlFor="new-password" className="ml-1 mb-1 text-600">
                    New Password
                  </label>
                  <input
                    type="password"
                    name="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    id="new-password"
                    className="p-3 border border-primary rounded-lg outline-secondary"
                  />
                </div>
                <div className="flex flex-col">
                  <label
                    htmlFor="confirm-password"
                    className="ml-1 mb-1 text-600"
                  >
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirm-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    id="confirm-password"
                    className="p-3 border border-primary rounded-lg outline-secondary"
                  />
                </div>
              </div>
              <Button
                label="Change Password"
                onClick={handlePasswordChange}
                className="ml-auto button-md text-white bg-primary hover:bg-primary/80 mt-6"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AdminAccountSettings;
