import { useRef, useEffect, useCallback, useState } from "react";
import { gsap } from "gsap";
import imageOne from "../images/dev.avif";
// import imageTwo from "../images/image.png";
import imageThree from "../images/cal.png";
import imageThree1 from "../images/por.png";
import imageFour from "../images/task.png";
import imageFive from "../images/quiz.png";
import imageSix from "../images/tv.png";
import imageSeven from "../images/anime.png";

import { Link } from "react-router-dom";


const DEFAULT_PARTICLE_COUNT = 12;
const DEFAULT_SPOTLIGHT_RADIUS = 300;
const DEFAULT_GLOW_COLOR = "132, 0, 255";
const MOBILE_BREAKPOINT = 768;

const createParticleElement = (x, y, color = DEFAULT_GLOW_COLOR) => {
  const el = document.createElement("div");
  el.className = "particle";
  el.style.cssText = `
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${color}, 1);
    box-shadow: 0 0 6px rgba(${color}, 0.6);
    pointer-events: none;
    z-index: 100;
    left: ${x}px;
    top: ${y}px;
  `;
  return el;
};

const calculateSpotlightValues = (radius) => ({
  proximity: radius * 0.5,
  fadeDistance: radius * 0.75,
});

const updateCardGlowProperties = (card, mouseX, mouseY, glow, radius) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  card.style.setProperty("--glow-x", `${relativeX}%`);
  card.style.setProperty("--glow-y", `${relativeY}%`);
  card.style.setProperty("--glow-intensity", glow.toString());
  card.style.setProperty("--glow-radius", `${radius}px`);
};

