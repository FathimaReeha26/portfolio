/* Skills content — every item below comes from the resume.
   Awards stay empty until exact certificate titles are confirmed. */

export interface SkillGroup {
  group: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  { group: "Technical Skills", items: ["Python", "Java", "SQL", "DSA"] },
  {
    group: "Tools & Systems",
    items: ["VS Code", "Canva", "GitHub", "OpenCode", "Arduino IDE"],
  },
  {
    group: "Soft Skills",
    items: ["Teamwork", "Problem Solving", "Communication"],
  },
];

/* Skills in prose, for the home page. */
export const skillsText: string[] = [
  "I have strong programming skills in Python and Java, along with SQL and data structures and algorithms. My interests are artificial intelligence, machine learning, and real-time health monitoring.",
  "My toolkit includes VS Code and GitHub for everyday development, Arduino IDE for embedded work, OpenCode, and Canva for design. I bring teamwork, problem solving, and clear communication to the projects I join.",
];

export const awards: string[] = [
  "Hackathon Participant",
  "Active EMBED Club Member",
  "IoT & Embedded Systems Activities",
];
