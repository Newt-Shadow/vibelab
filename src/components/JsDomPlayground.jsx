import React, { useState } from 'react';

const originalText = 'Manipulate Me!';
const originalStyles = {
  backgroundColor: '',
  borderColor: '',
  transform: '',
};

function JsDomPlayground() {
  const [codePreview, setCodePreview] = useState(
    "/* Click a button to see the code */"
  );
  const [text, setText] = useState(originalText);
  const [styles, setStyles] = useState(originalStyles);
  const [classes, setClasses] = useState('');
  const [addedElements, setAddedElements] = useState([]);

  const handleTextChange = () => {
    setText('The text was changed!');
    setCodePreview(
      `<span class="token-key">const</span> target <span class="token-value">=</span> document.<span class="token-function">getElementById</span>(<span class="token-string">'js-dom-target'</span>);
target.<span class="token-key">textContent</span> <span class="token-value">=</span> <span class="token-string">'The text was changed!'</span>;`
    );
  };

  const handleStyleChange = () => {
    setStyles({
      backgroundColor: '#fecaca', // red-200
      borderColor: '#ef4444', // red-500
      transform: 'scale(1.05)',
    });
    setCodePreview(
      `<span class="token-key">const</span> target <span class="token-value">=</span> document.<span class="token-function">getElementById</span>(<span class="token-string">'js-dom-target'</span>);
target.<span class="token-key">style</span>.<span class="token-key">backgroundColor</span> <span class="token-value">=</span> <span class="token-string">'#fecaca'</span>;
target.<span class="token-key">style</span>.<span class="token-key">borderColor</span> <span class="token-value">=</span> <span class="token-string">'#ef4444'</span>;`
    );
  };

  const handleAddElement = () => {
    const newElement = (
      <p key={addedElements.length} className="text-sm text-green-700 mt-2">
        I am a new element!
      </p>
    );
    setAddedElements([...addedElements, newElement]);
    setCodePreview(
      `<span class="token-key">const</span> newEl <span class="token-value">=</span> document.<span class="token-function">createElement</span>(<span class="token-string">'p'</span>);
newEl.<span class="token-key">textContent</span> <span class="token-value">=</span> <span class="token-string">'I am a new element!'</span>;
target.<span class="token-function">appendChild</span>(newEl);`
    );
  };

  const handleToggleClass = () => {
    setClasses((prev) => (prev === '' ? 'highlight-class' : ''));
    setCodePreview(
      `<span class="token-comment">// This toggles a class defined in CSS</span>
target.<span class="token-key">classList</span>.<span class="token-function">toggle</span>(<span class="token-string">'highlight-class'</span>);`
    );
  };

  const handleReset = () => {
    setText(originalText);
    setStyles(originalStyles);
    setClasses('');
    setAddedElements([]);
    setCodePreview("/* Click a button to see the code */");
  };

  return (
    <>
      {/* This style is for the 'Toggle Class' button */}
      <style>
        {`
        #js-dom-target.highlight-class {
          background-color: #fde047; /* yellow-300 */
          box-shadow: 0 4px 10px #fde04780;
          transform: rotate(-2deg) scale(1.02);
        }
      `}
      </style>
      <h2 className="text-2xl font-bold mb-4">JS: DOM Manipulation</h2>
      <p className="mb-4">
        Use JavaScript to change the HTML content and style.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg space-y-2">
            <button
              onClick={handleTextChange}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded w-full"
            >
              Change Text
            </button>
            <button
              onClick={handleStyleChange}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded w-full"
            >
              Change Style
            </button>
            <button
              onClick={handleAddElement}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded w-full"
            >
              Add Element
            </button>
            <button
              onClick={handleToggleClass}
              className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded w-full"
            >
              Toggle Class (New!)
            </button>
            <button
              onClick={handleReset}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded w-full mt-4"
            >
              Reset
            </button>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">JavaScript Code</h3>
          <pre
            className="code-block"
            dangerouslySetInnerHTML={{ __html: codePreview }}
          />
        </div>
        {/* Right Column: Preview & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Preview</h3>
          <div
            id="js-dom-target"
            className={classes} // Apply dynamic classes
            style={styles}       // Apply dynamic styles
          >
            {text}
            {addedElements}
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div id="js-dom-target"&gt;
  Manipulate Me!
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default JsDomPlayground;