import React, { useState, useEffect } from "react";
import { X, Upload, Eye, EyeOff, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AddEmployeeDrawer({ isOpen, onClose, onSaveEmployee, initialData }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    role: "Sales Manager",
    status: "Active",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    if (initialData) {
      setFormData({
        fullName: initialData.name || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        password: initialData.password || "",
        role: initialData.role || "Sales Manager",
        status: initialData.status || "Active",
      });
      setPreviewImage(initialData.avatar || null);
    } else {
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        role: "Sales Manager",
        status: "Active",
      });
      setPreviewImage(null);
    }
  }, [initialData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const employeeData = {
      id: initialData ? initialData.id : Date.now(),
      name: formData.fullName,
      role: formData.role,
      status: formData.status, // 💡 التأكد من حفظ الحالة المختارة
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      joinedDate: initialData
        ? initialData.joinedDate
        : `joined ${new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}`,
      avatar: previewImage || "https://api.dicebear.com/7.x/bottts/svg?seed=" + formData.fullName,
    };

    onSaveEmployee(employeeData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={onClose}
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-slate-100 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {initialData ? "Edit User" : "Create New User"}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {initialData
                        ? "Update user details and permissions."
                        : "Create a new user account with role permissions."}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Body */}
              <form id="add-user-form" onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 space-y-5">
                <div className="p-4 border border-slate-200 rounded-2xl flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-purple-50 flex items-center justify-center overflow-hidden border border-slate-100 text-purple-400 font-bold text-xl shrink-0">
                    {previewImage ? (
                      <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      "?"
                    )}
                  </div>
                  <div className="space-y-1">
                    <label className="inline-flex items-center gap-2 px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 cursor-pointer transition shadow-xs">
                      <Upload className="w-3.5 h-3.5" />
                      Upload Photo
                      <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                    <p className="text-[11px] text-slate-400">JPG, PNG or GIF. Max 2MB.</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full h-10 px-3.5 text-sm border border-purple-200 rounded-xl focus:outline-none focus:border-purple-600 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full h-10 px-3.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-purple-600 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="01012345678"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full h-10 px-3.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-purple-600 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Min 6 characters"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full h-10 pl-3.5 pr-10 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-purple-600 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Role *</label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full h-10 px-3 text-xs border border-slate-200 rounded-xl bg-white focus:outline-none focus:border-purple-600 transition"
                    >
                      <option value="Sales Manager">Sales Manager</option>
                      <option value="Coordinator">Coordinator</option>
                      <option value="Developer">Developer</option>
                      <option value="UI/UX Designer">UI/UX Designer</option>
                      <option value="Agent">Agent</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="w-full h-10 px-3 text-xs border border-slate-200 rounded-xl bg-white focus:outline-none focus:border-purple-600 transition"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">InActive</option>
                    </select>
                  </div>
                </div>
              </form>

              {/* Footer */}
              <div className="p-4 border-t border-slate-100 flex items-center justify-end gap-3 bg-slate-50/50">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="add-user-form"
                  className="px-6 py-2.5 text-xs font-semibold text-white bg-blue-950 rounded-xl hover:bg-blue-900 transition cursor-pointer"
                >
                  {initialData ? "Update User" : "Create User"}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}