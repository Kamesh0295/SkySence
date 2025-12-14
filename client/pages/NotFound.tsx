import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import {
  Cloud,
  ArrowRight,
  Home,
  Compass,
  Search,
  AlertCircle,
  Zap,
  BookOpen,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const { isAuthenticated } = useAuth();

  const publicNavigationLinks = [
    {
      href: "/",
      icon: Home,
      label: "Home",
      description: "Return to the main page",
    },
    {
      href: "/features",
      icon: Zap,
      label: "Features",
      description: "Explore powerful capabilities",
    },
    {
      href: "/how-it-works",
      icon: Compass,
      label: "How It Works",
      description: "Learn how SkySense works",
    },
    {
      href: "/why-weather-matters",
      icon: BookOpen,
      label: "Why Weather Matters",
      description: "Understand the importance",
    },
  ];

  const authenticatedNavigationLinks = [
    {
      href: "/dashboard",
      icon: Home,
      label: "Dashboard",
      description: "Your weather command center",
    },
    {
      href: "/weather",
      icon: Cloud,
      label: "Weather",
      description: "Real-time weather insights",
    },
    {
      href: "/profile",
      icon: Compass,
      label: "Profile",
      description: "Manage your preferences",
    },
    {
      href: "/",
      icon: Home,
      label: "Home",
      description: "Return to home",
    },
  ];

  const navigationLinks = isAuthenticated
    ? authenticatedNavigationLinks
    : publicNavigationLinks;

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)] flex items-center">
        <div className="container mx-auto px-4 py-16">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <Cloud className="w-32 h-32 text-muted-foreground/30" />
                <AlertCircle className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-destructive" />
              </div>
            </div>

            <h1 className="text-7xl md:text-8xl font-bold mb-4 gradient-text">
              404
            </h1>
            <p className="text-3xl md:text-4xl font-bold mb-4">Page Not Found</p>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              The page you're looking for seems to have been swept away by the
              wind. But don't worry, we'll help you find your way back to
              SkySense.
            </p>
          </div>

          {/* Quick Navigation Grid */}
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <Compass className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold">Quick Navigation</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {navigationLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="group glass rounded-xl p-6 border border-glass-border/30 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
                  >
                    <div className="flex flex-col items-start">
                      <div className="mb-3 p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                        {link.label}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {link.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Helpful Resources Section */}
          <div className="mb-16">
            <div className="glass rounded-xl p-8 border border-glass-border/30">
              <div className="flex items-center gap-2 mb-6">
                <Search className="w-6 h-6 text-accent" />
                <h2 className="text-2xl font-bold">What Were You Looking For?</h2>
              </div>

              <p className="text-muted-foreground mb-6">
                We couldn't find the page you requested. Here are some common
                reasons and solutions:
              </p>

              <ul className="space-y-4">
                <li className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/15 text-primary font-semibold text-sm">
                      1
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold">Outdated Link</h3>
                    <p className="text-sm text-muted-foreground">
                      The URL might have changed. Try using the navigation menu
                      or search function.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/15 text-primary font-semibold text-sm">
                      2
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold">Typo in URL</h3>
                    <p className="text-sm text-muted-foreground">
                      Check the URL spelling and try again. Use the quick
                      navigation above to find what you need.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/15 text-primary font-semibold text-sm">
                      3
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold">Authentication Required</h3>
                    <p className="text-sm text-muted-foreground">
                      Some features require you to be{" "}
                      {isAuthenticated ? "logged in" : "signed up"}. Check your
                      account access.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Call to Action Section */}
          <div className="text-center">
            <p className="text-muted-foreground mb-6">
              Still can't find what you're looking for?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/" className="btn-primary inline-flex items-center gap-2 justify-center">
                <Home className="w-4 h-4" />
                Return to Home
                <ArrowRight className="w-4 h-4" />
              </Link>
              {!isAuthenticated && (
                <Link
                  to="/login"
                  className="px-6 py-3 rounded-lg border border-primary/30 text-primary hover:bg-primary/10 font-medium transition-colors inline-flex items-center gap-2 justify-center"
                >
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
