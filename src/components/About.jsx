import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 dark:text-white animate-fade-in">
          About Me
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 animate-slide-up">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-blue-200 dark:bg-blue-900/30 rounded-full blur-3xl"></div>
              <div className="relative bg-linear-to-br from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-8 shadow-xl">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                I am a passionate Frontend Developer who enjoys building modern, responsive, and user-friendly websites. I specialize in creating clean and interactive user interfaces using technologies like HTML, CSS, JavaScript, React, and Tailwind CSS.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                I have experience working with React concepts such as components, props, hooks, and routing to build dynamic web applications. I focus on writing clean, maintainable code and designing interfaces that provide a smooth user experience across all devices.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                 I am continuously learning new technologies and improving my skills to stay updated with modern web development trends. My goal is to build high-quality web applications that are both visually appealing and highly functional.
                </p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 space-y-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center text-2xl">
                🎓
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Education</h3>
                <p className="text-gray-600 dark:text-gray-400">B.Sc. in Physice - Bannu  University</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center text-2xl">
                💼
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Experience</h3>
                <p className="text-gray-600 dark:text-gray-400">6 + months learner at SMIT: html, css , javascript , bootstrap, react and tailwand projects </p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center text-2xl">
                🚀
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Projects</h3>
                <p className="text-gray-600 dark:text-gray-400">20 Completed Projects tourism website hotel website E-commerce website </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;