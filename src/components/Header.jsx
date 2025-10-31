import React from 'react';

// --- ADD NEW PROPS ---
function Header({ 
  demoStylesActive, 
  setDemoStylesActive, 
  isMobileMenuOpen, 
  setIsMobileMenuOpen 
}) {
  return (
    <header id="main-header" className="shadow-md p-4 sticky top-0 z-50">
      {/* --- MODIFIED THIS DIV --- */}
      <div className="container mx-auto flex justify-between items-center">

        {/* --- 1. ADD HAMBURGER BUTTON --- */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-white p-1 rounded-md md:hidden" // Show only on mobile
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            // Close Icon (X)
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hamburger Icon
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
        
        {/* --- 2. MODIFY TITLE CLASSES --- */}
        <h1 className="text-xl sm:text-3xl font-bold text-white text-center flex-grow md:flex-grow-0">
          HTML, CSS & JS Playground
        </h1>
        
        {/* --- 3. HIDE TOGGLE ON MOBILE --- */}
        <div className="hidden md:flex items-center space-x-4 bg-white/30 p-2 rounded-lg">
          <span className="text-sm font-medium text-white">
            Toggle All Demo CSS
          </span>
          <label
            htmlFor="master-toggle"
            className="relative inline-flex items-center cursor-pointer"
          >
            <input
              type="checkbox"
              id="master-toggle"
              className="sr-only peer"
              checked={demoStylesActive}
              onChange={(e) => setDemoStylesActive(e.target.checked)}
            />
            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
          </label>
        </div>

        {/* --- 4. ADD SPACER FOR MOBILE --- */}
        <div className="w-8 md:hidden" /> 

      </div>
    </header>
  );
}

export default Header;