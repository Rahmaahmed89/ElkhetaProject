import { useState, useRef, useEffect } from "react";
import "react-datepicker/dist/react-datepicker.css";
import Select, { components } from "react-select";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const HOURS_12 = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
const MINUTES_60 = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));

function formatDisplayDate(dateStr) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-");
  if (!y || !m || !d) return "";
  return `${m}/${d}/${y}`;
}

function toInputDateStr(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// تحويل "14:30" إلى { hour: "02", minute: "30", period: "PM" }
function parse24To12(time24) {
  if (!time24) return { hour: "12", minute: "00", period: "PM" };
  const [hStr, mStr] = time24.split(":");
  let h = parseInt(hStr, 10);
  const period = h >= 12 ? "PM" : "AM";
  h = h % 12;
  if (h === 0) h = 12;
  return {
    hour: String(h).padStart(2, "0"),
    minute: mStr || "00",
    period,
  };
}

// تحويل { hour, minute, period } إلى "14:30"
function to24Time({ hour, minute, period }) {
  let h = parseInt(hour, 10);
  if (period === "AM") {
    if (h === 12) h = 0;
  } else {
    if (h !== 12) h += 12;
  }
  return `${String(h).padStart(2, "0")}:${minute}`;
}

function format12Display(time24) {
  const { hour, minute, period } = parse24To12(time24);
  return `${hour}:${minute} ${period}`;
}

// خيار مخصص يظهر علامة ✓ زرقاء عند الاختيار بشكل أنيق وصغير
function CustomOption(props) {
  return (
    <components.Option {...props}>
      <div className="relative flex items-center pl-5">
        {props.isSelected && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute left-0 h-3.5 w-3.5 text-[#2563eb]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
        <span className="leading-snug">{props.label}</span>
      </div>
    </components.Option>
  );
}

// قائمة منسدلة تسكرول بدون ظهور شريط السكرول
function CustomMenuList(props) {
  return (
    <components.MenuList
      {...props}
      className={`${props.className || ""} [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
    >
      {props.children}
    </components.MenuList>
  );
}

function CustomCalendarPopup({ value, onChange, onClose }) {
  const initial = value ? new Date(`${value}T00:00:00`) : new Date();
  const [viewYear, setViewYear] = useState(initial.getFullYear());
  const [viewMonth, setViewMonth] = useState(initial.getMonth());
  const [showMonthMenu, setShowMonthMenu] = useState(false);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  const cells = [];
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    cells.push({
      day: daysInPrevMonth - i,
      currentMonth: false,
      date: new Date(viewYear, viewMonth - 1, daysInPrevMonth - i),
    });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      currentMonth: true,
      date: new Date(viewYear, viewMonth, d),
    });
  }
  const remaining = 42 - cells.length;
  for (let n = 1; n <= remaining; n++) {
    cells.push({
      day: n,
      currentMonth: false,
      date: new Date(viewYear, viewMonth + 1, n),
    });
  }

  const shiftMonth = (delta) => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  return (
    <div className="absolute bottom-full left-0 z-40 mb-2 w-[276px] rounded-xl border border-slate-200 bg-white p-3.5 shadow-xl">
      {/* Header مع اختيار الشهر والسنة */}
      <div className="relative mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setShowMonthMenu((prev) => !prev)}
          className="flex items-center gap-1.5 rounded-md px-1.5 py-0.5 text-sm font-bold text-slate-900 hover:bg-slate-100"
        >
          <span>{MONTHS[viewMonth]}</span>
          <span>{viewYear}</span>
          <span className="text-[10px] text-slate-500">▼</span>
        </button>

        {showMonthMenu && (
          <div className="absolute left-0 top-8 z-50 max-h-48 w-44 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
            {MONTHS.map((mName, idx) => (
              <button
                key={mName}
                type="button"
                onClick={() => {
                  setViewMonth(idx);
                  setShowMonthMenu(false);
                }}
                className={`block w-full rounded-md px-2.5 py-1.5 text-left text-xs ${
                  viewMonth === idx
                    ? "bg-[#007BFF] font-semibold text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {mName} {viewYear}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => shiftMonth(-1)}
            aria-label="Previous month"
            className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
          >
            ↑
          </button>
          <button
            type="button"
            onClick={() => shiftMonth(1)}
            aria-label="Next month"
            className="rounded-md p-1 text-slate-600 hover:bg-slate-100"
          >
            ↓
          </button>
        </div>
      </div>

      {/* Weekdays */}
      <div className="mb-1.5 grid grid-cols-7 text-center text-xs font-medium text-slate-500">
        {WEEKDAYS.map((w) => (
          <div key={w} className="py-1">
            {w}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-y-1 text-center text-xs">
        {cells.map((cell, idx) => {
          const iso = toInputDateStr(cell.date);
          const isSelected = value === iso;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                onChange(iso);
                onClose();
              }}
              className={`mx-auto flex h-7 w-7 items-center justify-center rounded-sm transition ${
                isSelected
                  ? "bg-[#007BFF] font-semibold text-white"
                  : cell.currentMonth
                  ? "text-slate-800 hover:bg-slate-100"
                  : "text-slate-300 hover:bg-slate-50"
              }`}
            >
              {cell.day}
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-xs font-medium">
        <button
          type="button"
          onClick={() => {
            onChange("");
            onClose();
          }}
          className="text-[#007BFF] hover:underline"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={() => {
            onChange(toInputDateStr(new Date()));
            onClose();
          }}
          className="text-[#007BFF] hover:underline"
        >
          Today
        </button>
      </div>
    </div>
  );
}

function CustomTimePopup({ value, onChange }) {
  const current = parse24To12(value);

  const updatePart = (part, val) => {
    const next = { ...current, [part]: val };
    onChange(to24Time(next));
  };

  return (
    <div className="absolute bottom-full right-0 z-40 mb-1 flex w-[225px] items-start justify-between border border-slate-300 bg-white px-2 pt-2 pb-4 shadow-[0_6px_16px_rgba(0,0,0,0.12)]">
      {/* Hours Column: scroll works with hidden scrollbar */}
      <div className="flex max-h-[280px] flex-1 flex-col items-center overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden text-[17px] text-slate-900">
        {HOURS_12.map((h) => {
          const active = current.hour === h;
          return (
            <button
              key={h}
              type="button"
              onClick={() => updatePart("hour", h)}
              className={`flex h-10 w-12 shrink-0 items-center justify-center transition ${
                active
                  ? "rounded-[4px] bg-[#007BFF] font-bold text-white"
                  : "font-normal text-slate-900 hover:bg-slate-100"
              }`}
            >
              {h}
            </button>
          );
        })}
      </div>

      {/* Minutes Column: scroll works with hidden scrollbar */}
      <div className="flex max-h-[280px] flex-1 flex-col items-center overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden text-[17px] text-slate-900">
        {MINUTES_60.map((m) => {
          const active = current.minute === m;
          return (
            <button
              key={m}
              type="button"
              onClick={() => updatePart("minute", m)}
              className={`flex h-10 w-12 shrink-0 items-center justify-center transition ${
                active
                  ? "rounded-[4px] bg-[#007BFF] font-bold text-white"
                  : "font-normal text-slate-900 hover:bg-slate-100"
              }`}
            >
              {m}
            </button>
          );
        })}
      </div>

      {/* AM / PM Column */}
      <div className="flex w-[64px] shrink-0 flex-col items-center gap-1 text-[17px]">
        {["PM", "AM"].map((p) => {
          const active = current.period === p;
          return (
            <button
              key={p}
              type="button"
              onClick={() => updatePart("period", p)}
              className={`flex h-12 w-16 items-center justify-center transition ${
                active
                  ? "rounded-[4px] bg-[#007BFF] font-bold text-white"
                  : "font-normal text-slate-900 hover:bg-slate-100"
              }`}
            >
              {p}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function AssignTaskModal({ isOpen, onClose, onAssign }) {
  const taskOptions = [
    { value: 1, label: "Chatwoot Label : (#complaint_or_issue)" },
    { value: 2, label: "Chatwoot Label : (#general_inquiry)" },
    { value: 3, label: "Chatwoot Label : (#greeting)" },
    { value: 4, label: "Chatwoot Label : (#hr)" },
    { value: 5, label: "Chatwoot Label : (#human_escalation)" },
    { value: 6, label: "Chatwoot Label : (#need_activation)" },
    { value: 7, label: "Chatwoot Label : (#technical_issue)" },
    { value: 8, label: "Middle Calls" },
    { value: 9, label: "Main Calls" },
    { value: 10, label: "Senior2 Calls" },
  ];

  const [formData, setFormData] = useState({
    selectedTasks: [taskOptions[0]],
    notes: "",
    agentId: "101",
    priority: "Medium",
    date: "2026-12-03",
    fromTime: "12:00",
    toTime: "16:00",
  });

  // "date" | "fromTime" | "toTime" | null
  const [activePicker, setActivePicker] = useState(null);
  const pickerContainerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        selectedTasks: [taskOptions[0]],
        notes: "",
        agentId: "101",
        priority: "Medium",
        date: "2026-12-03",
        fromTime: "12:00",
        toTime: "16:00",
      });
      setActivePicker(null);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (
        pickerContainerRef.current &&
        !pickerContainerRef.current.contains(e.target)
      ) {
        setActivePicker(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const agents = [
    { id: "101", name: "Mahmoud Moustafa" },
    { id: "102", name: "Rahma Ahmed" },
    { id: "103", name: "Omar " },
    { id: "104", name: "Doaa" },
  ];

  const priorities = ["Low", "Medium", "High"];

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const togglePicker = (name) => {
    setActivePicker((prev) => (prev === name ? null : name));
  };

  const customSelectStyles = {
    control: (base, state) => ({
      ...base,
      minHeight: "44px",
      borderRadius: "0.625rem",
      borderColor: state.isFocused ? "#93c5fd" : "#e2e8f0",
      boxShadow: state.isFocused ? "0 0 0 3px rgba(59, 130, 246, 0.12)" : "none",
      paddingLeft: "4px",
      paddingRight: "4px",
      "&:hover": {
        borderColor: state.isFocused ? "#93c5fd" : "#cbd5e1",
      },
    }),
    valueContainer: (base) => ({
      ...base,
      padding: "5px 8px",
      gap: "6px",
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: "#2563eb",
      borderRadius: "0.375rem",
      padding: "1px 4px",
      margin: 0,
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: "#ffffff",
      fontSize: "0.75rem",
      fontWeight: "400",
      padding: "1px 4px",
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: "#dbeafe",
      borderRadius: "0.25rem",
      cursor: "pointer",
      ":hover": {
        backgroundColor: "#1d4ed8",
        color: "#ffffff",
      },
    }),
    menu: (base) => ({
      ...base,
      borderRadius: "0.875rem",
      border: "1px solid #e5e7eb",
      boxShadow: "0 12px 28px rgba(15, 23, 42, 0.08)",
      padding: "6px 0",
      marginTop: "6px",
      overflow: "hidden",
    }),
    menuList: (base) => ({
      ...base,
      padding: "2px 8px",
      maxHeight: "230px",
    }),
    option: (base, state) => ({
      ...base,
      fontSize: "0.8125rem",
      fontWeight: "400",
      borderRadius: "0.5rem",
      padding: "9px 10px",
      marginBottom: "2px",
      backgroundColor: state.isFocused
        ? "#eff6ff"
        : state.isSelected
        ? "#f8fafc"
        : "transparent",
      color: state.isFocused ? "#2563eb" : "#1e293b",
      cursor: "pointer",
      transition: "background-color 0.15s ease, color 0.15s ease",
      ":active": {
        backgroundColor: "#dbeafe",
        color: "#1d4ed8",
      },
    }),
    placeholder: (base) => ({
      ...base,
      fontSize: "0.8125rem",
      fontWeight: "400",
      color: "#94a3b8",
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    dropdownIndicator: (base) => ({
      ...base,
      color: "#64748b",
      padding: "0 8px",
      ":hover": {
        color: "#334155",
      },
    }),
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.selectedTasks || formData.selectedTasks.length === 0) return;

    const payload = {
      id: Date.now(),
      taskIds: formData.selectedTasks.map((t) => t.value),
      taskNames: formData.selectedTasks.map((t) => t.label),
      notes: formData.notes,
      agentId: formData.agentId,
      agentName:
        agents.find((a) => a.id === formData.agentId)?.name || "Unknown",
      priority: formData.priority,
      date: formData.date,
      fromTime: formData.fromTime,
      toTime: formData.toTime,
      createdAt: new Date().toISOString(),
    };

    if (onAssign) {
      onAssign(payload);
    }

    setActivePicker(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[540px] rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close X Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Modal Header */}
        <div className="mb-5 pr-6">
          <h2 className="text-lg font-bold text-slate-900">
            Assign Agent Task
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-500">
            Select fixed task templates and assign a non-overlapping time slot
            to an Agent.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Select Task */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Select Task
            </label>
            <Select
              isMulti
              options={taskOptions}
              value={formData.selectedTasks}
              onChange={(selected) =>
                handleChange("selectedTasks", selected || [])
              }
              placeholder="Start typing to see options..."
              styles={customSelectStyles}
              components={{ Option: CustomOption, MenuList: CustomMenuList }}
              closeMenuOnSelect={false}
            />
          </div>

          {/* Instructions / Notes */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Instructions / Notes
            </label>
            <textarea
              rows={4}
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              placeholder="Optional instructions for the agent..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Assign To Agent & Priority */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Assign To Agent
              </label>
              <div className="relative">
                <select
                  value={formData.agentId}
                  onChange={(e) => handleChange("agentId", e.target.value)}
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 pr-9 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  {agents.map((agent) => (
                    <option key={agent.id} value={agent.id}>
                      {agent.name}
                    </option>
                  ))}
                </select>
                <ChevronDown />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Priority
              </label>
              <div className="relative">
                <select
                  value={formData.priority}
                  onChange={(e) => handleChange("priority", e.target.value)}
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 pr-9 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  {priorities.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <ChevronDown />
              </div>
            </div>
          </div>

          {/* Date, From Time, To Time */}
          <div
            ref={pickerContainerRef}
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {/* Date */}
            <div className="relative">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Date
              </label>
              <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
                <span className={formData.date ? "text-slate-800" : "text-slate-400"}>
                  {formData.date ? formatDisplayDate(formData.date) : "MM/DD/YYYY"}
                </span>
                <button
                  type="button"
                  onClick={() => togglePicker("date")}
                  aria-label="Open calendar"
                  className="text-slate-700 transition hover:text-blue-600"
                >
                  <CalendarIcon />
                </button>
              </div>
              {activePicker === "date" && (
                <CustomCalendarPopup
                  value={formData.date}
                  onChange={(val) => handleChange("date", val)}
                  onClose={() => setActivePicker(null)}
                />
              )}
            </div>

            {/* From Time */}
            <div className="relative">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                From Time
              </label>
              <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
                <span>{format12Display(formData.fromTime)}</span>
                <button
                  type="button"
                  onClick={() => togglePicker("fromTime")}
                  aria-label="Open from time picker"
                  className="text-slate-700 transition hover:text-blue-600"
                >
                  <ClockIcon />
                </button>
              </div>
              {activePicker === "fromTime" && (
                <CustomTimePopup
                  value={formData.fromTime}
                  onChange={(val) => handleChange("fromTime", val)}
                />
              )}
            </div>

            {/* To Time */}
            <div className="relative">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                To Time
              </label>
              <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
                <span>{format12Display(formData.toTime)}</span>
                <button
                  type="button"
                  onClick={() => togglePicker("toTime")}
                  aria-label="Open to time picker"
                  className="text-slate-700 transition hover:text-blue-600"
                >
                  <ClockIcon />
                </button>
              </div>
              {activePicker === "toTime" && (
                <CustomTimePopup
                  value={formData.toTime}
                  onChange={(val) => handleChange("toTime", val)}
                />
              )}
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={formData.selectedTasks.length === 0}
              className="rounded-lg bg-[#1E3A8A] px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Assign Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}