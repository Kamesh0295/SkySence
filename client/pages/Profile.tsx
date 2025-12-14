import { useState } from "react";
import { Layout } from "@/components/Layout";
import { DashboardNav } from "@/components/DashboardNav";
import { User, MapPin, Thermometer, Settings } from "lucide-react";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <Layout>
      <DashboardNav />
      <div className="min-h-[calc(100vh-200px)] py-20 md:ml-64">
        <div className="container mx-auto px-4">
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-2">Profile</h1>
                <p className="text-muted-foreground">
                  Manage your account and preferences
                </p>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="btn-secondary"
              >
                {isEditing ? "Cancel" : "Edit Profile"}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Card */}
              <div className="lg:col-span-1">
                <div className="glass p-8 rounded-2xl text-center">
                  <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4">
                    <User className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl font-bold mb-1">User Name</h2>
                  <p className="text-muted-foreground mb-6">user@example.com</p>
                  <div className="space-y-2 text-sm text-muted-foreground border-t border-border/50 pt-4">
                    <p>Joined: January 2024</p>
                    <p>Account Status: Active</p>
                  </div>
                </div>
              </div>

              {/* Settings */}
              <div className="lg:col-span-2 space-y-6">
                <div className="glass p-8 rounded-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <Settings className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-bold">Preferences</h3>
                  </div>

                  <div className="space-y-6">
                    {/* Default Location */}
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        <MapPin className="w-4 h-4 inline mr-2" />
                        Default Location
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your default city"
                        disabled={!isEditing}
                        defaultValue="New York, USA"
                        className="w-full px-4 py-3 rounded-lg bg-input border border-border disabled:opacity-50"
                      />
                    </div>

                    {/* Temperature Unit */}
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        <Thermometer className="w-4 h-4 inline mr-2" />
                        Temperature Unit
                      </label>
                      <select
                        disabled={!isEditing}
                        defaultValue="celsius"
                        className="w-full px-4 py-3 rounded-lg bg-input border border-border disabled:opacity-50"
                      >
                        <option value="celsius">Celsius (°C)</option>
                        <option value="fahrenheit">Fahrenheit (°F)</option>
                      </select>
                    </div>

                    {/* Theme */}
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Theme Preference
                      </label>
                      <select
                        disabled={!isEditing}
                        defaultValue="auto"
                        className="w-full px-4 py-3 rounded-lg bg-input border border-border disabled:opacity-50"
                      >
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                        <option value="auto">Auto</option>
                      </select>
                    </div>

                    {isEditing && (
                      <div className="flex gap-4 pt-4">
                        <button className="btn-primary flex-1">
                          Save Changes
                        </button>
                        <button
                          onClick={() => setIsEditing(false)}
                          className="btn-outline flex-1"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Saved Locations */}
                <div className="glass p-8 rounded-2xl">
                  <h3 className="text-xl font-bold mb-6">Saved Locations</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                      <div>
                        <p className="font-semibold">New York, USA</p>
                        <p className="text-sm text-muted-foreground">
                          Primary location
                        </p>
                      </div>
                      <button className="text-destructive hover:text-destructive/80">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
