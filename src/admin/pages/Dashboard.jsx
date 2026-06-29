import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../AuthContext";
import { signOut } from "firebase/auth";
import { auth, db } from "../services/firebase";
import { useNavigate } from "react-router-dom";
import AdminSideBar from "../../components/AdminSideBar";
import AdminHeader from "../../components/AdminHeader";
import AdminProfile from "../../components/AdminProfile";
import AdminAbout from "../../components/AdminAbout";
import AdminProjectsSection from "../../components/AdminProjectsSection";
import AdminTechStack from "../../components/AdminTechStack";
import AdminExperiences from "../../components/AdminExperiences";
import AdminAccountSettings from "../../components/AdminAccountSettings";
import AddNewProjectForm from "../../components/AddNewProjectForm";
import {
  deleteObj,
  getProjects,
  updateProject,
} from "../services/projectsService";
import DeleteProjectDialog from "../../components/DeleteProjectDialog";
import AddNewSkillForm from "../../components/AddNewSkillForm";
import { getSkills } from "../services/techStackService";
import EditProjectForm from "../../components/EditProjectForm";
import EditSkillForm from "../../components/EditSkillForm";
import AddNewExperienceForm from "../../components/AddNewExperienceForm";
import { getExperiences } from "../services/experiencesService";
import EditExperienceForm from "../../components/EditExperienceForm";
import toast, { Toaster } from "react-hot-toast";
import Button from "../../components/Button";
import { doc, getDoc, getDocFromServer } from "firebase/firestore";
import { hideOfflineToast, showOfflineToast } from "../services/onlineStatus";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPowerOff } from "@fortawesome/free-solid-svg-icons";
import { requireInternet } from "../services/noInternetError";

