import React from "react";

const Header = ({ toggleMenu, isMenuOpen }) => {
  return (
    <header className="z-50 relative w-full border-b-4 border-black bg-white px-4 py-4">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold uppercase tracking-tighter text-black">
          React Blog
        </h1>

        {/* Botón hamburguesa para abrir el menú */}
        {!isMenuOpen && (
          <button
            onClick={toggleMenu}
            aria-label="Abrir menú"
            className="w-10 h-10 flex items-center justify-center relative group"
          >
            <div className="w-6 h-4 relative">
              <span className="absolute block h-[2px] w-full bg-black top-0"></span>
              <span className="absolute block h-[2px] w-full bg-black top-1/2 -translate-y-1/2"></span>
              <span className="absolute block h-[2px] w-full bg-black bottom-0"></span>
            </div>
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
