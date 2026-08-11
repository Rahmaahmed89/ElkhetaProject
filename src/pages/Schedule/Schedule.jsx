import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import ScheduleTable from "./ScheduleTable"; 
import WeekView from "./WeekView";
import { useState } from "react";
import DayView from "./DayView";
import MonthView from "./MonthView";
import ScheduleHeader from "./ScheduleHeader";

import {
  formatDate,
  getWeekRange,
  getPreviousDate,
  getNextDate,
} from "./utils/scheduleDateUtils";

export default function Schedule() {
  const [view, setView] = useState("week"); 
  const [selectedDate, setSelectedDate] = useState(new Date());
 const { start, end } = getWeekRange(selectedDate); 

  return (
<div className="w-full max-w-full overflow-x-hidden p-4">
        {/* Schedule Toolbar */}
      <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
        
        {/* Left Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-md border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-secondary transition"
            onClick={() => setSelectedDate(new Date())}
         >
            Today
          </button>

         <button
  type="button"
  className="rounded-md border border-border bg-card p-2 hover:bg-secondary transition"
  //onClick={() => setSelectedDate(getPreviousWeek(selectedDate))}
  onClick={() => setSelectedDate(getPreviousDate(selectedDate, view))}
>
  <ChevronLeft className="h-4 w-4" />
</button>

          <button
            type="button"
            className="rounded-md border border-border bg-card p-2 hover:bg-secondary transition"
            //onClick={() => setSelectedDate(getNextWeek(selectedDate))}
            onClick={() => setSelectedDate(getNextDate(selectedDate, view))}
          >
            <ChevronRight className="h-4 w-4" />
          </button>

        </div>

       {/* Current Date */}
<div className="text-center">
  <ScheduleHeader
    view={view}
    selectedDate={selectedDate}
    start={start}
    end={end}
  />
</div>

        {/* View Switcher */}
        <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
 <button
  type="button"
  onClick={() => setView("month")}
  className={`rounded px-4 py-1.5 text-sm transition ${
    view === "month"
      ? "bg-blue-600 text-white"
      : "text-muted-foreground hover:bg-secondary"
  }`}
>
  Month
</button>

 <button
  type="button"
  onClick={() => setView("week")}
  className={`rounded px-4 py-1.5 text-sm transition ${
    view === "week"
      ? "bg-blue-600 text-white"
      : "text-muted-foreground hover:bg-secondary"
  }`}
>
  Week
</button>

  <button
  type="button"
  onClick={() => setView("day")}
  className={`rounded px-4 py-1.5 text-sm transition ${
    view === "day"
      ? "bg-blue-600 text-white"
      : "text-muted-foreground hover:bg-secondary"
  }`}
>
  Day
</button>
</div>
      </div>

{/* Schedule View */}
{view === "week" && <WeekView />}

{view === "day" && <DayView selectedDate={selectedDate} />}

{view === "month" && (
  <MonthView
    selectedDate={selectedDate}
    setSelectedDate={setSelectedDate}
  />
)}
 </div>
  );
}