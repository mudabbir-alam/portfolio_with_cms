import React, { useContext, useEffect, useState } from "react";
import Button from "../../components/Button";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../services/firebase";
import { Navigate, useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContext";
import toast from "react-hot-toast";

function Login() {
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { user, loading } = useContext(AuthContext);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      await signInWithEmailAndPassword(auth, emailInput, passwordInput);
      setEmailInput("");
      setPasswordInput("");
      navigate("/admin");
    } catch (error) {
      toast.error(error.message);
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (loading) {
    return (
      <>
        <h1>Loading....</h1>
      </>
    );
  }

  return (
    <>
      {user ? (
        <Navigate to="/admin" />
      ) : (
        <div className="px-4 md:px-12 h-screen py-16 flex items-center">
          <div className="bg-white w-full max-w-96 mx-auto h-full rounded-xl shadow-xl border border-slate-700 px-6 py-8 flex flex-col justify-center">
            <h1 className="font-heading text-4xl text-center mt-8 mb-12">
              Welcome Back
            </h1>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col grow relative"
            >
              <label htmlFor="email" className="mb-2 ml-1">
                Email
              </label>
              <input
                onChange={(e) => {
                  setEmailInput(e.target.value);
                }}
                type="email"
                name="email"
                value={emailInput}
                id="email"
                className="border border-primary rounded-lg p-3 focus:outline-secondary"
              />
              <label htmlFor="password" className="mb-2 mt-6 ml-1">
                Password
              </label>
              <input
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                }}
                type="password"
                name="password"
                value={passwordInput}
                id="password"
                className="border border-primary rounded-lg p-3 focus:outline-secondary"
              />
              <Button
                isDisabled={isSubmitting}
                type="submit"
                label={isSubmitting ? "Logging in ..." : "Login"}
                className={`${isSubmitting ? "bg-secondary/80" : "bg-secondary"} button-lg text-white absolute bottom-0 w-full shadow-2xl shadow-black active:scale-95`}
              />
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Login;
