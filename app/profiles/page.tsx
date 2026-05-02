"use client";

import { useEffect, useState, useCallback } from "react";
import { getProfiles, searchProfiles } from "@/lib/api";
import ProfilesTable from "@/components/ProfilesTable";
import Pagination from "@/components/Pagination";
import type { Profile, ProfileFilters } from "@/types";

export default function ProfilesPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [total, setTotal]       = useState(0);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState<string | null>(null);
  const [searchMode, setSearchMode]   = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [gender, setGender]           = useState("");
  const [ageGroup, setAgeGroup]       = useState("");
  const [country, setCountry]         = useState("");
  const [minAge, setMinAge]           = useState("");
  const [sortBy, setSortBy]           = useState("created_at");
  const [order, setOrder]             = useState("desc");
  const [page, setPage]               = useState(1);
  const limit = 10;

  const fetchProfiles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (searchMode && searchQuery.trim()) {
        const res = await searchProfiles(searchQuery, { page, limit });
        setProfiles(res.data);
        setTotal(res.total);
      } else {
        const filters: ProfileFilters = {
          page, limit, sort_by: sortBy, order,
          ...(gender   && { gender }),
          ...(ageGroup && { age_group: ageGroup }),
          ...(country  && { country_id: country.toUpperCase() }),
          ...(minAge   && { min_age: minAge }),
        };
        const res = await getProfiles(filters);
        setProfiles(res.data);
        setTotal(res.total);
      }
    } catch {
      setError("Failed to load profiles. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [searchMode, searchQuery, gender, ageGroup, country, minAge, sortBy, order, page, limit]);

  useEffect(() => { fetchProfiles(); }, [fetchProfiles]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setSearchMode(!!searchQuery.trim());
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Profiles</h1>
        <p className="text-gray-500 mt-1 text-sm">{total.toLocaleString()} total profiles</p>
      </div>
      <div className="card mb-4">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <input type="text" value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Try: "young males from nigeria" or "senior females"'
              className="input pr-8" />
            {searchQuery && (
              <button type="button" onClick={() => { setSearchQuery(""); setSearchMode(false); setPage(1); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs">✕</button>
            )}
          </div>
          <button type="submit" className="btn-primary px-6 whitespace-nowrap">Search</button>
        </form>
        {searchMode && (
          <p className="text-sm text-sky-600 mt-2">
            🔍 Results for: &quot;{searchQuery}&quot;
            <button onClick={() => { setSearchQuery(""); setSearchMode(false); setPage(1); }} className="ml-2 underline">Clear</button>
          </p>
        )}
      </div>
      {!searchMode && (
        <div className="card mb-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <select value={gender} onChange={(e) => { setGender(e.target.value); setPage(1); }} className="input text-sm">
              <option value="">All Genders</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            <select value={ageGroup} onChange={(e) => { setAgeGroup(e.target.value); setPage(1); }} className="input text-sm">
              <option value="">All Age Groups</option>
              <option value="child">Child</option>
              <option value="teenager">Teenager</option>
              <option value="adult">Adult</option>
              <option value="senior">Senior</option>
            </select>
            <input type="text" value={country} onChange={(e) => { setCountry(e.target.value); setPage(1); }}
              placeholder="Country (e.g. NG)" className="input text-sm" />
            <select value={sortBy} onChange={(e) => { setSortBy(e.target.value); setPage(1); }} className="input text-sm">
              <option value="created_at">Created At</option>
              <option value="age">Age</option>
              <option value="gender_probability">Confidence</option>
            </select>
            <select value={order} onChange={(e) => { setOrder(e.target.value); setPage(1); }} className="input text-sm">
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>
        </div>
      )}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {error
          ? <div className="p-8 text-center text-red-500 text-sm">{error}</div>
          : <>
              <ProfilesTable profiles={profiles} loading={loading} />
              <Pagination page={page} total={total} limit={limit} onPageChange={setPage} />
            </>
        }
      </div>
    </div>
  );
}