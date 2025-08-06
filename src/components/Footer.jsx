import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const socialLinks = [
    { icon: <FaGithub />, href: "https://github.com/mohamed-hassan1234" },
    { icon: <FaLinkedin />, href: "https://linkedin.com/in/yourusername" },
    { icon: <FaTwitter />, href: "https://twitter.com/yourusername" },
    { icon: <FaInstagram />, href: "https://instagram.com/yourusername" },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gray-900 text-white py-10 px-6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About */}
        <div>
          <h2 className="text-xl font-bold mb-4">Mohamed Hassan</h2>
          <p className="text-gray-400">
            Full-stack Developer passionate about building modern, user-focused
            applications with clean code and strong design.
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-bold mb-4">Contact</h2>
          <ul className="text-gray-300 space-y-2">
            <li>Email: <Link to="/cont"  className="hover:text-blue-400">mohamed@example.com</Link></li>
            <li>Phone: <Link to="/contphone"  className="hover:text-blue-400">+252 61 2560774</Link></li>
            <li>Location: Somalia, Mogadisho</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-xl font-bold mb-4">Follow Me</h2>
          <div className="flex gap-4 text-2xl">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2 }}
                className="text-gray-400 hover:text-white transition"
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <hr className="my-8 border-gray-700" />
      <p className="text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Mohamed Hassan. All rights reserved.
      </p>
    </motion.footer>
  );
};

export default Footer;
