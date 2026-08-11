import React from "react";
import { employees } from "./utils/employeesData";

const days = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

export default function ScheduleTable() {
  return (
    <div className="mt-4 w-full overflow-x-auto rounded-xl border-2 border-blue-950 bg-white shadow-md">
      <table className="w-full min-w-[1100px] border-collapse text-center text-sm">
        <thead>
          {/* Main Header (Days) */}
          <tr className="border-b-2 border-blue-950 bg-blue-950 text-white">
            {/* Employee Name */}
            <th
              rowSpan={2}
              className="sticky left-0 z-30 w-44 border-r-2 border-blue-950 bg-blue-950 px-4 py-3 text-xs font-bold text-white shadow-sm"
            >
              Employee Name
            </th>

            {/* Role */}
            <th
              rowSpan={2}
              className="w-36 border-r-2 border-blue-950 bg-blue-900 px-4 py-3 text-xs font-bold text-blue-100"
            >
              Role
            </th>

            {/* Days */}
            {days.map((day) => (
              <th
                key={day}
                colSpan={2}
                className="border-r-2 border-blue-950 bg-blue-950 px-4 py-2.5 text-xs font-bold text-white"
              >
                {day}
              </th>
            ))}
          </tr>

          {/* Sub Header (Start / End) */}
          <tr className="border-b-2 border-blue-950 bg-blue-900 text-blue-100">
            {days.map((day) => (
              <React.Fragment key={`${day}-sub`}>
                <th className="border-r border-blue-800/60 px-2 py-1.5 text-[11px] font-semibold text-blue-200">
                  Start
                </th>
                <th className="border-r-2 border-blue-950 px-2 py-1.5 text-[11px] font-semibold text-blue-200">
                  End
                </th>
              </React.Fragment>
            ))}
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr
              key={employee.id}
              className="border-b-2 border-blue-950 transition-colors"
            >
              {/* Employee Name - Hover Effect */}
              <td className="sticky left-0 z-10 border-r-2 border-blue-950 bg-blue-50 px-4 py-3 text-left text-xs font-bold text-blue-950 transition-colors hover:bg-blue-200/80 cursor-pointer">
                {employee.name}
              </td>

              {/* Role - Hover Effect */}
              <td className="border-r-2 border-blue-950 bg-blue-100/60 px-3 py-3 text-xs font-semibold text-blue-900 transition-colors hover:bg-blue-200 cursor-pointer">
                {employee.role}
              </td>

              {/* Days Data */}
              {days.map((day) => {
                const schedule = employee.schedule[day];
                const isOff =
                  schedule?.start === "Off" && schedule?.end === "Off";

                if (isOff) {
                  return (
                    <td
                      key={day}
                      colSpan={2}
                      className="border-r-2 border-blue-950 bg-slate-200/80 px-2 py-3 text-xs font-bold text-slate-500 transition-all duration-200 hover:bg-slate-300 hover:scale-105 cursor-pointer"
                    >
                      OFF
                    </td>
                  );
                }

                return (
                  <React.Fragment key={day}>
                    {/* Start Time with Zoom Effect */}
                    <td className="border-r border-blue-200 bg-white px-1.5 py-3 text-xs font-semibold text-slate-700">
                      <div className="inline-block transition-transform duration-200 hover:scale-110 cursor-pointer">
                        <span className="inline-block rounded bg-blue-50 px-2 py-1 border border-blue-200 text-blue-950 text-[11px] font-bold shadow-xs hover:bg-blue-100 hover:border-blue-400 transition-colors">
                          {schedule?.start ?? "-"}
                        </span>
                      </div>
                    </td>

                    {/* End Time with Zoom Effect */}
                    <td className="border-r-2 border-blue-950 bg-white px-1.5 py-3 text-xs font-semibold text-slate-700">
                      <div className="inline-block transition-transform duration-200 hover:scale-110 cursor-pointer">
                        <span className="inline-block rounded bg-blue-50 px-2 py-1 border border-blue-200 text-blue-950 text-[11px] font-bold shadow-xs hover:bg-blue-100 hover:border-blue-400 transition-colors">
                          {schedule?.end ?? "-"}
                        </span>
                      </div>
                    </td>
                  </React.Fragment>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}