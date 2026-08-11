import React from "react";
import { employees } from "./utils/employeesData";

export default function DayView({ selectedDate }) {
  // يتعامل مع التاريخ سواء كان Date object أو String
  const dayName = new Date(selectedDate || new Date()).toLocaleDateString(
    "en-US",
    { weekday: "long" }
  );

  // تصفية الموظفين: إظهار الموظفين الشغالين فقط في اليوم المحدد
  const workingEmployees = employees.filter((emp) => {
    const daySchedule = emp.schedule[dayName];
    return daySchedule && daySchedule.start !== "Off";
  });

  return (
    <div className="w-full">
      <div className="w-full overflow-x-auto rounded-xl border-2 border-blue-950 bg-white shadow-md mt-4">
        <table className="w-full min-w-[700px] border-collapse text-center text-sm">
          <thead>
            <tr className="border-b-2 border-blue-950 bg-blue-950 text-white">
              {/* Employee Name */}
              <th className="border-r-2 border-blue-950 bg-blue-950 px-4 py-3.5 text-xs font-bold text-white">
                Employee Name
              </th>

              {/* Role */}
              <th className="border-r-2 border-blue-950 bg-blue-900 px-4 py-3.5 text-xs font-bold text-blue-100">
                Role
              </th>

              {/* Start Time Header */}
              <th className="border-r-2 border-blue-950 bg-blue-950 px-4 py-3.5 text-xs font-bold text-white">
                Start Time
              </th>

              {/* End Time Header */}
              <th className="bg-blue-950 px-4 py-3.5 text-xs font-bold text-white">
                End Time
              </th>
            </tr>
          </thead>

          <tbody>
            {workingEmployees.length > 0 ? (
              workingEmployees.map((employee) => {
                const schedule = employee.schedule[dayName];

                return (
                  <tr
                    key={employee.id}
                    className="border-b-2 border-blue-950 transition-colors"
                  >
                    {/* Employee Name with Hover */}
                    <td className="border-r-2 border-blue-950 bg-blue-50 px-4 py-3.5 text-xs font-bold text-blue-950 transition-colors hover:bg-blue-200/80 cursor-pointer">
                      {employee.name}
                    </td>

                    {/* Role with Hover */}
                    <td className="border-r-2 border-blue-950 bg-blue-100/60 px-4 py-3.5 text-xs font-semibold text-blue-900 transition-colors hover:bg-blue-200 cursor-pointer">
                      {employee.role}
                    </td>

                    {/* Start Time with Zoom Effect */}
                    <td className="border-r-2 border-blue-950 bg-white px-4 py-3.5 whitespace-nowrap">
                      <div className="inline-block transition-transform duration-200 hover:scale-110 cursor-pointer">
                        <span className="inline-block rounded-md bg-blue-50 px-3 py-1 border border-blue-200 text-blue-950 text-xs font-bold shadow-xs hover:bg-blue-100 hover:border-blue-400 transition-colors">
                          {schedule.start}
                        </span>
                      </div>
                    </td>

                    {/* End Time with Zoom Effect */}
                    <td className="bg-white px-4 py-3.5 whitespace-nowrap">
                      <div className="inline-block transition-transform duration-200 hover:scale-110 cursor-pointer">
                        <span className="inline-block rounded-md bg-blue-50 px-3 py-1 border border-blue-200 text-blue-950 text-xs font-bold shadow-xs hover:bg-blue-100 hover:border-blue-400 transition-colors">
                          {schedule.end}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              /* في حالة عدم وجود أي موظف شغال في اليوم ده */
              <tr>
                <td
                  colSpan={4}
                  className="py-8 text-sm font-semibold text-slate-500 bg-slate-50"
                >
                  No employees scheduled for {dayName}.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}