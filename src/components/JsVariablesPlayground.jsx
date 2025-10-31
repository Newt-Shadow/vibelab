import React, { useState } from 'react';

// Store the HTML and code for each example
const jsExamples = {
  vars: {
    name: '1. Variables & Data Types',
    code: `// --- Variables & Data Types ---
log("--- Variables & Data Types ---");

// 'let' can be reassigned
let changeable = "I can be changed";
log(changeable);
changeable = "See? I changed!";
log(changeable);

// 'const' cannot be reassigned
const constant = "I cannot be changed";
log(constant);

// Try uncommenting the line below to see an error!
// constant = "Trying to change";

log("--- Data Types ---");
log("This is a 'string':", "Hello");
log("This is a 'number':", 100);
log("This is a 'boolean':", true);
log("This is 'null':", null);
log("This is 'undefined':", undefined);

log("--- typeof Operator ---");
log("Type of 'Hello' is:", typeof "Hello");
log("Type of 100 is:", typeof 100);
log("Type of true is:", typeof true);
log("Type of {a: 1} is:", typeof {a: 1});
log("Type of [1,2] is:", typeof [1,2]); // Note: Arrays are objects!
`,
  },
  objects: {
    name: '2. Objects & Arrays',
    code: `// --- Objects (Key-Value Pairs) ---
log("--- Objects ---");
const person = {
  firstName: "arch",
  lastName: " Mage",
  age: 25,
  isStudent: true,
  // Objects can have functions (methods)
  greet: () => {
    log("Hello from the person object!");
  }
};

log("Full Name:", person.firstName + " " + person.lastName);
log("Age:", person.age);
person.greet(); // Call the method

// --- Arrays (Ordered Lists) ---
log("--- Arrays ---");
const fruits = ["Apple", "Banana", "Cherry"];
log("First fruit:", fruits[0]); // Arrays are 0-indexed
log("Number of fruits:", fruits.length);

// Add a new fruit
fruits.push("Orange");
log("Fruits after .push():", fruits);
`,
  },
  functions: {
    name: '3. Functions',
    code: `// --- Functions ---
log("--- Functions ---");

// "Traditional" Function Declaration
function greet(name) {
  return "Hello, " + name + "!";
}
log(greet("Workshop"));

// Arrow Function (a newer syntax)
const add = (a, b) => {
  return a + b;
};
log("10 + 5 =", add(10, 5));

// Arrow functions with an "implicit return"
// If it's one line, you don't need {} or 'return'
const subtract = (a, b) => a - b;
log("10 - 3 =", subtract(10, 3));
`,
  },
  logic: {
    name: '4. Conditionals & Loops',
    code: `// --- Conditionals (if/else) ---
log("--- Conditionals (if/else) ---");
let age = 20;

if (age < 18) {
  log("You are a minor.");
} else if (age >= 18 && age < 65) {
  log("You are an adult.");
} else {
  log("You are a senior.");
}

// --- Loops (for loop) ---
log("--- For Loop ---");
log("Counting to 3:");
for (let i = 1; i <= 3; i++) {
  log(i);
}

// --- Loops (while loop) ---
log("--- While Loop ---");
let count = 0;
while (count < 3) {
  log("Count is " + count);
  count = count + 1; // or count++
}
`,
  },
  fizzbuzz: {
    name: '5. Engaging Example: FizzBuzz',
    code: `// --- Engaging Example: FizzBuzz ---
log("--- FizzBuzz Challenge ---");
log("Looping from 1 to 15:");

// A classic coding challenge!
// Loop from 1 to 15.
// If the number is divisible by 3, log "Fizz".
// If divisible by 5, log "Buzz".
// If divisible by BOTH 3 and 5, log "FizzBuzz".
// Otherwise, log the number.

for (let i = 1; i <= 15; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    log("FizzBuzz");
  } else if (i % 3 === 0) {
    log("Fizz");
  } else if (i % 5 === 0) {
    log("Buzz");
  } else {
    log(i);
  }
}
`,
  },
  stringMethods: {
    name: '6. String Manipulation',
    code: `// --- String Manipulation ---
log("--- String Manipulation ---");

const greeting = "Hello Workshop!";

log("Original:", greeting);
log("Length:", greeting.length);
log("Uppercase:", greeting.toUpperCase());
log("Lowercase:", greeting.toLowerCase());
log("Slice (from index 6):", greeting.slice(6));

// --- Template Literals ---
log("--- Template Literals ---");
const name = "arch";
const age = 25;

// Old way (concatenation)
const oldString = "My name is " + name + " and I am " + age + " years old.";
log("Old way:", oldString);

// New way (template literals)
const newString = \`My name is \${name} and I am \${age} years old.\`;
log("New way:", newString);
`,
  },
  arrayMethods: {
    name: '7. Advanced Array Methods',
    code: `// --- Advanced Array Methods ---
log("--- Advanced Array Methods ---");
const numbers = [1, 2, 3, 4, 5, 6];
log("Original numbers:", numbers);

// .map() - Creates a new array by transforming each element
const doubled = numbers.map(num => num * 2);
log("Doubled (.map):", doubled);

// .filter() - Creates a new array with only elements that pass a test
const evens = numbers.filter(num => num % 2 === 0);
log("Evens (.filter):", evens);

// .find() - Returns the first element that passes a test
const found = numbers.find(num => num > 3);
log("First num > 3 (.find):", found);
`,
  },
  async: {
    name: '8. Async JS (setTimeout)',
    code: `// --- Asynchronous JS ---
log("--- Async JS (setTimeout) ---");

log("Step 1: Code execution starts.");

// setTimeout schedules a function to run later
// It does NOT pause the code!
setTimeout(() => {
  log("Step 3: This message is logged after 2 seconds.");
}, 2000); // 2000 milliseconds = 2 seconds

log("Step 2: Code execution finishes.");

// Notice the order in the console:
// 1. "Step 1"
// 2. "Step 2"
// 3. (2 seconds pass)
// 4. "Step 3"
`,
  },
};

// Set the default example
const defaultExampleKey = 'vars';

function JsVariablesPlayground() {
  const [selectedExample, setSelectedExample] = useState(defaultExampleKey);
  const [code, setCode] = useState(jsExamples[defaultExampleKey].code);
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

  const handleExampleChange = (e) => {
    const exampleKey = e.target.value;
    setSelectedExample(exampleKey);
    setCode(jsExamples[exampleKey].code);
    setConsoleOutput([]); // Clear console on example change
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">
        JS: Variables, Data Types & Functions
      </h2>
      <p className="mb-4">
        Select an example, then edit the code and hit "Run Code" to see what
        happens!
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            <label htmlFor="js-example-select" className="font-medium">
              Select JS Example:
            </label>
            <select
              id="js-example-select"
              className="mt-1 p-2 border rounded w-full"
              value={selectedExample}
              onChange={handleExampleChange}
            >
              {Object.entries(jsExamples).map(([key, { name }]) => (
                <option key={key} value={key}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">JS Code</h3>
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
            className="code-block h-[29rem] overflow-y-scroll" // Matched height of textarea + button
          >
            {consoleOutput.length === 0 && (
              <span className="token-comment">
                /* Console output will appear here */
              </span>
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