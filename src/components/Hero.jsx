import React from "react";
import Irhshad from "../assets/irshad.jpeg";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6 py-20">

        <div className="flex flex-col items-center lg:flex-row lg:justify-between gap-12">

          {/* Image */}
          <div className="flex justify-center lg:w-1/2">
            <div className="w-72 h-72 p-1 rounded-full bg-linear-to-r from-blue-600 to-purple-600">
              <img
                src={Irhshad}
                alt="Irshad"
                className="w-full h-full object-cover rounded-full  hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Text */}
          <div className="text-center lg:text-left lg:w-1/2">

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Irshad Ullah
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4">
              Frontend Developer | React Developer
            </p>

            <p className="text-gray-500 dark:text-gray-400 max-w-xl mb-10">
              I build modern, responsive, and user-friendly web applications
              using React, Tailwind CSS, and modern web technologies.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

              <button
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-3 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg hover:shadow-xl"
              >
                Contact Me
              </button>

              <button
                onClick={() =>
                  document
                    .querySelector("#projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-full font-semibold hover:bg-blue-50 transition duration-300 hover:shadow-xl"
              >
                View Projects
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero; 