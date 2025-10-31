import React, { useState } from 'react';

function BoxModelPlayground() {
  const [padding, setPadding] = useState('20');
  const [borderWidth, setBorderWidth] = useState('5');
  const [borderStyle, setBorderStyle] = useState('solid');
  const [margin, setMargin] = useState('20');
  const [boxSizing, setBoxSizing] = useState('content-box');

  const cssCode = `<span class="token-comment">/* Outer-most element */</span>
<span class="token-selector">#box-model-margin</span> {
  <span class="token-key">margin</span>: <span class="token-value">${margin}px</span>;
}
<span class="token-selector">#box-model-border</span> {
  <span class="token-key">border</span>: <span class="token-value">${borderWidth}px ${borderStyle} #60a5fa</span>;
}
<span class="token-selector">#box-model-padding</span> {
  <span class="token-key">padding</span>: <span class="token-value">${padding}px</span>;
}
<span class="token-selector">#box-model-content</span> {
  <span class="token-key">box-sizing</span>: <span class="token-value">${boxSizing}</span>;
}`;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">CSS Box Model</h2>
      <p className="mb-4">
        Use the sliders to adjust padding, border, and margin.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            {/* Padding */}
            <div className="mb-4">
              <label htmlFor="padding-slider" className="font-medium block mb-1">
                Padding:{' '}
                <span className="font-mono text-blue-600">{padding}px</span>
              </label>
              <input
                type="range"
                id="padding-slider"
                min="0"
                max="50"
                value={padding}
                onChange={(e) => setPadding(e.target.value)}
                className="w-full"
              />
            </div>
            {/* Border */}
            <div className="mb-4">
              <label
                htmlFor="border-slider"
                className="font-medium block mb-1"
              >
                Border Width:{' '}
                <span className="font-mono text-blue-600">{borderWidth}px</span>
              </label>
              <input
                type="range"
                id="border-slider"
                min="0"
                max="20"
                value={borderWidth}
                onChange={(e) => setBorderWidth(e.target.value)}
                className="w-full"
              />
              <select
                value={borderStyle}
                onChange={(e) => setBorderStyle(e.target.value)}
                className="mt-1 p-1 border rounded"
              >
                <option value="solid">solid</option>
                <option value="dashed">dashed</option>
                <option value="dotted">dotted</option>
                <option value="double">double</option>
              </select>
            </div>
            {/* Margin */}
            <div className="mb-4">
              <label htmlFor="margin-slider" className="font-medium block mb-1">
                Margin:{' '}
                <span className="font-mono text-blue-600">{margin}px</span>
              </label>
              <input
                type="range"
                id="margin-slider"
                min="0"
                max="50"
                value={margin}
                onChange={(e) => setMargin(e.target.value)}
                className="w-full"
              />
            </div>
            {/* Box Sizing */}
            <div className="mb-4">
              <label htmlFor="box-sizing-toggle" className="font-medium">
                Box Sizing:{' '}
                <span className="font-mono text-blue-600">{boxSizing}</span>
              </label>
              <input
                type="checkbox"
                id="box-sizing-toggle"
                className="ml-2"
                checked={boxSizing === 'border-box'}
                onChange={(e) =>
                  setBoxSizing(e.target.checked ? 'border-box' : 'content-box')
                }
              />{' '}
              (Check for <code>border-box</code>)
              <p className="text-xs text-gray-500 mt-1">
                Note: With a fixed width, <code>border-box</code> includes
                padding/border in the width, while <code>content-box</code> adds
                them on top.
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
          <div className="box-model-preview">
            <div
              id="box-model-margin"
              style={{
                margin: `${margin}px`,
              }}
            >
              <div
                id="box-model-border"
                style={{
                  borderWidth: `${borderWidth}px`,
                  borderStyle: borderStyle,
                }}
              >
                <div
                  id="box-model-padding"
                  style={{
                    padding: `${padding}px`,
                  }}
                >
                  <div
                    id="box-model-content"
                    style={{
                      width: '100%',
                      boxSizing: boxSizing,
                    }}
                  >
                    Content
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div id="box-model-margin"&gt;
  &lt;div id="box-model-border"&gt;
    &lt;div id="box-model-padding"&gt;
      &lt;div id="box-model-content"&gt;
        Content
      &lt;/div&gt;
    &lt;/div&gt;
  &lt;/div&gt;
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default BoxModelPlayground;