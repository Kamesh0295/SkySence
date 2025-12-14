import { Layout } from "@/components/Layout";
import { ArrowRight, UserPlus, Search, Heart, Bell } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create Account",
      description:
        "Sign up in seconds with your email address. Choose your preferences and default location to get started.",
      icon: UserPlus,
      emoji: "📝",
      details: [
        "Quick registration process",
        "Set your home location",
        "Choose temperature units",
        "Enable notifications",
      ],
    },
    {
      number: "02",
      title: "Search Weather",
      description:
        "Find weather for any city in the world instantly. Get current conditions and 7-day forecasts at your fingertips.",
      icon: Search,
      emoji: "🔍",
      details: [
        "Global city search",
        "Real-time weather data",
        "7-day forecast view",
        "Detailed metrics",
      ],
    },
    {
      number: "03",
      title: "Save Favorites",
      description:
        "Add your important locations to your favorites list for quick access. Organize multiple cities with ease.",
      icon: Heart,
      emoji: "❤️",
      details: [
        "Save unlimited locations",
        "Organize your favorites",
        "Quick access shortcuts",
        "Sync across devices",
      ],
    },
    {
      number: "04",
      title: "Stay Informed",
      description:
        "Get alerts and updates for your saved locations. Receive notifications about severe weather and important changes.",
      icon: Bell,
      emoji: "🔔",
      details: [
        "Push notifications",
        "Severe weather alerts",
        "Custom preferences",
        "Email updates",
      ],
    },
  ];

  return (
    <Layout>
      <div className="min-h-[calc(100vh-200px)] py-20 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 gradient-primary opacity-5 blur-3xl -z-10" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-secondary opacity-10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-accent opacity-5 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-20 space-y-4 animate-fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold mb-4">
              How <span className="gradient-text">It Works</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get started with SkySense in just 4 simple steps. No technical
              knowledge required.
            </p>
          </div>

          {/* Steps Section */}
          <section className="mb-24">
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
                      {/* Step Number */}
                      <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-2xl mb-4 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                        {step.number}
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-semibold mb-3">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-6 flex-grow">
                        {step.description}
                      </p>

                      {/* Icon */}
                      <div className="text-5xl mb-4 group-hover:animate-float">
                        {step.emoji}
                      </div>
                    </div>

                    {/* Arrow */}
                    {index < steps.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                        <ArrowRight className="w-6 h-6 text-primary/50" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile arrows */}
            <div className="lg:hidden flex justify-center mb-12">
              <div className="space-y-3 text-center">
                {[...Array(3)].map((_, i) => (
                  <ArrowRight
                    key={i}
                    className="w-6 h-6 text-primary/50 rotate-90 mx-auto"
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Detailed Steps Section */}
          <section className="mb-24">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="mb-16 animate-fade-in"
                  style={{
                    animationDelay: `${index * 150 + 600}ms`,
                  }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div
                      className={index % 2 === 1 ? "lg:order-2" : "lg:order-1"}
                    >
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold flex-shrink-0">
                          {step.number}
                        </div>
                        <h3 className="text-3xl font-bold">{step.title}</h3>
                      </div>

                      <p className="text-lg text-muted-foreground mb-8">
                        {step.description}
                      </p>

                      <div className="space-y-3">
                        {step.details.map((detail, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                            <span className="text-muted-foreground">
                              {detail}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Visual */}
                    <div
                      className={`relative h-72 animate-float ${
                        index % 2 === 1
                          ? "lg:order-1 animation-delay-1"
                          : "lg:order-2"
                      }`}
                      style={{
                        animationDelay: `${index % 2 === 1 ? "0.3s" : "0s"}`,
                      }}
                    >
                      <div className="glass p-8 rounded-2xl h-full flex flex-col items-center justify-center">
                        <Icon className="w-24 h-24 text-primary mb-4 opacity-20" />
                        <div className="text-7xl">{step.emoji}</div>
                        <p className="text-sm text-muted-foreground text-center mt-6 absolute bottom-6">
                          Step {step.number}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>

          {/* Timeline */}
          <section className="mb-24">
            <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">
              Your Journey with <span className="gradient-text">SkySense</span>
            </h2>

            <div className="glass p-12 rounded-2xl">
              <div className="space-y-8">
                <div className="flex gap-6 animate-fade-in">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
                      ✓
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Minute 1: Account Created
                    </h4>
                    <p className="text-muted-foreground">
                      Quick registration with email verification
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 animate-fade-in animation-delay-1">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
                      ✓
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Minute 2: First Search
                    </h4>
                    <p className="text-muted-foreground">
                      Search for weather in your city and see real-time data
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 animate-fade-in animation-delay-2">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
                      ✓
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Day 1: Save Favorites
                    </h4>
                    <p className="text-muted-foreground">
                      Add multiple cities to your favorites for quick access
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 animate-fade-in animation-delay-3">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
                      ✓
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Week 1: Stay Informed
                    </h4>
                    <p className="text-muted-foreground">
                      Receive alerts and never miss important weather updates
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section>
            <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[
                {
                  q: "Do I need to pay anything?",
                  a: "No! SkySense is completely free with optional premium features.",
                },
                {
                  q: "How often is the data updated?",
                  a: "Weather data is updated every 15 minutes for maximum accuracy.",
                },
                {
                  q: "Can I use it on mobile?",
                  a: "Yes! SkySense works perfectly on all devices and screen sizes.",
                },
                {
                  q: "How many locations can I save?",
                  a: "You can save unlimited locations to your favorites.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="glass p-6 rounded-xl animate-fade-in"
                  style={{
                    animationDelay: `${index * 100 + 1000}ms`,
                  }}
                >
                  <h4 className="font-semibold mb-2">{item.q}</h4>
                  <p className="text-muted-foreground text-sm">{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
