import React, { useState } from 'react';

function PositioningPlayground() {
  const [position, setPosition] = useState('static');
  const [top, setTop] = useState('0');
  const [left, setLeft] = useState('0');
  const [zIndex, setZIndex] = useState('10');

  const cssCode = `<span class="token-selector">#position-parent</span> {
  <span class="token-key">position</span>: <span class="token-value">relative</span>;
}
<span class="token-selector">#position-child-1</span> {
  <span class="token-key">position</span>: <span class="token-value">${position}</span>;
  <span class="token-key">top</span>: <span class="token-value">${top}px</span>;
  <span class="token-key">left</span>: <span class="token-value">${left}px</span>;
  <span class="token-key">z-index</span>: <span class="token-value">${zIndex}</span>;
}
<span class="token-selector">#position-child-2</span> {
  <span class="token-key">position</span>: <span class="token-value">relative</span>;
  <span class="token-key">top</span>: <span class="token-value">40px</span>;
  <span class="token-key">left</span>: <span class="token-value">40px</span>;
  <span class="token-key">z-index</span>: <span class="token-value">5</span>;
}`;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Positioning</h2>
      <p className="mb-4">
        Change the <code>position</code> of the blue box. The parent is{' '}
        <code>position: relative</code>.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls (for Blue Box)</h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            {/* Position */}
            <div className="mb-4">
              <label htmlFor="position-select" className="font-medium">
                <code>position</code>:
              </label>
              <select
                id="position-select"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="mt-1 p-2 border rounded w-full"
              >
                <option value="static">static</option>
                <option value="relative">relative</option>
                <option value="absolute">absolute</option>
                <option value="fixed">fixed</option>
              </select>
            </div>
            {/* Top */}
            <div className="mb-4">
              <label htmlFor="position-top" className="font-medium block mb-1">
                Top: <span className="font-mono text-blue-600">{top}px</span>
              </label>
              <input
                type="range"
                id="position-top"
                min="-50"
                max="200"
                value={top}
                onChange={(e) => setTop(e.target.value)}
                className="w-full"
              />
            </div>
            {/* Left */}
            <div className="mb-4">
              <label htmlFor="position-left" className="font-medium block mb-1">
                Left: <span className="font-mono text-blue-600">{left}px</span>
              </label>
              <input
                type="range"
                id="position-left"
                min="-50"
                max="300"
                value={left}
                onChange={(e) => setLeft(e.target.value)}
                className="w-full"
              />
            </div>
            {/* Z-Index */}
            <div className="mb-4">
              <label
                htmlFor="position-zindex"
                className="font-medium block mb-1"
              >
                Z-Index (Blue):{' '}
                <span className="font-mono text-blue-600">{zIndex}</span>
              </label>
              <input
                type="range"
                id="position-zindex"
                min="0"
                max="20"
                value={zIndex}
                onChange={(e) => setZIndex(e.target.value)}
                className="w-full"
              />
              <p className="text-xs text-gray-500 mt-1">
                The red box has <code>z-index: 5</code>. A higher z-index
                appears on top.
              </p>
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
          <div id="position-parent">
            <div
              id="position-child-1"
              className="position-box"
              style={{
                position: position,
                top: `${top}px`,
                left: `${left}px`,
                zIndex: zIndex,
              }}
            >
              Blue
            </div>
            <div id="position-child-2" className="position-box">
              Red (z: 5)
            </div>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div id="position-parent"&gt;
  &lt;div id="position-child-1"&gt;Blue&lt;/div&gt;
  &lt;div id="position-child-2"&gt;Red (z: 5)&lt;/div&gt;
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default PositioningPlayground;