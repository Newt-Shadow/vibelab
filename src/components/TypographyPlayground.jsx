import React, { useState } from 'react';

const fontFamilies = {
  'font-roboto': "'Roboto', sans-serif",
  'font-poppins': "'Poppins', sans-serif",
  'font-roboto-mono': "'Roboto Mono', monospace",
  'font-serif': 'serif',
  'font-sans-serif': 'sans-serif',
};

function TypographyPlayground() {
  const [fontFamilyKey, setFontFamilyKey] = useState('font-roboto');
  const [color, setColor] = useState('#1e293b');
  const [size, setSize] = useState('16');
  const [sizeUnit, setSizeUnit] = useState('px');
  const [weight, setWeight] = useState('400');
  const [fontStyle, setFontStyle] = useState('normal');
  const [align, setAlign] = useState('left');
  const [decoration, setDecoration] = useState('none');
  const [transform, setTransform] = useState('none');
  const [spacing, setSpacing] = useState('0');
  const [height, setHeight] = useState('1.5');

  const cssCode = `<span class="token-selector">#typography-target</span> {
  <span class="token-key">font-family</span>: <span class="token-value">${fontFamilies[fontFamilyKey]}</span>;
  <span class="token-key">color</span>: <span class="token-value">${color}</span>;
  <span class="token-key">font-size</span>: <span class="token-value">${size}${sizeUnit}</span>;
  <span class="token-key">font-weight</span>: <span class="token-value">${weight}</span>;
  <span class="token-key">font-style</span>: <span class="token-value">${fontStyle}</span>;
  <span class="token-key">text-align</span>: <span class="token-value">${align}</span>;
  <span class="token-key">text-decoration</span>: <span class="token-value">${decoration}</span>;
  <span class="token-key">text-transform</span>: <span class="token-value">${transform}</span>;
  <span class="token-key">letter-spacing</span>: <span class="token-value">${spacing}px</span>;
  <span class="token-key">line-height</span>: <span class="token-value">${height}</span>;
}`;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Typography</h2>
      <p className="mb-4">Control all the properties that style text.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg grid grid-cols-2 gap-x-4">
            {/* Font Family */}
            <div className="mb-4">
              <label htmlFor="font-family" className="font-medium block mb-1">
                <code>font-family</code>:
              </label>
              <select
                id="font-family"
                value={fontFamilyKey}
                onChange={(e) => setFontFamilyKey(e.target.value)}
                className="p-1 border rounded w-full"
              >
                <option value="font-roboto">Roboto (sans-serif)</option>
                <option value="font-poppins">Poppins (sans-serif)</option>
                <option value="font-roboto-mono">Roboto Mono (monospace)</option>
                <option value="font-serif">Default Serif</option>
                <option value="font-sans-serif">Default Sans-Serif</option>
              </select>
            </div>
            {/* Font Color */}
            <div className="mb-4">
              <label htmlFor="font-color" className="font-medium block mb-1">
                <code>color</code>:
              </label>
              <input
                type="color"
                id="font-color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full"
              />
            </div>
            {/* Font Size */}
            <div className="mb-4 col-span-2">
              <label
                htmlFor="font-size-typo"
                className="font-medium block mb-1"
              >
                <code>font-size</code>:{' '}
                <span className="font-mono text-blue-600">
                  {size}
                  {sizeUnit}
                </span>
              </label>
              <div className="flex gap-2">
                <input
                  type="range"
                  id="font-size-typo"
                  min="10"
                  max="50"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full"
                />
                <select
                  id="font-size-unit-typo"
                  value={sizeUnit}
                  onChange={(e) => setSizeUnit(e.target.value)}
                  className="p-1 border rounded"
                >
                  <option value="px">px</option>
                  <option value="em">em</option>
                  <option value="rem">rem</option>
                  <option value="%">%</option>
                </select>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Parent <code>font-size</code> is 20px. <code>em</code> and{' '}
                <code>%</code> are relative to this.
              </p>
            </div>
            {/* Font Weight */}
            <div className="mb-4">
              <label htmlFor="font-weight" className="font-medium block mb-1">
                <code>font-weight</code>:{' '}
                <span className="font-mono text-blue-600">{weight}</span>
              </label>
              <input
                type="range"
                id="font-weight"
                min="100"
                max="900"
                value={weight}
                step="100"
                onChange={(e) => setWeight(e.target.value)}
                className="w-full"
              />
            </div>
            {/* Font Style */}
            <div className="mb-4">
              <label htmlFor="font-style" className="font-medium block mb-1">
                <code>font-style</code>:
              </label>
              <select
                id="font-style"
                value={fontStyle}
                onChange={(e) => setFontStyle(e.target.value)}
                className="p-1 border rounded w-full"
              >
                <option value="normal">normal</option>
                <option value="italic">italic</option>
              </select>
            </div>
            {/* Text Align */}
            <div className="mb-4">
              <label htmlFor="text-align" className="font-medium block mb-1">
                <code>text-align</code>:
              </label>
              <select
                id="text-align"
                value={align}
                onChange={(e) => setAlign(e.target.value)}
                className="p-1 border rounded w-full"
              >
                <option value="left">left</option>
                <option value="center">center</option>
                <option value="right">right</option>
                <option value="justify">justify</option>
              </select>
            </div>
            {/* Text Decoration */}
            <div className="mb-4">
              <label
                htmlFor="text-decoration"
                className="font-medium block mb-1"
              >
                <code>text-decoration</code>:
              </label>
              <select
                id="text-decoration"
                value={decoration}
                onChange={(e) => setDecoration(e.target.value)}
                className="p-1 border rounded w-full"
              >
                <option value="none">none</option>
                <option value="underline">underline</option>
                <option value="line-through">line-through</option>
                <option value="overline">overline</option>
              </select>
            </div>
            {/* Text Transform */}
            <div className="mb-4">
              <label
                htmlFor="text-transform"
                className="font-medium block mb-1"
              >
                <code>text-transform</code>:
              </label>
              <select
                id="text-transform"
                value={transform}
                onChange={(e) => setTransform(e.target.value)}
                className="p-1 border rounded w-full"
              >
                <option value="none">none</option>
                <option value="uppercase">uppercase</option>
                <option value="lowercase">lowercase</option>
                <option value="capitalize">capitalize</option>
              </select>
            </div>
            {/* Letter Spacing */}
            <div className="mb-4">
              <label
                htmlFor="letter-spacing"
                className="font-medium block mb-1"
              >
                <code>letter-spacing</code>:{' '}
                <span className="font-mono text-blue-600">{spacing}px</span>
              </label>
              <input
                type="range"
                id="letter-spacing"
                min="-2"
                max="10"
                value={spacing}
                step="0.5"
                onChange={(e) => setSpacing(e.target.value)}
                className="w-full"
              />
            </div>
            {/* Line Height */}
            <div className="mb-4 col-span-2">
              <label htmlFor="line-height" className="font-medium block mb-1">
                <code>line-height</code>:{' '}
                <span className="font-mono text-blue-600">{height}</span>
              </label>
              <input
                type="range"
                id="line-height"
                min="0.8"
                max="3"
                value={height}
                step="0.1"
                onChange={(e) => setHeight(e.target.value)}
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
          <div id="typography-parent-preview">
            <p
              id="typography-target"
              className={fontFamilyKey}
              style={{
                color: color,
                fontSize: `${size}${sizeUnit}`,
                fontWeight: weight,
                fontStyle: fontStyle,
                textAlign: align,
                textDecoration: decoration,
                textTransform: transform,
                letterSpacing: `${spacing}px`,
                lineHeight: height,
              }}
            >
              The quick brown fox jumps over the lazy dog. This is a paragraph
              of text you can style. Play with the controls to see how font
              properties change the look and feel of the text.
            </p>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div id="typography-parent-preview"&gt;
  &lt;p id="typography-target"&gt;
    The quick brown fox jumps over the lazy dog...
  &lt;/p&gt;
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default TypographyPlayground;