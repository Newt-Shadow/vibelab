import React from 'react';

function Sidebar({ navItems, activeSection, setActiveSection }) {
  return (
   <nav
  id="main-nav"
  className="relative md:fixed md:top-[88px] md:left-0 md:h-[calc(100vh-88px)] overflow-y-auto"
>
      <div className="pb-8">
        {navItems.map((category) => (
          <React.Fragment key={category.category}>
            <h3 className="nav-category">{category.category}</h3>
            {category.links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${
                  activeSection === link.id ? 'active' : ''
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveSection(link.id);
                  // Update URL hash for history
                  window.history.pushState(null, null, `#${link.id}`); // <-- CHANGED THIS LINE
                }}
              >
                {link.name}
              </a>
            ))}
          </React.Fragment>
        ))}
      </div>
    </nav>
  );
}

export default Sidebar;