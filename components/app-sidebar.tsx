"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import {
  Book,
  Bookmark,
  Box,
  Briefcase,
  Code,
  File,
  GraduationCap,
  Lightbulb,
  SquareKanban,
  SquarePen,
  User,
} from "lucide-react";
import { NavUser } from "./nav-user";
// Menu items.
const items = [
  {
    title: "New Chat",
    url: "/",
    icon: SquarePen,
  },
  //   {
  //     title: "Search Chats",
  //     url: "/",
  //     icon: Search,
  //   },
  {
    title: "Resume",
    url: "#",
    icon: File,
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/chayoot-kositwanich-66665b290/",
    icon: Bookmark,
  },
  {
    title: "Github",
    url: "https://github.com/khunfloat",
    icon: Code,
  },
];

// Menu projects.
const chats = [
  {
    title: "Work Experience",
    url: "/chats/work-experience",
    icon: Briefcase,
  },
  {
    title: "Projects",
    url: "/chats/projects",
    icon: SquareKanban,
  },
  {
    title: "Skills & Interests",
    url: "/chats/skills-interests",
    icon: Lightbulb,
  },
  {
    title: "Extracurricular Courses",
    url: "/chats/extracurricular-courses",
    icon: Book,
  },
  {
    title: "Leadership Experience",
    url: "/chats/leadership-experience",
    icon: User,
  },
  {
    title: "Education",
    url: "/chats/education",
    icon: GraduationCap,
  },
];

const floatProfile = {
  name: "Kositwanich C.",
  email: "kositwanich.c@gmail.com",
  avatar: "/avatars/shadcn.jpg",
};

export function AppSidebar() {
  const { state } = useSidebar();

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="px-3">
        <div
          className={cn(
            "relative flex items-center justify-center",
            "min-h-8",
            "group/header"
          )}
        >
          {/* NAME (default visible) */}
          <div
            className={cn(
              "text-sm font-medium truncate transition-opacity",
              state === "collapsed"
                ? "opacity-100 group-hover/header:opacity-0"
                : "opacity-100"
            )}
          >
            <Box />
          </div>

          {/* TRIGGER (only appears on hover when collapsed) */}
          {state === "collapsed" && (
            <div
              className={cn(
                "absolute inset-0 flex items-center justify-center",
                "opacity-0 pointer-events-none transition-opacity",
                "group-hover/header:opacity-100 group-hover/header:pointer-events-auto"
              )}
            >
              <SidebarTrigger />
            </div>
          )}

          {/* normal trigger when expanded */}
          {state === "expanded" && (
            <div className="ml-auto">
              <SidebarTrigger />
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem
                  key={item.title}
                  className="hover:bg-accent rounded-lg"
                >
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground text-sm">
            Your Chats
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {chats.map((item) => (
                <SidebarMenuItem
                  key={item.title}
                  className="hover:bg-accent rounded-lg"
                >
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <NavUser user={floatProfile} />
      </SidebarFooter>
    </Sidebar>
  );
}
