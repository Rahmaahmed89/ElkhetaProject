import React, { useState, useEffect } from "react";
import { UserPlus, Mail, Search } from "lucide-react";
import EmployeeCard from "./EmployeeCard";
import { initialEmployees } from "./EmployeeData";
import AddEmployeeDrawer from "./AddEmployeeDrawer";

export default function PeopleScreen() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("All Roles");
  const [selectedStatus, setSelectedStatus] = useState("All Status");

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  // 1️⃣ قراءة الموظفين وتأكيد وجود خاصية status لكل موظف
  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("app_employees");
    if (savedEmployees) {
      try {
        const parsed = JSON.parse(savedEmployees);
        return parsed.map((emp) => ({
          ...emp,
          status: emp.status || "Active",
        }));
      } catch (e) {
        console.error("Failed to parse employees", e);
      }
    }
    return initialEmployees.map((emp) => ({
      ...emp,
      status: emp.status || "Active",
    }));
  });

  useEffect(() => {
    localStorage.setItem("app_employees", JSON.stringify(employees));
  }, [employees]);

  // 2️⃣ حساب الإحصائيات ديناميكياً
  const totalUsers = employees.length;
  const activeUsers = employees.filter(
    (e) => e.status === "Active" || !e.status
  ).length;
  const inactiveUsers = employees.filter((e) => e.status === "Inactive").length;

  // 3️⃣ تصفية الموظفين حسب (البحث + الرول + الحالة)
  const filteredEmployees = employees.filter((emp) => {
    const empStatus = emp.status || "Active";
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (emp.phone && emp.phone.includes(searchTerm));

    const matchesRole =
      selectedRole === "All Roles" || emp.role === selectedRole;

    const matchesStatus =
      selectedStatus === "All Status" || empStatus === selectedStatus;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleSaveEmployee = (empData) => {
    setEmployees((prev) => {
      const exists = prev.some((e) => e.id === empData.id);
      if (exists) {
        return prev.map((e) => (e.id === empData.id ? empData : e));
      }
      return [empData, ...prev];
    });
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    }
  };

  const handleEditEmployee = (emp) => {
    setEditingEmployee(emp);
    setIsDrawerOpen(true);
  };

  const handleOpenAddDrawer = () => {
    setEditingEmployee(null);
    setIsDrawerOpen(true);
  };

  // استخراج الأدوار الفريدة المتاحة في القائمة للفلتر
  const availableRoles = [
    "All Roles",
    ...Array.from(new Set(employees.map((e) => e.role))),
  ];

  return (
    <div className="w-full bg-white min-h-screen pb-12 relative">
      {/* 🟢 الهيدر العادي */}
  
  {/* Left - Header Content */}
  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

  {/* Left Side */}
  <div className="max-w-7xl mx-auto px-4 pt-4 pb-6 text-center flex flex-col items-start justify-center">
        <p className="text-xl md:text-2xl font-bold text-blue-900 tracking-tight">
          Employee Directory
        </p>

        <p className="mt-1 text-xs md:text-sm text-slate-500 max-w-md">
          Find colleagues by name or email and manage contact info quickly.
        </p>

        <div className="mt-5 flex flex-row items-center justify-start gap-3 w-full">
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

  {/* Right - 3 Cards */}
  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"> 
    
    <div className="px-4 py-2 bg-white border border-slate-200 rounded-xl min-w-[90px] text-center shadow-2xs">
              <span className="block text-[10px] font-medium text-slate-400">Total Users</span>
              <span className="text-base font-bold text-slate-900">{totalUsers}</span>
            </div>

            {/* Active */}
            <div className="px-4 py-2 bg-white border border-slate-200 rounded-xl min-w-[90px] text-center shadow-2xs">
              <span className="block text-[10px] font-medium text-slate-400">Active</span>
              <span className="text-base font-bold text-emerald-600">{activeUsers}</span>
            </div>

            {/* Inactive */}
            <div className="px-4 py-2 bg-white border border-slate-200 rounded-xl min-w-[90px] text-center shadow-2xs">
              <span className="block text-[10px] font-medium text-slate-400">InActive</span>
              <span className="text-base font-bold text-slate-600">{inactiveUsers}</span>
            </div>
          </div>

      

</div>

      {/* 🟡 شريط البحث + الفلاتر على اليسار والإحصائيات على اليمين (مطابق للصورة) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          
          {/* اليسار: البحث والفلترة */}
          <div className="flex flex-wrap items-center gap-3 flex-1">
            {/* حقل البحث */}
            <div className="relative min-w-[240px] flex-1 max-w-xs">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="search"
                placeholder="Search by name, email, phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-10 pl-9 pr-3 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-blue-950 transition bg-white"
              />
            </div>

            {/* فلتر الأدوار (All Roles) */}
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="h-10 px-3 text-xs border border-slate-200 rounded-xl bg-white text-slate-700 font-medium focus:outline-none focus:border-blue-950 transition cursor-pointer"
            >
              {availableRoles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>

            {/* فلتر الحالة (All Status) */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="h-10 px-3 text-xs border border-slate-200 rounded-xl bg-white text-slate-700 font-medium focus:outline-none focus:border-blue-950 transition cursor-pointer"
            >
              <option value="All Status">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">InActive</option>
            </select>
          </div>

         

        </div>
      </div>

      {/* 🔴 شبكة الموظفين */}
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
            No employees found matching your filters.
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