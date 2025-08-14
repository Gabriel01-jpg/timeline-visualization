import React, { useState } from "react";
import useItems from "../hooks/useItems";
import { formatDate } from "../utils/formatDate";

function Lanes({ zoomLevel, timelineRef }) {
  const { getItemPosition, setItems, lanes, totalDays } = useItems({
    zoomLevel,
  });

  const [editingItem, setEditingItem] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [draggedItem, setDraggedItem] = useState(null);

  const handleEditStart = (item) => {
    setEditingItem(item.id);
    setEditingName(item.name);
  };

  const handleEditSave = (itemId) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, name: editingName } : item
      )
    );
    setEditingItem(null);
    setEditingName("");
  };

  const handleEditCancel = () => {
    setEditingItem(null);
    setEditingName("");
  };

  const handleMouseDown = (item, e) => {
    if (editingItem === item.id) return;

    setDraggedItem(item);
    const startX = e.clientX;
    const timelineRect = timelineRef.current.getBoundingClientRect();

    const handleMouseMove = (e) => {
      if (!timelineRef.current) return;

      const deltaX = e.clientX - startX;
      const pixelPerDay = (timelineRect.width * zoomLevel) / totalDays;
      const daysDelta = Math.round(deltaX / pixelPerDay);

      if (daysDelta !== 0) {
        const currentStart = new Date(item.start);
        const currentEnd = new Date(item.end);
        const duration = Math.ceil(
          (currentEnd - currentStart) / (1000 * 60 * 60 * 24)
        );

        const newStart = new Date(currentStart);
        newStart.setDate(newStart.getDate() + daysDelta);

        const newEnd = new Date(newStart);
        newEnd.setDate(newEnd.getDate() + duration);

        const newStartStr = newStart.toISOString().split("T")[0];
        const newEndStr = newEnd.toISOString().split("T")[0];

        setItems((prevItems) =>
          prevItems.map((prevItem) =>
            prevItem.id === item.id
              ? { ...prevItem, start: newStartStr, end: newEndStr }
              : prevItem
          )
        );
      }
    };

    const handleMouseUp = () => {
      setDraggedItem(null);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <div className="timeline-lanes" style={{ paddinTop: zoomLevel * 20 }}>
      {lanes.map((lane, laneIndex) => (
        <div
          key={laneIndex}
          className="timeline-lane"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {lane.map((item) => {
            const position = getItemPosition(item);
            const isEditing = editingItem === item.id;
            const isDragging = draggedItem && draggedItem.id === item.id;

            return (
              <div
                key={item.id}
                className={`timeline-item ${isDragging ? "dragging" : ""}`}
                style={{
                  left: `${position.left}%`,
                  width: `${position.width}%`,
                  cursor: isDragging ? "grabbing" : "grab",
                }}
                onMouseDown={(e) => handleMouseDown(item, e)}
                title={`${item.name}\n${formatDate(item.start)} - ${formatDate(
                  item.end
                )}\n\nDrag to move • Double-click to edit`}
              >
                {isEditing ? (
                  <div className="timeline-item-edit">
                    <input
                      type="text"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleEditSave(item.id);
                        if (e.key === "Escape") handleEditCancel();
                      }}
                      onBlur={() => handleEditSave(item.id)}
                      autoFocus
                    />
                  </div>
                ) : (
                  <div
                    className="timeline-item-content"
                    onDoubleClick={() => handleEditStart(item)}
                  >
                    <div className="timeline-item-name">{item.name}</div>
                    <div className="timeline-item-dates">
                      {formatDate(item.start)} to {formatDate(item.end)}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default Lanes;
