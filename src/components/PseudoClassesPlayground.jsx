import React, { useState } from 'react';

function PseudoClassesPlayground() {
  const [hoverColor, setHoverColor] = useState('#ef4444');
  const [focusColor, setFocusColor] = useState('#3b82f6');
  const [activeColor, setActiveColor] = useState('#6d28d9');

  // We use a <style> tag to inject the pseudo-class rules
  const dynamicStyles = `
    #pseudo-class-preview-wrapper a:hover { 
      color: ${hoverColor}; 
    }
    #pseudo-class-preview-wrapper input:focus { 
      border-color: ${focusColor}; 
      box-shadow: 0 0 5px ${focusColor}80; 
      outline: none; 
    }
    #pseudo-class-preview-wrapper button:active { 
      background-color: ${activeColor}; 
      transform: scale(0.95); 
    }
    /* Static rule for nth-child */
    #pseudo-class-preview-wrapper li:nth-child(2) { 
      font-weight: bold; 
      color: #d946ef; 
    }
  `;

  const cssCode = `<span class="token-selector">a:hover</span> {
  <span class="token-key">color</span>: <span class="token-value">${hoverColor}</span>;
}
<span class="token-selector">input:focus</span> {
  <span class="token-key">border-color</span>: <span class="token-value">${focusColor}</span>;
}
<span class="token-selector">button:active</span> {
  <span class="token-key">background-color</span>: <span class="token-value">${activeColor}</span>;
}
<span class="token-selector">li:nth-child(2)</span> {
  <span class="token-key">font-weight</span>: <span class="token-value">bold</span>;
}`;

  return (
    <>
      <style>{dynamicStyles}</style>
      <h2 className="text-2xl font-bold mb-4">Pseudo-classes</h2>
      <p className="mb-4">
        See how elements change on different states (<code>:hover</code>,{' '}
        <code>:focus</code>, <code>:active</code>).
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="mb-4">
              <label htmlFor="hover-color" className="font-medium">
                Link <code>:hover</code> color:
              </label>
              <input
                type="color"
                id="hover-color"
                value={hoverColor}
                onChange={(e) => setHoverColor(e.target.value)}
                className="ml-2 align-middle"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="focus-color" className="font-medium">
                Input <code>:focus</code> border:
              </label>
              <input
                type="color"
                id="focus-color"
                value={focusColor}
                onChange={(e) => setFocusColor(e.target.value)}
                className="ml-2 align-middle"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="active-color" className="font-medium">
                Button <code>:active</code> background:
              </label>
              <input
                type="color"
                id="active-color"
                value={activeColor}
                onChange={(e) => setActiveColor(e.target.value)}
                className="ml-2 align-middle"
              />
            </div>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">CSS Code</h3>
          <pre
            className="code-block"
            dangerouslySetInnerHTML={{ __html: cssCode }}
          />
        </div>
        {/* Right Column: Preview & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Preview</h3>
          <div
            id="pseudo-class-preview-wrapper" // Wrapper for scoped styles
            className="bg-gray-100 border border-gray-300 rounded p-4 space-y-4"
          >
            <p>
              <a href="#" onClick={(e) => e.preventDefault()}>
                Hover over this link
              </a>
            </p>
            <p>
              <input type="text" placeholder="Click to focus this input" />
            </p>
            <p>
              <button>Click and hold this button</button>
            </p>
            <ul className="list-disc pl-5">
              <li>Item 1</li>
              <li>Item 2 (<code>:nth-child(2)</code> is bold)</li>
              <li>Item 3</li>
            </ul>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;a href="#"&gt;Hover over this link&lt;/a&gt;
&lt;input type="text" placeholder="Click to focus..."&gt;
&lt;button&gt;Click and hold this button&lt;/button&gt;
&lt;ul&gt;
  &lt;li&gt;Item 1&lt;/li&gt;
  &lt;li&gt;Item 2 (:nth-child(2) is bold)&lt;/li&gt;
  &lt;li&gt;Item 3&lt;/li&gt;
&lt;/ul&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default PseudoClassesPlayground;