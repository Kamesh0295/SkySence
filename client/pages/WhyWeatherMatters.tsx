import { Layout } from "@/components/Layout";
import { Shield, TrendingUp, Zap, Cloud, CloudRain, Wind } from "lucide-react";

export default function WhyWeatherMatters() {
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
              Why Weather Detection{" "}
              <span className="gradient-text">Matters</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Weather impacts nearly every aspect of our daily lives. From
              personal safety to business planning, accurate weather information
              is essential for making informed decisions.
            </p>
          </div>

          {/* Safety First Section */}
          <section className="mb-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 animate-fade-in-left">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="w-8 h-8 text-primary" />
                    <h2 className="text-4xl font-bold">Safety First</h2>
                  </div>
                  <p className="text-lg text-muted-foreground">
                    Severe weather can pose serious risks to health and safety.
                    From thunderstorms to hurricanes, having timely alerts helps
                    you prepare and stay protected.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <p className="text-muted-foreground">
                      Early warning systems prevent weather-related injuries
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <p className="text-muted-foreground">
                      Real-time alerts help you evacuate or find shelter
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <p className="text-muted-foreground">
                      Better planning reduces weather-related accidents
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative h-80 animate-float">
                <div className="glass p-8 rounded-2xl h-full flex items-center justify-center">
                  <div className="text-8xl">🛡️</div>
                </div>
                <div className="absolute inset-0 rounded-2xl bg-primary opacity-0 blur-xl" />
              </div>
            </div>
          </section>

          {/* Better Planning Section */}
          <section className="mb-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative h-80 order-2 lg:order-1 animate-float animation-delay-1">
                <div className="glass p-8 rounded-2xl h-full flex items-center justify-center">
                  <div className="text-8xl">📊</div>
                </div>
              </div>

              <div className="space-y-6 order-1 lg:order-2 animate-fade-in-right">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="w-8 h-8 text-secondary" />
                    <h2 className="text-4xl font-bold">Better Planning</h2>
                  </div>
                  <p className="text-lg text-muted-foreground">
                    Whether it's planning an event, commute, or major project,
                    accurate weather forecasts enable better decision-making
                    across all aspects of life.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <p className="text-muted-foreground">
                      Plan outdoor events with confidence
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <p className="text-muted-foreground">
                      Optimize travel routes based on weather conditions
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <p className="text-muted-foreground">
                      Make informed business and agricultural decisions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stay Connected Section */}
          <section className="mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 animate-fade-in-left animation-delay-2">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Zap className="w-8 h-8 text-accent" />
                    <h2 className="text-4xl font-bold">Stay Connected</h2>
                  </div>
                  <p className="text-lg text-muted-foreground">
                    With global weather monitoring, you can track conditions
                    anywhere on Earth. Perfect for staying informed about
                    multiple locations simultaneously.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <p className="text-muted-foreground">
                      Monitor weather in multiple cities worldwide
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <p className="text-muted-foreground">
                      Stay updated on conditions affecting loved ones
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <p className="text-muted-foreground">
                      Get real-time notifications for important changes
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative h-80 animate-float animation-delay-3">
                <div className="glass p-8 rounded-2xl h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🌍</div>
                    <div className="flex justify-center gap-4">
                      <Cloud className="w-8 h-8 text-primary animate-bounce" />
                      <CloudRain className="w-8 h-8 text-secondary animate-bounce animation-delay-1" />
                      <Wind className="w-8 h-8 text-accent animate-bounce animation-delay-2" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Statistics */}
          <section className="mt-24 py-12 glass rounded-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-2 animate-fade-in">
                <div className="text-5xl font-bold gradient-text">99.9%</div>
                <p className="text-muted-foreground">
                  Weather prediction accuracy
                </p>
              </div>
              <div className="text-center space-y-2 animate-fade-in animation-delay-1">
                <div className="text-5xl font-bold gradient-text">150+</div>
                <p className="text-muted-foreground">Countries covered</p>
              </div>
              <div className="text-center space-y-2 animate-fade-in animation-delay-2">
                <div className="text-5xl font-bold gradient-text">2M+</div>
                <p className="text-muted-foreground">Active users worldwide</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
