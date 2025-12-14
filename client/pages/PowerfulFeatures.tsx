import { Layout } from "@/components/Layout";
import {
  Cloud,
  TrendingUp,
  MapPin,
  AlertCircle,
  Droplets,
  Eye,
  Wind,
  Gauge,
} from "lucide-react";

export default function PowerfulFeatures() {
  const features = [
    {
      icon: Cloud,
      title: "Real-Time Weather",
      description:
        "Get accurate, up-to-the-minute weather data for any location worldwide. Updated every 15 minutes for the most current information.",
      emoji: "🌤️",
      color: "primary",
    },
    {
      icon: TrendingUp,
      title: "7-Day Forecast",
      description:
        "Plan ahead with detailed weather predictions for the next week. Includes temperature trends, precipitation chances, and wind patterns.",
      emoji: "📈",
      color: "secondary",
    },
    {
      icon: MapPin,
      title: "Save Locations",
      description:
        "Keep track of your favorite cities and get instant updates. Organize your saved locations for quick access.",
      emoji: "📍",
      color: "accent",
    },
    {
      icon: AlertCircle,
      title: "Weather Alerts",
      description:
        "Receive instant notifications for severe weather warnings in your areas. Never miss important weather updates.",
      emoji: "⚠️",
      color: "destructive",
    },
  ];

  const detailedFeatures = [
    {
      name: "Temperature & Feels Like",
      icon: Gauge,
      description: "Actual temperature plus wind chill factor",
    },
    {
      name: "Humidity Levels",
      icon: Droplets,
      description: "Track moisture in the air",
    },
    {
      name: "Visibility",
      icon: Eye,
      description: "How far you can see",
    },
    {
      name: "Wind Speed & Direction",
      icon: Wind,
      description: "Complete wind information",
    },
  ];

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)] py-20 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 gradient-primary opacity-5 blur-3xl -z-10" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-secondary opacity-10 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-20 space-y-4 animate-fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold mb-4">
              Powerful <span className="gradient-text">Features</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need for weather intelligence in one beautiful app
            </p>
          </div>

          {/* Main Features Grid */}
          <section className="mb-24">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="glass p-8 rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-300 group animate-fade-in"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="flex flex-col items-center text-center h-full">
                    <div className="text-6xl mb-4 group-hover:animate-float">
                      {feature.emoji}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Detailed Features Section */}
          <section className="mb-24">
            <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">
              Detailed Weather <span className="gradient-text">Metrics</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {detailedFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="glass p-6 rounded-2xl hover:shadow-lg transition-all duration-300 animate-fade-in"
                    style={{
                      animationDelay: `${index * 100 + 400}ms`,
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <Icon className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold text-lg mb-1">
                          {feature.name}
                        </h3>
                        <p className="text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Feature Highlights */}
          <section className="mb-12">
            <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">
              Why Choose <span className="gradient-text">SkySense</span>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="glass p-8 rounded-2xl space-y-4 animate-fade-in-left">
                <h3 className="text-2xl font-bold">Accuracy You Can Trust</h3>
                <p className="text-muted-foreground">
                  Our data comes from multiple weather stations and advanced
                  meteorological models, ensuring you get the most accurate
                  forecasts available.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span>
                    <span>Multiple data sources</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span>
                    <span>Real-time updates</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span>
                    <span>Advanced algorithms</span>
                  </li>
                </ul>
              </div>

              <div className="glass p-8 rounded-2xl space-y-4 animate-fade-in-right">
                <h3 className="text-2xl font-bold">Easy to Use</h3>
                <p className="text-muted-foreground">
                  Intuitive interface with beautiful visualizations makes
                  checking the weather effortless. No complicated menus or
                  confusing data displays.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-secondary">✓</span>
                    <span>Simple navigation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-secondary">✓</span>
                    <span>Beautiful design</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-secondary">✓</span>
                    <span>Quick insights</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="glass-light rounded-3xl p-12 md:p-16 text-center space-y-6 relative overflow-hidden">
            <div className="absolute inset-0 gradient-primary opacity-10 -z-10 blur-3xl" />

            <h2 className="text-3xl lg:text-4xl font-bold">
              Experience All These Features Today
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start using SkySense to never miss important weather information
              again.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <button className="btn-primary">Get Started</button>
              <button className="btn-outline">Learn More</button>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
