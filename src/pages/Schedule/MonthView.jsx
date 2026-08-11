import React, { useState } from "react";
import { Calendar as CalendarIcon } from "lucide-react"; // أيقونة الكليندر
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { employees } from "./utils/employeesData";

export default function MonthView({ selectedDate, setSelectedDate, setView }) {
  // 1️⃣ State للـ Pagination (3 موظفين فقط في الصفحة)
  const [currentPage, setCurrentPage] = useState(1);
  const employeesPerPage = 3;

  // حساب الأرقام والحدود الخاصة بالصفحات
  const totalPages = Math.ceil(employees.length / employeesPerPage);
  const indexOfLastEmployee = currentPage * employeesPerPage;
  const indexOfFirstEmployee = indexOfLastEmployee - employeesPerPage;

  // اقتطاع 3 موظفين فقط للعرض الحالي
  const currentEmployees = employees.slice(
    indexOfFirstEmployee,
    indexOfLastEmployee
  );

  // 2️⃣ حساب التواريخ (من 25 الشهر السابق إلى 24 الشهر الحالي)
  const currentDate = selectedDate || new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const customDateRange = Array.from({ length: 31 }, (_, i) => {
    return new Date(currentYear, currentMonth - 1, 25 + i);
  });

  // عند اختيار تاريخ من الكليندر
  const handleDateSelect = (date) => {
    if (date) {
      setSelectedDate(date);
      if (setView) setView("day"); // ينقله لعرض اليوم فوراً
    }
  };

  return (
    <div className="w-full flex flex-col gap-4 mt-2">
      {/* 1️⃣ الشريط العلوي: أزرار التنقل بين الموظفين + الكليندر Popup */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-3 rounded-lg border-2 border-slate-900 shadow-sm">
        
        {/* زرار الكليندر المنبثق (Calendar Popover) */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-700">Select Date:</span>
          <Popover>
            <PopoverTrigger asChild>
              <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md border border-slate-300 text-xs font-semibold transition-colors">
                <CalendarIcon className="w-4 h-4 text-blue-900" />
                <span>
                  {currentDate.toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 border-2 border-slate-900 shadow-md" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={handleDateSelect}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* أزرار الـ Pagination للـ 3 موظفين */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-slate-600">
            Employees {indexOfFirstEmployee + 1}-
            {Math.min(indexOfLastEmployee, employees.length)} of {employees.length}
          </span>

          <div className="flex gap-1.5">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-xs font-semibold rounded bg-slate-900 text-white hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            >
              ⬅ Prev
            </button>
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-xs font-semibold rounded bg-slate-900 text-white hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            >
              Next ➔
            </button>
          </div>
        </div>
      </div>

      {/* 2️⃣ الجدول المعكوس (محدد بـ 3 موظفين فقط واخد العرض الكامل) */}
      <div className="w-full overflow-x-auto rounded-lg border-2 border-slate-900 bg-white shadow-sm max-h-[70vh] overflow-y-auto">
        <table className="w-full border-collapse text-center text-sm">
          <thead>
            <tr className="border-b-2 border-slate-900 bg-blue-950 text-white sticky top-0 z-20">
              <th className="p-3 border-r-2 border-slate-900 min-w-[140px] bg-blue-950 sticky left-0 z-30">
                Date
              </th>
              {/* الموظفين الـ 3 فقط */}
              {currentEmployees.map((emp) => (
                <th
                  key={emp.id}
                  className="p-3 border-r border-slate-700 font-semibold"
                >
                  <div className="text-sm">{emp.name}</div>
                  <div className="text-[11px] font-normal text-blue-200">
                    {emp.role}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {customDateRange.map((dateObj, idx) => {
              const dayName = dateObj.toLocaleDateString("en-US", {
                weekday: "long",
              });
              const dayNumber = dateObj.getDate();
              const monthName = dateObj.toLocaleDateString("en-US", {
                month: "short",
              });
              const isWeekend = dayName === "Friday" || dayName === "Saturday";

              return (
                <tr
                  key={idx}
                  className={`border-b border-slate-300 hover:bg-slate-50 transition-colors ${
                    isWeekend ? "bg-slate-100/60" : ""
                  }`}
                >
                  {/* عمود التاريخ - الضغط عليه ينقل لـ Day View */}
                  <td
                    onClick={() => handleDateSelect(dateObj)}
                    className="sticky left-0 bg-blue-50 p-2.5 font-bold border-r-2 border-slate-900 text-blue-950 cursor-pointer hover:bg-blue-100 text-xs z-10"
                  >
                    <span>
                      {dayNumber} {monthName}
                    </span>
                    <span className="block text-[10px] font-normal text-slate-500">
                      {dayName}
                    </span>
                  </td>

                  {/* شفت الموظفين الـ 3 */}
                  {currentEmployees.map((emp) => {
                    const schedule = emp.schedule[dayName];
                    const isOff =
                      schedule?.start === "Off" && schedule?.end === "Off";

                    return (
                      <td
                        key={emp.id}
                        onClick={() => handleDateSelect(dateObj)}
                        className={`p-2 border-r border-slate-200 cursor-pointer text-xs font-medium ${
                          isOff
                            ? "bg-slate-200/70 text-slate-500"
                            : "bg-white text-slate-800"
                        }`}
                      >
                        {isOff ? (
                          <span className="font-bold text-gray-500">OFF</span>
                        ) : (
                          <div className="flex flex-col items-center">
                            <span className="inline-block px-3 py-1 rounded bg-blue-50 text-blue-900 font-semibold border border-blue-200 text-xs">
                              {schedule?.start} - {schedule?.end}
                            </span>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}