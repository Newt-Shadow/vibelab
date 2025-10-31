import React, { useState } from 'react';

function TransformsPlayground() {
  const [translateX, setTranslateX] = useState('0');
  const [translateY, setTranslateY] = useState('0');
  const [scale, setScale] = useState('1');
  const [rotate, setRotate] = useState('0');
  const [skewX, setSkewX] = useState('0');

  const transformString = `translateX(${translateX}px) translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg) skewX(${skewX}deg)`;

  const cssCode = `<span class="token-selector">#transform-box</span> {
  <span class="token-key">transform</span>: <span class="token-value">${transformString.replace(
    / /g,
    '\n    '
  )}</span>;
}`;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Transforms</h2>
      <p className="mb-4">Combine multiple 2D transforms.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            {/* Translate X */}
            <div className="mb-4">
              <label
                htmlFor="translate-x"
                className="font-medium block mb-1"
              >
                Translate X:{' '}
                <span className="font-mono text-blue-600">{translateX}px</span>
              </label>
              <input
                type="range"
                id="translate-x"
                min="-100"
                max="100"
                value={translateX}
                onChange={(e) => setTranslateX(e.target.value)}
                className="w-full"
              />
            </div>
            {/* Translate Y */}
            <div className="mb-4">
              <label
                htmlFor="translate-y"
                className="font-medium block mb-1"
              >
                Translate Y:{' '}
                <span className="font-mono text-blue-600">{translateY}px</span>
              </label>
              <input
                type="range"
                id="translate-y"
                min="-100"
                max="100"
                value={translateY}
                onChange={(e) => setTranslateY(e.target.value)}
                className="w-full"
              />
            </div>
            {/* Scale */}
            <div className="mb-4">
              <label htmlFor="scale" className="font-medium block mb-1">
                Scale:{' '}
                <span className="font-mono text-blue-600">{scale}</span>
              </label>
              <input
                type="range"
                id="scale"
                min="0.5"
                max="2"
                value={scale}
                step="0.1"
                onChange={(e) => setScale(e.target.value)}
                className="w-full"
              />
            </div>
            {/* Rotate */}
            <div className="mb-4">
              <label htmlFor="rotate" className="font-medium block mb-1">
                Rotate:{' '}
                <span className="font-mono text-blue-600">{rotate}deg</span>
              </label>
              <input
                type="range"
                id="rotate"
                min="-180"
                max="180"
                value={rotate}
                onChange={(e) => setRotate(e.target.value)}
                className="w-full"
              />
            </div>
            {/* Skew X */}
            <div className="mb-4">
              <label htmlFor="skew-x" className="font-medium block mb-1">
                Skew X:{' '}
                <span className="font-mono text-blue-600">{skewX}deg</span>
              </label>
              <input
                type="range"
                id="skew-x"
                min="-45"
                max="45"
                value={skewX}
                onChange={(e) => setSkewX(e.target.value)}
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
          <div className="h-64 flex items-center justify-center bg-gray-100 border border-gray-300 rounded overflow-hidden">
            <div id="transform-box" style={{ transform: transformString }}>
              Transform Me
            </div>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div id="transform-box"&gt;
  Transform Me
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default TransformsPlayground;
