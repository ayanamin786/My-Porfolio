
import { useEffect, useState } from "react";
import { useNavigate , NavLink } from "react-router-dom";

import { Mail } from "lucide-react";
import { auth, db } from "../firebase";

import {
  push,
  ref,
  set,
  update,
  remove,
  onValue,
} from "firebase/database";

import { signOut } from "firebase/auth";

import {
  Button,
  Chip,
  Switch,
  TextField,
} from "@mui/material";

import {
  Add,
  Delete,
  EditOutlined,
  Logout,
  OpenInNew,
} from "@mui/icons-material";

const emptyForm = {
  title: "",
  category: "Frontend",
  description: "",
  image: "",
  technologies: "",
  demoUrl: "",
  githubUrl: "",
  year: new Date().getFullYear().toString(),
  featured: false,
};

export default function AdminProjects() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const projectsRef = ref(db, "projects");

    const unsubscribe = onValue(
      projectsRef,
      (snapshot) => {
        const data = snapshot.val();

        const list = data
          ? Object.entries(data).map(([id, project]) => ({
              id,
              ...project,
            }))
          : [];

        list.sort(
          (a, b) => (b.createdAt || 0) - (a.createdAt || 0)
        );

        setProjects(list);
      },
      (error) => {
        setMessage("Unable to load projects: " + error.message);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");

    try {
      const projectData = {
        title: form.title.trim(),
        category: form.category,
        description: form.description.trim(),
        image: form.image.trim(),

        technologies: form.technologies
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),

        demoUrl: form.demoUrl.trim(),
        githubUrl: form.githubUrl.trim(),
        year: form.year.trim(),
        featured: form.featured,
        updatedAt: Date.now(),
      };

      if (editingId) {
        await update(
          ref(db, `projects/${editingId}`),
          projectData
        );

        setMessage("Project updated successfully.");
      } else {
        const newProjectRef = push(ref(db, "projects"));

        await set(newProjectRef, {
          ...projectData,
          createdAt: Date.now(),
        });

        setMessage("Project added successfully.");
      }

      setForm(emptyForm);
      setEditingId(null);

    } catch (error) {
      console.error("Project save error:", error);
      setMessage("Could not save project: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (project) => {
    setEditingId(project.id);

    setForm({
      title: project.title || "",
      category: project.category || "Frontend",
      description: project.description || "",
      image: project.image || "",

      technologies: Array.isArray(project.technologies)
        ? project.technologies.join(", ")
        : "",

      demoUrl: project.demoUrl || "",
      githubUrl: project.githubUrl || "",
      year: project.year || "",
      featured: project.featured || false,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    try {
      await remove(ref(db, `projects/${id}`));

      setMessage("Project deleted successfully.");

      if (editingId === id) {
        setForm(emptyForm);
        setEditingId(null);
      }
    } catch (error) {
      console.error("Project delete error:", error);
      setMessage("Delete failed: " + error.message);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/admin/login", { replace: true });
  };

  const fieldStyle = {
    "& .MuiInputLabel-root": {
      color: "#B9D1E2",
    },

    "& .MuiInputLabel-root.Mui-focused": {
      color: "#00B8E8",
    },

    "& .MuiOutlinedInput-root": {
      color: "#fff",

      "& fieldset": {
        borderColor: "#294052",
      },

      "&:hover fieldset": {
        borderColor: "#00B8E8",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#00B8E8",
      },
    },

    "& .MuiSvgIcon-root": {
      color: "#00B8E8",
    },
  };

  return (
    <main className="min-h-screen bg-[#050505] px-5 py-8 text-white sm:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <header className="mb-10 flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-7">

          <div>
            <p className="text-xs font-bold tracking-[4px] text-[#00B8E8]">
              PORTFOLIO CONTROL
            </p>

            <h1 className="mt-3 text-3xl font-bold">
              Project <span className="text-[#00B8E8]">Manager.</span>
            </h1>

            <p className="mt-2 text-sm text-[#B9D1E2]">
              Manage the projects displayed on your public portfolio.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <Button
              onClick={() => navigate("/projects")}
              endIcon={<OpenInNew />}
              sx={{
                color: "#00B8E8",
                border: "1px solid #00B8E8",
                borderRadius: "9px",
                textTransform: "none",
              }}
            >
              View Website
            </Button>
            <NavLink
  to="/admin/contacts"
  className={({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 transition ${
      isActive
        ? "bg-cyan-400 text-[#07111A]"
        : "text-gray-300 hover:bg-white/5"
    }`
  }
>
  <Mail size={19} />
  <span>Contact Messages</span>
</NavLink>
            <Button
              onClick={handleLogout}
              startIcon={<Logout />}
              sx={{
                color: "#FF7777",
                border: "1px solid #FF7777",
                borderRadius: "9px",
                textTransform: "none",
              }}
            >
              Logout
            </Button>

          </div>
        </header>

        {/* STATS */}

        <section className="mb-10 grid gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-[#00B8E8]/20 bg-[#0A1723] p-6">
            <p className="text-sm text-[#B9D1E2]">
              Total Projects
            </p>

            <h2 className="mt-3 text-4xl font-bold text-[#00B8E8]">
              {projects.length}
            </h2>
          </div>

          <div className="rounded-xl border border-green-400/20 bg-[#0C2018] p-6">
            <p className="text-sm text-green-200">
              Featured Projects
            </p>

            <h2 className="mt-3 text-4xl font-bold text-green-400">
              {projects.filter((p) => p.featured).length}
            </h2>
          </div>

          <div className="rounded-xl border border-purple-400/20 bg-[#1A1227] p-6">
            <p className="text-sm text-purple-200">
              Categories
            </p>

            <h2 className="mt-3 text-4xl font-bold text-purple-300">
              {new Set(projects.map((p) => p.category)).size}
            </h2>
          </div>

        </section>

        {/* PROJECT FORM */}

        <section className="mb-12 rounded-2xl border border-white/10 bg-[#0A111B] p-6 sm:p-9">

          <div className="mb-8 flex items-center justify-between gap-4">

            <div>
              <p className="text-xs font-bold tracking-[3px] text-[#00B8E8]">
                {editingId ? "EDIT PROJECT" : "NEW PROJECT"}
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                {editingId ? "Update Project" : "Add a Project"}
              </h2>
            </div>

            {editingId && (
              <Button
                onClick={resetForm}
                sx={{ color: "#00B8E8" }}
              >
                Cancel Edit
              </Button>
            )}

          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-5 md:grid-cols-2"
          >

            <TextField
              label="Project Title"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              fullWidth
              sx={fieldStyle}
            />

            <TextField
              select
              label="Category"
              name="category"
              value={form.category}
              onChange={handleChange}
              fullWidth
              SelectProps={{ native: true }}
              sx={fieldStyle}
            >
              <option value="Frontend">Frontend</option>
              <option value="React">React</option>
              <option value="Full Stack">Full Stack</option>
              <option value="UI/UX">UI/UX</option>
              <option value="JavaScript">JavaScript</option>
              <option value="Other">Other</option>
            </TextField>

            <TextField
              label="Image URL"
              name="image"
              value={form.image}
              onChange={handleChange}
              required
              fullWidth
              placeholder="https://example.com/project.jpg"
              sx={fieldStyle}
            />

            <TextField
              label="Year"
              name="year"
              value={form.year}
              onChange={handleChange}
              fullWidth
              sx={fieldStyle}
            />

            <TextField
              label="Live Demo URL"
              name="demoUrl"
              value={form.demoUrl}
              onChange={handleChange}
              fullWidth
              sx={fieldStyle}
            />

            <TextField
              label="GitHub URL"
              name="githubUrl"
              value={form.githubUrl}
              onChange={handleChange}
              fullWidth
              sx={fieldStyle}
            />

            <TextField
              label="Technologies (comma separated)"
              name="technologies"
              value={form.technologies}
              onChange={handleChange}
              fullWidth
              placeholder="React, Tailwind CSS, Firebase"
              sx={fieldStyle}
            />

            <div className="flex items-center justify-between rounded-lg border border-white/10 px-4">
              <span className="text-sm text-white">
                Featured Project
              </span>

              <Switch
                checked={form.featured}
                onChange={(e) =>
                  setForm((previous) => ({
                    ...previous,
                    featured: e.target.checked,
                  }))
                }
                sx={{
                  "& .MuiSwitch-switchBase.Mui-checked": {
                    color: "#00B8E8",
                  },

                  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: "#00B8E8",
                  },
                }}
              />
            </div>

            <div className="md:col-span-2">
              <TextField
                label="Project Description"
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                multiline
                rows={4}
                fullWidth
                sx={fieldStyle}
              />
            </div>

            {form.image && (
              <div className="md:col-span-2">
                <p className="mb-3 text-sm text-[#00B8E8]">
                  Image Preview
                </p>

                <img
                  src={form.image}
                  alt="Project preview"
                  className="h-52 w-full rounded-xl border border-white/10 object-cover sm:w-96"
                />
              </div>
            )}

            <div className="flex flex-wrap gap-3 md:col-span-2">

              <Button
                type="submit"
                disabled={saving}
                variant="contained"
                startIcon={editingId ? <EditOutlined /> : <Add />}
                sx={{
                  px: 4,
                  py: 1.4,
                  borderRadius: "9px",
                  backgroundColor: "#00B8E8",
                  color: "#050505",
                  fontWeight: 700,
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#fff",
                  },
                }}
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Project"
                    : "Add Project"}
              </Button>

              <Button
                type="button"
                onClick={resetForm}
                sx={{
                  color: "#B9D1E2",
                  textTransform: "none",
                }}
              >
                Clear Form
              </Button>

            </div>

            {message && (
              <p className="md:col-span-2 rounded-lg bg-[#00B8E8]/10 p-3 text-sm text-[#00B8E8]">
                {message}
              </p>
            )}

          </form>
        </section>

        {/* PROJECT LIST */}

        <section>

          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              All <span className="text-[#00B8E8]">Projects</span>
            </h2>

            <span className="text-sm text-[#B9D1E2]">
              {projects.length} total
            </span>
          </div>

          {projects.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/20 py-16 text-center text-[#B9D1E2]">
              No projects added yet.
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">

              {projects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col gap-5 rounded-xl border border-white/10 bg-[#0A111B] p-5 sm:flex-row"
                >

                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-40 w-full rounded-lg object-cover sm:w-40"
                  />

                  <div className="min-w-0 flex-1">

                    <div className="flex flex-wrap items-center gap-2">

                      <Chip
                        label={project.category}
                        size="small"
                        sx={{
                          color: "#00B8E8",
                          backgroundColor: "#00B8E818",
                        }}
                      />

                      {project.featured && (
                        <Chip
                          label="Featured"
                          size="small"
                          sx={{
                            color: "#A3FF70",
                            backgroundColor: "#A3FF7018",
                          }}
                        />
                      )}

                    </div>

                    <h3 className="mt-3 break-words text-lg font-bold">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#B9D1E2]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex gap-3">

                      <Button
                        size="small"
                        startIcon={<EditOutlined />}
                        onClick={() => handleEdit(project)}
                        sx={{
                          color: "#00B8E8",
                          textTransform: "none",
                        }}
                      >
                        Edit
                      </Button>

                      <Button
                        size="small"
                        startIcon={<Delete />}
                        onClick={() => handleDelete(project.id)}
                        sx={{
                          color: "#FF7777",
                          textTransform: "none",
                        }}
                      >
                        Delete
                      </Button>

                    </div>
                  </div>
                </article>
              ))}

            </div>
          )}

        </section>

      </div>
    </main>
  );
}
