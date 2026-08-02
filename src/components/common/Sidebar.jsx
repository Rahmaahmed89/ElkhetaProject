import logo from "@/core/assets/logo.webp";
import { LayoutDashboard, ClipboardList, LogOut } from "lucide-react";

/**
 * Clean, production-ready Sidebar component representing the design of Elkheta Cs System.
 * Displays Branding logo, Dashboard & Task menu items, and a bottom user card.
 * Always-visible, responsive, and fully aligned.
 */
export default function Sidebar() {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, active: true },
    { name: "Task", icon: ClipboardList, active: false },
  ];

  return (
    <aside className="w-full sm:w-64 shrink-0 flex flex-col bg-card border-r border-border p-4 h-full min-h-screen text-left">
      {/* Top Branding Section */}
      <div
       className="flex items-center gap-3 px-2 pb-4 mb-6 border-b border-border/50"
       >
        <img
          src={logo}
          alt="Elkheta Logo"
              className="h-14 w-14 object-contain rounded"
        />
        <div className="flex flex-col">
          <span className="text-sm font-bold text-[var(--text-h)] leading-tight">
            Elkheta Cs System
          </span>
          <span className="text-xs text-muted-foreground leading-none mt-1 text-center">
            role
          </span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer ${
                item.active
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 font-semibold"
                  : "text-[var(--text)] hover:bg-gray-100 hover:text-[var(--text-h)]"
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom User Section */}
      <div className="mt-auto pt-4 border-t border-border">
        <div className="flex items-center gap-3 px-2 py-3 bg-secondary/5 rounded-lg border border-border/30">
          {/* Circular Avatar */}
          <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-sm border border-blue-200 shadow-sm shrink-0">
            RA
          </div>

          {/* User Details */}
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-sm font-semibold text-[var(--text-h)] truncate leading-tight">
              Rahma Ahmed
            </span>
            <span className="text-xs text-muted-foreground truncate leading-none mt-1">
              role
            </span>
          </div>

          {/* Sign Out Button */}
          <button
            className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all duration-150 cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>
    </aside>
  );
}
