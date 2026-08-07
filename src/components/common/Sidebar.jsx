import logo from "@/core/assets/logo.webp";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  CalendarDays,
  MessageSquare,
  Video,
  Users,
  LogOut,
  ChevronLeft,
} from "lucide-react";

export default function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) {
  const [status, setStatus] = useState("offline");
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const navigate = useNavigate();

  // 1. إعادة ضبط الحالة عند تغيير حجم الشاشة إلى Desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        if (setMobileOpen) setMobileOpen(false);
        if (setCollapsed) setCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [setCollapsed, setMobileOpen]);

  // إغلاق قائمة الحالة عند الضغط خارجها
  useEffect(() => {
    function handleClickOutside(event) {
      if (!event.target.closest("[data-status-menu]")) {
        setShowStatusMenu(false);
      }
    }

    if (showStatusMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showStatusMenu]);

  const handleLogout = () => {
    navigate("/");
  };

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Task", icon: ClipboardList, path: "/task" },
    { name: "Schedule", icon: CalendarDays, path: "/schedule" },
    { name: "Communication", icon: MessageSquare, path: "/communication" },
    { name: "Meeting", icon: Video, path: "/meeting" },
    { name: "People", icon: Users, path: "/people" },
  ];

  const userName = "Rahma Ahmed";

  const initials = userName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name[0].toUpperCase())
    .join("");

  return (
    <>
      {/* خلفية معتمة للموبايل عند فتح القائمة */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
       className={`
    relative flex flex-col bg-card border-r border-border p-4 h-full
    min-h-screen transition-all duration-200 ease-in-out z-50
    
    /* وضع الديسك توب */
    hidden md:flex md:static md:translate-x-0
    ${collapsed ? "md:w-20" : "md:w-64"}

    /* وضع الموبايل */
    ${
      mobileOpen
        ? "fixed inset-y-0 left-0 w-64 shadow-xl !flex translate-x-0"
        : "fixed inset-y-0 left-0 w-64 -translate-x-full"
    }
  `}
      >
        {/* زر التبديل (Chevron) */}
           <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="absolute top-8 -right-4 z-50 hidden md:flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card shadow-md hover:bg-gray-100 hover:shadow-lg transition-all cursor-pointer"
          aria-label="Toggle Sidebar"
        >
          <ChevronLeft
            className={`h-4 w-4 text-[var(--text-h)] transition-transform duration-150 ${
              collapsed ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Top Branding Section */}
        <div
          className={`flex items-center ${
            collapsed ? "justify-center" : "gap-3"
          } px-2 pb-4 mb-6 border-b border-gray-400 transition-all duration-200`}
        >
          <img
            src={logo}
            alt="Elkheta Logo"
            className="h-10 w-10 object-contain rounded shrink-0"
          />

          <div
            className={`flex flex-col whitespace-nowrap overflow-hidden transition-all duration-200 ${
              collapsed ? "w-0 opacity-0 pointer-events-none" : "w-auto opacity-100"
            }`}
          >
            <span className="text-sm font-bold text-[var(--text-h)] leading-tight">
              Elkheta Cs System
            </span>
            <span className="text-xs text-muted-foreground leading-none mt-1">
              role
            </span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMobileOpen && setMobileOpen(false)}
                className={({ isActive }) =>
                  `w-full flex items-center
                  ${collapsed ? "justify-center px-0" : "gap-3 px-4"}
                  py-3 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer overflow-hidden ${
                    isActive
                      ? "bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 font-semibold"
                      : "text-[var(--text)] hover:bg-gray-100 hover:text-[var(--text-h)]"
                  }`
                }
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span
                  className={`whitespace-nowrap transition-all duration-200 overflow-hidden ${
                    collapsed
                      ? "w-0 opacity-0 pointer-events-none hidden"
                      : "w-auto opacity-100"
                  }`}
                >
                  {item.name}
                </span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom User Section */}
        <div className="mt-auto pt-4 border-t border-gray-400">
          <div
            className={`flex items-center ${
              collapsed ? "justify-center px-0" : "gap-3 px-2"
            } py-3 bg-secondary/5 rounded-lg border border-border/30 transition-all duration-200`}
          >
            <div className="relative shrink-0" data-status-menu>
              {/* Avatar */}
              <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-sm border border-blue-200 shadow-sm shrink-0">
                {initials}
              </div>

              {/* Status Button */}
              <button
                type="button"
                onClick={() => setShowStatusMenu(!showStatusMenu)}
                className={`absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-card ${
                  status === "online" ? "bg-emerald-500" : "bg-gray-400"
                }`}
                title={status === "online" ? "Online" : "Offline"}
              />

              {/* Status Menu */}
              {showStatusMenu && (
                <div
                  className={`absolute z-50 w-32 rounded-lg border border-border bg-card p-1.5 shadow-lg space-y-1 ${
                    collapsed
                      ? "left-12 bottom-0"
                      : "left-0 bottom-[52px]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("online");
                      setShowStatusMenu(false);
                    }}
                    className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition ${
                      status === "online"
                        ? "bg-secondary shadow-md"
                        : "hover:bg-gray-200"
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <span>Online</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setStatus("offline");
                      setShowStatusMenu(false);
                    }}
                    className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition ${
                      status === "offline"
                        ? "bg-secondary shadow-md"
                        : "hover:bg-gray-200"
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-gray-400" />
                    <span>Offline</span>
                  </button>
                </div>
              )}
            </div>

            {/* User Details */}
            <div
              className={`flex flex-col min-w-0 whitespace-nowrap overflow-hidden transition-all duration-200 ${
                collapsed ? "w-0 opacity-0 pointer-events-none" : "flex-1 opacity-100"
              }`}
            >
              <span className="text-sm font-semibold text-[var(--text-h)] truncate leading-tight">
                {userName}
              </span>
              <span className="text-xs text-muted-foreground truncate leading-none mt-1">
                role
              </span>
            </div>

            {/* Sign Out Button */}
            {!collapsed && (
              <button
                onClick={handleLogout}
                className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all duration-150 cursor-pointer shrink-0"
                title="Sign Out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}