import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { projects } from "../data/projects";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Code2,
  Star,
  ChevronRight,
  Layers,
  Layout,
  Globe,
  Package,
  Cpu,
  Code,
} from "lucide-react";
import Swal from "sweetalert2";
import { motion } from "framer-motion";

const TECH_ICONS = {
  React: Globe,
  Tailwind: Layout,
  Express: Cpu,
  Python: Code,
  Javascript: Code,
  HTML: Code,
  CSS: Code,
  Laravel: Cpu,
  "Next.js": Globe,
  default: Package,
};

const TechBadge = ({ tech }) => {
  const Icon = TECH_ICONS[tech] || TECH_ICONS["default"];

  return (
    <div className="px-4 py-2 bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 hover:scale-105 transition">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-blue-400" />
        <span className="text-sm text-blue-300">{tech}</span>
      </div>
    </div>
  );
};

const FeatureItem = ({ feature }) => {
  return (
    <li className="flex items-start space-x-3 p-3 rounded-xl hover:bg-white/5 transition">
      <div className="mt-2 w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400"></div>
      <span className="text-gray-300">{feature}</span>
    </li>
  );
};

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);

    const selectedProject = projects.find(
      (p) => String(p.id) === id
    );

    if (selectedProject) {
      setProject({
        ...selectedProject,
        Images: selectedProject.Images || [],
        Features: selectedProject.Features || [],
        TechStack: selectedProject.TechStack || [],
        Github:
          selectedProject.Github ||
          "https://github.com/zulfaaulia",
      });
    }
  }, [id]);

  const handleGithubClick = (githubLink) => {
    if (githubLink === "Private") {
      Swal.fire({
        icon: "info",
        title: "Source Code Private",
        text: "Maaf, source code project ini bersifat private.",
        confirmButtonColor: "#3085d6",
        background: "#030014",
        color: "#ffffff",
      });
      return false;
    }
    return true;
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-[#030014] flex items-center justify-center">
        <div className="w-20 h-20 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030014] text-white px-6 py-12 relative overflow-hidden">

      {/* GLOW BACKGROUND */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto">

        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl overflow-hidden mb-12"
        >
          <img
            src={project.Images[0]}
            className="w-full h-[400px] object-cover opacity-80"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent"></div>

          <div className="absolute bottom-6 left-6">
            <h1 className="text-4xl font-bold">{project.Title}</h1>
            <p className="text-gray-300 max-w-xl">
              {project.Description}
            </p>
          </div>
        </motion.div>

        {/* BACK */}
        <div className="flex items-center gap-4 mb-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl hover:bg-white/10 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <div className="flex items-center gap-2 text-white/50">
            <span>Projects</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">{project.Title}</span>
          </div>
        </div>

        {/* GRID */}
        <div className="grid lg:grid-cols-2 gap-12">

          {/* LEFT */}
          <div className="space-y-8">

            {/* BUTTON */}
            <div className="flex gap-4 flex-wrap">

              <a
                href={project.Link}
                target="_blank"
                className="relative px-6 py-3 bg-blue-600 rounded-xl overflow-hidden group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <ExternalLink className="w-5 h-5" />
                  Live Demo
                </span>
                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition"></span>
              </a>

              <a
                href={project.Github}
                target="_blank"
                onClick={(e) =>
                  !handleGithubClick(project.Github) &&
                  e.preventDefault()
                }
                className="px-6 py-3 border border-purple-500/30 hover:bg-purple-600/20 rounded-xl transition flex items-center gap-2"
              >
                <Github className="w-5 h-5" />
                Github
              </a>
            </div>

            {/* TECH */}
            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-blue-400" />
                Technologies
              </h3>

              <div className="flex flex-wrap gap-3">
                {project.TechStack.map((tech, i) => (
                  <TechBadge key={i} tech={tech} />
                ))}
              </div>
            </div>

            {/* FEATURES */}
            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400" />
                Key Features
              </h3>

              <ul>
                {project.Features.map((f, i) => (
                  <FeatureItem key={i} feature={f} />
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-4">

            {/* MAIN IMAGE */}
            <div className="rounded-2xl overflow-hidden border border-white/10 hover:scale-[1.02] transition">
              <img
                src={project.Images[activeImage]}
                className="w-full h-[300px] object-cover"
              />
            </div>

            {/* THUMBNAILS */}
            <div className="flex gap-3 overflow-x-auto">
              {project.Images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  onClick={() => setActiveImage(index)}
                  className={`w-24 h-16 object-cover rounded-lg cursor-pointer border ${
                    activeImage === index
                      ? "border-blue-400"
                      : "border-white/10"
                  }`}
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;