const ParticleCard = ({
  children,
  className = "",
  disableAnimations = false,
  style,
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  enableTilt = true,
  clickEffect = false,
  enableMagnetism = false,
}) => {
  const cardRef = useRef(null);
  const particlesRef = useRef([]);
  const timeoutsRef = useRef([]);
  const isHoveredRef = useRef(false);
  const memoizedParticles = useRef([]);
  const particlesInitialized = useRef(false);
  const magnetismAnimationRef = useRef(null);

  const initializeParticles = useCallback(() => {
    if (particlesInitialized.current || !cardRef.current) return;
    const { width, height } = cardRef.current.getBoundingClientRect();
    memoizedParticles.current = Array.from({ length: particleCount }, () =>
      createParticleElement(Math.random() * width, Math.random() * height, glowColor)
    );
    particlesInitialized.current = true;
  }, [particleCount, glowColor]);

  const clearAllParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    magnetismAnimationRef.current?.kill();
    particlesRef.current.forEach((particle) => {
      gsap.to(particle, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: "back.in(1.7)",
        onComplete: () => particle.parentNode?.removeChild(particle),
      });
    });
    particlesRef.current = [];
  }, []);

  const animateParticles = useCallback(() => {
    if (!cardRef.current || !isHoveredRef.current) return;
    if (!particlesInitialized.current) initializeParticles();

    memoizedParticles.current.forEach((particle, index) => {
      const timeoutId = setTimeout(() => {
        if (!isHoveredRef.current || !cardRef.current) return;
        const clone = particle.cloneNode(true);
        cardRef.current.appendChild(clone);
        particlesRef.current.push(clone);

        gsap.fromTo(
          clone,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.7)" }
        );

        gsap.to(clone, {
          x: (Math.random() - 0.5) * 100,
          y: (Math.random() - 0.5) * 100,
          rotation: Math.random() * 360,
          duration: 2 + Math.random() * 2,
          ease: "none",
          repeat: -1,
          yoyo: true,
        });

        gsap.to(clone, {
          opacity: 0.3,
          duration: 1.5,
          ease: "power2.inOut",
          repeat: -1,
          yoyo: true,
        });
      }, index * 100);
      timeoutsRef.current.push(timeoutId);
    });
  }, [initializeParticles]);

  useEffect(() => {
    if (disableAnimations || !cardRef.current) return;
    const element = cardRef.current;

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
      animateParticles();
      if (enableTilt) {
        gsap.to(element, {
          rotateX: 5,
          rotateY: 5,
          duration: 0.3,
          ease: "power2.out",
          transformPerspective: 1000,
        });
      }
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
      clearAllParticles();
      if (enableTilt) {
        gsap.to(element, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      }
      if (enableMagnetism) {
        gsap.to(element, {
          x: 0,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    const handleMouseMove = (e) => {
      if (!enableTilt && !enableMagnetism) return;
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      if (enableTilt) {
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        gsap.to(element, {
          rotateX,
          rotateY,
          duration: 0.1,
          ease: "power2.out",
          transformPerspective: 1000,
        });
      }

      if (enableMagnetism) {
        const magnetX = (x - centerX) * 0.05;
        const magnetY = (y - centerY) * 0.05;
        magnetismAnimationRef.current = gsap.to(element, {
          x: magnetX,
          y: magnetY,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    const handleClick = (e) => {
      if (!clickEffect) return;
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const maxDistance = Math.max(
        Math.hypot(x, y),
        Math.hypot(x - rect.width, y),
        Math.hypot(x, y - rect.height),
        Math.hypot(x - rect.width, y - rect.height)
      );

      const ripple = document.createElement("div");
      ripple.style.cssText = `
        position: absolute;
        width: ${maxDistance * 2}px;
        height: ${maxDistance * 2}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(${glowColor}, 0.4) 0%, rgba(${glowColor}, 0.2) 30%, transparent 70%);
        left: ${x - maxDistance}px;
        top: ${y - maxDistance}px;
        pointer-events: none;
        z-index: 1000;
      `;

      element.appendChild(ripple);
      gsap.fromTo(
        ripple,
        { scale: 0, opacity: 1 },
        {
          scale: 1,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          onComplete: () => ripple.remove(),
        }
      );
    };

    element.addEventListener("mouseenter", handleMouseEnter);
    element.addEventListener("mouseleave", handleMouseLeave);
    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("click", handleClick);

    return () => {
      isHoveredRef.current = false;
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("click", handleClick);
      clearAllParticles();
    };
  }, [animateParticles, clearAllParticles, disableAnimations, enableTilt, enableMagnetism, clickEffect, glowColor]);

  return (
    <div
      ref={cardRef}
      className={`${className} particle-container`}
      style={{ ...style, position: "relative", overflow: "hidden" }}
    >
      {children}
    </div>
  );
};

const GlobalSpotlight = ({
  gridRef,
  disableAnimations = false,
  enabled = true,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  glowColor = DEFAULT_GLOW_COLOR,
}) => {
  const spotlightRef = useRef(null);
  const isInsideSection = useRef(false);

  useEffect(() => {
    if (disableAnimations || !gridRef?.current || !enabled) return;
    const spotlight = document.createElement("div");
    spotlight.className = "global-spotlight";
    spotlight.style.cssText = `
      position: fixed;
      width: 800px;
      height: 800px;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle,
        rgba(${glowColor}, 0.15) 0%,
        rgba(${glowColor}, 0.08) 15%,
        rgba(${glowColor}, 0.04) 25%,
        rgba(${glowColor}, 0.02) 40%,
        rgba(${glowColor}, 0.01) 65%,
        transparent 70%
      );
      z-index: 200;
      opacity: 0;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    `;
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;

    const handleMouseMove = (e) => {
      if (!spotlightRef.current || !gridRef.current) return;
      const section = gridRef.current.closest(".bento-section");
      const rect = section?.getBoundingClientRect();
      const mouseInside = rect &&
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      isInsideSection.current = mouseInside || false;
      const cards = gridRef.current.querySelectorAll(".card");

      if (!mouseInside) {
        gsap.to(spotlightRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
        });
        cards.forEach((card) => {
          card.style.setProperty("--glow-intensity", "0");
        });
        return;
      }

      const { proximity, fadeDistance } = calculateSpotlightValues(spotlightRadius);
      let minDistance = Infinity;

      cards.forEach((card) => {
        const cardElement = card;
        const cardRect = cardElement.getBoundingClientRect();
        const centerX = cardRect.left + cardRect.width / 2;
        const centerY = cardRect.top + cardRect.height / 2;
        const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY) -
          Math.max(cardRect.width, cardRect.height) / 2;
        const effectiveDistance = Math.max(0, distance);

        minDistance = Math.min(minDistance, effectiveDistance);
        let glowIntensity = 0;
        if (effectiveDistance <= proximity) {
          glowIntensity = 1;
        } else if (effectiveDistance <= fadeDistance) {
          glowIntensity = (fadeDistance - effectiveDistance) / (fadeDistance - proximity);
        }

        updateCardGlowProperties(cardElement, e.clientX, e.clientY, glowIntensity, spotlightRadius);
      });

      gsap.to(spotlightRef.current, {
        left: e.clientX,
        top: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });

      const targetOpacity = minDistance <= proximity ? 0.8 :
        minDistance <= fadeDistance ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8 : 0;

      gsap.to(spotlightRef.current, {
        opacity: targetOpacity,
        duration: targetOpacity > 0 ? 0.2 : 0.5,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      isInsideSection.current = false;
      gridRef.current?.querySelectorAll(".card").forEach((card) => {
        card.style.setProperty("--glow-intensity", "0");
      });
      if (spotlightRef.current) {
        gsap.to(spotlightRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      spotlightRef.current?.parentNode?.removeChild(spotlightRef.current);
    };
  }, [gridRef, disableAnimations, enabled, spotlightRadius, glowColor]);

  return null;
};

const BentoCardGrid = ({ children, gridRef }) => (
  <div className="card-grid bento-section" ref={gridRef}>
    {children}
  </div>
);

const useMobileDetection = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
};

const MagicBento = ({
  textAutoHide = true,
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  disableAnimations = false,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  particleCount = DEFAULT_PARTICLE_COUNT,
  enableTilt = false,
  glowColor = DEFAULT_GLOW_COLOR,
  clickEffect = true,
  enableMagnetism = true,
  projects = []
}) => {
  const gridRef = useRef(null);
  const isMobile = useMobileDetection();
  const shouldDisableAnimations = disableAnimations || isMobile;
  const [activeProject, setActiveProject] = useState(null);

  // Default projects if none provided
 const defaultProjects = [
  {
    id: 1,
    title: "React Dashboard",
    description: "A modern admin dashboard with real-time analytics and customizable widgets.",
    technologies: ["React", "Chart.js", "Tailwind CSS"],
    link: "#",
    image: imageOne,
    height: "tall" // Added height property
  },
  {
    id: 2,
    title: "Calculator",
    description: "Full-stack  management Calculator.",
    technologies: ["React", "Tailwindcss"],
    link: "#",
    image: imageThree,
    height: "medium"
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "Creative portfolio with 3D animations and interactive elements.",
    technologies: ["React", "Tailwindcss", "React"],
    link: "#",
    image: imageThree1,
    height: "short"
  },
  {
    id: 4,
    title: "Task Manager",
    description: "Collaborative task management app with team features.",
    technologies: ["React", "Tailwind css"],
    link: "#",
    image: imageFour,
    height: "medium"
  },
  {
    id: 5,
    title: "Quiz App",
    description: "It Takes you sample questions .",
    technologies: ["React", "Tailwind css"],
    link: "#",
    image: imageFive,
    height: "tall"
  },
  {
    id: 6,
    title: "Desing",
    description: "Its Simple Desing I Do It.",
    technologies: ["React", "Tailwind css"],
    image: imageSix,

    link: "#",
    height: "short"
  },
  {
    id: 7,
    title: "Desing With Boxes",
    description: "Its Only For Funny.",
    technologies: ["React", "Tailwind css"],
    image: imageSeven,

    link: "#",
    height: "short"
  }
];

const displayProjects = projects.length > 0 ? projects : defaultProjects;

// Add this to your CSS or Tailwind config
// .card-tall { height: 500px; }
// .card-medium { height: 400px; }
// .card-short { height: 300px; }

return (
  <>
    {enableSpotlight && (
      <GlobalSpotlight
        gridRef={gridRef}
        disableAnimations={shouldDisableAnimations}
        enabled={enableSpotlight}
        spotlightRadius={spotlightRadius}
        glowColor={glowColor}
      />
    )}

    <div className="magic-bento-container py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12 text-white">
        Featured Projects
      </h2>

      <BentoCardGrid gridRef={gridRef}>
        {displayProjects.map((project) => {
          const heightClass = `card-${project.height || 'medium'}`;
          const baseClassName = `card ${heightClass} ${textAutoHide ? "card--text-autohide" : ""} ${enableBorderGlow ? "card--border-glow" : ""}`;
          
          const cardProps = {
            className: baseClassName,
            style: {
              backgroundColor: "#060010",
              "--glow-color": glowColor,
            }
          };

          // Unique design for each project
          const renderCustomCard = () => {
            switch (project.id) {
              case 1: // React Dashboard
                return (
                  <div className="bg-gray-900 rounded-xl p-6 flex flex-col justify-between shadow-xl hover:shadow-indigo-500 transition h-full">
                    <img src={project.image} alt={project.title} className="rounded-lg h-40 w-full object-cover mb-4" />
                    <h3 className="text-white text-2xl font-bold">{project.title}</h3>
                    <p className="text-gray-300 mt-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="bg-indigo-800 text-indigo-100 px-3 py-1 rounded-full text-xs">{tech}</span>
                      ))}
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Link to="/all" className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 flex-1 text-center">View</Link>
                      {/* <button onClick={() => setActiveProject(project.id)} className="border border-indigo-600 text-indigo-400 py-2 px-4 rounded hover:bg-indigo-800 flex-1">Details</button> */}
                    </div>
                  </div>
                );

              case 2: // E-commerce Platform
                return (
                  <div className="bg-gray-900 rounded-xl p-6 flex flex-col justify-between shadow-xl hover:shadow-indigo-500 transition h-full">
                    <img src={project.image} alt={project.title} className="h-32 w-full object-cover rounded mb-4" />
                    <h3 className="text-xl font-bold text-white">{project.title}</h3>
                    <p className="text-white mt-2">{project.description}</p>
                    <div className="flex gap-2 mt-3 flex-wrap">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="bg-indigo-800 text-indigo-100 px-3 py-1 rounded-full text-xs">{tech}</span>
                      ))}
                    </div>
                    <div className="flex mt-4 gap-3">
                      <Link to="/cal" className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 flex-1 text-center">View</Link>
                    </div>
                  </div>
                );

              case 3: // Portfolio Website
                return (
                  <div className="bg-gray-900 rounded-xl p-6 flex flex-col justify-between shadow-xl hover:shadow-indigo-500 transition h-full">
                    <img src={project.image} alt={project.title} className="h-40 w-full object-cover rounded mb-4 shadow-md" />
                    <h3 className="text-2xl font-semibold">{project.title}</h3>
                    <p className="mt-2 text-sm">{project.description}</p>
                    <div className="flex gap-2 mt-3 flex-wrap">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="bg-white/20 px-3 py-1 rounded-full text-xs">{tech}</span>
                      ))}
                    </div>
                    <div className="flex mt-4 gap-2">
                      <Link to="/por" className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 flex-1 text-center mt-[165px]">View</Link>
                    </div>
                  </div>
                );

              case 4: // Task Manager
                return (
  <div className="bg-gray-900 rounded-xl p-6 flex flex-col justify-between shadow-xl hover:shadow-indigo-500 transition h-full">
    
    {/* Image */}
    <img
      src={project.image}
      alt={project.title}
      className="h-40 ml-5 w-[450px] object-cover rounded mb-4 shadow-md mt-5"
    />

    {/* Text Section */}
    <div className="p-4 flex flex-col justify-between flex-1">
      <div>
        <h3 className="text-white font-bold text-xl">{project.title}</h3>
        <p className="text-white mt-2 text-sm">{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {project.technologies.map((tech, i) => (
            <span
              key={i}
              className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 flex gap-4">
        {/* <button className="text-indigo-600 font-medium hover:underline transition">Team View</button> */}
        <Link to="/task" className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 flex-1 text-center mt-[80px]">
          View
        </Link>
      </div>
    </div>
  </div>
);

              case 5: // Fitness Tracker
                return (
  <div className="bg-gray-900 rounded-xl p-6 flex flex-col justify-between shadow-xl hover:shadow-indigo-500 transition h-full">
               
                    <img src={project.image} alt={project.title} className="rounded-lg h-36 object-cover mb-4" />
                    <h3 className="text-2xl font-semibold">{project.title}</h3>
                    <p className="text-white mt-2">{project.description}</p>
                    <div className="flex gap-2 mt-3 flex-wrap">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="bg-indigo-700 px-3 py-1 rounded-full text-xs">{tech}</span>
                      ))}
                    </div>
                    <div className="flex mt-4 gap-2">
                      <Link to="/quiz" className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded text-center flex-1">View</Link>
                    </div>
                  </div>
                );

              case 6: // Recipe Finder
                return (
  <div className="bg-gray-900 rounded-xl p-6 flex flex-col justify-between shadow-xl hover:shadow-indigo-500 transition h-full">
                    <img src={project.image} alt={project.title} className="h-32 w-full object-cover rounded mb-3" />
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                    <p className="text-white text-sm mt-1">{project.description}</p>
                    <div className="flex gap-2 mt-2 flex-wrap">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="bg-yellow-200 text-yellow-800 px-2 py-1 text-xs rounded-full">{tech}</span>
                      ))}
                    </div>
                    <Link to="/productpage" className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded text-center ">View</Link>
                  </div>
                );

              case 7: // Weather App
                return (
  <div className="bg-gray-900 rounded-xl p-6 flex flex-col justify-between shadow-xl hover:shadow-indigo-500 transition h-full">
                    <img src={project.image} alt={project.title} className="h-40 w-full object-cover rounded mb-4" />
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <p className="text-white/80 mt-1">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="bg-white/20 text-white px-3 py-1 rounded-full text-xs">{tech}</span>
                      ))}
                    </div>
                    <Link to="/animated" className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded w-full text-center">View</Link>
                  </div>
                );

              default:
                return <div>Unknown project</div>;
            }
          };

          return (
            <div
              key={project.id}
              {...cardProps}
              onClick={() => setActiveProject(project.id)}
              ref={(el) => {
                if (!el) return;
                // ... your gridRef logic
              }}
            >
              {renderCustomCard()}
            </div>
          );
        })}
      </BentoCardGrid>
    </div>
  </>
);

};

export default MagicBento;