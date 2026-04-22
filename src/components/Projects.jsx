import React, { useState } from "react";
import ProjectCard from "./ProjectCard";
import ECommerceImg from "../assets/screenshots/FirstProject.png";
import WeatherImg from "../assets/screenshots/SecondProject.png";
import TaskManagerImg from "../assets/screenshots/ThirdProject.png";
import PortfolioImg from "../assets/hero.png";
import QuizImg from "../assets/vite.svg";
import MovieSearchImg from "../assets/react.svg";
import Portfolio from "../assets/Portfolio.png";
import Logins from "../assets/Logins.png";
import Calculator from "../assets/Calculator.png";
import Weather from "../assets/Weather.png";
const Projects = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Frontend",
      description:
        "A complete e-commerce frontend with product listing, cart, and checkout UI buil with html and css.",
      image: TaskManagerImg,

      techStack: ["React", "CSS", "Responsive", ""],
      liveUrl: " https://irshadkhan56.github.io/Nexcent/",
      githubUrl: "https://github.com/Irshadkhan56/Nexcent/settings/pages",
    },
    {
      id: 2,
      title: "Netflix Landing page",
      description:
        "Complete Netflix landing page by html and css ",
      image: WeatherImg,
      techStack: ["HTML", "CSS", "Responsive", ""],
      liveUrl: "  https://irshadkhan56.github.io/Netflix-Lannding-page/",
      githubUrl:
        "https://github.com/Irshadkhan56/Netflix-Lannding-page/settings/pages",
    },
    {
      id: 3,
      title: "Portfolio Project",
      description:
        "Personal portfolio website with dark mode and responsive design..",
      image: Portfolio,
      techStack: ["HTML", "CSS", "JS"],
      liveUrl: "https://example.com/taskmanager",
      githubUrl: "https://github.com/johndoe/task-manager",
    },
    {
      id: 4,
      title: "Login",
      description:
        "Login and Sign up pages by html css and js",
      image: Logins,
      techStack: ["HTML", "CSS", "JS"],
      liveUrl: " https://irshadkhan56.github.io/Login_Signup_pages/",
      githubUrl:
        "https://github.com/Irshadkhan56/Login_Signup_pages/settings/pages",
    },
    {
      id: 5,
      title: "Calculator",
      description:
        "Complete functinality of Calculator add by JS. ",
      image: Calculator,
      techStack: ["HTML", "CSS", "JavaScript", "JSON"],
      liveUrl: "https://irshadkhan56.github.io/Calculator/",
      githubUrl: "https://github.com/Irshadkhan56/Calculator/settings/pages",
    },
    {
      id: 6,
      title: "Wether Information",
      description:
        "Real-time weather application using OpenWeather API with search functionality.",
      image: Weather,
      techStack: ["HTML", "CSS", "JS", "OMDB API"],
      liveUrl: " https://irshadkhan56.github.io/DOM-Assignment_11/",
      githubUrl:
        "https://github.com/Irshadkhan56/DOM-Assignment_11/settings/pages",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white animate-fade-in">
          My Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredCard(project.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <ProjectCard
                project={project}
                isHovered={hoveredCard === project.id}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
