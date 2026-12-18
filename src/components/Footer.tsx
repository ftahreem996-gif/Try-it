"use client";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();

  return (
    <div className="bg-[#E8E0D6] px-6 pt-12 pb-4">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
        <div>
          <p className="text-2xl font-black">Try It</p>
          <p className="text-black/60 mt-3 leading-relaxed">Try before you buy. See how any outfit looks on you — instantly, with AI.</p>
        </div>
        <div>
          <p className="font-bold tracking-widest mb-3 text-xs">QUICK LINKS</p>
          <p className="cursor-pointer" onClick={() => router.push("/")}>Home</p>
          <p className="mt-2 cursor-pointer" onClick={() => router.push("/templates")}>Templates</p>
          <p className="mt-2 cursor-pointer" onClick={() => router.push("/try-on")}>Try On</p>
          <p className="mt-2 cursor-pointer" onClick={() => router.push("/my-creations")}>My Creations</p>
        </div>
        <div>
          <p className="font-bold tracking-widest mb-3 text-xs">WOMEN</p>
          <p>Saree</p><p className="mt-2">Kurti</p><p className="mt-2">Lehenga</p><p className="mt-2">Abaya</p>
        </div>
        <div>
          <p className="font-bold tracking-widest mb-3 text-xs">MEN</p>
          <p>Formal Wear</p><p className="mt-2">Classy outfit</p><p className="mt-2">wedding outfit</p><p className="mt-2">Cocktail Dress</p>
        </div>
        <div>
          <p className="font-bold tracking-widest mb-3 text-xs">ACCOUNT</p>
          <p className="cursor-pointer" onClick={() => router.push("/login")}>Login / Sign Up</p>
          <p className="mt-2 cursor-pointer" onClick={() => router.push("/my-creations")}>My Creations</p>
          <p className="mt-2">Instagram</p><p className="mt-2">TikTok</p>
        </div>
      </div>
      <p className="text-[80px] md:text-[130px] leading-none font-black mt-8 text-center opacity-20">TRY IT</p>
      <div className="flex justify-between border-t border-black/10 pt-4 text-xs text-black/50">
        <span>© 2026 Try It. All rights reserved.</span>
        <span>Made with ❤️ for fashion lovers</span>
      </div>
    </div>
  );
}