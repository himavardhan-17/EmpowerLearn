
"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Sparkles,
  GraduationCap,
  Settings,
  LogOut,
  CalendarCheck,
  BarChart,
  User,
  Medal,
  Bot,
  FileText,
  Pencil,
  FileQuestion,
  TriangleAlert,
  PenSquare,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const teacherMenuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/lessons", label: "Lessons", icon: BookOpen },
  { href: "/assignments", label: "Assignments", icon: FileText },
  { href: "/exams", label: "Exams", icon: Pencil },
  { href: "/students", label: "Students", icon: Users },
  { href: "/attendance", label: "Attendance", icon: CalendarCheck },
  { href: "/insights", label: "Insights", icon: BarChart },
  { href: "/summarizer", label: "Summarizer", icon: Sparkles },
];

const studentMenuItems = [
    { href: "/student/dashboard", label: "My Dashboard", icon: LayoutDashboard },
    { href: "/lessons", label: "All Lessons", icon: BookOpen },
    { href: "/student/assignments", label: "Assignments", icon: FileText },
    { href: "/student/mock-test", label: "Mock Test", icon: FileQuestion },
    { href: "/student/exam", label: "Final Exam", icon: Pencil },
    { href: "/student/progress", label: "My Progress", icon: Medal },
    { href: "/student/attendance", "label": "My Attendance", icon: CalendarCheck },
    { href: "/student/tutor", label: "AI Tutor", icon: Bot },
    { href: "/student/creative-corner", label: "Creative Corner", icon: PenSquare },
]

export function AppSidebar() {
  const pathname = usePathname();
  const { logout, currentUser } = useAuth();

  // Default to student if no user/role is found
  const userRole = currentUser?.role || 'student';

  const menuItems = userRole === 'teacher' || userRole === 'admin' ? teacherMenuItems : studentMenuItems;

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-3 p-2">
          <GraduationCap className="h-8 w-8 text-primary" />
          <div className="flex flex-col">
            <h2 className="font-headline text-lg font-semibold tracking-tight">
              EmpowerLearn
            </h2>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label, side: "right" }}
                >
                  <div>
                    <item.icon />
                    <span>{item.label}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip={{ children: "Settings", side: "right" }}>
              <Settings />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={logout} tooltip={{ children: "Logout", side: "right" }}>
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
