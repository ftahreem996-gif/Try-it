"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Header() {
  const router = useRouter();
  const [credits, setCredits] = useState(0);
  const userName = "Tahreem fatima";

  const loadCredits = async () => {
    try {
      const res = await fetch("/api/credits", { cache: "no-store" });
      const data = await res.json();
      if (data.credits !== undefined) setCredits(data.credits);
    } catch {}
  };

  useEffect(() => {
    loadCredits();
    const onUpdate = () => loadCredits();
    window.addEventListener("creditsUpdated", onUpdate);
    return () => window.removeEventListener("creditsUpdated", onUpdate);
  }, []);

  const handleLogout = () => {
    router.push("/login");
  };

  return (
    <div className="flex justify-between items-center px-6 py-3 text-xs font-bold sticky top-0 z-50 bg-[#E8E0D6]/95 backdrop-blur border-b border-black/10">
      <div className="flex gap-5 items-center">
        <span className="cursor-pointer text-Black-600" onClick={() => router.push("/")}>Home</span>
        <span className="cursor-pointer" onClick={() => router.push("/templates")}>Templates</span>
        <span className="cursor-pointer" onClick={() => router.push("/try-on")}>Try On</span>
        <span className="cursor-pointer" onClick={() => router.push("/my-creations")}>My Creations</span>
      </div>
      <span className="text-base tracking-[0.3em] font-black absolute left-1/2 -translate-x-1/2 cursor-pointer" onClick={() => router.push("/")}>TRY IT</span>
      <div className="flex gap-4 items-center">
        <span className="text-orange-500">✦ {credits} credits</span>
        <span>{userName}</span>
        <button onClick={handleLogout} className="bg-black text-white px-3 py-1.5 rounded-full">Logout</button>
      </div>
    </div>
  );
}