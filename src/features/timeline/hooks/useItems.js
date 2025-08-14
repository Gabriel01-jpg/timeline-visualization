import { useState, useMemo } from "react";
import timelineItems from "../utils/timelineItems.js";
import assignLanes from "../utils/assignLanes.js";

function useItems({ zoomLevel = 0 }) {
  const [items, setItems] = useState(timelineItems);

  const allDates = useMemo(() => {
    return items.flatMap((item) => {
      const startDate = new Date(item.start);

      const monthOffset = -Math.ceil((zoomLevel * 100 - 100) / 10);

      const endDate = new Date(item.end);
      endDate.setMonth(endDate.getMonth() + monthOffset);

      if (endDate < startDate) {
        endDate.setTime(startDate.getTime());
      }

      return [startDate, endDate];
    });
  }, [zoomLevel]);

  const minDate = new Date(Math.min(...allDates));
  const maxDate = new Date(Math.max(...allDates));
  const totalDays = Math.ceil((maxDate - minDate) / (1000 * 60 * 60 * 24)) + 1;

  const getItemPosition = (item) => {
    const startDays = Math.floor(
      (new Date(item.start) - minDate) / (1000 * 60 * 60 * 24)
    );
    const endDays = Math.floor(
      (new Date(item.end) - minDate) / (1000 * 60 * 60 * 24)
    );
    const duration = endDays - startDays + 1;

    return {
      left: (startDays / totalDays) * 100,
      width: Math.max((duration / totalDays) * 100, zoomLevel * 10), // Minimum width of 0.5% for visibility
    };
  };

  const lanes = assignLanes(items);

  return {
    items,
    setItems,
    lanes,
    getItemPosition,
    allDates,
    minDate,
    maxDate,
    totalDays,
  };
}

export default useItems;