function Dashboard() {
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editProjectForm, setEditProjectForm] = useState({
    isOpen: false,
    project: null,
    onSubmit: null,
  });
  const [showSkillForm, setShowSkillForm] = useState(false);
  const [editSkillForm, setEditSkillForm] = useState({
    isOpen: false,
    skill: null,
    onSubmit: null,
  });

  const [showExperienceForm, setShowExperienceForm] = useState(false);
  const [editExperienceForm, setEditExperienceForm] = useState({
    isOpen: false,
    experience: null,
    onSubmit: null,
  });
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    onConfirm: null,
  });
  const [isDeleting, setIsDeleting] = useState(false);
  const [openDropdown, setOpenDropdown] = useState({
    type: null,
    id: null,
  });
  const navigate = useNavigate();

  async function checkOnline() {
    try {
      const ref = doc(db, "settings", "onlineStatus");
      await getDocFromServer(ref);
      hideOfflineToast();
    } catch (error) {
      showOfflineToast();
    }
  }

  async function loadProjects() {
    setProjects(await getProjects());
  }
  async function loadSkills() {
    setSkills(await getSkills());
  }
  async function loadExperiences() {
    setExperiences(await getExperiences());
  }

  function toggleDropdown(type, id) {
    setOpenDropdown((current) =>
      current.type === type && current.id === id
        ? { type: null, id: null }
        : { type, id },
    );
  }

  useEffect(() => {
    window.addEventListener("online", checkOnline);
    window.addEventListener("offline", showOfflineToast);
    const interval = setInterval(() => {
      checkOnline();
    }, 4000);
    loadProjects();
    loadSkills();
    loadExperiences();

    return () => {
      window.removeEventListener("online", checkOnline);
      window.removeEventListener("offline", showOfflineToast);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      showProjectForm ||
      deleteModal.isOpen ||
      showSkillForm ||
      showExperienceForm ||
      editExperienceForm.isOpen
        ? "hidden"
        : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [
    showProjectForm,
    deleteModal.isOpen,
    showSkillForm,
    showExperienceForm,
    editExperienceForm.isOpen,
  ]);

  useEffect(() => {
    function handleClick() {
      setOpenDropdown({ type: null, id: null });
    }

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  async function handleLogout() {
    try {
      await signOut(auth);
      navigate("/admin/login");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <div className="relative flex">
        <AdminSideBar handleLogout={handleLogout} />

        <div className="grow md:px-12 px-4">
          <AdminHeader />
          <AdminProfile />
          <AdminAbout />
          <AdminProjectsSection
            projects={projects}
            onOpenProjectForm={() => setShowProjectForm(true)}
            onOpenDeleteModal={(id) =>
              setDeleteModal({
                isOpen: true,
                onConfirm: async () => {
                  await deleteObj(id, "projects");
                  setProjects((prev) => prev.filter((p) => p.id !== id));
                },
              })
            }
            onOpenEditForm={(project) => {
              setEditProjectForm({
                isOpen: true,
                project: project,
                onSubmit: async () => {
                  await loadProjects();
                },
              });
            }}
          />
          <section className="grid md:grid-cols-2 py-12 gap-12">
            <AdminTechStack
              onOpenSkillForm={() => setShowSkillForm(true)}
              onEdit={(skill) => {
                setEditSkillForm({
                  isOpen: true,
                  skill: skill,
                  onSubmit: async () => {
                    await loadSkills();
                  },
                });
              }}
              skills={skills}
              openDropdown={openDropdown}
              onToggleDropdown={toggleDropdown}
              onOpenDeleteModal={(id) =>
                setDeleteModal({
                  isOpen: true,
                  onConfirm: async () => {
                    await deleteObj(id, "skills");
                    setSkills((prev) => prev.filter((s) => s.id !== id));
                  },
                })
              }
            />
            <AdminExperiences
              onOpenExperienceForm={() => setShowExperienceForm(true)}
              experiences={experiences}
              openDropdown={openDropdown}
              onToggleDropdown={toggleDropdown}
              onOpenDeleteModal={(id) => {
                setDeleteModal({
                  isOpen: true,
                  onConfirm: async () => {
                    await deleteObj(id, "experiences");
                    setExperiences((prev) => prev.filter((e) => e.id !== id));
                  },
                });
              }}
              onEdit={(exp) => {
                setEditExperienceForm({
                  isOpen: true,
                  experience: exp,
                  onSubmit: async () => {
                    await loadExperiences();
                  },
                });
              }}
            />
          </section>
          <AdminAccountSettings />
          <footer className="flex xl:hidden justify-end py-4">
            <button
              onClick={handleLogout}
              className="text-red-500 hover:-translate-y-1 bg-red-500/20 rounded-full h-10 w-10 cursor-pointer"
            >
              <FontAwesomeIcon icon={faPowerOff} className="" />
            </button>
          </footer>
        </div>
        {showProjectForm && (
          <AddNewProjectForm
            onCloseProjectForm={() => setShowProjectForm(false)}
            onProjectAdded={(newProject) =>
              setProjects((prev) => [...prev, newProject])
            }
          />
        )}
        {editProjectForm.isOpen && (
          <EditProjectForm
            project={editProjectForm.project}
            onConfirm={editProjectForm?.onSubmit}
            onCloseEditForm={() =>
              setEditProjectForm({
                isOpen: false,
                project: null,
                onSubmit: null,
              })
            }
          />
        )}

        {showSkillForm && (
          <AddNewSkillForm
            onCloseSkillForm={() => setShowSkillForm(false)}
            onSkillAdded={(newSkill) =>
              setSkills((prev) => [...prev, newSkill])
            }
          />
        )}

        {editSkillForm.isOpen && (
          <EditSkillForm
            skill={editSkillForm.skill}
            onCloseEditForm={() => {
              setEditSkillForm({
                isOpen: false,
                skill: null,
                onSubmit: null,
              });
            }}
            onConfirm={editSkillForm?.onSubmit}
          />
        )}

        {showExperienceForm && (
          <AddNewExperienceForm
            onCloseExperienceForm={() => setShowExperienceForm(false)}
            onExpAdded={(newExp) => {
              setExperiences((prev) => [...prev, newExp]);
            }}
          />
        )}

        {editExperienceForm.isOpen && (
          <EditExperienceForm
            onCloseEditForm={() =>
              setEditExperienceForm({
                isOpen: false,
                onSubmit: null,
                experience: null,
              })
            }
            experience={editExperienceForm.experience}
            onConfirm={editExperienceForm?.onSubmit}
          />
        )}

        {deleteModal.isOpen && (
          <DeleteProjectDialog
            onConfirm={async () => {
              try {
                requireInternet();
                setIsDeleting(true);
                await deleteModal.onConfirm?.();
                toast.success("Deletion Successful!");
              } catch (error) {
                console.log(error);
                toast.error(error.message);
              } finally {
                setDeleteModal({
                  isOpen: false,
                  onConfirm: null,
                });
                setIsDeleting(false);
              }
            }}
            onCancel={() =>
              setDeleteModal({
                isOpen: false,
                onConfirm: null,
                delBtnLabel: "Delete",
              })
            }
            isDeleting={isDeleting}
          />
        )}
      </div>
    </>
  );
}

export default Dashboard;
