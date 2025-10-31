import React, { useState, useEffect, useRef } from 'react';

function JsEventsPlayground() {
  const [selectedEvent, setSelectedEvent] = useState('click');
  const [eventLog, setEventLog] = useState([]);
  const eventLogRef = useRef(null);
  const targetBoxRef = useRef(null);
  const targetInputRef = useRef(null);

  // This effect handles adding/removing event listeners
  useEffect(() => {
    const logEvent = (e) => {
      let msg = `${e.type} event fired!`;
      if (e.key) msg += ` (key: ${e.key})`;
      
      setEventLog((prevLog) => [...prevLog, msg]);
    };

    let targetElement;
    let eventType = selectedEvent;

    // Determine the target
    if (['keydown', 'focus', 'blur'].includes(eventType)) {
      targetElement = targetInputRef.current;
    } else {
      targetElement = targetBoxRef.current;
    }

    if (targetElement) {
      targetElement.addEventListener(eventType, logEvent);
    }

    // Cleanup function: remove the listener when component unmounts
    // or when selectedEvent changes
    return () => {
      if (targetElement) {
        targetElement.removeEventListener(eventType, logEvent);
      }
    };
  }, [selectedEvent]); // Re-run this effect when selectedEvent changes

  // This effect auto-scrolls the log
  useEffect(() => {
    if (eventLogRef.current) {
      eventLogRef.current.scrollTop = eventLogRef.current.scrollHeight;
    }
  }, [eventLog]);

  const getCodePreview = () => {
    const targetName = ['keydown', 'focus', 'blur'].includes(selectedEvent)
      ? 'js-event-input'
      : 'js-event-target';

    return `<span class="token-key">const</span> target <span class="token-value">=</span> document.<span class="token-function">getElementById</span>(<span class="token-string">'${targetName}'</span>);

target.<span class="token-function">addEventListener</span>(<span class="token-string">'${selectedEvent}'</span>, (<span class="token-value">e</span>) => {
  log.<span class="token-key">innerHTML</span> +<span class="token-value">=</span> <span class="token-string">'${selectedEvent} event fired!\\n'</span>;
});`;
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">JS: Event Listeners</h2>
      <p className="mb-4">
        Attach event listeners to elements and see them in action.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Controls & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Controls</h3>
          <div className="p-4 bg-gray-50 rounded-lg">
            <label htmlFor="js-event-select" className="font-medium">
              Event to listen for:
            </label>
            <select
              id="js-event-select"
              value={selectedEvent}
              onChange={(e) => {
                setSelectedEvent(e.target.value);
                setEventLog([]); // Clear log on event change
              }}
              className="mt-1 p-2 border rounded w-full"
            >
              <option value="click">click (on box)</option>
              <option value="dblclick">dblclick (on box) (New!)</option>
              <option value="mouseover">mouseover (on box)</option>
              <option value="mouseleave">mouseleave (on box)</option>
              <option value="keydown">keydown (on input)</option>
              <option value="focus">focus (on input) (New!)</option>
              <option value="blur">blur (on input) (New!)</option>
            </select>
          </div>

          <h3 className="text-lg font-semibold mb-2 mt-6">JavaScript Code</h3>
          <pre
            className="code-block"
            dangerouslySetInnerHTML={{ __html: getCodePreview() }}
          />
        </div>
        {/* Right Column: Preview & Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Preview</h3>
          <div id="js-event-target" ref={targetBoxRef}>
            Interact With Me (Box)
          </div>
          <input
            type="text"
            id="js-event-input"
            ref={targetInputRef}
            className="mt-2 border rounded p-2 w-full"
            placeholder="Or type/focus/blur in me (Input)..."
          />

          <h3 className="text-lg font-semibold mb-2 mt-6">Event Log</h3>
          <pre
            className="code-block h-48 overflow-y-scroll"
            ref={eventLogRef}
          >
            {eventLog.length === 0 && (
              <span className="token-comment">/* Events will be logged here */</span>
            )}
            {eventLog.map((log, index) => (
              <div key={index}>{log}</div>
            ))}
          </pre>
        </div>
      </div>
    </>
  );
}

export default JsEventsPlayground;