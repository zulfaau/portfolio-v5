import React, { useEffect, useState, useCallback } from "react";
import { supabase } from "../supabase";

import PropTypes from "prop-types";
import SwipeableViews from "react-swipeable-views";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import AOS from "aos";
import "aos/dist/aos.css";
import Certificate from "../components/Certificate";
import { Code, Award, Boxes } from "lucide-react";
import { projects as projectData } from "../data/projects";

/* ================= TOGGLE BUTTON ================= */
const ToggleButton = ({ onClick, isShowingMore }) => (
  <button
    onClick={onClick}
    className="px-3 py-1.5 text-slate-300 hover:text-white text-sm font-medium 
    transition-all duration-300 flex items-center gap-2 bg-white/5 
    hover:bg-white/10 rounded-md border border-white/10 hover:border-white/20"
  >
    {isShowingMore ? "See Less" : "See More"}
  </button>
);

/* ================= TAB PANEL ================= */
function TabPanel({ children, value, index, ...other }) {
  return (
    <div hidden={value !== index} {...other}>
      {value === index && (
        <Box sx={{ p: { xs: 1, sm: 3 } }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `tab-${index}`,
    "aria-controls": `tabpanel-${index}`,
  };
}

/* ================= TECH STACK ================= */
const techStacks = [
  { icon: "reactjs.svg", language: "ReactJS" },
  { icon: "laravel.svg", language: "Laravel" },
  { icon: "nodejs.svg", language: "Node.js" },
  { icon: "golang.svg", language: "Golang" },
  { icon: "javascript.svg", language: "JavaScript" },
  { icon: "html.svg", language: "HTML" },
  { icon: "tailwind.svg", language: "Tailwind CSS" },
  { icon: "mysql.svg", language: "MySQL" },
  { icon: "postgresql.svg", language: "PostgreSQL" },
  { icon: "python.svg", language: "Python" },
  { icon: "firebase.svg", language: "Firebase" },
  { icon: "vercel.svg", language: "Vercel" },
];

/* ================= MAIN COMPONENT ================= */
export default function Portofolio() {
  const theme = useTheme();
  const [value, setValue] = useState(0);
const [projects] = useState(projectData);
  const [certificates] = useState([
  { Img: "/Cert-Python.jpg" },
  { Img: "/Cert-Pemrograman.jpg" },
  { Img: "/Cert-Web.jpg" },
  { Img: "/Cert-AI.jpg" },
  { Img: "/Cert-AWS.jpg" },
  { Img: "/Cert-Data.jpg" },
  { Img: "/Cert-SQL.jpg" },
  { Img: "/Cert-JS.jpg" },
  { Img: "/Cert-Dasar Pemrograman.jpeg" },
  { Img: "/Cert-Pemrograman Dekstop.jpeg" },
  { Img: "/Cert-GO Menengah.jpeg" },
  { Img: "/Cert-Pemrograman GO.jpeg" },
  { Img: "/Cert-Pemrograman C#.jpg" },
]);


  const initialItems = 10;
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCertificates, setShowAllCertificates] = useState(false);

  useEffect(() => {
    AOS.init({ once: false });
  }, []);

  /* ================= ENTERPRISE DESCRIPTION ================= */
  const enhanceDescription = (desc) => {
    if (!desc) return "";

    return `${desc}

Key Highlights:
• Architected using scalable and modular structure
• Implemented clean code & maintainable components
• Integrated modern frontend & backend technologies
• Optimized performance and user experience
• Built with production-ready best practices`;
  };

  const displayedProjects = showAllProjects
    ? projects
    : projects.slice(0, initialItems);

 const displayedCertificates = certificates;


  return (
    <div
  className="md:px-[10%] px-[5%] w-full mt-[3rem] bg-[#030014]"
  id="Portofolio"
>
      {/* ================= HEADER ================= */}
      <div className="text-center pb-10">
        <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
          Projects & Achievements
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto mt-3">
          A curated collection of full stack applications, AI-driven systems,
          and professional certifications built with scalability and clean
          architecture principles.
        </p>
      </div>

      <Box sx={{ width: "100%" }}>
        <AppBar
  position="static"
  elevation={0}
  sx={{
    bgcolor: "rgba(255,255,255,0.03)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(168,85,247,0.3)",
    borderRadius: "20px",
  }}
>

          <Tabs
  value={value}
  onChange={(e, newValue) => setValue(newValue)}
  variant="fullWidth"
  sx={{
    "& .MuiTab-root": {
      color: "#94a3b8", // warna tab tidak aktif (abu terang)
      fontWeight: 600,
      textTransform: "none",
      transition: "all 0.3s ease",
    },
    "& .MuiTab-root:hover": {
      color: "#c084fc", // hover ungu terang
    },
    "& .Mui-selected": {
      color: "#a855f7 !important", // tab aktif ungu terang
    },
    "& .MuiTabs-indicator": {
      backgroundColor: "#a855f7",
      height: "3px",
      borderRadius: "10px",
    },
  }}
>

            <Tab icon={<Code />} label="Projects" {...a11yProps(0)} />
            <Tab icon={<Award />} label="Certifications" {...a11yProps(1)} />
            <Tab icon={<Boxes />} label="Tech Stack" {...a11yProps(2)} />
          </Tabs>
        </AppBar>

        <SwipeableViews
          axis={theme.direction === "rtl" ? "x-reverse" : "x"}
          index={value}
          onChangeIndex={setValue}
        >
          {/* ================= PROJECTS ================= */}
          <TabPanel value={value} index={0}>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedProjects.map((project) => (
  <CardProject
    key={project.id}
    id={project.id}
    Img={project.Img}
    Title={project.Title}
    Description={enhanceDescription(project.Description)}
    Link={project.Link}
  />
))}
            </div>
          </TabPanel>

          {/* ================= CERTIFICATES ================= */}
          <TabPanel value={value} index={1}>
            <div className="grid md:grid-cols-3 gap-6">
              {displayedCertificates.map((certificate, index) => (
                <Certificate key={index} ImgSertif={certificate.Img} />
              ))}
            </div>
          </TabPanel>

          {/* ================= TECH STACK ================= */}
          <TabPanel value={value} index={2}>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {techStacks.map((stack, index) => (
                <TechStackIcon
                  key={index}
                  TechStackIcon={stack.icon}
                  Language={stack.language}
                />
              ))}
            </div>
          </TabPanel>
        </SwipeableViews>
      </Box>
    </div>
  );
}