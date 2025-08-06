import { motion } from "framer-motion";
import TextType from "../components/TextType";
import imageOne from "../images/dev.avif";

function About() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-16 gap-10 mt-24 max-w-[1200px] mx-auto">
      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full md:w-1/2 flex flex-col space-y-6"
      >
        <TextType
          text={[
            "Welcome to My Portfolio",
            "I am a Full Stack Developer",
            "Let's build something great!",
          ]}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor={true}
          cursorCharacter="|"
          className="text-3xl md:text-4xl font-bold text-white mb-6"
        />

        <p className="text-base md:text-lg text-white leading-relaxed">
          I am <strong className="text-white">Mohamed Hassan Mohamed</strong>, a detail-driven{" "}
          <span className="font-semibold text-white">Full Stack Web Developer</span> with a passion for clean code and practical problem-solving. With a strong Computer Science foundation, I specialize in delivering efficient, scalable, and user-friendly web applications.
        </p>

        {/* Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h3 className="text-lg md:text-xl font-semibold text-white mb-2">My Stack:</h3>
          <ul className="list-disc list-inside text-white space-y-1 text-sm md:text-base">
            <li><strong>Frontend:</strong> React.js, Tailwind CSS, HTML, CSS, JavaScript (ES6+)</li>
            <li><strong>Backend:</strong> Node.js, Express.js, Flask (Python)</li>
            <li><strong>Databases:</strong> MongoDB, MySQL</li>
            <li><strong>Version Control:</strong> Git & GitHub</li>
            <li><strong>Tools:</strong> VS Code, Postman, Figma, Netlify</li>
          </ul>
        </motion.div>

        {/* Developer Vision */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <h3 className="text-lg md:text-xl font-semibold text-white mb-2">Developer Vision:</h3>
          <p className="text-white text-sm md:text-base leading-relaxed">
            I love solving real-world problems and collaborating on projects that matter. I'm passionate about performance, accessibility, and seamless user experiences. Always learning, always building — whether it's APIs, animations, or automation.
          </p>
        </motion.div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <h3 className="text-lg md:text-xl font-semibold text-white mb-2">Languages I Use:</h3>
          <p className="text-white text-sm md:text-base leading-relaxed">
            JavaScript, React, Node.js, Express, MongoDb — and growing with every project.
          </p>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          <h3 className="text-lg md:text-xl font-semibold text-white mb-2">Core Values:</h3>
          <ul className="list-disc list-inside text-white space-y-1 text-sm md:text-base">
            <li>Never stop learning</li>
            <li>Write code that speaks for itself</li>
            <li>Focus on user first, always</li>
            <li>Simple is powerful</li>
          </ul>
        </motion.div>

        {/* Career Goals */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          <h3 className="text-lg md:text-xl font-semibold text-white mb-2">Career Goals:</h3>
          <p className="text-white text-sm md:text-base leading-relaxed">
            In the next few years, I aim to contribute to innovative SaaS products, lead full-stack teams, and dive deeper into cloud technologies like AWS, CI/CD, and serverless architecture.
          </p>
        </motion.div>

        {/* Dev Quotes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="italic"
        >
          <h3 className="text-lg md:text-xl font-semibold text-white mb-2">Dev Quotes I Live By:</h3>
          <ul className="list-disc list-inside text-white space-y-1 text-sm md:text-base">
            <li>"Never give up — the bugs won’t."</li>
            <li>"Don’t run from the problem, debug it."</li>
            <li>"Consistency beats intensity."</li>
            <li>"Clean code is kind code."</li>
          </ul>
        </motion.div>
      </motion.div>

      {/* Right Side Image */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full md:w-1/2 flex justify-center items-center"
      >
        <img
          src={imageOne}
          alt="Developer working"
          className="
            rounded-full
            max-w-[280px] md:max-w-[340px]
            object-cover
            shadow-lg
            animate-float
             md:-mt-48 lg:-mt-[850px]
          "
          style={{
            animationDuration: "4s",
            animationIterationCount: "infinite",
          }}
        />
      </motion.div>
    </div>
  );
}

export default About;
