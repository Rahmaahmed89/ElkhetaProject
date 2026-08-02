import Sidebar from "./Sidebar";

/**
 * Reusable HomeLayout component.
 * Sets up a two-column responsive screen layout using Tailwind CSS.
 * Sidebar remains always visible on the left (or top on mobile devices) without layout transformation.
 */
export default function HomeLayout({ children }) {
  return (
    <div className="flex flex-col sm:flex-row min-h-screen w-full bg-background text-foreground">
      {/* Sidebar - sticky on sm screens and larger, full width on mobile */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 bg-background/50 p-6 sm:h-screen sm:overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
