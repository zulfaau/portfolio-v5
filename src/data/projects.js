// =======================
// TRASH TRACKER
// =======================
import trashtracker1 from "../assets/projects/trashtracker/trashtracker.png";
import trashtracker2 from "../assets/projects/trashtracker/trashtracker2.png";
import trashtracker3 from "../assets/projects/trashtracker/trashtracker3.png";
import trashtracker4 from "../assets/projects/trashtracker/trashtracker4.png";
import trashtracker5 from "../assets/projects/trashtracker/trashtracker5.png";

// =======================
// WEDDING
// =======================
import wedding1 from "../assets/projects/wedding/wedding1.png";
import wedding2 from "../assets/projects/wedding/wedding2.png";
import wedding3 from "../assets/projects/wedding/wedding3.png";
import wedding4 from "../assets/projects/wedding/wedding4.png";
import wedding5 from "../assets/projects/wedding/wedding5.png";

// =======================
// NOTES
// =======================
import notes1 from "../assets/projects/notes/notes1.jpeg";
import notes2 from "../assets/projects/notes/notes2.jpeg";
import notes3 from "../assets/projects/notes/notes3.jpeg";

// =======================
// LIBRARY
// =======================
import library1 from "../assets/projects/library/library1.png";
import library2 from "../assets/projects/library/library2.png";
import library3 from "../assets/projects/library/library3.png";
import library4 from "../assets/projects/library/library4.png";

// =======================
// KELURAHAN (FIX)
// =======================
import homekelurahan from "../assets/projects/kelurahan/homekelurahan.png";
import kelurahan1 from "../assets/projects/kelurahan/kelurahan1.png";
import kelurahan2 from "../assets/projects/kelurahan/kelurahan2.png";
import kelurahan3 from "../assets/projects/kelurahan/kelurahan3.jpeg";
import kelurahan4 from "../assets/projects/kelurahan/kelurahan4.png";
import kelurahan5 from "../assets/projects/kelurahan/kelurahan5.png";
import kelurahan6 from "../assets/projects/kelurahan/kelurahan6.png";

// =======================
// COFFEE (FIX NAMA)
// =======================
import coffe1 from "../assets/projects/coffe/coffe1.png";
import coffe2 from "../assets/projects/coffe/coffe2.jpg";
import coffe3 from "../assets/projects/coffe/coffe3.jpg";
import homecoffe from "../assets/projects/coffe/homecoffe.jpg";

export const projects = [
  {
    id: 1,
    Title: "TrashTracker Waste Reporting Platform",
    Description:
      "A web-based waste reporting platform with GPS integration.",

    Images: [
      trashtracker1,
      trashtracker2,
      trashtracker3,
      trashtracker4,
      trashtracker5,
    ],

    Link: "#",
    Github: "Private",
    TechStack: ["React", "Laravel", "Javascript", "Tailwind"],

    Features: [
      "Waste report submission",
      "Interactive map",
      "Real-time markers",
      "REST API",
    ],
  },

  {
    id: 2,
    Title: "Wedding Planner Booking Website",
    Description: "Wedding booking platform with admin dashboard.",

    Images: [wedding1, wedding2, wedding3, wedding4, wedding5],

    Link: "#",
    Github: "Private",
    TechStack: ["Laravel", "PHP", "MySQL", "Bootstrap"],

    Features: ["Catalog", "Dashboard", "Booking", "CRUD"],
  },

  {
    id: 3,
    Title: "Simple Notes Web App",
    Description: "App to create, edit, and delete notes.",

    Images: [notes1, notes2, notes3],

    Link: "#",
    Github: "Private",
    TechStack: ["Node.js", "Javascript", "HTML", "CSS"],

    Features: ["Create", "Edit", "Delete", "API"],
  },

  {
    id: 4,
    Title: "Library Management Web App",
    Description: "Manage book collections.",

    Images: [library1, library2, library3, library4],

    Link: "#",
    Github: "Private",
    TechStack: ["Next.js", "Javascript", "CSS", "Supabase"],

    Features: ["CRUD", "API", "Responsive UI"],
  },

  {
    id: 5,
    Title: "Website Kelurahan",
    Description: "Website pelayanan masyarakat.",

    Images: [
      homekelurahan,
      kelurahan1,
      kelurahan2,
      kelurahan3,
      kelurahan4,
      kelurahan5,
      kelurahan6,
    ],

    Link: "#",
    Github: "Private",
    TechStack: ["Figma", "Laravel"],

    Features: ["Informasi publik", "UI Design", "Prototype"],
  },

  {
    id: 6,
    Title: "Coffee Shop Web App",
    Description: "Coffee ordering web app.",

    Images: [
      homecoffe,
      coffe1,
      coffe2,
      coffe3,
    ],

    Link: "#",
    Github: "Private",
    TechStack: ["Django", "PostgreSQL", "Tailwind"],

    Features: ["Auth", "Catalog", "Cart", "Detail"],
  },
];