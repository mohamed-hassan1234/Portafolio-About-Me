import { useEffect, useState } from "react";
import { Link, Routes, Route, useLocation } from "react-router-dom";

import HeroHeader from "./components/HeroHeader";
import MagicBento from "./components/MagicBento";
import TextType from "./components/TextType";
// import SeminarBoxes from "./components/SeminarBoxes";
import ScrollStack, { ScrollStackItem } from "./components/ScrollStack";

import imageOne from "./images/dev.avif";

import About from "./Pages/About";
import Side from "./pages Dash/Side";
import Dashboard from "./pages Dash/Dashboard";
import Product from "./pages Dash/Product";
import Services from "./pages Dash/Services";
import Users from "./pages Dash/Users";
import Attendance from "./pages Dash/Attendance";
import Help from "./pages Dash/Help";
import All from "./pages Dash/All";
import Calculator from "./Page Calculator/Cal";
import Portfolio from "./Portafolio";
import TaskApp from "./page Task/Taskapp";
import Quiz from "./page Quiz/Quiz";
import ProductPage from "./page  Desing/Desing";
import AnimatedBoxes from "./page AnimatedBoxes/AnimatedBoxes";
import SeminarPage from "./Pages Seminar/Seminarone";
import SeminarList from "./components/SeminarBoxes";
import SedexBox from "./components/SeminarBoxes";
import SeminarTwo from "./Pages Seminar/SeminarTwo";
import SeminarThree from "./Pages Seminar/seminarthree";
import CommentList from "./components/Comments";
import Footer from "./components/Footer";
import ContactForm from "./page Form/Email";
import ContactSection from "./page Form/Contact";
import Contactit from "./Pages/Contactit";

function App() {
  const location = useLocation();
  const [showProjects, setShowProjects] = useState(false);

  const projects = [
    {
      id: 1,
      title: "Project One",
      link: "https://github.com/mohamed-hassan1234/Project-Funcnality",
    },
    {
      id: 2,
      title: "Project Two",
      link: "https://github.com/mohamed-hassan1234/quiz-app",
    },
    {
      id: 3,
      title: "Project Three",
      link: "https://github.com/mohamed-hassan1234/To-Do-list-",
    },
  ];

  useEffect(() => {
    setShowProjects(true);
  }, []);

  return (
    <>
      <HeroHeader />

      <Routes>
        <Route path="/about" element={<About />} />
        {/* dashboard page */}
        <Route path="/dash" element={<Dashboard />} />
        <Route path="/product" element={<Product />} />
        <Route path="/services" element={<Services />} />
        <Route path="/users" element={<Users />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/help" element={<Help />} />
        <Route path="/all/*" element={<All />} />
        

{/* calculaor page */}
<Route path="/cal" element={<Calculator/>} />
{/* Portafolio Page */}
<Route path="/por" element={<Portfolio/>} />

          {/* Task App */}
<Route path="/task" element={<TaskApp/>} />

      {/* Quiz App */}
<Route path="/quiz" element={<Quiz/>} />
      {/* desing product page */}

<Route path="/productpage" element={<ProductPage/>} />


<Route path="/animated" element={<AnimatedBoxes/>} />

{/* Seminar pages */}
<Route path="/seminar" element={<SeminarPage/>} />
<Route path="/seminar2" element={<SeminarTwo/>} />
<Route path="/seminar3" element={<SeminarThree/>} />

{/* email */}
<Route path="/cont" element={<ContactForm/>} />
{/* phone */}
<Route path="/contphone" element={<ContactSection/>} />

{/* page Contact */}

<Route path="/contact" element={<Contactit/>} />

        <Route
          path="/"
          element={
            <div className="flex flex-col items-center mt-24 px-8 text-white max-w-7xl mx-auto">
              <div className="flex justify-center items-center w-full gap-12 flex-wrap md:flex-nowrap">
                <div className="w-full md:w-1/2">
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
                    className="text-10xl font-bold mb-6"
                  />
                  <p className="text-lg mt-4 max-w-md">
                    I am Mohamed Hassan Mohamed. I study Computer Science...
                  </p>
                  <Link
                    to="/about"
                    className="inline-block mt-2 text-indigo-400 hover:underline font-semibold"
                  >
                    See more
                  </Link>
                </div>

                <div className="w-full md:w-1/2 flex justify-center">
                  <img
                    src={imageOne}
                    alt="Developer working"
                    className="rounded-full max-w-[280px] max-h-[280px] object-cover shadow-lg animate-float"
                    style={{
                      animationDuration: "4s",
                      animationIterationCount: "infinite",
                    }}
                  />
                </div>
              </div>

              {/* Projects Section */}
              <div className="w-full mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                  <div
                    key={project.id}
                    className={`relative bg-gradient-to-r from-purple-900 to-indigo-900
                      p-6 rounded-xl shadow-lg cursor-pointer transform transition
                      opacity-0 translate-y-10
                      ${showProjects ? "animate-slideUp opacity-100 translate-y-0" : ""}
                      hover:scale-[1.03] hover:shadow-indigo-500/50`}
                    style={{
                      animationDelay: `${index * 150}ms`,
                      animationFillMode: "forwards",
                      boxShadow:
                        "0 0 15px rgba(132, 0, 255, 0.8), 0 0 30px rgba(132, 0, 255, 0.5)",
                    }}
                  >
                    <h3 className="text-xl font-semibold mb-3 text-indigo-300">
                      {project.title}
                    </h3>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-400 hover:underline break-all"
                    >
                      {project.link}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          }
        />
      </Routes>

      {/* Show only on Home route ("/") */}
      {location.pathname === "/" && (
        <>
          <MagicBento
            textAutoHide={true}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor="132, 0, 255"
          />

          <SedexBox />
<CommentList/>
<Footer/>
          {/* <ScrollStack>
            <ScrollStackItem className="bg-red-500">
              <div className="bg-red-500">
                <h2>Card 1</h2>
                <p>This is the first card in the stack</p>
              </div>
            </ScrollStackItem>
            <ScrollStackItem>
              <h2>Card 2</h2>
              <p>This is the second card in the stack</p>
            </ScrollStackItem>
            <ScrollStackItem>
              <h2>Card 3</h2>
              <p>This is the third card in the stack</p>
            </ScrollStackItem>
          </ScrollStack> */}
        </>
      )}

      {/* Animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-float {
          animation-name: float;
          animation-timing-function: ease-in-out;
        }

        @keyframes slideUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation-name: slideUp;
          animation-duration: 0.6s;
          animation-fill-mode: forwards;
          animation-timing-function: ease-out;
        }
      `}</style>
    </>
  );
}

export default App;
