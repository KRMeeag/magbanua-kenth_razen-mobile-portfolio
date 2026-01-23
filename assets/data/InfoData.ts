export const SKILLS = [
  {
    id: "1",
    skill: "React Native",
    icon: "react"
  },
  {
    id: "2",
    skill: "React",
    icon: "react"
  },
  {
    id: "3",
    skill: "JavaScript",
    icon: "js"
  },
  {
    id: "4",
    skill: "TypeScript",
    icon: "code" // FontAwesome5 does not have a specific TypeScript brand icon; "code" is the semantic fallback.
  },
  {
    id: "5",
    skill: "Node.js",
    icon: "node-js"
  },
  {
    id: "6",
    skill: "Python",
    icon: "python"
  },
  {
    id: "7",
    skill: "PyTorch",
    icon: "fire" // Symbolic fallback: "fire" represents the "Torch".
  },
  {
    id: "8",
    skill: "Scikit-Learn",
    icon: "cogs" // Symbolic fallback: Represents processing tools/engineering.
  },
  {
    id: "9",
    skill: "Machine Learning",
    icon: "brain"
  }
];

export const PROJECTS = [
  {
    id: "1",
    title: "MIE Student Management System",
    description:
      "This is a CRUD application made for a fictional school called the Medina Institute of Excellence. It has role-based accessed for 3 types of users, namely Students, Teachers, and Admins",
    tech: [
      "React",
      "Node.js",
      "MongoDB",
      "Express.JS",
      "Vercel",
      "Railway",
      "GitHub",
    ],
  },
  {
    id: "2",
    title: "Matungkod: IoT-Based Cane for the Visually Impaired",
    description:
      "This is a modified white cane embedded with ultrasonic sensors. Using an arduino, the cane can provide haptic feedback regarding the nearest objects in a 150 degree radius in front of the user.",
    tech: ["C++"],
  },
  {
    id: "3",
    title: "Kraze Sportswear POS System",
    description:
      "This is a POS system made for a small retail business called Kraze Sportswear. Apart from the traditional features of sales tracking and inventory management, the system also integrates machine learning to provide insights regarding in-demand items that need to be restocked for smarter insights.",
    tech: [
      "Python",
      "React",
      "Node.js",
      "MySQL",
      "Express.JS",
      "AWS",
      "GitHub",
    ],
  },
  {
    id: "4",
    title: "Second Vision",
    description:
      "This is a mobile application that aims to provide visual assistance to the visually impaired using object detection algorithms. In the event a detected object is close, the mobile application lets the visually impaired know through a visual cue. Haptic feedback is also implemented to allow the visually impaired to gauge the distance of the hazard",
    tech: ["React Native", "Node.js", "GitHub", "Python"],
  },
];
