import React, { useState } from 'react';

function AnimationsPlayground() {
  const [isRunning, setIsRunning] = useState(false);

  // The @keyframes 'bounce' rule is in index.css
  const cssCode = `<span class="token-selector">#animation-box.run-animation</span> {
  <span class="token-key">animation-name</span>: <span class="token-value">bounce</span>;
  <span class="token-key">animation-duration</span>: <span class="token-value">2s</span>;
  <span class="token-key">animation-iteration-count</span>: <span class="token-value">infinite</span>;
}

<span class="token-selector">@keyframes bounce</span> {
  <span class="token-key">0%, 20%, 50%, 80%, 100%</span> {
    <span class="token-key">transform</span>: <span class="token-value">translateY(0)</span>;
  }
  <span class="token-key">40%</span> {
    <span class="token-key">transform</span>: <span class="token-value">translateY(-30px)</span>;
  }
  <span class="token-key">60%</span> {
    <span class="token-key">transform</span>: <span class="token-value">translateY(-15px)</span>;
  }
}`;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Animations</h2>
      <p className="mb-4">
        Use <code>@keyframes</code> to create an animation. Click the button to
        toggle.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded mb-6"
          >
            {isRunning ? 'Stop' : 'Start'} Animation
          </button>

          <h3 className="text-lg font-semibold mt-6 mb-2">CSS Code</h3>
          <pre
            className="code-block"
            dangerouslySetInnerHTML={{ __html: cssCode }}
          />
        </div>
        {/* Right Column: Preview & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Preview</h3>
          <div className="h-64 flex items-center justify-center bg-gray-100 border border-gray-300 rounded">
            <div id="animation-box" className={isRunning ? 'run-animation' : ''}></div>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div 
  id="animation-box" 
  class="${isRunning ? 'run-animation' : ''}"
&gt;
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default AnimationsPlayground;