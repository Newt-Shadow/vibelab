import React, { useState } from 'react';

function FloatPlayground() {
  const [float, setFloat] = useState('none');
  const [clear, setClear] = useState('none');

  const cssCode = `<span class="token-selector">#float-box</span> {
  <span class="token-key">float</span>: <span class="token-value">${float}</span>;
}
<span class="token-selector">#float-text-2</span> {
  <span class="token-key">clear</span>: <span class="token-value">${clear}</span>;
}`;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Float & Clear</h2>
      <p className="mb-4">
        See how <code>float</code> takes an element out of the normal flow and{' '}
        <code>clear</code> brings it back.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            {/* Float */}
            <div className="mb-4">
              <label htmlFor="float-select" className="font-medium">
                <code>float</code> for Teal Box:
              </label>
              <select
                id="float-select"
                value={float}
                onChange={(e) => setFloat(e.target.value)}
                className="mt-1 p-2 border rounded w-full"
              >
                <option value="none">none</option>
                <option value="left">left</option>
                <option value="right">right</option>
              </select>
            </div>
            {/* Clear */}
            <div className="mb-4">
              <label
                htmlFor="clear-toggle"
                className="font-medium flex items-center"
              >
                <input
                  type="checkbox"
                  id="clear-toggle"
                  className="mr-2"
                  checked={clear === 'both'}
                  onChange={(e) =>
                    setClear(e.target.checked ? 'both' : 'none')
                  }
                />
                <code>clear: both</code> for text below
              </label>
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
          <div id="float-parent" className="overflow-auto">
            <div id="float-box" style={{ float: float }}>
              Float Box
            </div>
            <p id="float-text-1">
              This is some paragraph text that will wrap around the floated
              element. If the element is not floated, this text will appear after
              it.
            </p>
            <p id="float-text-2" style={{ clear: clear }}>
              This is a second paragraph. If the checkbox is checked, it will
              apply <code>clear: both</code> and move below the floated element,
              regardless of space.
            </p>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div id="float-parent"&gt;
  &lt;div id="float-box"&gt;Float Box&lt;/div&gt;
  &lt;p&gt;This is some paragraph text...&lt;/p&gt;
  &lt;p id="float-text-2"&gt;This is a second paragraph...&lt;/p&gt;
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default FloatPlayground;