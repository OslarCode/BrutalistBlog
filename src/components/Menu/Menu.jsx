import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const Menu = ({ isOpen, toggleMenu }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed top-0 left-0 w-full h-full bg-white z-50 border-r-4 border-black px-6 py-8"
        >
          {/* Botón de cerrar (X) */}
          <button
            onClick={toggleMenu}
            aria-label="Cerrar menú"
            className="absolute top-6 right-6 z-50 w-10 h-10 flex items-center justify-center group"
          >
            <div className="w-6 h-6 relative">
              {/* Línea diagonal superior */}
              <span className="absolute top-1/2 left-0 w-full h-[2px] bg-black rotate-45"></span>
              {/* Línea diagonal inferior */}
              <span className="absolute top-1/2 left-0 w-full h-[2px] bg-black -rotate-45"></span>
            </div>
          </button>

          <nav className="mb-8 mt-16">
            <ul className="flex flex-col gap-6 text-2xl font-bold uppercase text-black">
              <li>
                <a href="#" className="hover:underline">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Tags
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <footer className="pt-8 border-t border-black">
            <ul className="flex flex-col gap-4 text-base text-gray-700 font-mono">
              <li>
                <a href="#" className="hover:text-black">
                  → Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-black">
                  → Subscribe
                </a>
              </li>
            </ul>
          </footer>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default Menu;
