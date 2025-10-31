import React, { useState } from 'react';

function PseudoElementsPlayground() {
  const [beforeContent, setBeforeContent] = useState('START: ');
  const [afterContent, setAfterContent] = useState(' :END');

  // Helper to escape quotes for the CSS string
  const escapeCSSString = (str) => str.replace(/"/g, '\\"');

  const dynamicStyles = `
    #pseudo-element-box::before { 
      content: "${escapeCSSString(beforeContent)}";
      font-weight: bold; 
      color: #dc2626; /* red-600 */
      margin-right: 10px;
    }
    #pseudo-element-box::after { 
      content: "${escapeCSSString(afterContent)}";
      font-weight: bold; 
      color: #166534; /* green-800 */
      margin-left: 10px;
    }
  `;

  const cssCode = `<span class="token-selector">#pseudo-element-box::before</span> {
  <span class="token-key">content</span>: <span class="token-string">"${beforeContent}"</span>;
  <span class="token-key">font-weight</span>: <span class="token-value">bold</span>;
  <span class="token-key">color</span>: <span class="token-value">#dc2626</span>;
}
<span class="token-selector">#pseudo-element-box::after</span> {
  <span class="token-key">content</span>: <span class="token-string">"${afterContent}"</span>;
  <span class="token-key">font-weight</span>: <span class="token-value">bold</span>;
  <span class="token-key">color</span>: <span class="token-value">#166534</span>;
}`;

  return (
    <>
      <style>{dynamicStyles}</style>
      <h2 className="text-2xl font-bold mb-4">Pseudo-elements</h2>
      <p className="mb-4">
        Use <code>::before</code> and <code>::after</code> to add content to an
        element.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="mb-4">
              <label htmlFor="before-content" className="font-medium">
                <code>::before</code> content:
              </label>
              <input
                type="text"
                id="before-content"
                value={beforeContent}
                onChange={(e) => setBeforeContent(e.target.value)}
                className="mt-1 p-2 border rounded w-full font-mono"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="after-content" className="font-medium">
                <code>::after</code> content:
              </label>
              <input
                type="text"
                id="after-content"
                value={afterContent}
                onChange={(e) => setAfterContent(e.target.value)}
                className="mt-1 p-2 border rounded w-full font-mono"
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
          <div className="bg-gray-100 border border-gray-300 rounded p-4">
            <div id="pseudo-element-box">This is the main content</div>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div id="pseudo-element-box"&gt;
  This is the main content
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default PseudoElementsPlayground;