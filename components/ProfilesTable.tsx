"use client";

import type { Profile } from "@/types";

interface Props {
  profiles: Profile[];
  loading?: boolean;
}

export default function ProfilesTable({ profiles, loading }: Props) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-600" />
      </div>
    );
  }

  if (profiles.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-lg font-medium">No profiles found</p>
        <p className="text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  const confidenceBadge = (prob: number) => {
    const pct = Math.round(prob * 100);
    const color = pct >= 80 ? "bg-green-100 text-green-700"
      : pct >= 60 ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";
    return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${color}`}>{pct}%</span>;
  };

  const ageBadge = (group: string) => {
    const colors: Record<string, string> = {
      child: "bg-purple-100 text-purple-700",
      teenager: "bg-blue-100 text-blue-700",
      adult: "bg-sky-100 text-sky-700",
      senior: "bg-orange-100 text-orange-700",
    };
    return (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${colors[group] || "bg-gray-100 text-gray-700"}`}>
        {group}
      </span>
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="text-left py-3 px-4 font-medium text-gray-500">Name</th>
            <th className="text-left py-3 px-4 font-medium text-gray-500">Gender</th>
            <th className="text-left py-3 px-4 font-medium text-gray-500">Age</th>
            <th className="text-left py-3 px-4 font-medium text-gray-500">Group</th>
            <th className="text-left py-3 px-4 font-medium text-gray-500">Country</th>
            <th className="text-left py-3 px-4 font-medium text-gray-500">Confidence</th>
            <th className="text-left py-3 px-4 font-medium text-gray-500">Created</th>
          </tr>
        </thead>
        <tbody>
          {profiles.map((p) => (
            <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
              <td className="py-3 px-4 font-medium text-gray-900">{p.name}</td>
              <td className="py-3 px-4 capitalize text-gray-700">{p.gender}</td>
              <td className="py-3 px-4 text-gray-700">{p.age}</td>
              <td className="py-3 px-4">{ageBadge(p.age_group)}</td>
              <td className="py-3 px-4 text-gray-700">{p.country_name || p.country_id}</td>
              <td className="py-3 px-4">{confidenceBadge(p.gender_probability)}</td>
              <td className="py-3 px-4 text-gray-500">{new Date(p.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}