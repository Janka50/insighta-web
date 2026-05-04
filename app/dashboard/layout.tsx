"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, fetchUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [loading, user]);

  if (loading) {
    return (
      <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <p style={{color:"#6b7280",fontSize:"14px"}}>Loading...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div style={{minHeight:"100vh",background:"#f9fafb"}}>
      <Navbar />
      <main style={{maxWidth:"80rem",margin:"0 auto",padding:"32px 16px"}}>
        {children}
      </main>
    </div>
  );
}