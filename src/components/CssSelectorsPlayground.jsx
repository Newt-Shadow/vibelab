import React, { useState } from 'react';
 // We'll create this utility in the next batch. For now, we'll use <pre>.

function CssSelectorsPlayground() {
  const [tagColor, setTagColor] = useState('#ffffff');
  const [classColor, setClassColor] = useState('#ffffff');
  const [idColor, setIdColor] = useState('#ffffff');

  const resetStyles = () => {
    setTagColor('#ffffff');
    setClassColor('#ffffff');
    setIdColor('#ffffff');
  };

  // This <style> tag will be rendered by React and will scope the styles
  // to the #selector-preview-wrapper
  const dynamicStyles = `
    #selector-preview-wrapper p { 
      background-color: ${tagColor}; 
      border: 1px solid #ccc; 
      padding: 0.5rem;
      border-radius: 4px;
    }
    #selector-preview-wrapper .highlight { 
      background-color: ${classColor}; 
      border: 1px solid #ccc; 
    }
    #selector-preview-wrapper #unique { 
      background-color: ${idColor}; 
      border: 1px solid #ccc; 
    }
  `;

  const cssCode = `<span class="token-selector">p</span> {
  <span class="token-key">background-color</span>: <span class="token-value">${tagColor}</span>;
}
<span class="token-selector">.highlight</span> {
  <span class="token-key">background-color</span>: <span class="token-value">${classColor}</span>;
}
<span class="token-selector">#unique</span> {
  <span class="token-key">background-color</span>: <span class="token-value">${idColor}</span>;
}`;

  const htmlCode = `<p>&lt;p&gt;This is a standard &lt;p&gt; tag.&lt;/p&gt;</p>
<p>&lt;p class="highlight"&gt;This &lt;p&gt; tag has a class="highlight".&lt;/p&gt;</p>
<p>&lt;p id="unique"&gt;This &lt;p&gt; tag has an id="unique".&lt;/p&gt;</p>
<p>&lt;div class="highlight"&gt;This &lt;div&gt; also has class="highlight".&lt;/div&gt;</p>`;

  return (
    <>
      {/* This style tag applies our dynamic CSS */}
      <style>{dynamicStyles}</style>

      <h2 className="text-2xl font-bold mb-4">CSS Selectors</h2>
      <p className="mb-4">
        Use a color picker to apply styles with different selectors.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="mb-4 p-4 bg-gray-50 rounded-lg">
            <div className="mb-4">
              <label htmlFor="tag-selector" className="font-medium">
                Tag Selector (<code>p</code>):
              </label>
              <input
                type="color"
                id="tag-selector"
                value={tagColor}
                onChange={(e) => setTagColor(e.target.value)}
                className="ml-2 align-middle"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="class-selector" className="font-medium">
                Class Selector (<code>.highlight</code>):
              </label>
              <input
                type="color"
                id="class-selector"
                value={classColor}
                onChange={(e) => setClassColor(e.target.value)}
                className="ml-2 align-middle"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="id-selector" className="font-medium">
                ID Selector (<code>#unique</code>):
              </label>
              <input
                type="color"
                id="id-selector"
                value={idColor}
                onChange={(e) => setIdColor(e.target.value)}
                className="ml-2 align-middle"
              />
            </div>
            <button
              onClick={resetStyles}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
            >
              Reset
            </button>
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
          {/* This wrapper lets us scope our <style> tag */}
          <div id="selector-preview-wrapper">
            <div
              id="selector-preview"
              className="bg-gray-100 border border-gray-300 rounded p-4 space-y-2"
            >
              <p>
                This is a standard <code>&lt;p&gt;</code> tag.
              </p>
              <p className="highlight">
                This <code>&lt;p&gt;</code> tag has a class="highlight".
              </p>
              <p id="unique">
                This <code>&lt;p&gt;</code> tag has an id="unique".
              </p>
              <div className="highlight">
                This <code>&lt;div&gt;</code> also has class="highlight".
              </div>
            </div>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre
            className="code-block"
            dangerouslySetInnerHTML={{ __html: htmlCode }}
          />
        </div>
      </div>
    </>
  );
}

export default CssSelectorsPlayground;