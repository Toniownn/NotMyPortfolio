import React from "react";
import profilePic from "../assets/profile.jpg";

const HeroSection: React.FC = () => {
  return (
    <section className="bg-gray-50 w-full min-h-[calc(100vh-80px)] flex items-center">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/3 space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Hi, I'm <span className="text-blue-600">Alvin</span>
              <br />
              <span className="text-blue-600">Hermosilla</span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed">
              A professional educator passionate about integrating
              technology-driven learning to empower students and shape future
              innovators.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
              >
                View Projects
              </a>
              <a
                href="#"
                className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-medium py-3 px-6 rounded-lg transition-colors duration-200"
              >
                Contact Me
              </a>
            </div>
          </div>
          <div className="flex justify-center md:w-1/3">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-xl bg-gray-200">
              <img
                src={profilePic}
                alt="Alvin Hermosilla"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="md:w-1/3 space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Teaching with Innovation
            </h2>
            <p className="text-gray-600 leading-relaxed">
              I specialize in combining <strong>education</strong> and{" "}
              <strong>technology</strong> — building engaging, modern learning
              experiences that prepare students for the digital era.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
