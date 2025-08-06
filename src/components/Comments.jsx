import React from "react";
import { motion } from "framer-motion";

const comments = [
  "Never give up.",
  "This too shall pass.",
  "Keep moving forward.",
  "Storms make trees take deeper roots.",
  "Do not run. Face it.",
  "Every step counts.",
  "That is life. Grow from it.",
  "Pain is temporary, pride is forever.",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const commentVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const CommentList = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center p-4">
      <motion.div
        className="bg-white shadow-2xl rounded-2xl p-8 max-w-2xl w-full"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Words That Keep You Going</h1>
        <ul className="space-y-4">
          {comments.map((comment, index) => (
            <motion.li
              key={index}
              variants={commentVariants}
              className="bg-gray-100 rounded-xl p-4 shadow-md text-gray-700 text-lg font-medium hover:scale-105 transform transition-all duration-300"
            >
              {comment}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
};

export default CommentList;
