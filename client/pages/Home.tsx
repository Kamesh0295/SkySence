import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import {
  Cloud,
  CloudRain,
  Wind,
  Droplets,
  Eye,
  Gauge,
  Shield,
  Zap,
  MapPin,
  TrendingUp,
  ArrowRight,
  UserPlus,
  Search,
  Heart,
  Bell,
} from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Cloud,
      title: "Real-Time Weather",
      description:
        "Get accurate, up-to-the-minute weather data for any location worldwide",
    },
    {
      icon: TrendingUp,
      title: "7-Day Forecast",
      description:
        "Plan ahead with detailed weather predictions for the next week",
    },
    {
      icon: MapPin,
      title: "Save Locations",
      description: "Keep track of your favorite cities and get instant updates",
    },
    {
      icon: Shield,
      title: "Weather Alerts",
      description:
        "Receive notifications for severe weather warnings in your areas",
    },
  ];

  const stats = [
    { number: "150+", label: "Countries Covered" },
    { number: "99.9%", label: "Accuracy Rate" },
    { number: "2M+", label: "Active Users" },
    { number: "24/7", label: "Support Available" },
  ];

  const steps = [
    {
      number: "01",
      title: "Sign Up",
      description: "Create your account in seconds",
      icon: UserPlus,
      emoji: "📝",
      details: ["Quick registration", "Set preferences", "Choose location"],
    },
    {
      number: "02",
      title: "Search City",
      description: "Find any city worldwide",
      icon: Search,
      emoji: "🔍",
      details: ["Global coverage", "Real-time data", "7-day forecast"],
    },
    {
      number: "03",
      title: "Save Favorites",
      description: "Add to your favorites",
      icon: Heart,
      emoji: "❤️",
      details: ["Quick access", "Multiple cities", "Sync devices"],
    },
    {
      number: "04",
      title: "Stay Updated",
      description: "Get alerts and notifications",
      icon: Bell,
      emoji: "🔔",
      details: ["Push alerts", "Severe warnings", "Custom settings"],
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 gradient-primary opacity-10 blur-3xl -z-10" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-secondary opacity-10 rounded-full blur-3xl -z-10" />
        <div className="absolute -bottom-40 left-20 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-block px-4 py-2 glass-light rounded-full mb-4">
                  <span className="text-sm font-semibold gradient-text">
                    🌤️ Weather Intelligence at Your Fingertips
                  </span>
                </div>

                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                  Know the Weather.{" "}
                  <span className="gradient-text">Plan Better.</span>
                </h1>

                <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                  SkySense delivers accurate, real-time weather information with
                  beautiful visualizations. Never be caught off-guard by weather
                  again.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/signup"
                  className="btn-primary inline-flex items-center justify-center group"
                >
                  Get Started Free
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/login"
                  className="btn-outline inline-flex items-center justify-center"
                >
                  Sign In
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="glass p-4 rounded-xl">
                    <div className="text-2xl font-bold gradient-text">
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative hidden lg:block">
              <div className="relative w-full aspect-square">
                {/* Main Weather Card */}
                <div className="absolute inset-0 glass rounded-3xl p-8 flex flex-col items-center justify-center animate-float">
                  <div className="text-7xl mb-4">🌤️</div>
                  <div className="text-5xl font-bold gradient-text mb-2">
                    72°
                  </div>
                  <div className="text-xl text-muted-foreground mb-4">
                    Partly Cloudy
                  </div>
                  <div className="grid grid-cols-3 gap-4 w-full">
                    <div className="glass-light p-3 rounded-lg text-center">
                      <Wind className="w-5 h-5 mx-auto mb-1 text-secondary" />
                      <div className="text-sm font-semibold">12 mph</div>
                    </div>
                    <div className="glass-light p-3 rounded-lg text-center">
                      <Droplets className="w-5 h-5 mx-auto mb-1 text-primary" />
                      <div className="text-sm font-semibold">60%</div>
                    </div>
                    <div className="glass-light p-3 rounded-lg text-center">
                      <Eye className="w-5 h-5 mx-auto mb-1 text-accent" />
                      <div className="text-sm font-semibold">10mi</div>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -bottom-4 -right-4 glass-light p-6 rounded-2xl w-32 animate-bounce">
                  <CloudRain className="w-8 h-8 text-secondary mb-2" />
                  <div className="text-sm font-semibold">Rainy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Weather Detection Matters */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-5 -z-10" />

        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Why Weather Detection Matters
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Weather impacts every decision we make. From daily commutes to
              major events, having accurate information keeps you safe and
              prepared.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="glass p-8 rounded-2xl hover:shadow-xl transition-shadow duration-300">
              <Shield className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Safety First</h3>
              <p className="text-muted-foreground">
                Get warnings about severe weather before it impacts your plans
              </p>
            </div>

            <div className="glass p-8 rounded-2xl hover:shadow-xl transition-shadow duration-300">
              <TrendingUp className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Better Planning</h3>
              <p className="text-muted-foreground">
                Make informed decisions with accurate forecasts and climate data
              </p>
            </div>

            <div className="glass p-8 rounded-2xl hover:shadow-xl transition-shadow duration-300">
              <Zap className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-semibold mb-3">Stay Connected</h3>
              <p className="text-muted-foreground">
                Real-time updates for multiple locations across the globe
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/why-weather-matters"
              className="btn-outline inline-flex items-center group"
            >
              Learn More
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Powerful Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need for weather intelligence in one beautiful app
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass p-6 rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-300 group"
              >
                <feature.icon className="w-12 h-12 text-primary mb-4 group-hover:text-secondary transition-colors" />
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/features"
              className="btn-outline inline-flex items-center group"
            >
              View All Features
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-5 -z-10" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-secondary opacity-10 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4">
          <div className="text-center mb-20 space-y-4 animate-fade-in">
            <h2 className="text-5xl lg:text-6xl font-bold mb-4">
              How <span className="gradient-text">It Works</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get started with SkySense in just 4 simple steps. No technical
              knowledge required.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  <div
                    className="glass p-8 rounded-2xl h-full flex flex-col hover:shadow-lg transition-all duration-300 animate-fade-in group"
                    style={{
                      animationDelay: `${index * 100}ms`,
                    }}
                  >
                    <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-2xl mb-4 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                      {step.number}
                    </div>

                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground text-sm mb-6 flex-grow">
                      {step.description}
                    </p>

                    <div className="text-5xl mb-4 group-hover:animate-float">
                      {step.emoji}
                    </div>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                      <ArrowRight className="w-6 h-6 text-primary/50" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              to="/how-it-works"
              className="btn-outline inline-flex items-center group"
            >
              See Full Walkthrough
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass-light rounded-3xl p-12 md:p-16 text-center space-y-6 relative overflow-hidden">
            <div className="absolute inset-0 gradient-primary opacity-10 -z-10 blur-3xl" />

            <h2 className="text-3xl lg:text-5xl font-bold">
              Ready to Control the Weather in Your Life?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join millions of users who trust SkySense for accurate weather
              information. Sign up today and get your first week free.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link
                to="/signup"
                className="btn-primary inline-flex items-center justify-center group"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/login" className="btn-outline inline-flex">
                Already have an account?
              </Link>
            </div>

            <p className="text-sm text-muted-foreground">
              No credit card required. Cancel anytime.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
