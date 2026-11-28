
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";

import {
  Box,
  Button,
  Chip,
  Paper,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

import {
  ArrowOutward,
  CodeRounded,
  TerminalRounded,
  LayersRounded,
  SmartToy,
  Security
} from "@mui/icons-material";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const pageRef = useRef(null);
  const [category, setCategory] = useState("All");

  const skills = [
    {
      name: "HTML5",
      category: "Frontend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      color: "#E44D26",
      background: "#FFF0E9",
    },
    {
      name: "CSS3",
      category: "Frontend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      color: "#1572B6",
      background: "#E9F5FF",
    },
    {
      name: "JavaScript",
      category: "Frontend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      color: "#B18B00",
      background: "#FFF8D6",
    },
    {
      name: "React",
      category: "Frontend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      color: "#149ECA",
      background: "#E5F9FF",
    },
    {
      name: "Tailwind CSS",
      category: "Frontend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      color: "#0891B2",
      background: "#E3FAFF",
    },
    {
      name: "Bootstrap",
      category: "Frontend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
      color: "#7952B3",
      background: "#F2EAFE",
    },
    {
      name: "Firebase",
      category: "Backend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
      color: "#D97706",
      background: "#FFF3D9",
    },
    {
      name: "Node.js",
      category: "Backend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      color: "#43853D",
      background: "#E9F8E7",
    },
    {
      name: "Express.js",
      category: "Backend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      color: "#FFFFFF",
      background: "#242424",
    },
    {
      name: "MongoDB",
      category: "Backend",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      color: "#13AA52",
      background: "#E6F8ED",
    },
    {
      name: "Git",
      category: "Tools",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      color: "#F05032",
      background: "#FFF0EB",
    },
    {
      name: "GitHub",
      category: "Tools",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      color: "#FFFFFF",
      background: "#242424",
    },
    {
      name: "VS Code",
      category: "Tools",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      color: "#007ACC",
      background: "#E7F5FF",
    },
    {
      name: "Vite",
      category: "Tools",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
      color: "#8B5CF6",
      background: "#F0EAFE",
    },
    {
      name: "npm",
      category: "Tools",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
      color: "#CB3837",
      background: "#FFE9E9",
    },
    {
      name: "Postman",
      category: "Tools",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
      color: "#F76935",
      background: "#FFF0E8",
    },
  ];

  const categories = ["All", "Frontend", "Backend", "Tools"];

  const filteredSkills =
    category === "All"
      ? skills
      : skills.filter((skill) => skill.category === category);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      // Hero animation
      gsap.from(".skills-heading > *", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.13,
        ease: "power3.out",
      });

      gsap.from(".skills-intro-panel", {
        x: 45,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      // Scroll animations
      gsap.utils.toArray(".skills-section-reveal").forEach((section) => {
        gsap.from(section, {
          y: 45,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const tiles = gsap.utils.toArray(".skill-tile");

    gsap.fromTo(
      tiles,
      {
        opacity: 0,
        y: 24,
        scale: 0.97,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.045,
        ease: "power2.out",
      }
    );
  }, [category]);

  return (
    <>
      <Navbar />

      <main
        ref={pageRef}
        className="overflow-hidden bg-[#050505] text-white"
      >

        {/* INTRO */}

        <section className="relative px-5 pb-20 pt-24 sm:px-8 lg:px-16 lg:pb-28 lg:pt-32">

          <div className="absolute right-0 top-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[130px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">

            <div className="skills-heading">

              <div className="mb-7 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#00B8E8]" />
                <Typography
                  variant="overline"
                  className="!font-bold !tracking-[4px] !text-[#00B8E8]"
                >
                  TECHNICAL PROFILE
                </Typography>
              </div>

              <Typography
                component="h1"
                className="!text-5xl !font-bold !leading-[1.12] !tracking-tight sm:!text-6xl lg:!text-7xl"
              >
                Tools I use.
                <span className="block !text-[#00B8E8]">
                  Things I build.
                </span>
              </Typography>

              <p className="mt-8 max-w-xl text-base leading-8 text-[#C4D4E4] sm:text-lg">
                A collection of technologies I have worked with while
                learning web development and building practical projects.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Button
                  component={NavLink}
                  to="/projects"
                  variant="contained"
                  endIcon={<ArrowOutward />}
                  sx={{
                    backgroundColor: "#00B8E8",
                    color: "#050505",
                    borderRadius: "50px",
                    padding: "12px 25px",
                    fontWeight: 700,
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#FFFFFF",
                    },
                  }}
                >
                  View My Projects
                </Button>

                <Button
                  component="a"
                  href="#technology-list"
                  variant="outlined"
                  sx={{
                    color: "#FFFFFF",
                    borderColor: "#00B8E8",
                    borderRadius: "50px",
                    padding: "12px 25px",
                    textTransform: "none",
                    "&:hover": {
                      borderColor: "#FFFFFF",
                      backgroundColor: "#00B8E8",
                      color: "#050505",
                    },
                  }}
                >
                  Explore Stack
                </Button>
              </div>

            </div>

            {/* RIGHT INTRO PANEL */}

            <Paper
              elevation={0}
              className="skills-intro-panel !rounded-2xl !border !border-[#01A0E9] !bg-[#01A0E9] !p-7 sm:!p-2"
            >
              <div className="flex items-center justify-between">
             

              
            
              </div>


               <img src="../src/assets/amvs.png" alt="About Me" 
               />

             

           
            </Paper>

          </div>
        </section>

        {/* QUICK TECH STRIP */}

        <section className="border-y border-white/10 bg-[#01A0E9] py-7">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-5 px-5 sm:px-8">

            {["HTML", "CSS", "JavaScript", "React", "Firebase", "Git"].map(
              (name) => (
                <span
                  key={name}
                  className="text-md font-bold tracking-wide text-[black] transition hover:text-[black] font-bold "
                >
                  {name}
                </span>
              )
            )}

          </div>
        </section>

        {/* TECHNOLOGY DIRECTORY */}

        <section
          id="technology-list"
          className="px-5 py-24 sm:px-8 lg:px-16 lg:py-32"
        >
          <div className="mx-auto max-w-7xl">

            <div className="skills-section-reveal mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

              <div>
                <div className="mb-4 flex items-center gap-3">
                  <LayersRounded className="!text-[#00B8E8]" />
                  <p className="text-xs font-bold tracking-[4px] text-[#00B8E8]">
                    MY TOOLKIT
                  </p>
                </div>

                <h2 className="text-3xl font-bold sm:text-5xl">
                  Technologies & Tools
                </h2>

                <p className="mt-4 max-w-xl leading-7 text-[#AFC4D8]">
                  The languages, frameworks and tools I use in my development
                  workflow.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-[#00B8E8]">
                  {filteredSkills.length}
                </span>
                <span className="text-xs leading-5 text-[#B9DDF5]">
                  TECHNOLOGIES
                  <br />
                  DISPLAYED
                </span>
              </div>

            </div>

            {/* MUI FILTER TABS */}

            <Box
              className="skills-section-reveal mb-10 overflow-x-auto"
              sx={{
                borderBottom: "1px solid rgba(255,255,255,0.13)",
              }}
            >
              <Tabs
                value={category}
                onChange={(event, newValue) => setCategory(newValue)}
                variant="scrollable"
                scrollButtons="auto"
                allowScrollButtonsMobile
                sx={{
                  minHeight: 52,
                  "& .MuiTabs-indicator": {
                    backgroundColor: "#00B8E8",
                    height: 3,
                  },
                  "& .MuiTab-root": {
                    color: "#AFC4D8",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "14px",
                    minHeight: 52,
                    minWidth: 95,
                  },
                  "& .Mui-selected": {
                    color: "#00B8E8 !important",
                  },
                  "& .MuiTabs-scrollButtons": {
                    color: "#00B8E8",
                  },
                }}
              >
                {categories.map((item) => (
                  <Tab key={item} label={item} value={item} />
                ))}
              </Tabs>
            </Box>

            {/* LOGO GRID */}

            {/* make animation hover smoth  */}
   
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">

              {filteredSkills.map((skill) => (
                <Paper
                  elevation={0}
                  key={skill.name}
                  className="skill-tile group relative !rounded-xl !border !border-white/10 !bg-[#01A0E9] !p-5 sm:!p-7 translate-y-0 transform-gpu transition-[transform,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:will-change-transform hover:!-translate-y-1.5 hover:!border-[#00B8E8]/70 hover:!bg-[#101D2B] hover:shadow-[0_14px_30px_-10px_rgba(0,184,232,0.22)]"
                >
                  <div className="flex items-start justify-between">

                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-xl p-3 transition duration-300 group-hover:rotate-3 group-hover:scale-110"
                      style={{ backgroundColor: "#ffffff" }}
                    >
                      <img
                        src={skill.logo}
                        alt={`${skill.name} logo`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: "#000000" }}
                    />
                  </div>

                  <Typography
                    component="h3"
                    className="!mt-7 !text-lg !font-bold !text-white"
                  >
                    {skill.name}
                  </Typography>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <Chip
                      label={skill.category}
                      size="small"
                      sx={{
                        height: 24,
                        color: "#000",
                        backgroundColor: "white",
                        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.84)",
                        fontSize: "10px",
                        fontWeight: 700,
                      }}
                    />

                    <ArrowOutward
                      className="!text-[#000] transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      fontSize="small"
                    />
                  </div>
                </Paper>
              ))}

            </div>

          </div>
        </section>

        {/* FRONTEND HIGHLIGHT */}

        <section className="skills-section-reveal border-y border-white/10 bg-[#01A0E9] px-5 py-20 sm:px-8 lg:px-16">

          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

            <div>
              <div className="mb-5 flex items-center gap-3">
                <CodeRounded className="!text-[#000]" />
                <span className="text-xs font-bold tracking-[4px] text-[#000]">
                  MAIN FOCUS
                </span>
              </div>

              <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
                Building for the
                <span className="text-[#000]"> web.</span>
              </h2>

              <p className="mt-6 max-w-xl leading-8 text-[#000]">
                My current focus is frontend development: writing JavaScript,
                building React interfaces and creating responsive layouts
                with Tailwind CSS.
              </p>

              <Button
                component={NavLink}
                to="/projects"
                endIcon={<ArrowOutward />}
                sx={{
                  mt: 4,
                  color: "#ffffff",
                  backgroundColor: "#000",
                  
                  borderRadius: "50px",
                  px: 3,
                  py: 1.2,
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#ffffff",
                    color: "#000000",
                  },
                }}
              >
                See What I Have Built
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3">

              <div className="rounded-xl bg-[black] p-6 text-white sm:p-8">
                <p className="text-xs font-bold tracking-widest">
                  STRUCTURE
                </p>
                <h3 className="mt-5 text-2xl font-bold">HTML5</h3>
                <p className="mt-2 text-sm text-white">
                  Web foundations
                </p>
              </div>

              <div className="rounded-xl bg-[black] p-6 text-white sm:p-8">
                <p className="text-xs font-bold tracking-widest">
                  STYLING
                </p>
                <h3 className="mt-5 text-2xl font-bold">CSS3</h3>
                <p className="mt-2 text-sm text-white">
                  Layout and design
                </p>
              </div>

              <div className="rounded-xl bg-[black] p-6 text-white sm:p-8">
                <p className="text-xs font-bold tracking-widest">
                  INTERACTION
                </p>
                <h3 className="mt-5 text-2xl font-bold">JavaScript</h3>
                <p className="mt-2 text-sm text-white">
                  Logic and behavior
                </p>
              </div>

              <div className="rounded-xl bg-[#000] p-6 text-white sm:p-8">
                <p className="text-xs font-bold tracking-widest">
                  FRAMEWORK
                </p>
                <h3 className="mt-5 text-2xl font-bold">React</h3>
                <p className="mt-2 text-sm text-white">
                  Component-based UI
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* LEARNING INTERESTS */}

        <section className="skills-section-reveal px-5 py-24 sm:px-8 lg:px-16">

          <div className="mx-auto max-w-7xl">

            <p className="mb-4 text-xs font-bold tracking-[4px] text-[#00B8E8]">
              WHAT'S NEXT
            </p>

            <h2 className="text-3xl font-bold sm:text-5xl">
              Areas I'm exploring.
            </h2>

            <div className="mt-10 grid gap-4 md:grid-cols-2">

              <Paper
                elevation={0}
                className="!rounded-xl !border !border-purple-400/30 !bg-[#01A0E9] !p-7 sm:!p-9"
              >
                <span className="text-3xl text-black"> <SmartToy fontSize="large" /> </span>

                <h3 className="mt-6 text-2xl font-bold text-black">
                  Artificial Intelligence
                </h3>

                <p className="mt-4 leading-7 text-black">
                  Exploring AI concepts and how intelligent tools can be
                  applied to useful applications.
                </p>

                <Chip
                  label="INTEREST"
                  size="small"
                  sx={{
                    mt: 4,
                    padding:"15px",
                    fontWeight:"bold",
                    color: "#ffffff",
                    backgroundColor: "#000000",
                  }}
                />
              </Paper>

              <Paper
                elevation={0}
                className="!rounded-xl !border !border-green-400/30 !bg-[#01A0E9] !p-7 sm:!p-9"
              >
                <span className="text-3xl text-black"><Security color="black" fontSize="large"/></span>

                <h3 className="mt-6 text-2xl font-bold text-black">
                  Cybersecurity
                </h3>

                <p className="mt-4 leading-7 text-black">
                  Interested in understanding web security, safe coding
                  practices and how applications can be protected.
                </p>

                <Chip
                  label="INTEREST"
                  size="small"
                  sx={{
                    mt: 4,
                    padding:"15px",
                    color: "#ffffff",
                    fontWeight:"bold",
                    backgroundColor: "#000000",
                  }}
                />
              </Paper>

            </div>
          </div>
        </section>

        {/* CONTACT CTA */}

        <section className="skills-section-reveal px-5 pb-24 sm:px-8 lg:px-16">

          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-2xl bg-[#00B8E8] p-8 text-black sm:p-12 lg:flex-row lg:items-center">

            <div>
              <p className="text-xs font-bold tracking-[4px]">
                LET'S CONNECT
              </p>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Have a project in mind?
              </h2>

              <p className="mt-3 max-w-xl leading-7 text-black/70">
                Let's talk about your idea and explore what we can build.
              </p>
            </div>

            <Button
              component={NavLink}
              to="/contact"
              variant="contained"
              endIcon={<ArrowOutward />}
              sx={{
                backgroundColor: "#050505",
                color: "#FFFFFF",
                borderRadius: "50px",
                px: 4,
                py: 1.7,
                fontWeight: 700,
                textTransform: "none",
                whiteSpace: "nowrap",
                "&:hover": {
                  backgroundColor: "#FFFFFF",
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
