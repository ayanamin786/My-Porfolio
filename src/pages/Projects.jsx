
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { onValue, ref } from "firebase/database";
import { db } from "../firebase";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  NorthEast,
  GitHub,
  OpenInNew,
  FolderOpen,
} from "@mui/icons-material";

import {
  Button,
  Chip,
} from "@mui/material";



import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const pageRef = useRef(null);

  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  // Firebase Projects
  useEffect(() => {
    const projectsRef = ref(db, "projects");

    const unsubscribe = onValue(
      projectsRef,
      (snapshot) => {
        const data = snapshot.val();

        const projectList = data
          ? Object.entries(data).map(([id, project]) => ({
              id,
              ...project,
            }))
          : [];

        projectList.sort(
          (a, b) => (b.createdAt || 0) - (a.createdAt || 0)
        );

        setProjects(projectList);
        setLoading(false);
      },
      (error) => {
        console.error("Firebase Projects Error:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Categories
  const categories = [
    "All",
    ...new Set(
      projects
        .map((project) => project.category)
        .filter(Boolean)
    ),
  ];

  // Filter Projects
  const filteredProjects =
    category === "All"
      ? projects
      : projects.filter(
          (project) => project.category === category
        );

  // Heading Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".projects-heading > *", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Project Cards Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".project-grid",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, [filteredProjects.length, category]);

  return (
    <>
      <Navbar />

      <main
        ref={pageRef}
        className="min-h-screen overflow-hidden bg-[#050505] text-white"
      >

        {/* Hero Section */}
        <section className="relative px-5 pb-20 pt-24 sm:px-8 lg:px-16 lg:pt-32">

          <div className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-[#00B8E8]/10 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl">

            <div className="projects-heading max-w-3xl">

              <p className="mb-6 text-xs font-bold tracking-[5px] text-[#00B8E8]">
                SELECTED WORK
              </p>

              <h1 className="text-5xl font-bold leading-tight sm:text-7xl">
                Things I've
                <span className="block text-[#00B8E8]">
                  built.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-[white] sm:text-lg">
                A collection of projects, experiments and ideas brought to life
                through code, design and continuous learning.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">

                <span className="flex items-center gap-2 text-sm text-[#01A0E9]">
                  <span className="h-2 w-2 rounded-full bg-[#01A0E9]" />
                  {projects.length} Projects
                </span>

                <span className="h-4 w-px bg-white/20" />

                <span className="text-sm text-[#B9D1E2]">
                  Updated automatically
                </span>

              </div>

            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-y border-white/10 bg-[#01A0E9] px-5 py-6 sm:px-8 lg:px-16">

          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">

            <div className="flex flex-wrap gap-2">

              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-5 py-2 text-sm transition ${
                    category === item
                      ? "border-[#00B8E8] bg-[black] font-semibold text-white"
                      : "border-[black] text-[black] hover:border-[white] hover:text-[white]"
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>

            <div className="flex items-center gap-2 text-sm text-[black]">
              <FolderOpen sx={{ color: "#000000" }} />
              {filteredProjects.length} results
            </div>

          </div>
        </section>

        {/* Projects Grid */}
        <section className="px-5 py-20 sm:px-8 lg:px-16 lg:py-28">

          <div className="project-grid mx-auto grid max-w-7xl gap-8 md:grid-cols-2">

            {loading ? (

              <p className="col-span-full py-20 text-center text-[#01A0E9]">
                Loading projects...
              </p>

            ) : filteredProjects.length === 0 ? (

              <div className="col-span-full py-24 text-center">

                <FolderOpen
                  sx={{ fontSize: 55, color: "#00B8E8" }}
                />

                <h2 className="mt-5 text-2xl font-bold">
                  No projects found
                </h2>

                <p className="mt-3 text-[#AFC4D8]">
                  Projects added through the admin panel will appear here.
                </p>

              </div>

            ) : (

              filteredProjects.map((project, index) => (

                <article
                  key={project.id}
                  className="project-card group overflow-hidden rounded-2xl  bg-[#01A0E9] transition duration-300 hover:-translate-y-2 hover:border-[#00B8E8]/60"
                >

                  {/* Project Image */}
                  <div className="relative h-64 overflow-hidden bg-[#101D2B] sm:h-80">

                    <img
                      src={project.image}
                      alt={project.title || "Project preview"}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    <span className="absolute left-5 top-5 rounded-full bg-black/70 px-4 py-2 text-xs font-semibold text-[#00B8E8] backdrop-blur">
                      PROJECT / {String(index + 1).padStart(2, "0")}
                    </span>

                    {project.featured && (
                      <span className="absolute right-5 top-5 rounded-full bg-[#A3FF70] px-4 py-2 text-xs font-bold text-black">
                        FEATURED
                      </span>
                    )}

                  </div>

                  {/* Project Details */}
                  <div className="p-6 sm:p-8">

                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                      <Chip
                        label={project.category || "Project"}
                        size="small"
                        sx={{
                          color: "#ffffff",
                          backgroundColor: "#000000",
                          fontWeight: 700,
                        }}
                      />

                      {project.year && (
                        <span className="text-s text-[black] font-bold ">
                          {project.year}
                        </span>
                      )}

                    </div>

                    <h2 className="text-2xl text-black font-bold ts-2px 2px 2px grey transition duration-300 group">
                      {project.title}
                    </h2>

                    <p className="mt-4 min-h-20  font-bold leading-7 text-[black]">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-6 flex flex-wrap gap-2">

                      {(project.technologies || []).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[white] px-3 py-1.5 text-xs text-[#000] font-bold"
                        >
                          {tech}
                        </span>
                      ))}

                    </div>

                    {/* Project Links */}
                    <div className="mt-8 flex flex-wrap gap-5 border-t border-white/10 pt-6">

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-semibold text-[#000] transition hover:text-white"
                        >
                          Live Preview
                          <OpenInNew fontSize="small" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-semibold text-black transition hover:text-[#white]"
                        >
                          Source Code
                          <GitHub fontSize="small" />
                        </a>
                      )}

                    </div>

                  </div>
                </article>

              ))

            )}

          </div>
        </section>

        {/* Contact CTA */}
        <section className="px-5 pb-24 sm:px-8 lg:px-16">

          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-2xl bg-[#00B8E8] p-8 text-black sm:p-12 md:flex-row md:items-center">

            <div>

              <h2 className="text-3xl font-bold">
                Have an idea?
              </h2>

              <p className="mt-3 text-black/70">
                Let's build something useful together.
              </p>

            </div>

            <Button
              component={NavLink}
              to="/contact"
              endIcon={<NorthEast />}
              sx={{
                backgroundColor: "#050505",
                color: "#fff",
                px: 4,
                py: 1.5,
                borderRadius: "50px",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#fff",
                  color: "#050505",
                },
              }}
            >
              Contact Me
            </Button>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
