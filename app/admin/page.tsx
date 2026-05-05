"use client";

import { useState } from "react";
import { exportProfiles } from "@/lib/api";

export default function AdminPage() {
  const [exporting, setExporting]         = useState(false);
  const [exportError, setExportError]     = useState<string | null>(null);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [gender, setGender]               = useState("");
  const [country, setCountry]             = useState("");
  const [ageGroup, setAgeGroup]           = useState("");

 const handleExport = async () => {
  setExporting(true);
  setExportError(null);
  setExportSuccess(false);
  try {
    const token = sessionStorage.getItem("access_token");
    if (!token) {
      window.location.href = "/login";
      return;
    }

    const params = new URLSearchParams();
    if (gender)   params.append("gender", gender);
    if (country)  params.append("country_id", country.toUpperCase());
    if (ageGroup) params.append("age_group", ageGroup);

    const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://gender-api-hng.onrender.com";
    const res = await fetch(`${BASE_URL}/api/v1/profiles/export?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.status === 401) { window.location.href = "/login"; return; }
    if (res.status === 403) { setExportError("Admin access required."); return; }
    if (!res.ok) { setExportError("Export failed. Please try again."); return; }

    const csv = await res.text();
    const blob = new Blob([csv], { type: "text/csv" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = `profiles_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setExportSuccess(true);
  } catch {
    setExportError("Export failed. Please try again.");
  } finally {
    setExporting(false);
  }
};

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
        <p className="text-gray-500 mt-1 text-sm">Export and manage profile data</p>
      </div>
      <div className="card max-w-2xl mb-4">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-xl">📥</div>
          <div>
            <h2 className="font-semibold text-gray-900">Export Profiles to CSV</h2>
            <p className="text-sm text-gray-500">Download filtered data as a CSV file</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Gender</label>
            <select value={gender} onChange={(e) => setGender(e.target.value)} className="input">
              <option value="">All</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Country Code</label>
            <input type="text" value={country} onChange={(e) => setCountry(e.target.value)}
              placeholder="e.g. NG, US, GB" className="input" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Age Group</label>
            <select value={ageGroup} onChange={(e) => setAgeGroup(e.target.value)} className="input">
              <option value="">All</option>
              <option value="child">Child</option>
              <option value="teenager">Teenager</option>
              <option value="adult">Adult</option>
              <option value="senior">Senior</option>
            </select>
          </div>
        </div>
        {exportError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">❌ {exportError}</div>
        )}
        {exportSuccess && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">✅ Export complete! Check your downloads.</div>
        )}
        <button onClick={handleExport} disabled={exporting} className="btn-primary w-full py-3">
          {exporting
            ? <span className="flex items-center justify-center gap-2">
                <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                Exporting...
              </span>
            : "📥 Export to CSV"
          }
        </button>
      </div>
      <div className="card max-w-2xl">
        <h2 className="font-semibold text-gray-900 mb-4">Admin Privileges</h2>
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Export profiles to CSV</li>
          <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Delete profiles via API</li>
          <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Full profile access</li>
          <li className="flex items-center gap-2"><span className="text-green-500">✓</span> All filtering and sorting</li>
        </ul>
      </div>
    </div>
  );
}