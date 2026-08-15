import Sidebar from "./Sidebar";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Outlet } from "react-router-dom";

export default function HomeLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    // 🔴 التعديل هنا: استخدام h-screen و overflow-hidden لتثبيت الشاشة
    <div className="relative flex h-screen w-full bg-background overflow-hidden">
      
      {/* Sidebar */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Mobile Toggle Button */}
      <button
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed left-3 top-3 z-[60] flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card shadow-md md:hidden"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* 🔵 التعديل هنا: إضافة h-full و overflow-y-auto لجعل المحتوى فقط هو ما يعمل Scroll */}
      <main className="w-full flex-1 h-full overflow-y-auto px-4 pb-4 pt-2 md:px-6 md:pb-6 md:pt-3 transition-all">
        <Outlet />
      </main>
    </div>
  );
}