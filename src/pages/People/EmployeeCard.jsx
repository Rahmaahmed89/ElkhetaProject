import React, { useState, useRef, useEffect } from "react";
import { MoreVertical, Edit2, Trash2 } from "lucide-react";

export default function EmployeeCard({ employee, onEdit, onDelete }) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  // إغلاق القائمة عند الضغط في أي مكان خارجها
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs hover:shadow-md transition relative flex flex-col items-center text-center">
      
      {/* 🔴 زر الـ 3 نقط وقائمة الخيارات */}
      <div className="absolute top-4 right-4" ref={menuRef}>
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition cursor-pointer"
        >
          <MoreVertical className="w-4 h-4" />
        </button>

        {/* القائمة المنسدلة */}
        {showMenu && (
          <div className="absolute right-0 mt-1 w-32 bg-white rounded-xl shadow-lg border border-slate-100 py-1.5 z-20 animate-in fade-in zoom-in-95 duration-100">
            <button
              onClick={() => {
                setShowMenu(false);
                onEdit(employee);
              }}
              className="w-full px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-medium cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5 text-slate-500" />
              Edit
            </button>
            <button
              onClick={() => {
                setShowMenu(false);
                onDelete(employee.id);
              }}
              className="w-full px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2 font-medium cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-red-500" />
              Delete
            </button>
          </div>
        )}
      </div>

      {/* صورة الموظف */}
      <div className="w-16 h-16 rounded-full overflow-hidden mb-3 border border-slate-100 bg-slate-50 flex items-center justify-center">
        <img
          src={employee.avatar}
          alt={employee.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* الاسم والدور */}
      <h3 className="text-sm font-bold text-slate-900">{employee.name}</h3>
      <p className="text-xs text-slate-500 mt-0.5">{employee.role}</p>

      {/* تفاصيل الاتصال */}
      <div className="mt-4 w-full space-y-1 text-xs text-slate-500 border-t border-slate-50 pt-3">
        <p className="truncate">{employee.email}</p>
        <p>{employee.phone || "No phone provided"}</p>
      </div>
    </div>
  );
}