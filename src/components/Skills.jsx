import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Core",
      icon: "🌐",
      skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS"]
    },
    {
      title: "Frontend Frameworks",
      icon: "⚛️",
      skills: ["React", "React Router", "Next.js (Learning)"]
    },
    {
      title: "Tools & Deployment",
      icon: "🛠️",
      skills: ["Git", "GitHub", "Vercel", "VS Code", "npm"]
    },
    {
      title: "Other Skills",
      icon: "💡",
      skills: ["Responsive Design", "REST APIs", "Figma Basics", ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white animate-fade-in">
          My Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-4">{category.icon}</div>
              <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;