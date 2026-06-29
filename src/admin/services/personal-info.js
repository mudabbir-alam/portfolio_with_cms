import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

export const setProfile = async (profile) => {
  const profileRef = doc(db, "settings", "basicInfo");
  await setDoc(profileRef, profile, { merge: true });
};

export const getProfile = async () => {
  const profileRef = doc(db, "settings", "basicInfo");
  const profileSnap = await getDoc(profileRef);
  return profileSnap.data();
};

export const setAbout = async (text) => {
  const aboutRef = doc(db, "settings", "about");
  await setDoc(aboutRef, { text }, { merge: true });
};

export const getAbout = async () => {
  const aboutRef = doc(db, "settings", "about");
  const aboutSnap = await getDoc(aboutRef);
  return aboutSnap.data()?.text;
};

export const setEducation = async (education) => {
  const educationRef = doc(db, "settings", "education");
  await setDoc(educationRef, education);
};

export const getEducation = async () => {
  const educationRef = doc(db, "settings", "education");
  const educationSnap = await getDoc(educationRef);
  return educationSnap.data();
};
