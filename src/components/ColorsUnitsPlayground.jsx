import React, { useState } from 'react';

function ColorsUnitsPlayground() {
  const [textColor, setTextColor] = useState('#1f2937');
  const [bgColor, setBgColor] = useState('#3b82f6');
  const [fontSize, setFontSize] = useState('16');
  const [fontSizeUnit, setFontSizeUnit] = useState('px');
  const [width, setWidth] = useState('100');
  const [widthUnit, setWidthUnit] = useState('%');

  const cssCode = `<span class="token-selector">#colors-units-target</span> {
  <span class="token-key">color</span>: <span class="token-value">${textColor}</span>;
  <span class="token-key">background-color</span>: <span class="token-value">${bgColor}</span>;
  <span class="token-key">font-size</span>: <span class="token-value">${fontSize}${fontSizeUnit}</span>;
  <span class="token-key">width</span>: <span class="token-value">${width}${widthUnit}</span>;
}`;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Colors & Units</h2>
      <p className="mb-4">
        See how different color values and units change an element.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            {/* Text Color */}
            <div className="mb-4">
              <label htmlFor="text-color" className="font-medium">
                Text Color:
              </label>
              <input
                type="color"
                id="text-color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="ml-2 align-middle"
              />
              <span className="font-mono ml-2">{textColor}</span>
            </div>
            {/* Background Color */}
            <div className="mb-4">
              <label htmlFor="bg-color" className="font-medium">
                Background Color:
              </label>
              <input
                type="color"
                id="bg-color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="ml-2 align-middle"
              />
              <span className="font-mono ml-2">{bgColor}</span>
            </div>
            {/* Font Size */}
            <div className="mb-4">
              <label htmlFor="font-size" className="font-medium block mb-1">
                Font Size:{' '}
                <span className="font-mono text-blue-600">
                  {fontSize}
                  {fontSizeUnit}
                </span>
              </label>
              <input
                type="range"
                id="font-size"
                min="1"
                max="40"
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value)}
                className="w-full"
              />
              <select
                value={fontSizeUnit}
                onChange={(e) => setFontSizeUnit(e.target.value)}
                className="mt-1 p-1 border rounded"
              >
                <option value="px">px</option>
                <option value="em">em (relative to parent)</option>
                <option value="rem">rem (relative to root)</option>
              </select>
            </div>
            {/* Width */}
            <div className="mb-4">
              <label htmlFor="width" className="font-medium block mb-1">
                Width:{' '}
                <span className="font-mono text-blue-600">
                  {width}
                  {widthUnit}
                </span>
              </label>
              <input
                type="range"
                id="width"
                min="20"
                max="100"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                className="w-full"
              />
              <select
                value={widthUnit}
                onChange={(e) => setWidthUnit(e.target.value)}
                className="mt-1 p-1 border rounded"
              >
                <option value="%">%</option>
                <option value="px">px</option>
                <option value="vw">vw (viewport width)</option>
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
          <div
            className="bg-gray-100 border border-gray-300 rounded p-4"
            style={{ fontSize: '16px' }}
          >
            <div
              id="colors-units-target"
              className="p-4 rounded"
              style={{
                color: textColor,
                backgroundColor: bgColor,
                fontSize: `${fontSize}${fontSizeUnit}`,
                width: `${width}${widthUnit}`,
                transition: 'all 0.2s',
              }}
            >
              Text & Background Colors and Units
            </div>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div id="colors-units-target"&gt;
  Text & Background Colors and Units
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default ColorsUnitsPlayground;