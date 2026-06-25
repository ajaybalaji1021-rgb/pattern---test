import React, { useState, useEffect, useRef } from "react";
import { patternsData } from "./data/patternsData";

export default function Pattern() {
  // Initialize state with patterns data
  const [patterns, setPatterns] = useState(() => {
    const saved = localStorage.getItem("star_patterns_code");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Sync any new patterns that might have been added to patternsData
        return patternsData.map(defaultPat => {
          const userPat = parsed.find(p => p.id === defaultPat.id);
          return userPat ? { ...defaultPat, code: userPat.code } : { ...defaultPat, code: defaultPat.defaultCode };
        });
      } catch (e) {
        console.error("Failed to parse saved patterns", e);
      }
    }
    return patternsData.map(p => ({ ...p, code: p.defaultCode }));
  });

  const [selectedId, setSelectedId] = useState("all"); // 'all' or specific pattern ID
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [syncScroll, setSyncScroll] = useState(false);

  // References for scrolling
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const isSyncingLeft = useRef(false);
  const isSyncingRight = useRef(false);

  // Categories extraction
  const categories = ["All", ...new Set(patternsData.map(p => p.category))];

  // Save code changes to local storage
  useEffect(() => {
    localStorage.setItem("star_patterns_code", JSON.stringify(patterns));
  }, [patterns]);

  // Synchronized scrolling handler
  const handleLeftScroll = () => {
    if (!syncScroll || !leftColRef.current || !rightColRef.current) return;
    if (isSyncingRight.current) {
      isSyncingRight.current = false;
      return;
    }
    isSyncingLeft.current = true;
    const scrollPct = leftColRef.current.scrollTop / (leftColRef.current.scrollHeight - leftColRef.current.clientHeight);
    rightColRef.current.scrollTop = scrollPct * (rightColRef.current.scrollHeight - rightColRef.current.clientHeight);
  };

  const handleRightScroll = () => {
    if (!syncScroll || !leftColRef.current || !rightColRef.current) return;
    if (isSyncingLeft.current) {
      isSyncingLeft.current = false;
      return;
    }
    isSyncingRight.current = true;
    const scrollPct = rightColRef.current.scrollTop / (rightColRef.current.scrollHeight - rightColRef.current.clientHeight);
    leftColRef.current.scrollTop = scrollPct * (leftColRef.current.scrollHeight - leftColRef.current.clientHeight);
  };

  // Safe Javascript runner with loop-guard
  const evaluatePatternCode = (code) => {
    // Loop guard prepended to the code
    const guardPrefix = `
      let _loopCount = 0;
      const _guard = () => {
        _loopCount++;
        if (_loopCount > 3000) {
          throw new Error("Loop safety guard triggered: Total loop iterations exceeded 3,000 cycles to prevent page freezing.");
        }
      };
    `;

    // Inject loop guard into 'for' and 'while' loops
    let instrumentedCode = code;
    instrumentedCode = instrumentedCode.replace(
      /(\bfor\s*\([^)]*\)\s*\{|\bwhile\s*\([^)]*\)\s*\{)/g,
      "$1 _guard();"
    );

    const runString = `
      ${guardPrefix}
      try {
        ${instrumentedCode}
      } catch (err) {
        return { error: err.message };
      }
    `;

    try {
      const runFn = new Function(runString);
      const output = runFn();

      if (output && typeof output.error !== "undefined") {
        return { success: false, error: output.error };
      }

      if (!Array.isArray(output)) {
        return {
          success: false,
          error: "Code did not return an array. Make sure you end with 'return lines;'",
        };
      }

      return { success: true, lines: output };
    } catch (e) {
      return { success: false, error: e.message };
    }
  };

  // Handle updates in text area
  const updateCode = (id, newCode) => {
    setPatterns(prev =>
      prev.map(p => (p.id === id ? { ...p, code: newCode } : p))
    );
  };

  // Reset a specific pattern code
  const resetCode = (id) => {
    const original = patternsData.find(p => p.id === id);
    if (original) {
      updateCode(id, original.defaultCode);
    }
  };

  // Reset all patterns
  const resetAllPatterns = () => {
    if (window.confirm("Are you sure you want to reset all pattern codes to defaults?")) {
      setPatterns(patternsData.map(p => ({ ...p, code: p.defaultCode })));
    }
  };

  // Filtered patterns list based on search and category
  const filteredPatterns = patterns.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Currently shown patterns in the grid
  const visiblePatterns = selectedId === "all" 
    ? filteredPatterns 
    : patterns.filter(p => p.id === Number(selectedId));

  return (
    <div className="playground-container">
      {/* Search, Filter, Controls Panel */}
      <div className="controls-bar">
        <div className="filters">
          <input
            type="text"
            placeholder="Search patterns..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <select
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
            className="category-select"
          >
            {categories.map(c => (
              <option key={c} value={c}>
                {c === "All" ? "All Categories" : c}
              </option>
            ))}
          </select>
        </div>

        <div className="view-toggle">
          <label htmlFor="pattern-selector" className="label-text">Select Pattern:</label>
          <select
            id="pattern-selector"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="pattern-select"
          >
            <option value="all">⚡ Show All Patterns ({filteredPatterns.length})</option>
            {filteredPatterns.map(p => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {selectedId === "all" && (
            <label className="sync-scroll-label">
              <input
                type="checkbox"
                checked={syncScroll}
                onChange={(e) => setSyncScroll(e.target.checked)}
              />
              Sync Scroll
            </label>
          )}

          <button onClick={resetAllPatterns} className="btn-reset-all">
            Reset All
          </button>
        </div>
      </div>

      {/* Main Two-Column Playground Workspace */}
      <div className="playground-workspace">
        {/* Left Column: Code Editors */}
        <div 
          className="column code-column scroll-container" 
          ref={leftColRef}
          onScroll={handleLeftScroll}
        >
          <div className="column-header">
            <h2>📜 Pattern Code</h2>
            <span className="badge">Edit JS Code</span>
          </div>
          
          <div className="column-content">
            {visiblePatterns.length === 0 ? (
              <div className="no-results">No matching patterns found.</div>
            ) : (
              visiblePatterns.map(p => {
                const lineCount = p.code.split("\n").length;
                return (
                  <div key={p.id} className="pattern-card-editor">
                    <div className="card-top">
                      <h3>{p.name}</h3>
                      <button 
                        onClick={() => resetCode(p.id)} 
                        className="btn-reset-card"
                        title="Reset code to default"
                      >
                        Reset
                      </button>
                    </div>
                    <p className="card-desc">{p.description}</p>
                    
                    <div className="editor-wrapper">
                      {/* Interactive line numbers */}
                      <div className="line-numbers">
                        {Array.from({ length: lineCount }).map((_, idx) => (
                          <div key={idx} className="line-number-cell">
                            {idx + 1}
                          </div>
                        ))}
                      </div>
                      <textarea
                        value={p.code}
                        onChange={(e) => updateCode(p.id, e.target.value)}
                        className="code-textarea"
                        spellCheck="false"
                        rows={12}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Output Previews */}
        <div 
          className="column output-column scroll-container" 
          ref={rightColRef}
          onScroll={handleRightScroll}
        >
          <div className="column-header">
            <h2>✨ Output Preview</h2>
            <span className="badge success">Live Output</span>
          </div>

          <div className="column-content">
            {visiblePatterns.length === 0 ? (
              <div className="no-results">No matching outputs.</div>
            ) : (
              visiblePatterns.map(p => {
                const result = evaluatePatternCode(p.code);
                return (
                  <div key={p.id} className="pattern-card-output">
                    <div className="card-top">
                      <h3>{p.name} - Output</h3>
                      <span className={`status-pill ${result.success ? 'success' : 'error'}`}>
                        {result.success ? 'Running' : 'Error'}
                      </span>
                    </div>

                    <div className="output-wrapper">
                      {result.success ? (
                        <pre className="pattern-pre">
                          {result.lines.join("\n")}
                        </pre>
                      ) : (
                        <div className="output-error">
                          <strong>Runtime Error:</strong>
                          <p>{result.error}</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
      
      <div className="learning-footer">
        💡 <strong>Learn React Coding Patterns:</strong> Notice how standard variables like arrays and nested loops shape characters. Modifying boundaries changes size, and changing output symbols creates custom graphics!
      </div>
    </div>
  );
}
