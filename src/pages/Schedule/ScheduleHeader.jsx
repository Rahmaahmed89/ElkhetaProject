import { formatDate } from "./utils/scheduleDateUtils";


export default function ScheduleHeader({
  view,
  selectedDate,
  start,
  end,
}) {
  const getCurrentDateTitle = () => {
    if (view === "week") {
      return `${formatDate(start)} - ${formatDate(end)}`;
    }

    if (view === "day") {
      return selectedDate.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }

    if (view === "month") {
      return selectedDate.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
    }

    return "";
  };

  return (
    <h2 className="text-lg font-semibold text-[var(--text-h)]">
      {getCurrentDateTitle()}
    </h2>
  );
}