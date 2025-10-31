import React from 'react';

function Header({ demoStylesActive, setDemoStylesActive }) {
  return (
    <header id="main-header" className="shadow-md p-4 sticky top-0 z-50">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-bold text-white">
          HTML, CSS & JS Playground
        </h1>
        <div className="flex items-center space-x-4 bg-white/30 p-2 rounded-lg">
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
      </div>
    </header>
  );
}

export default Header;