"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Bell,
  Shield,
  Palette,
  Key,
  Trash2,
  Save,
  Camera,
} from "lucide-react";
import ConfirmationModal from "@/components/ui/ConfirmationModal";
import CopyButton from "@/components/ui/CopyButton";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "api", label: "API Keys", icon: Key },
];

const notificationSettings = [
  { label: "Project updates", description: "Get notified when a project status changes", enabled: true },
  { label: "New comments", description: "Notifications for new comments and mentions", enabled: true },
  { label: "Tour views", description: "Daily digest of tour view analytics", enabled: false },
  { label: "Team activity", description: "When team members join or leave projects", enabled: true },
  { label: "Billing alerts", description: "Payment confirmations and renewal reminders", enabled: true },
  { label: "Product updates", description: "New features and platform updates", enabled: false },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [profile, setProfile] = useState({
    name: "Kunal Verma",
    email: "kunal@houseverse.ai",
    company: "HouseVerse AI",
    role: "Admin",
    bio: "Building the future of property visualization.",
    language: "English",
    timezone: "Asia/Kolkata (IST)",
  });
  const [notifications, setNotifications] = useState(notificationSettings);
  const [theme, setTheme] = useState("light");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const toggleNotification = (index: number) => {
    setNotifications((prev) =>
      prev.map((n, i) => (i === index ? { ...n, enabled: !n.enabled } : n))
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
          Account Settings
        </h1>
        <p className="text-slate-600 text-sm font-medium">
          Manage your architect profile, team notifications, security, and workspace preferences.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === tab.id
                ? "bg-[#F26522]/10 text-[#F26522]"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === "profile" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          {/* Avatar Card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-4">Profile Photo</h3>
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-electric to-purple flex items-center justify-center text-2xl font-bold text-white shadow-md">
                  KV
                </div>
                <button
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#F26522] flex items-center justify-center text-white shadow-sm hover:bg-[#e05a1a] transition-colors cursor-pointer"
                  aria-label="Upload photo"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>
              <div>
                <p className="text-sm text-slate-600 font-medium mb-2">
                  JPG, PNG, or GIF format. Recommended 400x400px.
                </p>
                <button className="py-1.5 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-semibold transition-colors cursor-pointer">
                  Upload Photo
                </button>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-4">
              Profile Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
                  Organization / Company
                </label>
                <input
                  type="text"
                  value={profile.company}
                  onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
                  Workspace Role
                </label>
                <input
                  type="text"
                  value={profile.role}
                  className="input-field bg-slate-100/70 border-slate-200 cursor-not-allowed text-slate-600"
                  disabled
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
                  Bio / Description
                </label>
                <textarea
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  className="input-field resize-none min-h-[90px]"
                  rows={3}
                />
              </div>
            </div>
            <div className="mt-5 flex justify-end">
              <button className="py-2.5 px-5 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] text-white text-sm font-semibold flex items-center gap-2 shadow-xs transition-colors cursor-pointer">
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>

          {/* Localization */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-4">
              Regional & Language Preferences
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
                  Language
                </label>
                <select className="input-field cursor-pointer">
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Japanese</option>
                  <option>French</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
                  Timezone
                </label>
                <select className="input-field cursor-pointer">
                  <option>Asia/Kolkata (IST)</option>
                  <option>America/New_York (EST)</option>
                  <option>Europe/London (GMT)</option>
                  <option>Asia/Tokyo (JST)</option>
                </select>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Notifications Tab */}
      {activeTab === "notifications" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-5">
              Notification Preferences
            </h3>
            <div className="space-y-4">
              {notifications.map((notif, i) => (
                <div
                  key={notif.label}
                  className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"
                >
                  <div>
                    <p className="text-sm text-slate-900 font-semibold">
                      {notif.label}
                    </p>
                    <p className="text-xs text-slate-600 font-medium">
                      {notif.description}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleNotification(i)}
                    className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
                      notif.enabled ? "bg-[#F26522]" : "bg-slate-200"
                    }`}
                  >
                    <span
                      className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                        notif.enabled ? "translate-x-5" : ""
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Security Tab */}
      {activeTab === "security" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-4">
              Change Account Password
            </h3>
            <div className="space-y-4 max-w-md">
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
                  Current Password
                </label>
                <input type="password" className="input-field" placeholder="••••••••" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
                  New Password
                </label>
                <input type="password" className="input-field" placeholder="Min 8 characters" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-1.5 block uppercase tracking-wider">
                  Confirm New Password
                </label>
                <input type="password" className="input-field" placeholder="Confirm password" />
              </div>
              <button className="py-2.5 px-5 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] text-white text-sm font-semibold transition-colors cursor-pointer">
                Update Password
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  Two-Factor Authentication
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Require an authenticator app code on each login for extra security.
                </p>
              </div>
              <button className="py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-sm font-semibold transition-colors cursor-pointer">
                Enable 2FA
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  Data Portability & User Rights
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Request an export of all personal data, floorplans, and usage records pursuant to GDPR Art. 20 & DPDP Act 2023.
                </p>
              </div>
              <button
                type="button"
                onClick={() => alert("Data export package requested. A downloadable ZIP archive will be emailed to your registered address within 48 hours.")}
                className="text-xs px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-all font-semibold whitespace-nowrap cursor-pointer"
              >
                Export My Data
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-rose-200 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-rose-700 mb-1">
                  Danger Zone: Account Deletion
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Permanently delete your workspace, personal data, 3D projects, and team access (Right to be Forgotten).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(true)}
                className="text-sm px-4 py-2 rounded-xl border border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100 transition-all flex items-center gap-2 font-semibold cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-4 h-4" />
                Delete Account
              </button>
            </div>
          </div>

          <ConfirmationModal
            isOpen={isDeleteModalOpen}
            title="Permanently Delete Workspace & Data?"
            description="This action is irreversible. All your 3D models, architectural floor plans, BOQ schedules, and personal information will be permanently purged in accordance with GDPR Art. 17 and DPDP Act 2023."
            confirmLabel="Delete Account & Purge Data"
            cancelLabel="Keep My Account"
            isDestructive={true}
            onConfirm={() => {
              setIsDeleteModalOpen(false);
              alert("Account deletion request submitted. An administrative verification link has been sent to your email.");
            }}
            onCancel={() => setIsDeleteModalOpen(false)}
          />
        </motion.div>
      )}

      {/* Appearance Tab */}
      {activeTab === "appearance" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-5">Theme Preference</h3>
            <div className="grid grid-cols-3 gap-3 max-w-md">
              {[
                { id: "light", label: "Light Luxury", colors: ["#F6F7F9", "#FFFFFF", "#F26522"] },
                { id: "system", label: "System", colors: ["#F6F7F9", "#0F172A", "#8B5CF6"] },
                { id: "dark", label: "Deep Space", colors: ["#0B0F17", "#1E293B", "#38BDF8"] },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`rounded-xl p-4 text-center transition-all cursor-pointer ${
                    theme === t.id
                      ? "ring-2 ring-[#F26522] ring-offset-2 ring-offset-white bg-slate-50 border border-slate-200"
                      : "bg-white border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex gap-1.5 justify-center mb-3">
                    {t.colors.map((c, i) => (
                      <div
                        key={i}
                        className="w-5 h-5 rounded-md border border-black/10 shadow-2xs"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-slate-900 font-semibold">{t.label}</p>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* API Keys Tab */}
      {activeTab === "api" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  API & Webhook Keys
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Connect 3D tour embeds and automated lead sync to your CRM.
                </p>
              </div>
              <button className="py-2 px-4 rounded-xl bg-[#F26522] hover:bg-[#e05a1a] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer">
                Generate Key
              </button>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-900 font-mono font-bold">
                  bc_live_••••••••••••••••3f2a
                </p>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  Created May 10, 2026 · Active on 4 domains
                </p>
              </div>
              <div className="flex items-center gap-2">
                <CopyButton text="bc_live_98a72b01c45e89d3f2a" label="Copy Key" />
                <button className="text-xs text-rose-600 hover:text-rose-700 font-bold transition-colors cursor-pointer py-1.5 px-3">
                  Revoke
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
