import React, { useState } from 'react';

function TransitionsPlayground() {
  const [property, setProperty] = useState('all');
  const [duration, setDuration] = useState('0.3');
  const [timing, setTiming] = useState('ease');

  const cssCode = `<span class="token-selector">#transition-box</span> {
  <span class="token-key">transition-property</span>: <span class="token-value">${property}</span>;
  <span class="token-key">transition-duration</span>: <span class="token-value">${duration}s</span>;
  <span class="token-key">transition-timing-function</span>: <span class="token-value">${timing}</span>;
}

<span class="token-selector">#transition-box:hover</span> {
  <span class="token-key">background-color</span>: <span class="token-value">#ec4899</span>;
  <span class="token-key">transform</span>: <span class="token-value">scale(1.2) rotate(15deg)</span>;
}`;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Transitions</h2>
      <p className="mb-4">Control how an element animates on hover.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            {/* Property */}
            <div className="mb-4">
              <label htmlFor="transition-property" className="font-medium">
                <code>transition-property</code>:
              </label>
              <select
                id="transition-property"
                value={property}
                onChange={(e) => setProperty(e.target.value)}
                className="mt-1 p-2 border rounded w-full"
              >
                <option value="all">all</option>
                <option value="background-color">background-color</option>
                <option value="transform">transform</option>
                <option value="background-color, transform">
                  background-color, transform
                </option>
              </select>
            </div>
            {/* Duration */}
            <div className="mb-4">
              <label
                htmlFor="transition-duration"
                className="font-medium block mb-1"
              >
                Duration:{' '}
                <span className="font-mono text-blue-600">{duration}s</span>
              </label>
              <input
                type="range"
                id="transition-duration"
                min="0.1"
                max="2"
                value={duration}
                step="0.1"
                onChange={(e) => setDuration(e.target.value)}
                className="w-full"
              />
            </div>
            {/* Timing Function */}
            <div className="mb-4">
              <label htmlFor="transition-timing" className="font-medium">
                <code>transition-timing-function</code>:
              </label>
              <select
                id="transition-timing"
                value={timing}
                onChange={(e) => setTiming(e.target.value)}
                className="mt-1 p-2 border rounded w-full"
              >
                <option value="ease">ease</option>
                <option value="linear">linear</option>
                <option value="ease-in">ease-in</option>
                <option value="ease-out">ease-out</option>
                <option value="ease-in-out">ease-in-out</option>
              </select>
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
          <div className="h-64 flex items-center justify-center bg-gray-100 border border-gray-300 rounded">
            <div
              id="transition-box"
              style={{
                transition: `${property} ${duration}s ${timing}`,
              }}
            >
              Hover Over Me!
            </div>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div id="transition-box"&gt;
  Hover Over Me!
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default TransitionsPlayground;