
import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Avatar,
  Divider,
  Paper
} from "@mui/material";

import {
  ArrowOutward,
  Code,
  Devices,
  AutoAwesome,
  Storage,
  Web,
  DesignServices,
  Speed,
  CheckCircle,
} from "@mui/icons-material";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

gsap.registerPlugin(ScrollTrigger);

const technologies = [
  {
    name: "HTML5",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "JavaScript",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "React",
    image: "https://play-lh.googleusercontent.com/S6pd7lAWWjkEEEDAJkuCjVhH9Xm-IXgw2-SNWjXcjbqnwFYzRWjq1pqRsqgh_vkpB6wpkG3GSuZbWFV3UdJ04w=s0-br30",
  },
  {
    name: "Tailwind CSS",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "Bootstrap",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  },
  {
    name: "Firebase",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
  },
  {
    name: "Git",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    name: "GitHub",
    image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
];

const services = [
  {
    number: "01",
    title: "Website Development",
    subtitle: "Websites built around your business.",
    description:
      "Responsive websites with clear layouts, useful interactions and a consistent experience across different screen sizes.",
    icon: <Web fontSize="large" />,
    color: "bg-[#01a0e9f8]",
    textColor: "text-black",
    image:
      "https://assets-v2.lottiefiles.com/a/324888b0-1187-11ee-8316-97f287a1f5af/zi1Xj7TekV.gif",
    imageAlt: "Real workspace with website analytics on a computer",
    tags: ["HTML" , "CSS", "JavaScript", "React"],
  },
  {
    number: "02",
    title: "Frontend Development",
    subtitle: "Interactive interfaces that work.",
    description:
      "Building reusable React interfaces, navigation, interactive sections and responsive layouts with modern frontend tools.",
    icon: <Code fontSize="large" />,
    color: "bg-[#01a0e9f8]",
    textColor: "text-black",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Photograph of a developer working at a computer",
    tags: ["React", "JavaScript", "Tailwind CSS"],
      
  },
  {
    number: "03",
    title: "Responsive Design",
    subtitle: "A consistent experience on every screen.",
    description:
      "Layouts designed to adapt to phones, tablets and desktops without losing readability or usability.",
    icon: <Devices fontSize="large" />,
    color: "bg-[#01a0e9f8]",
    textColor: "text-black",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Photograph of people working with digital devices",
    tags: ["Tailwind CSS", "Bootstrap", "CSS"],
  },
  {
    number: "04",
    title: "Firebase Integration",
    subtitle: "Connecting interfaces with data.",
    description:
      "Adding practical application features using Firebase Authentication and Realtime Database.",
    icon: <Storage fontSize="large" />,
    color: "bg-[#01a0e9f8]",
    textColor: "text-black",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Photograph of real server infrastructure",
    tags: ["Firebase", "Authentication", "Realtime Database"],
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the project, its purpose and what it needs to achieve.",
    color: "bg-[#01a0e9f8]",
    icon: <AutoAwesome />,
  },
  {
    number: "02",
    title: "Plan",
    description: "Organize the structure, content and visual direction.",
    color: "bg-[#01a0e9f8]",
    icon: <DesignServices />,
  },
  {
    number: "03",
    title: "Develop",
    description: "Build the interface and add the required functionality.",
    color: "bg-[#01a0e9f8]",
    icon: <Code />,
  },
  {
    number: "04",
    title: "Improve",
    description: "Review the result, test responsiveness and refine details.",
    color: "bg-[#01a0e9f8]",
    icon: <Speed />,
  },
];

export default function Services() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      gsap.from(".hero-label", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
      });

      gsap.from(".hero-title span", {
        y: 75,
        opacity: 0,
        duration: 1,
        stagger: 0.13,
        ease: "power4.out",
      });

      gsap.from(".hero-description, .hero-actions", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        delay: 0.4,
        ease: "power3.out",
      });

      gsap.from(".hero-photo", {
        scale: 1.12,
        opacity: 0,
        duration: 1.3,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.utils.toArray(".service-section").forEach((section) => {
        const photo = section.querySelector(".service-photo");
        const content = section.querySelector(".service-copy");

        gsap.from(photo, {
          y: 70,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
          },
        });

        gsap.from(content, {
          x: section.classList.contains("service-reverse") ? 50 : -50,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
          },
        });
      });

      gsap.from(".tech-item", {
        y: 25,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".technology-section",
          start: "top 85%",
        },
      });

      gsap.from(".process-card", {
        y: 45,
        opacity: 0,
        stagger: 0.13,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".process-section",
          start: "top 80%",
        },
      });

      gsap.from(".contact-banner", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-section",
          start: "top 85%",
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Navbar />

      <Box ref={pageRef} className="services-content overflow-hidden bg-[#FFFDF8] text-[#171717]">

        {/* HERO */}

        <Box className="services-hero relative overflow-hidden bg-[black] px-5 pb-20 pt-20 sm:px-10 lg:px-20 lg:pb-28 lg:pt-28">

          <Container maxWidth="xl">
            <Box className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">

              <Box>
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  className="hero-label mb-7"
                >
                  <Box className="h-2.5 w-2.5 rounded-full bg-[#01a0e9f8]" />
                  <Typography className="!text-xs !font-bold !tracking-[3px] !text-[#01a0e9f8]">
                    SERVICES & CAPABILITIES
                  </Typography>
                </Stack>

                <Typography
                  component="h1"
                  className="hero-title !text-5xl !font-black !leading-[1.08] !tracking-[-2px] sm:!text-7xl lg:!text-[82px]"
                >
                  <span className="block text-white ">Good ideas.</span>
                  <span className="block text-[#01a0e9f8]">Better websites.</span>
                </Typography>

                <Typography className="hero-description !mt-7 !max-w-xl !text-base !leading-8 !text-[white] sm:!text-lg">
                  I work on website development, frontend interfaces and
                  responsive experiences. Here is what I can bring to a project.
                </Typography>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  className="hero-actions !mt-9"
                >
                  <Button
                    component={NavLink}
                    to="/contact"
                    variant="contained"
                    endIcon={<ArrowOutward />}
                    className="!rounded-full !bg-[##01a0e9f8] text-black !px-7 !py-3.5 !font-bold !normal-case !text-black hover:!bg-[#01a0e9f4]"
                  >
                    Discuss a Project
                  </Button>

                  <Button
                    href="#services-list"
                    variant="outlined"
                    className="!rounded-full !border-[#01a0e9f8] !px-7 !py-3.5 !font-bold !normal-case !text-[white] hover:!border-black hover:!bg-[#01a0e9f8] hover:!text-black"
                  >
                    Explore Services
                  </Button>
                </Stack>
              </Box>

              <Box className="relative mx-auto w-full max-w-xl">
                <Box className="hero-photo relative overflow-hidden rounded-[30px] border-[8px] border-white shadow-xl">
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85"
                    alt="Real creative team collaborating around a desk"
                    className="h-[330px] w-full object-cover sm:h-[440px]"
                  />
                </Box>

                <Paper
                  elevation={5}
                  className="!absolute -bottom-7 -left-3 !rounded-2xl !bg-[#01a0e9f8] !p-4 sm:-left-9"
                >
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Avatar className="!bg-[white] !text-black">
                      <AutoAwesome />
                    </Avatar>
                    <Box>
                      <Typography className="!text-sm !font-bold">
                        Built with curiosity
                      </Typography>
                      <Typography className="!text-xs !text-black">
                        Always learning
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>

                <Box className="absolute -right-3 -top-5 rotate-6 rounded-xl bg-[#01a0e9f8] px-5 py-3 text-black shadow-lg sm:-right-6">
                  <Typography className="!text-sm !font-black">
                    LET'S CREATE
                  </Typography>
                </Box>
              </Box>

            </Box>
          </Container>
        </Box>

        {/* TECHNOLOGY LOGOS */}

        <Box className="technology-section bg-black px-5 py-16 sm:px-10 lg:px-20">

          <Container maxWidth="xl">

            <Typography style={{color:"#01a0e9f8"}} className="!mb-10 !text-center !text-xs !font-bold !tracking-[3px] !text-[##01a0e9f8]">
              TOOLS I WORK WITH
            </Typography>

            <Box className="grid grid-cols-3 gap-7 sm:grid-cols-5 lg:grid-cols-9">
              {technologies.map((tech) => (
                <Box
                  key={tech.name}
                  className="tech-item flex flex-col items-center gap-3"
                >
                  <Box className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F7F7F2] transition duration-300 hover:-translate-y-2 hover:bg-[#D9F99D]">
                    <Box
                      component="img"
                      src={tech.image}
                      alt={tech.name}
                      className="h-9 w-9 object-contain"
                      loading="lazy"
                    />
                  </Box>

                  <Typography className="!text-center !text-xs !font-semibold !text-[#01a0e9f8]">
                    {tech.name}
                  </Typography>
                </Box>
              ))}
            </Box>

          </Container>
        </Box>

        {/* SERVICES HEADING */}

        <Box
          id="services-list"
          className="bg-[#000] px-5 py-20 sm:px-10 lg:px-20 lg:py-28"
        >
          <Container maxWidth="xl">

            <Box className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">

              <Box>
                <Chip
                  label="WHAT I DO"
                  className="!mb-5 !bg-[#01a0e9f8] !font-bold !text-[black]"
                />

                <Typography
                  component="h2"
                  className="!text-4xl !font-black !tracking-tight sm:!text-6xl text-white"
                >
                  A few things
                  <br />
                  <span className="text-[#01a0e9f8]">I can help with.</span>
                </Typography>
              </Box>

              <Typography className="!max-w-md !leading-8 !text-[#01a0e9f8]">
                Practical development skills, thoughtful design decisions
                and a focus on making websites work well.
              </Typography>

            </Box>

            <Stack spacing={12}>

              {services.map((service, index) => (
                <Box
                  key={service.number}
                  className={`service-section grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                    index % 2 !== 0 ? "service-reverse" : ""
                  }`}
                >

                  <Box className={index % 2 !== 0 ? "lg:order-2" : ""}>
                    <Box className="service-photo relative overflow-hidden rounded-[26px]">
                      <Box
                        component="img"
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="h-[300px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[430px]"
                      />

                      <Box className={`absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl ${service.color} ${service.textColor}`}>
                        {service.icon}
                      </Box>

                      <Box className="absolute bottom-5 left-5 rounded-full bg-white px-5 py-2">
                        <Typography className="!text-xs !font-bold">
                          SERVICE {service.number}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Box className={`service-copy ${index % 2 !== 0 ? "lg:order-1" : ""}`}>

                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Typography className="!text-sm !font-black !text-[#0284C7]">
                        {service.number}
                      </Typography>

                      <Divider className="!w-12 !border-[#0284C7]" />

                      <Typography className="!text-xs !font-bold !tracking-[2px] !text-[#01a0e9f8]">
                        {service.title.toUpperCase()}
                      </Typography>
                    </Stack>

                    <Typography
                      component="h3"
                      className="!mt-6 !text-3xl !font-black !leading-tight sm:!text-5xl text-[#fff]"
                    >
                      {service.title}
                    </Typography>

                    <Typography className="!mt-4 !text-lg !font-semibold !text-[#01a0e9f8]">
                      {service.subtitle}
                    </Typography>

                    <Typography className="!mt-5 !max-w-xl !leading-8 !text-[#01a0e9f8]">
                      {service.description}
                    </Typography>

                    <Stack
                      direction="row"
                      flexWrap="wrap"
                      useFlexGap
                      spacing={1}
                      className="!mt-7"
                    >
                      {service.tags.map((tag) => (
                        <Chip 
                          key={tag}
                          label={tag}
                          size="small"
                          className="!border !border-[#D4D4D4] !bg-white !font-semibold  !text-black hover:!bg-[#0284C7] hover:!text-white "
                          variant="outlined"
                         
                        />
                        
                      ))}
                    </Stack>

                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}   
                      className="!mt-8"
                    >
                      <CheckCircle className="!text-[#01a0e9f8]" />
                      <Typography className="!text-sm !font-semibold !text-[#01a0e9f8]">
                        Practical, project-focused work
                      </Typography>
                    </Stack>

                  </Box>
                </Box>
              ))}

            </Stack>
          </Container>
        </Box>

        {/* PROCESS */}

        <Box className="process-section bg-[black] px-5 py-20 sm:px-10 lg:px-20 lg:py-28">

          <Container maxWidth="xl">

            <Box className="mb-14">
              <Chip
                label="HOW I WORK"
                className="!mb-5 !bg-[#01a0e9f8] !font-bold !text-[#000]"
              />

              <Typography
                component="h2"
                className="!text-4xl !font-black !text-[white] sm:!text-6xl"
              >
                From idea to
                <br />
                <span className="text-[#01a0e9f8]">working website.</span>
              </Typography>
            </Box>

            <Box className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {process.map((step) => (
                <Card
                  key={step.number}
                  elevation={0}
                  className="process-card !rounded-3xl !bg-[#01a0e9f8] !p-3 transition duration-300 hover:-translate-y-2 hover:!shadow-xl"
                >
                  <CardContent className="!p-5">

                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Avatar className={` bg-black !text-[#000]`}>
                        {step.icon}
                      </Avatar>
                      <br />
                      <Typography className=" !text-sm !font-black !text-[black]">
                        {step.number}
                      </Typography>
                    </Stack>

                    <Typography className="!mt-8 !text-2xl !font-black text-black ">
                      {step.title}
                    </Typography>

                    <Typography className="!mt-4 !min-h-20 !leading-7 !text-[#000]">
                      {step.description}
                    </Typography>

                  </CardContent>
                </Card>
              ))}

            </Box>
          </Container>
        </Box>

        {/* FINAL CTA */}

        <Box className="contact-section bg-[black] px-5 py-20 sm:px-10 lg:px-20 lg:py-28">

          <Container maxWidth="xl">

            <Box className="contact-banner overflow-hidden rounded-[30px] bg-[#01a0e9f8] px-7 py-16 sm:px-14 lg:px-20">

              <Box className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">

                <Box>
                  <Chip
                    label="HAVE A PROJECT?"
                    className="!mb-6 !bg-white !font-bold !text-[black]"
                  />

                  <Typography
                    component="h2"
                    className="!max-w-3xl !text-4xl !font-black !leading-tight !text-[#000] sm:!text-6xl"
                  >
                    Have an idea?
                    <br />
                    Let's talk about it.
                  </Typography>

                  <Typography className="!mt-6 !max-w-xl !leading-8 !text-[#000]">
                    Tell me what you are planning. We can discuss the idea,
                    the requirements and the next steps.
                  </Typography>
                </Box>

                <Button
                  component={NavLink}
                  to="/contact"
                  variant="contained"
                  endIcon={<ArrowOutward />}
                  className="!w-fit !rounded-full !bg-[#fff] !px-8 !py-4 !font-bold !normal-case !text-black hover:!bg-[#000] hover:!text-white"
                >
                  Contact Me
                </Button>

              </Box>
            </Box>
          </Container>
        </Box>

      </Box>

      <Footer />
    </>
  );
}
