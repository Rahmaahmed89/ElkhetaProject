import { useState, useEffect } from "react";
import AssignTaskModal from "../../components/ui/AssignTaskModal";

const STORAGE_KEY = "assigned_agent_tasks_v1";

const TASK_CHOICES = [
  "Chatwoot Label : (#complaint_or_issue)",
  "Chatwoot Label : (#general_inquiry)",
  "Chatwoot Label : (#greeting)",
  "Chatwoot Label : (#hr)",
  "Chatwoot Label : (#human_escalation)",
  "Chatwoot Label : (#need_activation)",
  "Chatwoot Label : (#technical_issue)",
  "Middle Calls",
  "Main Calls",
];

const AGENT_CHOICES = [
  "Mahmoud Moustafa",
  "Rahma Ahmed",
  "Omar ",
  "Doaa",
];

const PRIORITY_CHOICES = ["Low", "Medium", "High"];

function formatTableDate(dateStr) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function PriorityBadge({ priority }) {
  const styles = {
    High: "bg-[#FEF9C3] text-[#CA8A04]",
    Medium: "bg-[#DBEAFE] text-[#2563EB]",
    Low: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
        styles[priority] || styles.Low
      }`}
    >
      {priority}
    </span>
  );
}

function EditTaskDetailsModal({ task, onClose, onSave }) {
  const [selectedTasks, setSelectedTasks] = useState([]);
  const [taskToAdd, setTaskToAdd] = useState(TASK_CHOICES[0]);
  const [assignedTo, setAssignedTo] = useState("Mahmoud Moustafa");
  const [priority, setPriority] = useState("Medium");
  const [date, setDate] = useState("2026-12-03");
  const [fromTime, setFromTime] = useState("12:00");
  const [toTime, setToTime] = useState("16:00");
  const [status, setStatus] = useState("To Do");
  const [description, setDescription] = useState("");
  const [progressNotes, setProgressNotes] = useState("");

  useEffect(() => {
    if (task) {
      const initialTasks = (task.taskNames || [task.taskName]).filter(Boolean);
      setSelectedTasks(initialTasks);
      const firstUnselected = TASK_CHOICES.find((t) => !initialTasks.includes(t));
      setTaskToAdd(firstUnselected || TASK_CHOICES[0]);
      setAssignedTo(task.assignedTo || AGENT_CHOICES[0]);
      setPriority(task.priority || "Medium");
      setDate(task.date || "2026-12-03");
      setFromTime(task.fromTime || "12:00");
      setToTime(task.toTime || "16:00");
      setStatus(task.status || "To Do");
      setDescription(task.notes || "");
      setProgressNotes(task.progressNotes || "");
    }
  }, [task]);

  if (!task) return null;

  const availableToAdd = TASK_CHOICES.filter(
    (choice) => !selectedTasks.includes(choice)
  );

  const handleAddTaskItem = () => {
    const candidate = availableToAdd.includes(taskToAdd)
      ? taskToAdd
      : availableToAdd[0];
    if (!candidate) return;
    const updated = [...selectedTasks, candidate];
    setSelectedTasks(updated);
    const nextAvailable = TASK_CHOICES.find((t) => !updated.includes(t));
    if (nextAvailable) setTaskToAdd(nextAvailable);
  };

  const handleRemoveTaskItem = (nameToRemove) => {
    if (selectedTasks.length <= 1) return;
    const updated = selectedTasks.filter((item) => item !== nameToRemove);
    setSelectedTasks(updated);
    if (!updated.includes(taskToAdd)) {
      setTaskToAdd(nameToRemove);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (selectedTasks.length === 0) return;

    onSave(task.id, {
      taskNames: selectedTasks,
      assignedTo,
      priority,
      date,
      fromTime,
      toTime,
      status,
      notes: description,
      progressNotes,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[560px] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Badges & Close X */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PriorityBadge priority={priority} />
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {status}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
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
        </div>

        {/* Task Title(s) & Meta */}
        <div className="mb-4">
          <div className="flex flex-col gap-1">
            {selectedTasks.map((title, idx) => (
              <h2
                key={idx}
                className="text-lg font-bold leading-snug text-[#2563EB]"
              >
                {title}
              </h2>
            ))}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {task.team} · {formatTableDate(date)} ({fromTime} - {toTime})
          </p>
        </div>

        {/* Assigned To & Assigned By Box */}
        <div className="mb-4 grid grid-cols-1 gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-3 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-medium text-slate-400">
              Assigned To
            </label>
            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-800 focus:border-blue-500 focus:outline-none"
            >
              {AGENT_CHOICES.map((agent) => (
                <option key={agent} value={agent}>
                  {agent}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="text-[11px] font-medium text-slate-400">
              Assigned By
            </div>
            <div className="mt-2 text-sm font-semibold text-slate-800">
              {task.assignedBy}
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleSave} className="space-y-4">
          {/* Add / Remove Tasks */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Tasks ({selectedTasks.length})
            </label>

            <div className="mb-2 flex flex-wrap gap-1.5">
              {selectedTasks.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-2.5 py-1 text-xs font-medium text-white"
                >
                  <span>{item}</span>
                  {selectedTasks.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveTaskItem(item)}
                      title="Remove task"
                      className="rounded text-blue-100 transition hover:bg-blue-700 hover:text-white"
                    >
                      ×
                    </button>
                  )}
                </span>
              ))}
            </div>

            {availableToAdd.length > 0 && (
              <div className="flex items-center gap-2">
                <select
                  value={
                    availableToAdd.includes(taskToAdd)
                      ? taskToAdd
                      : availableToAdd[0]
                  }
                  onChange={(e) => setTaskToAdd(e.target.value)}
                  className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
                >
                  {availableToAdd.map((choice) => (
                    <option key={choice} value={choice}>
                      {choice}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleAddTaskItem}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  + Add
                </button>
              </div>
            )}
          </div>

          {/* Priority, Date, From, To */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
              >
                {PRIORITY_CHOICES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                From
              </label>
              <input
                type="time"
                value={fromTime}
                onChange={(e) => setFromTime(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                To
              </label>
              <input
                type="time"
                value={toTime}
                onChange={(e) => setToTime(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="No description provided."
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Status */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Status
            </label>
            <div className="relative">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[#3B82F6] bg-white px-3.5 py-2.5 pr-9 text-sm font-medium text-slate-800 ring-2 ring-blue-500/15 focus:outline-none"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>

          {/* Progress Notes */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Progress Notes
            </label>
            <textarea
              rows={3}
              value={progressNotes}
              onChange={(e) => setProgressNotes(e.target.value)}
              placeholder="Add progress updates or blockers..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:bg-slate-50"
            >
              Save Notes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Task() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (err) {
      console.error("Failed to load tasks from localStorage:", err);
    }
    return [];
  });

  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error("Failed to save tasks to localStorage:", err);
    }
  }, [tasks]);

  const handleAssignTask = (payload) => {
    const cleanAgentName = (payload.agentName || "Agent").replace(/\.{3}$/, "");
    const names =
      Array.isArray(payload.taskNames) && payload.taskNames.length > 0
        ? payload.taskNames
        : ["Main Calls"];

    const newTask = {
      id: payload.id || Date.now(),
      taskNames: names,
      notes: payload.notes || "",
      progressNotes: "",
      assignedTo: cleanAgentName,
      assignedBy: "Current Supervisor",
      team: "Night Team",
      priority: payload.priority || "Medium",
      date: payload.date || "2026-12-03",
      fromTime: payload.fromTime || "12:00",
      toTime: payload.toTime || "16:00",
      status: "To Do",
    };

    setTasks((prev) => [newTask, ...prev]);
  };

  const handleStatusChange = (taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === taskId ? { ...item, status: newStatus } : item
      )
    );
  };

  const handleSaveTaskDetails = (taskId, updatedFields) => {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === taskId ? { ...item, ...updatedFields } : item
      )
    );
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prev) => prev.filter((item) => item.id !== taskId));
  };

  const activeEditingTask =
    tasks.find((item) => item.id === editingTaskId) || null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-6">
      <div className="mx-auto max-w-[1360px]">
        {/* Top Header Bar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Tasks</h1>
            <p className="text-xs text-slate-500">
              Manage and track assigned tasks across agents
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAssignModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900"
          >
            <span className="text-base leading-none">+</span>
            <span>Assign Task</span>
          </button>
        </div>

        {/* Tasks Table Card */}
        <div className="overflow-x-auto rounded-xl border border-slate-200/90 bg-white shadow-sm">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200/80 bg-[#F8FAFC] text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                <th className="px-5 py-3.5">TASK</th>
                <th className="px-4 py-3.5">ASSIGNED TO</th>
                <th className="px-4 py-3.5">ASSIGNED BY</th>
                <th className="px-4 py-3.5">TEAM</th>
                <th className="px-4 py-3.5">PRIORITY</th>
                <th className="px-4 py-3.5">DATE & TIME SLOT</th>
                <th className="px-4 py-3.5">STATUS</th>
                <th className="px-5 py-3.5 text-right">ACTION</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-[13px] text-slate-700">
              {tasks.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-12 text-center text-sm text-slate-400"
                  >
                    No tasks yet. Click "Assign Task" to create a new task.
                  </td>
                </tr>
              ) : (
                tasks.map((task) => {
                  const displayNote = task.progressNotes || task.notes || "";
                  return (
                    <tr
                      key={task.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      {/* TASK */}
                      <td className="max-w-[280px] px-5 py-4 align-middle">
                        <div className="flex flex-col gap-1">
                          {(task.taskNames || [task.taskName])
                            .filter(Boolean)
                            .map((name, idx) => (
                              <div
                                key={idx}
                                onClick={() => setEditingTaskId(task.id)}
                                className="cursor-pointer font-medium leading-snug text-slate-800 transition hover:text-[#2563EB] hover:no-underline"
                              >
                                {name}
                              </div>
                            ))}
                        </div>
                        {displayNote && (
                          <div
                            className="mt-1.5 truncate text-xs text-slate-400"
                            title={displayNote}
                          >
                            {displayNote}
                          </div>
                        )}
                      </td>

                      {/* ASSIGNED TO */}
                      <td className="px-4 py-4 align-middle text-slate-800">
                        {task.assignedTo}
                      </td>

                      {/* ASSIGNED BY */}
                      <td className="px-4 py-4 align-middle text-slate-500">
                        {task.assignedBy}
                      </td>

                      {/* TEAM */}
                      <td className="px-4 py-4 align-middle text-slate-800">
                        {task.team}
                      </td>

                      {/* PRIORITY */}
                      <td className="px-4 py-4 align-middle">
                        <PriorityBadge priority={task.priority} />
                      </td>

                      {/* DATE & TIME SLOT */}
                      <td className="px-4 py-4 align-middle">
                        <div className="font-medium text-slate-800">
                          {formatTableDate(task.date)}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#2563EB]">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-3.5 w-3.5 shrink-0"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <circle cx="12" cy="12" r="9" />
                            <polyline points="12 7 12 12 15.5 14" />
                          </svg>
                          <span>
                            {task.fromTime} - {task.toTime}
                          </span>
                        </div>
                      </td>

                      {/* STATUS */}
                      <td className="px-4 py-4 align-middle">
                        <div className="relative inline-block w-[132px]">
                          <select
                            value={task.status}
                            onChange={(e) =>
                              handleStatusChange(task.id, e.target.value)
                            }
                            aria-label="Task status"
                            className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 py-2 pr-8 text-xs font-medium text-slate-800 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:border-slate-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                          >
                            <option value="To Do">To Do</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </td>

                      {/* EDIT & DELETE ACTION */}
                      <td className="px-5 py-4 text-right align-middle">
                        <div className="inline-flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => setEditingTaskId(task.id)}
                            title="Edit task"
                            aria-label="Edit task"
                            className="inline-flex items-center justify-center rounded-lg border border-transparent p-1.5 text-slate-400 transition hover:border-blue-100 hover:bg-blue-50 hover:text-[#2563EB]"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={1.8}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteTask(task.id)}
                            title="Delete task"
                            aria-label="Delete task"
                            className="inline-flex items-center justify-center rounded-lg border border-transparent p-1.5 text-slate-400 transition hover:border-red-100 hover:bg-red-50 hover:text-red-600"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={1.8}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assign Task Modal */}
      <AssignTaskModal
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        onAssign={handleAssignTask}
      />

      {/* Edit Task Pop-up Modal */}
      <EditTaskDetailsModal
        task={activeEditingTask}
        onClose={() => setEditingTaskId(null)}
        onSave={handleSaveTaskDetails}
      />
    </div>
  );
}