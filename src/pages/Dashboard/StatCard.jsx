export default function StatCard({
  title,
  value,
  badge,
  badgeColor,
  icon: Icon,
  iconColor,
  iconBg,
  onClick,

}) {
  return (

<div 
  onClick={onClick}

className="flex cursor-pointer items-center justify-between rounded-xl border border-border bg-card p-5 shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]">      
      <div>
        <p className="text-sm text-muted-foreground">
          {title}
        </p>

        <div className="mt-2 flex items-center gap-2">
          <span className="text-2xl font-bold text-gray-800">
            {value}
          </span>

          {badge && (
            <span
              className={`text-xs font-medium ${badgeColor}`}
            >
              {badge}
            </span>
          )}
        </div>
      </div>

      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
      >
        <Icon className="h-6 w-6" />
      </div>

    </div>
  );
}