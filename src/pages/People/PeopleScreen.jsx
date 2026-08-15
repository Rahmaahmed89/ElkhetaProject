import React, { useState, useEffect } from "react";
import { UserPlus, Mail, Search } from "lucide-react";
import EmployeeCard from "./EmployeeCard";
import { initialEmployees } from "./EmployeeData";
import AddEmployeeDrawer from "./AddEmployeeDrawer";

export default function PeopleScreen() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("app_employees");
    if (savedEmployees) {
      try {
        return JSON.parse(savedEmployees);
      } catch (e) {
        console.error("Failed to parse employees", e);
      }
    }
    return initialEmployees;
  });

  useEffect(() => {
    localStorage.setItem("app_employees", JSON.stringify(employees));
  }, [employees]);

  // حفظ الموظف (إضافة جديد أو تحديث موجود)
  const handleSaveEmployee = (empData) => {
    setEmployees((prev) => {
      const exists = prev.some((e) => e.id === empData.id);
      if (exists) {
        return prev.map((e) => (e.id === empData.id ? empData : e));
      }
      return [empData, ...prev];
    });
  };

  // حذف موظف
  const handleDeleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    }
  };

  // فتح الـ Drawer للتعديل
  const handleEditEmployee = (emp) => {
    setEditingEmployee(emp);
    setIsDrawerOpen(true);
  };

  // فتح الـ Drawer للإضافة
  const handleOpenAddDrawer = () => {
    setEditingEmployee(null);
    setIsDrawerOpen(true);
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full bg-white min-h-screen pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 pt-4 pb-6 text-center flex flex-col items-center justify-center">
        <h1 className="text-xl md:text-2xl font-bold text-blue-900 tracking-tight">
          Employee Directory
        </h1>

        <p className="mt-1 text-xs md:text-sm text-slate-500 max-w-md">
          Find colleagues by name or email and manage contact info quickly.
        </p>

        <div className="mt-5 relative w-full max-w-xl">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="search"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-10 pl-11 pr-4 text-sm border border-slate-300 rounded-full focus:outline-none focus:border-blue-950 transition shadow-xs"
          />
        </div>

        <div className="mt-5 flex flex-row items-center justify-center gap-3 w-full">
          <button className="flex items-center justify-center gap-2 h-9 px-6 text-xs font-semibold text-blue-950 bg-white border border-blue-950 rounded-lg hover:bg-slate-50 transition cursor-pointer">
            <Mail className="w-3.5 h-3.5" />
            Invite
          </button>

          <button
            onClick={handleOpenAddDrawer}
            className="flex items-center justify-center gap-2 h-9 px-6 text-xs font-semibold text-white bg-blue-950 rounded-lg hover:bg-blue-900 transition cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            Add Employee
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        {filteredEmployees.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEmployees.map((emp) => (
              <EmployeeCard
                key={emp.id}
                employee={emp}
                onEdit={handleEditEmployee}
                onDelete={handleDeleteEmployee}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-500 text-sm font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            No employees found matching "{searchTerm}"
          </div>
        )}
      </div>

      <AddEmployeeDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onSaveEmployee={handleSaveEmployee}
        initialData={editingEmployee}
      />
    </div>
  );
}