'use client';

import { useState } from 'react';
import { 
  Settings, 
  User, 
  Bell, 
  Lock, 
  Palette, 
  Globe, 
  Shield, 
  HelpCircle,
  ChevronRight,
  Moon,
  Sun,
  Check
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ThemeToggle } from './ThemeToggle';

type SettingsTab = 'account' | 'notifications' | 'privacy' | 'appearance' | 'language' | 'help';

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('account');
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    courseUpdates: true,
    promotions: false,
    weeklyDigest: true,
  });

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Settings className="w-7 h-7 text-orange-500" />
          Settings
        </h1>
        <p className="text-muted-foreground mt-1">Manage your account preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="bg-card rounded-2xl border border-border p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as SettingsTab)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left',
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white'
                    : 'text-muted-foreground hover:bg-secondary'
                )}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="bg-card rounded-2xl border border-border p-6">
            {activeTab === 'account' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-foreground">Account Settings</h2>
                
                {/* Profile Section */}
                <div className="flex items-center gap-4">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Student" />
                    <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-500 text-white text-2xl">
                      S
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <Button variant="outline" size="sm">Change Avatar</Button>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Display Name</label>
                    <input
                      type="text"
                      defaultValue="Student"
                      className="mt-1 w-full px-4 py-2.5 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <input
                      type="email"
                      defaultValue="student@example.com"
                      className="mt-1 w-full px-4 py-2.5 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Bio</label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about yourself..."
                      className="mt-1 w-full px-4 py-2.5 bg-secondary border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                    />
                  </div>
                </div>

                <Button className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600">
                  Save Changes
                </Button>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-foreground">Notification Preferences</h2>
                
                <div className="space-y-4">
                  {[
                    { key: 'email', label: 'Email Notifications', desc: 'Receive notifications via email' },
                    { key: 'push', label: 'Push Notifications', desc: 'Receive push notifications in browser' },
                    { key: 'courseUpdates', label: 'Course Updates', desc: 'Get notified when courses are updated' },
                    { key: 'promotions', label: 'Promotions', desc: 'Receive promotional offers and discounts' },
                    { key: 'weeklyDigest', label: 'Weekly Digest', desc: 'Get a weekly summary of your progress' },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                      <div>
                        <p className="font-medium text-foreground">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                      <button
                        onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
                        className={cn(
                          'w-12 h-6 rounded-full transition-all relative',
                          notifications[item.key as keyof typeof notifications]
                            ? 'bg-orange-500'
                            : 'bg-gray-300 dark:bg-gray-600'
                        )}
                      >
                        <div className={cn(
                          'w-5 h-5 rounded-full bg-white shadow absolute top-0.5 transition-all',
                          notifications[item.key as keyof typeof notifications] ? 'right-0.5' : 'left-0.5'
                        )} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-foreground">Privacy & Security</h2>
                
                <div className="space-y-4">
                  <div className="p-4 bg-secondary/50 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Lock className="w-5 h-5 text-orange-500" />
                        <div>
                          <p className="font-medium text-foreground">Change Password</p>
                          <p className="text-sm text-muted-foreground">Update your account password</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </div>

                  <div className="p-4 bg-secondary/50 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-orange-500" />
                        <div>
                          <p className="font-medium text-foreground">Two-Factor Authentication</p>
                          <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </div>


                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-foreground">Appearance</h2>
                
                <div className="space-y-4">
                  <div>
                    <p className="font-medium text-foreground mb-3">Theme</p>
                    <div className="flex gap-3">
                      <button className="flex-1 p-4 rounded-xl border-2 border-orange-500 bg-white dark:bg-card flex flex-col items-center gap-2">
                        <Sun className="w-6 h-6 text-orange-500" />
                        <span className="text-sm font-medium">Light</span>
                      </button>
                      <button className="flex-1 p-4 rounded-xl border-2 border-border bg-gray-900 flex flex-col items-center gap-2">
                        <Moon className="w-6 h-6 text-blue-400" />
                        <span className="text-sm font-medium text-white">Dark</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl">
                    <div>
                      <p className="font-medium text-foreground">System Theme</p>
                      <p className="text-sm text-muted-foreground">Follow system appearance settings</p>
                    </div>
                    <ThemeToggle />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'language' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-foreground">Language Settings</h2>
                
                <div className="space-y-2">
                  {[
                    { code: 'en', name: 'English', flag: '🇺🇸' },
                    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
                    { code: 'fr', name: 'French', flag: '🇫🇷' },
                    { code: 'de', name: 'German', flag: '🇩🇪' },
                    { code: 'pt', name: 'Portuguese', flag: '🇧🇷' },
                  ].map((lang) => (
                    <button
                      key={lang.code}
                      className={cn(
                        'w-full flex items-center gap-3 p-4 rounded-xl transition-all',
                        lang.code === 'en'
                          ? 'bg-orange-50 dark:bg-orange-900/20 border-2 border-orange-500'
                          : 'bg-secondary/50 border-2 border-transparent hover:bg-secondary'
                      )}
                    >
                      <span className="text-2xl">{lang.flag}</span>
                      <span className="font-medium text-foreground">{lang.name}</span>
                      {lang.code === 'en' && <Check className="w-5 h-5 text-orange-500 ml-auto" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'help' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-foreground">Help & Support</h2>
                
                <div className="space-y-4">
                  <div className="p-4 bg-secondary/50 rounded-xl">
                    <p className="font-medium text-foreground mb-2">Frequently Asked Questions</p>
                    <p className="text-sm text-muted-foreground">Find answers to common questions</p>
                  </div>
                  <div className="p-4 bg-secondary/50 rounded-xl">
                    <p className="font-medium text-foreground mb-2">Contact Support</p>
                    <p className="text-sm text-muted-foreground">Get help from our support team</p>
                  </div>
                  <div className="p-4 bg-secondary/50 rounded-xl">
                    <p className="font-medium text-foreground mb-2">Report a Bug</p>
                    <p className="text-sm text-muted-foreground">Help us improve by reporting issues</p>
                  </div>
                  <div className="p-4 bg-secondary/50 rounded-xl">
                    <p className="font-medium text-foreground mb-2">Terms of Service</p>
                    <p className="text-sm text-muted-foreground">Read our terms and conditions</p>
                  </div>
                  <div className="p-4 bg-secondary/50 rounded-xl">
                    <p className="font-medium text-foreground mb-2">Privacy Policy</p>
                    <p className="text-sm text-muted-foreground">Learn how we handle your data</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
