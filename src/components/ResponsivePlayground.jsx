import React, { useState, useRef, useLayoutEffect } from 'react';

function ResponsivePlayground() {
  const [paneWidth, setPaneWidth] = useState(0);
  const [isSmall, setIsSmall] = useState(false);
  const paneRef = useRef(null);

  // This effect observes the pane's width
  useLayoutEffect(() => {
    const observer = new ResizeObserver((entries) => {
      // We only have one entry to observe
      if (entries[0]) {
        const width = entries[0].contentRect.width;
        setPaneWidth(width);
        setIsSmall(width <= 640);
      }
    });

    if (paneRef.current) {
      observer.observe(paneRef.current);
    }

    // Cleanup observer on unmount
    return () => observer.disconnect();
  }, []); // Empty dependency array means this runs once on mount

  const cssCode = `<span class="token-comment">/* We use JavaScript to watch the pane's width,
  then apply a class. A CSS @media query 
  can only check the browser viewport.
*/</span>
<span class="token-selector">#responsive-target</span> {
  <span class="token-key">background-color</span>: <span class="token-value">#d1d5db</span>; <span class="token-comment">/* gray-300 */</span>
  <span class="token-key">transition</span>: <span class="token-value">all 0.3s ease</span>;
}

<span class="token-selector">#responsive-target.is-small</span> {
  <span class="token-key">background-color</span>: <span class="token-value">#ef4444</span>; <span class="token-comment">/* red-500 */</span>
  <span class="token-key">color</span>: <span class="token-value">white</span>;
}`;

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">
        Responsive Design (Media Queries)
      </h2>
      <p className="mb-4">
        Drag the bottom-right corner of the preview pane to resize it. The box
        will turn red when the <strong>pane itself</strong> is 640px or less.
      </p>

      {/* Preview */}
      <div>
        <h3 className="text-lg font-semibold mb-2">
          Preview (Current Width: {Math.round(paneWidth)}px)
        </h3>
        <div id="responsive-resizable-pane" ref={paneRef}>
          <div
            id="responsive-target"
            className={isSmall ? 'is-small' : ''} // Dynamically apply the class
          >
            Resize this pane
            {isSmall && " (Pane <= 640px)"}
          </div>
        </div>
      </div>

      {/* Code */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">CSS Code</h3>
          <pre
            className="code-block"
            dangerouslySetInnerHTML={{ __html: cssCode }}
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">HTML Code</h3>
          <pre className="code-block">
            {`&lt;div id="responsive-resizable-pane"&gt;
  &lt;div 
    id="responsive-target" 
    class="${isSmall ? 'is-small' : ''}"
  &gt;
    Resize this pane
    ${isSmall ? '(Pane <= 640px)' : ''}
  &lt;/div&gt;
&lt;/div&gt;`}
          </pre>
        </div>
      </div>
    </>
  );
}

export default ResponsivePlayground;
