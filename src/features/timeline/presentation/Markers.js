import { useCallback, useEffect, useState } from "react";
import { isSameMonth } from "../utils/isSameMonth";

function Markers({ minDate, maxDate, totalDays, zoom }) {
  const [markers, setMarkers] = useState(null);

  const generateMonthMarkers = useCallback(() => {
    const markers = [];
    const currentDate = new Date(minDate);
    currentDate.setDate(1);

    while (currentDate <= maxDate) {
      const position = isSameMonth(minDate, currentDate)
        ? 0
        : ((currentDate - minDate) / (1000 * 60 * 60 * 24) / totalDays) * 100;
      markers.push({
        position,
        label: currentDate.toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        }),
        date: new Date(currentDate),
      });
      currentDate.setMonth(currentDate.getMonth() + 1);
    }

    return markers;
  }, [zoom, minDate, maxDate, totalDays]);

  useEffect(() => {
    setMarkers(generateMonthMarkers());
  }, [generateMonthMarkers]);

  return (
    <div className="timeline-months">
      {markers &&
        markers.map((marker, index) => (
          <div
            key={index}
            className="month-marker"
            style={{ left: `${marker.position}%` }}
          >
            <div className="month-line"></div>
            <div className="month-label">{marker.label}</div>
          </div>
        ))}
    </div>
  );
}

export default Markers;
