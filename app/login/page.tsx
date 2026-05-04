"use client";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
const LOGIN_URL = "https://gender-api-hng.onrender.com/api/v1/auth/github/login";
export default function LoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => { if (!loading && user) { router.push("/dashboard"); } }, [user, loading, router]);
  return (<div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#f0f9ff"}}><div style={{background:"white",borderRadius:"16px",border:"1px solid #e5e7eb",padding:"40px",maxWidth:"400px",width:"100%",textAlign:"center"}}><h1 style={{fontSize:"24px",fontWeight:"700",color:"#111827",margin:"0 0 8px"}}>Insighta Labs+</h1><p style={{color:"#6b7280",fontSize:"14px",margin:"0 0 32px"}}>Profile Intelligence Platform</p><a href={LOGIN_URL} style={{display:"flex",alignItems:"center",justifyContent:"center",background:"#111827",color:"white",padding:"12px 24px",borderRadius:"12px",textDecoration:"none",fontWeight:"500",fontSize:"15px"}}>Continue with GitHub</a><p style={{color:"#9ca3af",fontSize:"12px",margin:"24px 0 0"}}>Secure login via GitHub OAuth</p></div></div>);
}