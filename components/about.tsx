"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3 text-justify">
        After graduating with a degree in Engineering, I have 4 years of experience as a Senior Software Engineer at HCLTech, contributing to innovative and impactful projects. I am proficient in both front-end and back-end technologies and specialize in developing user-centric applications while optimizing performance. My technical expertise includes HTML, CSS, JavaScript, jQuery, React, .NET Core, and Microsoft SQL Server.
        I am passionate about leveraging technology to solve real-world problems and enjoy collaborating with cross-functional teams to deliver high-quality solutions. I am always eager to learn new technologies, enhance my skills, and explore new opportunities in the tech industry. I look forward to connecting with professionals and contributing to innovative projects.
      </p>
    </motion.section>
  );
}
