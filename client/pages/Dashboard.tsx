import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { DashboardNav } from "@/components/DashboardNav";
import {
  Cloud,
  MapPin,
  TrendingUp,
  Calendar,
  MapPinCheck,
  Clock,
} from "lucide-react";

export default function Dashboard() {
  return (
    <Layout>
      <DashboardNav />
      <div className="min-h-[calc(100vh-200px)] py-20 md:ml-64">
        <div className="container mx-auto px-4">
          <div className="space-y-8 animate-fade-in">
            {/* Welcome Section */}
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-2">Dashboard</h1>
              <p className="text-lg text-muted-foreground">
                Welcome back! Your weather hub is ready.
              </p>
            </div>

            {/* Quick Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="glass p-8 rounded-2xl hover:shadow-lg transition-all duration-300 animate-fade-in">
                <Cloud className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Quick Stats</h3>
                <p className="text-muted-foreground mb-4">
                  View your weather searches and saved locations
                </p>
                <Link
                  to="/weather"
                  className="inline-flex items-center gap-2 text-primary hover:text-secondary font-semibold transition-colors"
                >
                  Go to Weather Finder
                  <span>→</span>
                </Link>
              </div>

              <div className="glass p-8 rounded-2xl hover:shadow-lg transition-all duration-300 animate-fade-in animation-delay-1">
                <MapPin className="w-12 h-12 text-secondary mb-4" />
                <h3 className="text-xl font-semibold mb-2">Saved Locations</h3>
                <p className="text-muted-foreground mb-4">
                  Manage your favorite cities and get instant updates
                </p>
                <Link
                  to="/profile"
                  className="inline-flex items-center gap-2 text-secondary hover:text-primary font-semibold transition-colors"
                >
                  Edit Locations
                  <span>→</span>
                </Link>
              </div>

              <div className="glass p-8 rounded-2xl hover:shadow-lg transition-all duration-300 animate-fade-in animation-delay-2">
                <TrendingUp className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-2">Your Profile</h3>
                <p className="text-muted-foreground mb-4">
                  Update preferences and manage your account
                </p>
                <Link
                  to="/profile"
                  className="inline-flex items-center gap-2 text-accent hover:text-primary font-semibold transition-colors"
                >
                  Go to Profile
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Recent Activity Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in animation-delay-1">
              <div className="glass p-8 rounded-2xl">
                <Calendar className="w-8 h-8 text-primary mb-4" />
                <h4 className="text-lg font-semibold mb-2">Recent Searches</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Your 5 most recent weather searches
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    New York
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    London
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Tokyo
                  </li>
                </ul>
              </div>

              <div className="glass p-8 rounded-2xl">
                <MapPinCheck className="w-8 h-8 text-secondary mb-4" />
                <h4 className="text-lg font-semibold mb-2">Saved Locations</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Cities you've added to favorites
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    New York, USA
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    London, UK
                  </li>
                </ul>
              </div>

              <div className="glass p-8 rounded-2xl">
                <Clock className="w-8 h-8 text-accent mb-4" />
                <h4 className="text-lg font-semibold mb-2">Last Login</h4>
                <p className="text-sm text-muted-foreground">
                  Today at 2:45 PM
                </p>
                <p className="text-xs text-muted-foreground mt-4">
                  Account active and synced
                </p>
              </div>
            </div>

            {/* Learn More Section */}
            <div className="glass p-8 rounded-2xl animate-fade-in animation-delay-2">
              <h2 className="text-2xl font-bold mb-6">
                Learn More About SkySense
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link
                  to="/why-weather-matters"
                  className="p-6 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors group"
                >
                  <h4 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                    Why It Matters
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Understand the importance of accurate weather detection
                  </p>
                </Link>

                <Link
                  to="/features"
                  className="p-6 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors group"
                >
                  <h4 className="font-semibold mb-2 group-hover:text-secondary transition-colors">
                    Features
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Explore all the powerful features we offer
                  </p>
                </Link>

                <Link
                  to="/how-it-works"
                  className="p-6 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors group"
                >
                  <h4 className="font-semibold mb-2 group-hover:text-accent transition-colors">
                    How It Works
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Learn how to get the most out of SkySense
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
