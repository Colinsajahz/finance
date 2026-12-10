
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  CheckCheck,
  X,
  UserRound,
  Settings,
} from "lucide-react";

type NavbarProps = {
  onMenuClick?: () => void;
};

type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
};

const searchItems = [
  { name: "Dashboard", link: "/dashboard" },
  { name: "Transactions", link: "/transactions" },
  { name: "My Cards", link: "/cards" },
  { name: "Payments", link: "/payments" },
  { name: "Analytics", link: "/analytics" },
  { name: "Settings", link: "/settings" },
];

export default function Navbar({ onMenuClick }: NavbarProps) {
  const router = useRouter();

  // Search states
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // Notification states
  const [showNotifications, setShowNotifications] = useState(false);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: "Payment Successful",
      message: "Your payment of ₦25,000 was successful.",
      time: "5 minutes ago",
      read: false,
    },
    {
      id: 2,
      title: "Money Received",
      message: "You received ₦150,000 into your account.",
      time: "1 hour ago",
      read: false,
    },
    {
      id: 3,
      title: "Security Alert",
      message: "Your account was accessed successfully.",
      time: "Yesterday",
      read: true,
    },
  ]);

  // Profile states
  const [showProfile, setShowProfile] = useState(false);

  // Filter search results
  const filteredItems = searchItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // Count unread notifications
  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  // Mark one notification as read
  const markAsRead = (id: number) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  // Navigate from search
  const handleSearch = (link: string) => {
    setSearch("");
    setShowSearch(false);
    router.push(link);
  };

  return (
    <header className="h-20 bg-white border-b border-gray-100 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30">

      {/* LEFT SECTION */}
      <div className="flex items-center gap-4">

        {/* Mobile Menu */}
        <button
          onClick={onMenuClick}
          className="md:hidden text-gray-600"
          aria-label="Open navigation menu"
        >
          <Menu size={25} />
        </button>

        <h2 className="text-lg font-semibold text-gray-800 hidden sm:block">
          Welcome Back
        </h2>

      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-3 md:gap-6">

        {/* SEARCH BAR */}
        <div className="relative hidden sm:block">

          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search pages..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setShowSearch(true);
            }}
            onFocus={() => setShowSearch(true)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setShowSearch(false);
              }

              if (e.key === "Enter" && filteredItems.length > 0) {
                handleSearch(filteredItems[0].link);
              }
            }}
            className="bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 w-36 md:w-64 outline-none focus:border-blue-500"
          />

          {/* SEARCH RESULTS */}
          {showSearch && search.length > 0 && (
            <div className="absolute top-12 left-0 w-full bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden">

              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleSearch(item.link)}
                    className="block w-full text-left px-4 py-3 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                  >
                    {item.name}
                  </button>
                ))
              ) : (
                <p className="p-4 text-sm text-gray-400">
                  No matching pages found.
                </p>
              )}

            </div>
          )}

        </div>

        {/* NOTIFICATIONS */}
        <div className="relative">

          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            className="relative text-gray-500 hover:text-blue-600 transition"
            aria-label="Notifications"
            aria-expanded={showNotifications}
          >
            <Bell size={22} />

            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}

          </button>

          {/* NOTIFICATION DROPDOWN */}
          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden">

              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">

                <div>
                  <h3 className="font-semibold text-gray-800">
                    Notifications
                  </h3>

                  <p className="text-xs text-gray-500">
                    You have {unreadCount} unread notifications
                  </p>
                </div>

                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-gray-400 hover:text-gray-700"
                  aria-label="Close notifications"
                >
                  <X size={18} />
                </button>

              </div>

              {/* Mark All as Read */}
              {unreadCount > 0 && (
                <div className="px-4 py-2 border-b border-gray-100">

                  <button
                    onClick={markAllAsRead}
                    className="flex items-center gap-2 text-xs text-blue-600 hover:text-blue-800"
                  >
                    <CheckCheck size={15} />
                    Mark all as read
                  </button>

                </div>
              )}

              {/* Notification List */}
              <div className="max-h-80 overflow-y-auto">

                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <button
                      key={notification.id}
                      onClick={() => markAsRead(notification.id)}
                      className={`w-full text-left p-4 border-b border-gray-100 hover:bg-gray-50 transition ${
                        !notification.read
                          ? "bg-blue-50/50"
                          : "bg-white"
                      }`}
                    >

                      <div className="flex items-start gap-3">

                        <span
                          className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                            notification.read
                              ? "bg-gray-300"
                              : "bg-blue-600"
                          }`}
                        />

                        <div className="flex-1">

                          <div className="flex justify-between gap-2">

                            <h4 className="text-sm font-semibold text-gray-800">
                              {notification.title}
                            </h4>

                            {!notification.read && (
                              <span className="text-[10px] text-blue-600 font-medium">
                                NEW
                              </span>
                            )}

                          </div>

                          <p className="text-xs text-gray-500 mt-1">
                            {notification.message}
                          </p>

                          <p className="text-[10px] text-gray-400 mt-2">
                            {notification.time}
                          </p>

                        </div>

                      </div>

                    </button>
                  ))
                ) : (
                  <div className="p-8 text-center">

                    <Bell
                      size={28}
                      className="mx-auto text-gray-300 mb-2"
                    />

                    <p className="text-sm text-gray-500">
                      No notifications yet.
                    </p>

                  </div>
                )}

              </div>

              {/* Footer */}
              <div className="p-3 text-center border-t border-gray-100">

                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  Close notifications
                </button>

              </div>

            </div>
          )}

        </div>

        {/* PROFILE */}
        <div className="relative">

          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 md:gap-3"
            aria-expanded={showProfile}
          >

            <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
              CR
            </div>

            <div className="hidden lg:block text-left">

              <p className="text-sm font-semibold text-gray-800">
                Colins Raymond
              </p>

              <p className="text-xs text-gray-500">
                Personal Account
              </p>

            </div>

            <ChevronDown
              size={18}
              className={`text-gray-400 hidden sm:block transition ${
                showProfile ? "rotate-180" : ""
              }`}
            />

          </button>

          {/* PROFILE DROPDOWN */}
          {showProfile && (
            <div className="absolute right-0 top-14 w-64 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden">

              {/* Profile Information */}
              <div className="p-4 border-b border-gray-100">

                <p className="font-semibold text-gray-800">
                  Colins Raymond
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  Personal Account
                </p>

              </div>

              {/* Profile Links */}
              <div className="p-2">

                <Link
                  href="/settings"
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                >
                  <Settings size={17} />
                  Account Settings
                </Link>

                <Link
                  href="/settings"
                  onClick={() => setShowProfile(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                >
                  <UserRound size={17} />
                  Personal Information
                </Link>

              </div>

              {/* Footer */}
              <div className="border-t border-gray-100 p-3">

                <p className="text-xs text-gray-400">
                  AjahzBank Personal Banking
                </p>

              </div>

            </div>
          )}

        </div>

      </div>
    </header>
  );
}
