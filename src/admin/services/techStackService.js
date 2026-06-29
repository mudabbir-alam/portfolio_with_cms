import { addDoc, collection, doc, getDocs, setDoc } from "firebase/firestore";
import { db } from "./firebase";

export const addSkill = async (skill) => {
  const skillSnap = await addDoc(collection(db, "skills"), skill);
  return {
    id: skillSnap.id,
    ...skill,
  };
};

export const updateSkill = async (skillID, skillData) => {
  const skillRef = doc(db, "skills", skillID);
  await setDoc(skillRef, skillData, { merge: true });
};

export const getSkills = async () => {
  const skillsRef = await getDocs(collection(db, "skills"));
  return skillsRef.docs.map((skill) => ({
    id: skill.id,
    ...skill.data(),
  }));
};
