import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

// Import ALL playground components
import HtmlPlayground from './components/HtmlPlayground';
import CssSelectorsPlayground from './components/CssSelectorsPlayground';
import ColorsUnitsPlayground from './components/ColorsUnitsPlayground';
import TypographyPlayground from './components/TypographyPlayground';
import BoxModelPlayground from './components/BoxModelPlayground';
import DisplayPlayground from './components/DisplayPlayground';
import PositioningPlayground from './components/PositioningPlayground';
import FloatPlayground from './components/FloatPlayground';
import FlexboxPlayground from './components/FlexboxPlayground';
import GridPlayground from './components/GridPlayground';
import PseudoClassesPlayground from './components/PseudoClassesPlayground';
import PseudoElementsPlayground from './components/PseudoElementsPlayground';
import TransformsPlayground from './components/TransformsPlayground';
import TransitionsPlayground from './components/TransitionsPlayground';
import AnimationsPlayground from './components/AnimationsPlayground';
import ResponsivePlayground from './components/ResponsivePlayground';
import JsVariablesPlayground from './components/JsVariablesPlayground';
import JsDomPlayground from './components/JsDomPlayground';
import JsEventsPlayground from './components/JsEventsPlayground';

// A map to easily render the correct component
const playgroundComponents = {
  'html-elements': <HtmlPlayground />,
  'css-selectors': <CssSelectorsPlayground />,
  'colors-units': <ColorsUnitsPlayground />,
  'typography': <TypographyPlayground />,
  'box-model': <BoxModelPlayground />,
  'display-visibility': <DisplayPlayground />,
  'positioning': <PositioningPlayground />,
  'float-clear': <FloatPlayground />,
  'flexbox': <FlexboxPlayground />,
  'grid': <GridPlayground />,
  'pseudo-classes': <PseudoClassesPlayground />,
  'pseudo-elements': <PseudoElementsPlayground />,
  'transforms': <TransformsPlayground />,
  'transitions': <TransitionsPlayground />,
  'animations': <AnimationsPlayground />,
  'responsive': <ResponsivePlayground />,
  'js-vars-functions': <JsVariablesPlayground />,
  'js-dom-manipulation': <JsDomPlayground />,
  'js-events': <JsEventsPlayground />,
};

// Data for the sidebar
const sidebarNav = [
  {
    category: 'HTML',
    links: [{ id: 'html-elements', name: 'Elements ' }],
  },
  {
    category: 'CSS Basics',
    links: [
      { id: 'css-selectors', name: 'Selectors' },
      { id: 'colors-units', name: 'Colors & Units' },
      { id: 'typography', name: 'Typography' },
      { id: 'box-model', name: 'Box Model' },
      { id: 'display-visibility', name: 'Display & Visibility' },
    ],
  },
  {
    category: 'CSS Layout',
    links: [
      { id: 'positioning', name: 'Positioning' },
      { id: 'float-clear', name: 'Float & Clear' },
      { id: 'flexbox', name: 'Flexbox' },
      { id: 'grid', name: 'Grid' },
    ],
  },
  {
    category: 'CSS Advanced',
    links: [
      { id: 'pseudo-classes', name: 'Pseudo-classes' },
      { id: 'pseudo-elements', name: 'Pseudo-elements' },
      { id: 'transforms', name: 'Transforms' },
      { id: 'transitions', name: 'Transitions' },
      { id: 'animations', name: 'Animations' },
      { id: 'responsive', name: 'Responsive' },
    ],
  },
  {
    category: 'JavaScript Basics',
    links: [
      { id: 'js-vars-functions', name: 'Variables & Functions' },
      { id: 'js-dom-manipulation', name: 'DOM Manipulation' },
      { id: 'js-events', name: 'Event Listeners' },
    ],
  },
];

function App() {
  const [activeSection, setActiveSection] = useState('html-elements');
  const [demoStylesActive, setDemoStylesActive] = useState(true);

  // Updated overrideStyles to include the JS components
  const overrideStyles = `
    #typography-target, .box-model-preview, #box-model-margin, #box-model-border, #box-model-padding, #box-model-content, .display-demo-box, #position-parent, .position-box, #float-parent, #float-box, #pseudo-element-box, #flex-container, .flex-item, #grid-container, .grid-item, #transform-box, #transition-box, #animation-box, #responsive-resizable-pane, #js-dom-target, #js-event-target { 
      all: unset !important; 
    }
    #selector-preview-wrapper p, #selector-preview-wrapper .highlight, #selector-preview-wrapper #unique {
      all: unset !Mimportant;
    }
    #responsive-target.is-small {
      all: unset !important;
    }
    /* Unset the JS DOM target's highlight class */
    #js-dom-target.highlight-class {
      all: unset !important;
    }
  `;

  return (
    <>
      {!demoStylesActive && (
        <style id="master-override">{overrideStyles}</style>
      )}

      <Header
        demoStylesActive={demoStylesActive}
        setDemoStylesActive={setDemoStylesActive}
      />
      
      {/* The <div className="flex"> wrapper was removed from here.
        The Sidebar is fixed, and MainContent has a margin-left rule
        in index.css to handle the layout.
      */}

      <Sidebar
        navItems={sidebarNav}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      <MainContent>
        {sidebarNav.flatMap((category) =>
          category.links.map((link) => (
            <section
              key={link.id}
              id={link.id}
              className="playground-section bg-white p-6 rounded-lg shadow-lg"
              style={{
                display: activeSection === link.id ? 'block' : 'none',
              }}
            >
              {playgroundComponents[link.id] || (
                <div>
                  <h2 className="text-2xl font-bold mb-4">{link.name}</h2>
                  <p>This component hasn't been created yet.</p>
                </div>
              )}
            </section>
          ))
        )}
      </MainContent>
    </>
  );
}

export default App;