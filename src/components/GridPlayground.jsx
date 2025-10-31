import React, { useState } from 'react';

function GridPlayground() {
  const [columns, setColumns] = useState('1fr 1fr 1fr');
  const [rows, setRows] = useState('100px 100px');
  const [gap, setGap] = useState('10');

  const cssCode = `<span class="token-selector">#grid-container</span> {
  <span class="token-key">display</span>: <span class="token-value">grid</span>;
  <span class="token-key">grid-template-columns</span>: <span class="token-value">${columns}</span>;
  <span class="token-key">grid-template-rows</span>: <span class="token-value">${rows}</span>;
  <span class="token-key">gap</span>: <span class="token-value">${gap}px</span>;
}`;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Grid</h2>
      <p className="mb-4">
        Define the grid layout with text properties.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">
            Grid Container Controls
          </h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            {/* grid-template-columns */}
            <div className="mb-4">
              <label htmlFor="grid-cols" className="font-medium">
                <code>grid-template-columns</code>:
              </label>
              <input
                type="text"
                id="grid-cols"
                value={columns}
                onChange={(e) => setColumns(e.target.value)}
                className="mt-1 p-2 border rounded w-full font-mono"
              />
              <p className="text-xs text-gray-500 mt-1">
                Try: <code>1fr 1fr</code>, <code>100px 1fr</code>,{' '}
                <code>repeat(3, 1fr)</code>
              </p>
            </div>
            {/* grid-template-rows */}
            <div className="mb-4">
              <label htmlFor="grid-rows" className="font-medium">
                <code>grid-template-rows</code>:
              </label>
              <input
                type="text"
                id="grid-rows"
                value={rows}
                onChange={(e) => setRows(e.target.value)}
                className="mt-1 p-2 border rounded w-full font-mono"
              />
              <p className="text-xs text-gray-500 mt-1">
                Try: <code>100px</code>, <code>1fr 2fr</code>
              </p>
            </div>
            {/* gap */}
            <div className="mb-4">
              <label htmlFor="grid-gap" className="font-medium block mb-1">
                Gap: <span className="font-mono text-blue-600">{gap}px</span>
              </label>
              <input
                type="range"
                id="grid-gap"
                min="0"
                max="30"
                value={gap}
                onChange={(e) => setGap(e.target.value)}
                className="w-full"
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
            id="grid-container"
            style={{
              gridTemplateColumns: columns,
              gridTemplateRows: rows,
              gap: `${gap}px`,
            }}
          >
            <div className="grid-item">1</div>
            <div className="grid-item">2</div>
            <div className="grid-item">3</div>
            <div className="grid-item">4</div>
            <div className="grid-item">5</div>
            <div className="grid-item">6</div>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div id="grid-container"&gt;
  &lt;div class="grid-item"&gt;1&lt;/div&gt;
  &lt;div class="grid-item"&gt;2&lt;/div&gt;
  &lt;div class="grid-item"&gt;3&lt;/div&gt;
  &lt;div class="grid-item"&gt;4&lt;/div&gt;
  &lt;div class="grid-item"&gt;5&lt;/div&gt;
  &lt;div class="grid-item"&gt;6&lt;/div&gt;
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default GridPlayground;