/**
 * Full-screen auth shell with the deep indigo gradient backdrop.
 * Centers its children in a constrained column — used by the login
 * screen and any other authentication pages.
 */
export default function AuthLayout({ children }) {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background px-4 py-10">
      {/* Layered gradient backdrop */}
      <div
        aria-hidden="true"
       className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-800 via-blue-700 to-blue-500"
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-8">
        {children}
      </div>
    </main>
  )
}
