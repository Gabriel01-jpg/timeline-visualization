import React, { useState, useRef, useCallback, useMemo } from "react";
import { formatDate } from "../utils/formatDate.js";
import Markers from "./Markers.js";
import Lanes from "./Lanes.js";
import useItems from "../hooks/useItems.js";

function Timeline() {
  const [zoomLevel, setZoomLevel] = useState(1);
  const { items, lanes, minDate, maxDate, totalDays } = useItems({ zoomLevel });

  const timelineRef = useRef(null);

  const handleZoom = (delta) => {
    setZoomLevel((prev) => Math.max(0.3, Math.min(3, prev + delta)));
  };

  const handleWheel = useCallback((e) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = -e.deltaY * 0.001;
      handleZoom(delta);
    }
  }, []);

  return (
    <div className="timeline-container">
      <div className="timeline-header">
        <h2>Project Timeline</h2>
        <div className="timeline-controls">
          <button
            onClick={() => handleZoom(-0.2)}
            disabled={zoomLevel <= 0.3}
            className="zoom-btn"
          >
            Zoom Out
          </button>
          <span className="zoom-level">{Math.round(zoomLevel * 100)}%</span>
          <button
            onClick={() => handleZoom(0.2)}
            disabled={zoomLevel >= 3}
            className="zoom-btn"
          >
            Zoom In
          </button>
        </div>
      </div>

      <div className="timeline-info">
        <div className="date-range">
          <span>{formatDate(minDate.toISOString().split("T")[0])}</span>
          <span>to</span>
          <span>{formatDate(maxDate.toISOString().split("T")[0])}</span>
        </div>
        <div className="timeline-stats">
          {items.length} items • {lanes.length} lanes
        </div>
      </div>

      <div
        className="timeline-wrapper"
        ref={timelineRef}
        onWheel={handleWheel}
        style={{
          transformOrigin: "left",
        }}
      >
        <Markers
          minDate={minDate}
          maxDate={maxDate}
          totalDays={totalDays}
          zoom={zoomLevel}
        />
        <Lanes zoomLevel={zoomLevel} timelineRef={timelineRef} />
      </div>
    </div>
  );
}

export default Timeline;
