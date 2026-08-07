import { useState } from "react";
import { Users, ClipboardCheck, ClipboardX } from "lucide-react";
import StatCard from "./StatCard";
import OnlineUsers from "../OnlineUsers/OnlineUsers";

export default function DashboardStats() {
  const [isUsersModalOpen, setIsUsersModalOpen] = useState(false);

  // هنا البيانات الخاصة بالـ 3 كروت الكبيرة
  const stats = [
    {
      title: "Online Users",
      value: "25/30",
      badge: "ACTIVE",
      badgeColor: "text-green-600",
      icon: Users,
      iconColor: "text-green-600",
      iconBg: "bg-green-50",
      onClick: () => setIsUsersModalOpen(true), // يفتح المودال عند الضغط
    },
    {
      title: "Assigned Tasks",
      value: "12",
      badge: "+3 from 1h ago",
      badgeColor: "text-red-500",
      icon: ClipboardCheck,
      iconColor: "text-red-500",
      iconBg: "bg-red-50",
    },
    {
      title: "Unassigned Tasks",
      value: "3",
      icon: ClipboardX,
      iconColor: "text-orange-500",
      iconBg: "bg-orange-50",
    },
  ];

  return (
    <>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* المودال */}
      {isUsersModalOpen && (
        <OnlineUsers onClose={() => setIsUsersModalOpen(false)} />
      )}
    </>
  );
}