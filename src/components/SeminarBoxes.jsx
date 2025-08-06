import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Import your images
import sim1 from "../images/sim.jpeg";
import sim2 from "../images/seminar.jpeg";
import sim3 from "../images/sim3.jpeg";
// import sim2 from "../images/sim2.jpeg";
// import sim3 from "../images/sim3.jpeg";

const SedexBox = () => {
  // Project data with different images
  const projects = [
    {
      title: "Seminar One",
      desc: "Collaborative task with team features.",
      link: "/seminar",
      image: sim1,
    },
    {
      title: "Seminar Two",
      desc: "Task you through.",
      link: "/seminar2",
      image:sim2,
    },
    {
      title: "Seminar Three",
      desc: "Fantastic.",
      link: "/seminar3",
      image:sim3,
    },
  ];

  return (
    <div className="p-8 min-h-screen bg-black">
      <h1 className="text-3xl font-bold text-white mb-8 text-center">Events</h1>

      <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-white rounded-lg shadow-md overflow-hidden w-full max-w-sm"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.desc}</p>
              <div className="flex gap-2 mb-4">
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-1 px-3 rounded text-sm transition-colors">
                  {/* Optional tag or button */}
                </button>
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-1 px-3 rounded text-sm transition-colors">
                  {/* Optional tag or button */}
                </button>
              </div>
              <Link to={project.link} className="text-blue-500 hover:text-blue-700 text-sm font-medium">
                View
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SedexBox;
