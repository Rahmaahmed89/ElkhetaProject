import { Routes, Route, Navigate } from "react-router-dom";
import Login from "@/pages/Login/Login";
import HomeLayout from "@/components/common/HomeLayout";

import Dashboard from "@/pages/Dashboard/Dashboard";
import Task from "@/pages/Task/Task";
import Schedule from "@/pages/Schedule/Schedule";
import Communication from "@/pages/Communication/Communication";
import Meeting from "@/pages/Meeting/Meeting";
import People from "@/pages/People/PeopleScreen";
import OnlineUsers from "@/pages/OnlineUsers/OnlineUsers";

export default function AppRouter() {
  return (
    <Routes>
  <Route path="/" element={<Login />} />

  <Route element={<HomeLayout />}>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/task" element={<Task />} />
    <Route path="/schedule" element={<Schedule />} />
    <Route path="/communication" element={<Communication />} />
    <Route path="/meeting" element={<Meeting />} />
    <Route path="/people" element={<People />} />
    <Route path="/online-users" element={<OnlineUsers />} />
  </Route>

  <Route path="*" element={<Navigate to="/" replace />} />
</Routes>
  );
}