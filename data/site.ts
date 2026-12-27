// Edit this file to personalise the site. Empty links are hidden.
export const site = {
  name: "Jake Alfie D. Gabane",
  initials: "JG",
  email: "jakealfie.gabane@ssu.edu.ph",
  phone: "09999424111",
  photo: "/profile-photo.jpg",
  socials: { github: "https://github.com/jakegabane164-max", linkedin: "https://www.linkedin.com/in/jake-gabane-771230397", facebook: "https://www.facebook.com/jikgbn16", instagram: "https://www.instagram.com/jik_gbn16" },
  roles: ["Information Technology Student", "Web Developer", "Software Developer", "UI/UX Enthusiast"],
};

export const skills: Record<string, string[]> = {
  "Programming Languages": ["Dart", "JavaScript", "PHP", "C", "TypeScript", "Python"],
  Frontend: ["Flutter", "HTML", "CSS", "React", "Next.js"],
  Styling: ["Tailwind CSS"],
  Backend: ["Firebase", "PHP", "Next.js API Routes", "Node.js", "REST APIs"],
  Database: ["Firebase Firestore", "MySQL"],
  "Hardware and IoT": ["Arduino", "Arduino IDE"],
  Tools: ["Android Studio", "XAMPP", "VS Code", "Git", "GitHub"],
};

export const categories = ["Web Development", "Mobile Applications", "Hardware and IoT"] as const;

export type Project = {
  name: string;
  category: (typeof categories)[number];
  summary: string;
  details: string;
  tech: string[];
  image?: string; // file in /public
  repo?: string;
  demo?: string;
};

export const projects: Project[] = [
  { name: "eValidate", image: "/projects/evalidate-v2.jpg", category: "Mobile Applications", tech: ["Dart", "Flutter", "Firebase", "Firebase Firestore", "Android Studio"],
    summary: "Helps students message instructors and submit academic requests digitally.",
    details: "A Flutter and Firebase application that brings student–instructor communication and academic request submission into one place." },
  { name: "IDProcessor", image: "/projects/idprocessor-v2.jpg", category: "Web Development", tech: ["JavaScript", "PHP", "HTML", "CSS", "MySQL", "XAMPP"],
    summary: "Online submission of student ID requirements and academic information.",
    details: "A web-based ID processing system where students submit identification requirements and academic information online." },
  { name: "Automatic Pet Feeder", image: "/projects/petfeeder.jpg", category: "Hardware and IoT", tech: ["C", "Arduino", "Arduino IDE"],
    summary: "An Arduino system that feeds pets on a schedule.",
    details: "An Arduino-based automated feeding system designed to provide scheduled feeding for pets." },
  { name: "Personal Portfolio", image: "/projects/portfolio.jpg", category: "Web Development", tech: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Next.js API Routes", "VS Code", "Git", "GitHub"],
    summary: "This website, showing my education, certificates, resume and projects.",
    details: "A responsive portfolio built with Next.js and TypeScript, with a contact form handled by a Next.js API route." },
];

// Listed from elementary to tertiary.
export const education = [
  { level: "Elementary", school: "New Minarog Elementary School, Motiong, Samar", note: "Elementary Education", years: "Graduated 2016" },
  { level: "Senior High School", school: "Samar National School, Catbalogan City, Samar", note: "Accountancy and Business Management", years: "Graduated 2023" },
  { level: "Tertiary", school: "Samar State University, Catbalogan City, Samar", note: "Bachelor of Science in Information Technology", years: "Fourth year, expected graduation 2027" },
];

// Newest first. Add file: "/certificates/name.jpg" (an image) to show it on the card.
export const certificates: { title: string; issuer: string; date: string; file?: string }[] = [
  { title: "Cyber Balangay: Global Cyber Pathways (Certificate of Participation)", issuer: "DICT Region 8 webinar on cybersecurity and IT learning pathways, 4 hours", date: "October 2026", file: "/certificates/cyber.jpg" },
  { title: "Strategic Assistant Staffing Training Program (Certificate of Completion)", issuer: "Strategic Assistant Staffing, virtual assistant training", date: "August 2026", file: "/certificates/sas.jpg" },
  { title: "PHP Web Application Framework: CodeIgniter 4, Intermediate (Certificate of Completion)", issuer: "DICT Regional Office 8, Catbalogan City, 16-hour training", date: "June 2026", file: "/certificates/codeigniter.jpg" },
  { title: "Shape It with Figma (Certificate of Participation)", issuer: "Samar State University workshop on turning concepts into digital designs", date: "October 2025", file: "/certificates/figma.jpg" },
];
