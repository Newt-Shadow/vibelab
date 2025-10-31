import React, { useState } from 'react';

function FlexboxPlayground() {
  const [direction, setDirection] = useState('row');
  const [justify, setJustify] = useState('flex-start');
  const [align, setAlign] = useState('stretch');
  const [wrap, setWrap] = useState('nowrap');

  const cssCode = `<span class="token-selector">#flex-container</span> {
  <span class="token-key">display</span>: <span class="token-value">flex</span>;
  <span class="token-key">flex-direction</span>: <span class="token-value">${direction}</span>;
  <span class="token-key">justify-content</span>: <span class="token-value">${justify}</span>;
  <span class="token-key">align-items</span>: <span class="token-value">${align}</span>;
  <span class="token-key">flex-wrap</span>: <span class="token-value">${wrap}</span>;
}`;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Flexbox</h2>
      <p className="mb-4">Adjust the properties of the flex container.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">
            Flex Container Controls
          </h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            {/* flex-direction */}
            <div className="mb-4">
              <label htmlFor="flex-direction" className="font-medium">
                <code>flex-direction</code>:
              </label>
              <select
                id="flex-direction"
                value={direction}
                onChange={(e) => setDirection(e.target.value)}
                className="mt-1 p-2 border rounded w-full"
              >
                <option value="row">row</option>
                <option value="row-reverse">row-reverse</option>
                <option value="column">column</option>
                <option value="column-reverse">column-reverse</option>
              </select>
            </div>
            {/* justify-content */}
            <div className="mb-4">
              <label htmlFor="justify-content" className="font-medium">
                <code>justify-content</code>:
              </label>
              <select
                id="justify-content"
                value={justify}
                onChange={(e) => setJustify(e.target.value)}
                className="mt-1 p-2 border rounded w-full"
              >
                <option value="flex-start">flex-start</option>
                <option value="flex-end">flex-end</option>
                <option value="center">center</option>
                <option value="space-between">space-between</option>
                <option value="space-around">space-around</option>
                <option value="space-evenly">space-evenly</option>
              </select>
            </div>
            {/* align-items */}
            <div className="mb-4">
              <label htmlFor="align-items" className="font-medium">
                <code>align-items</code>:
              </label>
              <select
                id="align-items"
                value={align}
                onChange={(e) => setAlign(e.target.value)}
                className="mt-1 p-2 border rounded w-full"
              >
                <option value="stretch">stretch</option>
                <option value="flex-start">flex-start</option>
                <option value="flex-end">flex-end</option>
                <option value="center">center</option>
                <option value="baseline">baseline</option>
              </select>
            </div>
            {/* flex-wrap */}
            <div className="mb-4">
              <label htmlFor="flex-wrap" className="font-medium">
                <code>flex-wrap</code>:
              </label>
              <select
                id="flex-wrap"
                value={wrap}
                onChange={(e) => setWrap(e.target.value)}
                className="mt-1 p-2 border rounded w-full"
              >
                <option value="nowrap">nowrap</option>
                <option value="wrap">wrap</option>
                <option value="wrap-reverse">wrap-reverse</option>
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
            id="flex-container"
            style={{
              flexDirection: direction,
              justifyContent: justify,
              alignItems: align,
              flexWrap: wrap,
            }}
          >
            <div className="flex-item">1</div>
            <div className="flex-item">2</div>
            <div className="flex-item">3</div>
            <div className="flex-item">4</div>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div id="flex-container"&gt;
  &lt;div class="flex-item"&gt;1&lt;/div&gt;
  &lt;div class="flex-item"&gt;2&lt;/div&gt;
  &lt;div class="flex-item"&gt;3&lt;/div&gt;
  &lt;div class="flex-item"&gt;4&lt;/div&gt;
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default FlexboxPlayground;