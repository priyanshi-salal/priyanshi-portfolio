import React, { useState, useEffect } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const [showmenu, setShowMenu] = useState(false);
  const [active, setActive] = useState("home");

  // scroll active logic
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "contact"];

      sections.forEach((section) => {
        const element = document.getElementById(section);

        if (element) {
          const rect = element.getBoundingClientRect();

          if (rect.top <= 150 && rect.bottom >= 150) {
            setActive(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <a href="#" className="text-3xl font-bold text-white">
            Priyanshi
            <span className="text-purple">Salal</span>
            <div className="w-4 h-4 bg-purple rounded-full"></div>
          </a>
        </div>

        <div className="hidden md:flex space-x-10">
          {/* Home */}
          <a
            href="#home"
            onClick={() => setActive("home")}
            className={`relative transition duration-300 group ${active === "home" ? "text-purple" : "text-white/80"}`}
          >
            <span>Home</span>
            <span
              className={`absolute left-0 bottom-1 h-0.5 bg-purple transition-all duration-300 
                        ${active === "home" ? "w-full" : "w-0 group-hover:w-full"}`}
            ></span>
          </a>

          {/* About */}
          <a
            href="#about"
            onClick={() => setActive("about")}
            className={`relative transition duration-300 group ${active === "about" ? "text-purple" : "text-white/80"}`}
          >
            <span>About</span>
            <span
              className={`absolute left-0 bottom-1 h-0.5 bg-purple transition-all duration-300 
                        ${active === "about" ? "w-full" : "w-0 group-hover:w-full"}`}
            ></span>
          </a>

          {/* Skills */}
          <a
            href="#skills"
            onClick={() => setActive("skills")}
            className={`relative transition duration-300 group ${active === "skills" ? "text-purple" : "text-white/80"}`}
          >
            <span>Skills</span>
            <span
              className={`absolute left-0 bottom-1 h-0.5 bg-purple transition-all duration-300 
                        ${active === "skills" ? "w-full" : "w-0 group-hover:w-full"}`}
            ></span>
          </a>

          {/* Projects */}
          <a
            href="#projects"
            onClick={() => setActive("projects")}
            className={`relative transition duration-300 group ${active === "projects" ? "text-purple" : "text-white/80"}`}
          >
            <span>Projects</span>
            <span
              className={`absolute left-0 bottom-1 h-0.5 bg-purple transition-all duration-300 
                        ${active === "projects" ? "w-full" : "w-0 group-hover:w-full"}`}
            ></span>
          </a>

          {/* Contact */}
          <a
            href="#contact"
            onClick={() => setActive("contact")}
            className={`relative transition duration-300 group ${active === "contact" ? "text-purple" : "text-white/80"}`}
          >
            <span>Contact</span>
            <span
              className={`absolute left-0 bottom-1 h-0.5 bg-purple transition-all duration-300 
                        ${active === "contact" ? "w-full" : "w-0 group-hover:w-full"}`}
            ></span>
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          {showmenu ? (
            <FaXmark
              onClick={() => setShowMenu(!showmenu)}
              className="text-2xl cursor-pointer"
            />
          ) : (
            <FaBars
              onClick={() => setShowMenu(!showmenu)}
              className="text-2xl cursor-pointer"
            />
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
