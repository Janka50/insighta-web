"use client";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function CallbackPage() {
  const params = useSearchParams();

  useEffect(() => {
    const t = params.get("access_token");
    const r = params.get("refresh_token");
    if (t) {
      sessionStorage.setItem("access_token", t);
    }
    if (r) {
      sessionStorage.setItem("refresh_token", r);
    }
    setTimeout(() => {
      if (t) {
        window.location.href = "/dashboard";
      } else {
        window.location.href = "/login";
      }
    }, 500);
  }, []);

  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <p style={{color:"#6b7280",fontSize:"14px"}}>Completing login...</p>
    </div>
  );
}