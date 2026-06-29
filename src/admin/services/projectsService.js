import {
  collection,
  getDocs,
  addDoc,
  doc,
  setDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "./firebase";

export const addProject = async (project) => {
  const projectRef = await addDoc(collection(db, "projects"), project);
  return {
    id: projectRef.id,
    ...project,
  };
};

export const updateProject = async (projectID, projectData) => {
  const projectRef = doc(db, "projects", projectID);
  await setDoc(projectRef, projectData, { merge: true });
};

export const deleteObj = async (objID, collection) => {
  const objRef = doc(db, collection, objID);
  await deleteDoc(objRef);
};

export const getProjects = async () => {
  const projectsRef = await getDocs(collection(db, "projects"));
  return projectsRef.docs.map((project) => ({
    id: project.id,
    ...project.data(),
  }));
};
