import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { 
  User, 
  Shield, 
  Bell, 
  Palette, 
  Camera,
  Check,
  ChevronRight,
  Moon,
  Sun,
  Monitor,
  Lock,
  Smartphone,
  Mail,
  MessageSquare,
  AlertTriangle,
  Trash2,
  LogOut,
  Save,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
];

export default function Settings() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('dark');
  
  // Form states
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Guest User',
    email: user?.email || 'guest@example.com',
    bio: 'Full-stack developer passionate about building great products.',
    location: 'San Francisco, CA',
    website: 'https://bugtrack.dev',
  });

  const [notifications, setNotifications] = useState({
    emailNotifs: true,
    pushNotifs: true,
    mentionNotifs: true,
    weeklyDigest: false,
    marketingEmails: false,
  });

  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto space-y-6"
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold gradient-text">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your account and preferences
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div variants={itemVariants} className="flex gap-6">
          {/* Sidebar Tabs */}
          <div className="w-56 shrink-0 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200',
                  activeTab === tab.id
                    ? 'bg-primary/10 text-primary border border-primary/20'
                    : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                )}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
                {activeTab === tab.id && (
                  <ChevronRight className="w-4 h-4 ml-auto" />
                )}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  {/* Profile Card */}
                  <div className="glass-card p-6">
                    <h2 className="text-lg font-semibold mb-6">Profile Information</h2>
                    
                    {/* Avatar Section */}
                    <div className="flex items-center gap-6 pb-6 border-b border-border">
                      <div className="relative group">
                        <img
                          src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Default'}
                          alt="Profile"
                          className="w-24 h-24 rounded-2xl ring-4 ring-primary/20 object-cover"
                        />
                        <button className="absolute inset-0 rounded-2xl bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Camera className="w-6 h-6 text-white" />
                        </button>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold">{profileData.name}</h3>
                        <p className="text-muted-foreground">{profileData.email}</p>
                        <div className="flex items-center gap-2 mt-3">
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary capitalize">
                            {user?.role || 'Developer'}
                          </span>
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                            Active
                          </span>
                        </div>
                      </div>
                      <Button variant="outline" className="shrink-0">
                        <Camera className="w-4 h-4 mr-2" />
                        Change Photo
                      </Button>
                    </div>

                    {/* Form Fields */}
                    <div className="grid grid-cols-2 gap-6 pt-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Full Name</label>
                        <Input
                          value={profileData.name}
                          onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                          className="bg-muted/30"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Email Address</label>
                        <Input
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                          className="bg-muted/30"
                        />
                      </div>
                      <div className="col-span-2 space-y-2">
                        <label className="text-sm font-medium">Bio</label>
                        <textarea
                          value={profileData.bio}
                          onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                          rows={3}
                          className="w-full px-4 py-3 rounded-lg bg-muted/30 border border-border focus:border-primary focus:outline-none resize-none text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Location</label>
                        <Input
                          value={profileData.location}
                          onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                          className="bg-muted/30"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Website</label>
                        <Input
                          value={profileData.website}
                          onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                          className="bg-muted/30"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Save Button */}
                  <div className="flex justify-end">
                    <Button onClick={handleSave} className="bg-gradient-to-r from-primary to-primary/80">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'security' && (
                <motion.div
                  key="security"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  {/* Password Section */}
                  <div className="glass-card p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Lock className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold">Password</h2>
                        <p className="text-sm text-muted-foreground">Update your password regularly for security</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Current Password</label>
                        <Input type="password" placeholder="Enter current password" className="bg-muted/30" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">New Password</label>
                          <Input type="password" placeholder="Enter new password" className="bg-muted/30" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Confirm Password</label>
                          <Input type="password" placeholder="Confirm new password" className="bg-muted/30" />
                        </div>
                      </div>
                      <Button variant="outline">Update Password</Button>
                    </div>
                  </div>

                  {/* Two-Factor Auth */}
                  <div className="glass-card p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-accent/10">
                          <Smartphone className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Two-Factor Authentication</h3>
                          <p className="text-sm text-muted-foreground">Add extra security to your account</p>
                        </div>
                      </div>
                      <Button variant="outline">Enable 2FA</Button>
                    </div>
                  </div>

                  {/* Sessions */}
                  <div className="glass-card p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 rounded-lg bg-green-500/10">
                        <Monitor className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold">Active Sessions</h2>
                        <p className="text-sm text-muted-foreground">Manage devices where you're logged in</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {[
                        { device: 'MacBook Pro', location: 'San Francisco, CA', current: true },
                        { device: 'iPhone 15', location: 'San Francisco, CA', current: false },
                      ].map((session, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                          <div className="flex items-center gap-3">
                            <Monitor className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium">{session.device}</p>
                              <p className="text-sm text-muted-foreground">{session.location}</p>
                            </div>
                          </div>
                          {session.current ? (
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                              Current
                            </span>
                          ) : (
                            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                              <LogOut className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div className="glass-card p-6 border-destructive/30">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-destructive/10">
                        <AlertTriangle className="w-5 h-5 text-destructive" />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-destructive">Danger Zone</h2>
                        <p className="text-sm text-muted-foreground">Irreversible actions</p>
                      </div>
                    </div>
                    <Button variant="destructive">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Account
                    </Button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'notifications' && (
                <motion.div
                  key="notifications"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="glass-card p-6">
                    <h2 className="text-lg font-semibold mb-6">Notification Preferences</h2>

                    <div className="space-y-6">
                      {/* Email Notifications */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Mail className="w-4 h-4" />
                          <span className="text-sm font-medium uppercase tracking-wider">Email</span>
                        </div>
                        
                        {[
                          { key: 'emailNotifs', label: 'Email Notifications', desc: 'Receive email updates about your activity' },
                          { key: 'weeklyDigest', label: 'Weekly Digest', desc: 'Get a weekly summary of your projects' },
                          { key: 'marketingEmails', label: 'Marketing Emails', desc: 'Receive tips and product updates' },
                        ].map((item) => (
                          <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                            <div>
                              <p className="font-medium">{item.label}</p>
                              <p className="text-sm text-muted-foreground">{item.desc}</p>
                            </div>
                            <Switch
                              checked={notifications[item.key as keyof typeof notifications]}
                              onCheckedChange={(checked) => 
                                setNotifications({ ...notifications, [item.key]: checked })
                              }
                            />
                          </div>
                        ))}
                      </div>

                      {/* Push Notifications */}
                      <div className="space-y-4 pt-4 border-t border-border">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Bell className="w-4 h-4" />
                          <span className="text-sm font-medium uppercase tracking-wider">Push</span>
                        </div>
                        
                        {[
                          { key: 'pushNotifs', label: 'Push Notifications', desc: 'Receive push notifications on your device' },
                          { key: 'mentionNotifs', label: 'Mentions', desc: 'Get notified when someone mentions you' },
                        ].map((item) => (
                          <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                            <div>
                              <p className="font-medium">{item.label}</p>
                              <p className="text-sm text-muted-foreground">{item.desc}</p>
                            </div>
                            <Switch
                              checked={notifications[item.key as keyof typeof notifications]}
                              onCheckedChange={(checked) => 
                                setNotifications({ ...notifications, [item.key]: checked })
                              }
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={handleSave} className="bg-gradient-to-r from-primary to-primary/80">
                      <Save className="w-4 h-4 mr-2" />
                      Save Preferences
                    </Button>
                  </div>
                </motion.div>
              )}

              {activeTab === 'appearance' && (
                <motion.div
                  key="appearance"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="glass-card p-6">
                    <h2 className="text-lg font-semibold mb-6">Theme</h2>
                    
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { id: 'light', label: 'Light', icon: Sun },
                        { id: 'dark', label: 'Dark', icon: Moon },
                        { id: 'system', label: 'System', icon: Monitor },
                      ].map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setTheme(option.id as 'light' | 'dark' | 'system')}
                          className={cn(
                            'relative p-6 rounded-xl border-2 transition-all duration-200',
                            theme === option.id
                              ? 'border-primary bg-primary/10'
                              : 'border-border hover:border-primary/50 bg-muted/30'
                          )}
                        >
                          {theme === option.id && (
                            <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                          )}
                          <option.icon className={cn(
                            'w-8 h-8 mx-auto mb-3',
                            theme === option.id ? 'text-primary' : 'text-muted-foreground'
                          )} />
                          <p className="font-medium text-center">{option.label}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Accent Color */}
                  <div className="glass-card p-6">
                    <h2 className="text-lg font-semibold mb-6">Accent Color</h2>
                    
                    <div className="flex gap-3">
                      {[
                        { color: 'hsl(262, 83%, 58%)', name: 'Purple' },
                        { color: 'hsl(199, 89%, 48%)', name: 'Blue' },
                        { color: 'hsl(142, 71%, 45%)', name: 'Green' },
                        { color: 'hsl(24, 95%, 53%)', name: 'Orange' },
                        { color: 'hsl(346, 77%, 49%)', name: 'Pink' },
                      ].map((accent) => (
                        <button
                          key={accent.name}
                          className="group flex flex-col items-center gap-2"
                          onClick={() => toast.success(`${accent.name} theme applied!`)}
                        >
                          <div
                            className="w-12 h-12 rounded-xl ring-2 ring-transparent group-hover:ring-white/20 transition-all group-hover:scale-110"
                            style={{ backgroundColor: accent.color }}
                          />
                          <span className="text-xs text-muted-foreground">{accent.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Font Size */}
                  <div className="glass-card p-6">
                    <h2 className="text-lg font-semibold mb-6">Display</h2>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Compact Mode</p>
                          <p className="text-sm text-muted-foreground">Reduce spacing for denser layout</p>
                        </div>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Animations</p>
                          <p className="text-sm text-muted-foreground">Enable motion effects</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
