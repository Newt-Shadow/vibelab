import React from 'react';

function MainContent({ children }) {
  return (
    // The "w-full" class is removed to fix the horizontal scrollbar
    <main id="main-content" className="p-4 md:p-8">
      {children}
    </main>
  );
}

export default MainContent;