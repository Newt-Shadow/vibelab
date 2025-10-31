import React, { useState } from 'react';

// Store the HTML and code for each example
const htmlExamples = {
  text: {
    name: 'Text (h1, p, a)',
    // These are now FUNCTIONS that take the headingLevel as an argument
    html: (level) => `
<h${level}>This is a Heading ${level}</h${level}>
<p>This is a paragraph with <a href="https://google.com" target="_blank">a link to Google</a>.</p>
<hr>`,
    code: (level) => `
<h${level}>This is a Heading ${level}</h${level}>

<p>
  This is a paragraph with 
  <a href="https://google.com" target="_blank">
    a link to Google
  </a>.
</p>

<hr>`,
  },
  lists: {
    name: 'Lists (ul, ol)',
    html: `<h3>Unordered List</h3>
<ul>
  <li>Coffee</li>
  <li>Tea</li>
  <li>Milk</li>
</ul>
<h3>Ordered List</h3>
<ol>
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ol>`,
    code: `<h3>Unordered List</h3>
<ul>
  <li>Coffee</li>
  <li>Tea</li>
  <li>Milk</li>
</ul>

<h3>Ordered List</h3>
<ol>
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ol>`,
  },
  table: {
    name: 'Table',
    html: `<table class="w-full border-collapse border border-slate-400">
  <thead>
    <tr>
      <th class="border border-slate-300 p-2">Name</th>
      <th class="border border-slate-300 p-2">Role</th>
      <th class="border border-slate-300 p-2">Email</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="border border-slate-300 p-2">Anmol</td>
      <td class="border border-slate-300 p-2">Student</td>
      <td class="border border-slate-300 p-2">anmol@nits.ac.in</td>
    </tr>
    <tr>
      <td class="border border-slate-300 p-2">Swarup</td>
      <td class="border border-slate-300 p-2">Developer</td>
      <td class="border border-slate-300 p-2">swarup@dev.io</td>
    </tr>
  </tbody>
</table>`,
    code: `<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Role</th>
      <th>Email</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Anmol</td>
      ...
    </tr>
    <tr>
      <td>Swarup</td>
      ...
    </tr>
  </tbody>
</table>`,
  },
  forms: {
    name: 'Form Elements',
    html: `<form class="space-y-4 p-4 border rounded-lg bg-gray-50" onsubmit="return false;">
  <div>
    <label for="name" class="block font-medium">Name:</label>
    <input type="text" id="name" class="border rounded p-1 w-full" />
  </div>
  <div>
    <label for="sel" class="block font-medium">Select:</label>
    <select id="sel" class="border rounded p-1">
      <option>Option 1</option>
      <option>Option 2</option>
    </select>
  </div>
  <div>
    <label for="area" class="block font-medium">Textarea:</label>
    <textarea id="area" class="border rounded p-1 w-full"></textarea>
  </div>
  <fieldset class="space-y-2">
    <legend class="font-medium">Choose one:</legend>
    <label class="block">
      <input type="radio" name="radio-group" /> Radio 1
    </label>
    <label class="block">
      <input type="radio" name="radio-group" /> Radio 2
    </label>
  </fieldset>
  <div>
    <label class="block">
      <input type="checkbox" id="check" /> Checkbox
    </label>
  </div>
  <button type="submit" class="bg-blue-500 text-white p-2 rounded">
    Submit
  </button>
</form>`,
    code: `<form>
  <label for="name">Name:</label>
  <input type="text" id="name" />

  <label for="sel">Select:</label>
  <select id="sel">...</select>

  <label for="area">Textarea:</label>
  <textarea id="area"></textarea>

  <input type="radio" ... />
  <input type="checkbox" ... />
  
  <button type="submit">Submit</button>
</form>`,
  },
  media: {
    name: 'Media (img, video, audio)',
    html: `<h3>Image</h3>
<img src="https://placehold.co/400x200/6366f1/white?text=img+tag" alt="placeholder" class="rounded max-w-full">
<h3 class="mt-4">Audio</h3>
<audio controls class="w-full">
  <source src="https://www.w3schools.com/tags/horse.mp3" type="audio/mpeg">
  Your browser does not support the audio element.
</audio>
<h3 class="mt-4">Video</h3>
<video controls class="w-full rounded">
  <source src="https://www.w3schools.com/tags/movie.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>`,
    code: `<h3>Image</h3>
<img src="..." alt="placeholder">

<h3 class="mt-4">Audio</h3>
<audio controls>
  <source src="..." type="audio/mpeg">
</audio>

<h3 class="mt-4">Video</h3>
<video controls>
  <source src="..." type="video/mp4">
</video>`,
  },
};

function HtmlPlayground() {
  const [selectedExample, setSelectedExample] = useState('text');
  const [headingLevel, setHeadingLevel] = useState(1);

  const exampleData = htmlExamples[selectedExample];

  // Get the current HTML and Code, calling them as functions if they are
  const currentHtml = typeof exampleData.html === 'function' 
    ? exampleData.html(headingLevel) 
    : exampleData.html;
    
  const currentCode = typeof exampleData.code === 'function' 
    ? exampleData.code(headingLevel) 
    : exampleData.code;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">HTML Elements</h2>
      <p className="mb-4">
        Select an element group from the dropdown to see it in the preview area.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            <label htmlFor="html-select" className="font-medium">
              Select HTML Example:
            </label>
            <select
              id="html-select"
              className="mt-1 p-2 border rounded w-full"
              value={selectedExample}
              onChange={(e) => setSelectedExample(e.target.value)}
            >
              {Object.entries(htmlExamples).map(([key, { name }]) => (
                <option key={key} value={key}>
                  {name}
                </option>
              ))}
            </select>

            {/* CONDITIONAL SLIDER: Only show if 'text' is selected */}
            {selectedExample === 'text' && (
              <div className="mt-4">
                <label
                  htmlFor="heading-slider"
                  className="font-medium block mb-1"
                >
                  Heading Level:{' '}
                  <span className="font-mono text-blue-600">
                    &lt;h{headingLevel}&gt;
                  </span>
                </label>
                <input
                  type="range"
                  id="heading-slider"
                  min="1"
                  max="6"
                  value={headingLevel}
                  onChange={(e) => setHeadingLevel(e.target.value)}
                  className="w-full"
                />
              </div>
            )}
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">HTML Code</h3>
          <pre className="code-block">
            {currentCode}
          </pre>
        </div>
        {/* Right Column: Preview */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Preview</h3>
          <div
            id="html-preview"
            className="min-h-[400px] bg-gray-100 border border-gray-300 rounded p-4 space-y-4"
            // Render the HTML string from our object
            dangerouslySetInnerHTML={{ __html: currentHtml }}
          ></div>
        </div>
      </div>
    </>
  );
}

export default HtmlPlayground;