"use client";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const { fetchUser, initialized, user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => { fetchUser(); }, []);
  useEffect(() => { if (initialized && !loading && !user) { router.push("/login"); } }, [initialized, user, loading, router]);
  if (!initialized || loading) return (<div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}><p style={{color:"#6b7280",fontSize:"14px"}}>Loading...</p></div>);
  if (!user) return null;
  return <>{children}</>;
}