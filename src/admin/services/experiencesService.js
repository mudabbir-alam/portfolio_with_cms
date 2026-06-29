import { addDoc, collection, doc, getDocs, setDoc } from "firebase/firestore";
import { db } from "./firebase";

export const addExperience = async (experience) => {
  const experiencesRef = await addDoc(
    collection(db, "experiences"),
    experience,
  );
  return {
    id: experiencesRef.id,
    ...experience,
  };
};

export const updateExperience = async (expId, expData) => {
  const expRef = doc(db, "experiences", expId);
  await setDoc(expRef, expData, { merge: true });
};

export const getExperiences = async () => {
  const experiencesRef = await getDocs(collection(db, "experiences"));
  return experiencesRef.docs.map((experience) => ({
    id: experience.id,
    ...experience.data(),
  }));
};
