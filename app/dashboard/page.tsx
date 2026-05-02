"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { getProfiles } from "@/lib/api";
import Link from "next/link";

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, males: 0, females: 0, adults: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [all, males, females, adults] = await Promise.all([
          getProfiles({ limit: 1 }),
          getProfiles({ gender: "male", limit: 1 }),
          getProfiles({ gender: "female", limit: 1 }),
          getProfiles({ age_group: "adult", limit: 1 }),
        ]);
        setStats({ total: all.total, males: males.total, females: females.total, adults: adults.total });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const cards = [
    { label: "Total Profiles",  value: stats.total,   icon: "👥", color: "bg-sky-500"   },
    { label: "Male Profiles",   value: stats.males,   icon: "👨", color: "bg-blue-500"  },
    { label: "Female Profiles", value: stats.females, icon: "👩", color: "bg-pink-500"  },
    { label: "Adults",          value: stats.adults,  icon: "🧑", color: "bg-green-500" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.username} 👋</h1>
        <p className="text-gray-500 mt-1 text-sm capitalize">Role: {user?.role}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => (
          <div key={c.label} className="card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{c.icon}</span>
              <div className={`w-3 h-3 rounded-full ${c.color}`} />
            </div>
            {loading
              ? <div className="h-8 w-16 bg-gray-200 rounded animate-pulse mb-1" />
              : <div className="text-3xl font-bold text-gray-900 mb-1">{c.value.toLocaleString()}</div>
            }
            <div className="text-sm text-gray-500">{c.label}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card">
          <h2 className="font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <Link href="/profiles" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <span className="text-xl">📋</span>
              <div>
                <p className="font-medium text-gray-900 text-sm">Browse Profiles</p>
                <p className="text-xs text-gray-500">Filter, sort and search all profiles</p>
              </div>
            </Link>
            {user?.role === "admin" && (
              <Link href="/admin" className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="text-xl">⚙️</span>
                <div>
                  <p className="font-medium text-gray-900 text-sm">Admin Panel</p>
                  <p className="text-xs text-gray-500">Export data and manage profiles</p>
                </div>
              </Link>
            )}
          </div>
        </div>
        <div className="card">
          <h2 className="font-semibold text-gray-900 mb-4">Session Info</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Username</span>
              <span className="font-medium">{user?.username}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Role</span>
              <span className={`font-medium capitalize px-2 py-0.5 rounded-full text-xs ${
                user?.role === "admin" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"
              }`}>{user?.role}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Status</span>
              <span className="text-green-600 font-medium text-xs">✓ Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}