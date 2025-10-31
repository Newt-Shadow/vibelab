import React, { useState } from 'react';

const defaultCode = `// --- Variables ---
let name = "Workshop";
const year = 2025;
log("Hello, " + name + "!");
log("Welcome to " + year);

// --- Objects ---
const person = {
  firstName: "Anmol",
  lastName: "Sahoo"
};
log("User: " + person.firstName);
log(person); // log() can print objects

// --- Arrays ---
const fruits = ["Apple", "Banana", "Cherry"];
fruits.map(fruit => {
  log("Fruit: " + fruit);
});

// --- Arrow Functions ---
const add = (a, b) => a + b;
log("The sum is: " + add(10, 5));
`;

function JsVariablesPlayground() {
  const [code, setCode] = useState(defaultCode);
  const [consoleOutput, setConsoleOutput] = useState([]);

  const runCode = () => {
    setConsoleOutput([]); // Clear console
    const logs = [];

    // Custom log function to capture output
    const log = (...args) => {
      const output = args
        .map((arg) =>
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        )
        .join(' ');
      logs.push({ type: 'log', message: output });
    };

    try {
      // Safely execute the code
      const runnable = new Function('log', code);
      runnable(log);
    } catch (e) {
      logs.push({ type: 'error', message: e.message });
    }
    setConsoleOutput(logs);
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">JS: Variables, Data Types & Functions</h2>
      <p className="mb-4">
        Write JavaScript in the editor. Use <code>log(value)</code> to print to
        the console below.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">JS Code</h3>
          <textarea
            id="js-vars-code"
            className="w-full h-96 p-2 border rounded font-mono bg-gray-50 text-sm"
            spellCheck="false"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          ></textarea>
          <button
            onClick={runCode}
            className="mt-2 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
          >
            Run Code
          </button>
        </div>
        {/* Right Column: Preview & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Console Output</h3>
          <div
            id="js-console"
            className="code-block h-96 overflow-y-scroll"
          >
            {consoleOutput.length === 0 && (
              <span className="token-comment">/* Console output will appear here */</span>
            )}
            {consoleOutput.map((line, index) => (
              <div
                key={index}
                className={line.type === 'error' ? 'log-error' : ''}
              >
                {line.message}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default JsVariablesPlayground;