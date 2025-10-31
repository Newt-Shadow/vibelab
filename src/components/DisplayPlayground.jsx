import React, { useState } from 'react';

function DisplayPlayground() {
  const [display, setDisplay] = useState('inline');
  const [visibility, setVisibility] = useState('visible');

  const cssCode = `<span class="token-selector">.display-demo-box</span> {
  <span class="token-key">display</span>: <span class="token-value">${display}</span>;
  <span class="token-key">visibility</span>: <span class="token-value">${visibility}</span>;
}`;

  const htmlCode = `Here is some text before.
&lt;span class="display-demo-box"&gt;Item 1&lt;/span&gt;
&lt;span class="display-demo-box"&gt;Item 2&lt;/span&gt;
&lt;span class="display-demo-box"&gt;Item 3&lt;/span&gt;
Here is some text after.`;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Display & Visibility</h2>
      <p className="mb-4">
        Change the <code>display</code> property of the items.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            <label htmlFor="display-select" className="font-medium">
              <code>display</code> property for items:
            </label>
            <select
              id="display-select"
              value={display}
              onChange={(e) => setDisplay(e.target.value)}
              className="mt-1 p-2 border rounded w-full"
            >
              <option value="inline">inline (default for span)</option>
              <option value="block">block</option>
              <option value="inline-block">inline-block</option>
              <option value="none">none</option>
            </select>

            <label
              htmlFor="visibility-toggle"
              className="font-medium mt-4 flex items-center"
            >
              <input
                type="checkbox"
                id="visibility-toggle"
                className="mr-2"
                checked={visibility === 'hidden'}
                onChange={(e) =>
                  setVisibility(e.target.checked ? 'hidden' : 'visible')
                }
              />
              <code>visibility: hidden</code>
            </label>
            <p className="text-xs text-gray-500 mt-1">
              Note how <code>visibility: hidden</code> hides the element but
              keeps its space, while <code>display: none</code> removes it
              completely.
            </p>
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
            id="display-preview"
            className="bg-gray-100 border border-gray-300 rounded p-4"
          >
            Here is some text before.
            <span
              className="display-demo-box"
              style={{ display: display, visibility: visibility }}
            >
              Item 1
            </span>
            <span
              className="display-demo-box"
              style={{ display: display, visibility: visibility }}
            >
              Item 2
            </span>
            <span
              className="display-demo-box"
              style={{ display: display, visibility: visibility }}
            >
              Item 3
            </span>
            Here is some text after.
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">{htmlCode}</pre>
        </div>
      </div>
    </>
  );
}

export default DisplayPlayground;