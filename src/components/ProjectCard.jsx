import React from 'react';

const ProjectCard = ({ project, isHovered }) => {
  const handleLiveClick = () => {
    window.open(project.liveUrl, '_blank', 'noopener noreferrer');
  };

  const handleGithubClick = () => {
    window.open(project.githubUrl, '_blank', 'noopener noreferrer');
  };

  return (
    <div className="relative group rounded-xl overflow-hidden shadow-lg bg-white dark:bg-gray-700 transition-all duration-300 hover:shadow-2xl">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Hover Overlay Layer */}
      <div
        className={`absolute inset-0 bg-linear-to-t from-black via-black/80 to-transparent flex flex-col justify-end p-6 transition-all duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        <h3 className="text-white text-xl font-bold mb-2 transform translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
          {project.title}
        </h3>
        <p className="text-gray-200 text-sm mb-4 transform translate-y-4 transition-transform duration-300 delay-75 group-hover:translate-y-0">
          {project.description}
        </p>
        <div className="flex gap-3 transform translate-y-4 transition-transform duration-300 delay-150 group-hover:translate-y-0">
          <button
            onClick={handleLiveClick}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors cursor-pointer"
          >
            Live Demo
          </button>
          <button
            onClick={handleGithubClick}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg text-sm font-semibold transition-colors cursor-pointer"
          >
            GitHub
          </button>
        </div>
      </div>

      {/* Card Content (visible when not hovered) */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
          {project.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 rounded-md text-xs"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 rounded-md text-xs">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleLiveClick}
            className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium cursor-pointer"
          >
            Live Demo →
          </button>
          <button
            onClick={handleGithubClick}
            className="text-gray-600 dark:text-gray-400 hover:underline text-sm font-medium cursor-pointer"
          >
            GitHub →
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;