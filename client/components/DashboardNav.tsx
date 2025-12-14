import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  Home,
  Cloud,
  BookOpen,
  Zap,
  HelpCircle,
  User,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

interface DashboardNavProps {
  isAuthenticated?: boolean;
}

export function DashboardNav({ isAuthenticated = true }: DashboardNavProps) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    {
      icon: Home,
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      icon: Cloud,
      label: "Weather Finder",
      path: "/weather",
    },
    {
      icon: User,
      label: "Profile",
      path: "/profile",
    },
    {
      icon: BookOpen,
      label: "Why It Matters",
      path: "/why-weather-matters",
    },
    {
      icon: Zap,
      label: "Features",
      path: "/features",
    },
    {
      icon: HelpCircle,
      label: "How It Works",
      path: "/how-it-works",
    },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 md:hidden p-3 rounded-full gradient-primary text-white shadow-lg hover:shadow-xl transition-all"
        aria-label="Toggle navigation"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar - Desktop */}
      <div className="hidden md:fixed md:left-0 md:top-20 md:h-[calc(100vh-80px)] md:w-64 md:block">
        <div className="glass h-full rounded-r-3xl border-r border-glass-border/30 p-6 overflow-y-auto">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-6">
            Navigation
          </h3>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300",
                    isActive(item.path)
                      ? "bg-primary/15 text-primary font-semibold"
                      : "text-muted-foreground hover:bg-muted/50",
                  )}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer in Sidebar */}
          <div className="mt-8 pt-6 border-t border-border/20">
            <p className="text-xs text-muted-foreground">
              © 2024 SkySense. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Sidebar - Mobile */}
      {isOpen && (
        <div className="fixed inset-0 z-30 md:hidden">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Mobile Menu */}
          <div className="absolute left-0 top-20 h-[calc(100vh-80px)] w-64 glass rounded-r-3xl border-r border-glass-border/30 p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-6">
              Navigation
            </h3>

            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300",
                      isActive(item.path)
                        ? "bg-primary/15 text-primary font-semibold"
                        : "text-muted-foreground hover:bg-muted/50",
                    )}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
