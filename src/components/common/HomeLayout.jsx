import Sidebar from "./Sidebar";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { Outlet } from "react-router-dom";
/**
 * Reusable HomeLayout component.
 * Sets up a two-column responsive screen layout using Tailwind CSS.
 * Sidebar remains always visible on the left (or top on mobile devices) without layout transformation.
 */
export default function HomeLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
<div className="relative flex min-h-screen w-full bg-background">
        <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />
<button
  onClick={() => setCollapsed(!collapsed)}
  className={`
    absolute
    top-8
    z-50
    h-8
    w-8
    rounded-full
    bg-card
    border
    border-border
    shadow-lg
    flex
    items-center
    justify-center
    transition-all
    hover:shadow-xl
    hover:bg-gray-100
    ${
collapsed
  ? "left-[72px]"
  : "left-[270px]"
  }
  `}
>
  <ChevronLeft
    className={`h-4 w-4 text-[var(--text-h)] transition-transform duration-300 ${
      collapsed ? "rotate-180" : ""
    }`}
  />
</button>
  
      <main className="flex-1 p-6 transition-all duration-300">
    <Outlet />
      </main>
    </div>
  );
}
