"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const looks = [
  { id: 1, img: "/img-1.png", bg: "#E8E0D6" },
  { id: 2, img: "/img-7.png", bg: "#E8E0D6" },
  { id: 3, img: "/img-3.png", bg: "#E8E0D6" },
  { id: 4, img: "/img-4.png", bg: "#E8E0D6" },
  { id: 5, img: "/img-5.png", bg: "#E8E0D6" },
  { id: 6, img: "/img-6.png", bg: "#E8E0D6" },
];

const templates = [
  { id: 1, img: "/template-3.png" },
  { id: 2, img: "/template-4.png" },
  { id: 3, img: "/template-1.png" },
  { id: 4, img: "/template-6.png" },
  { id: 5, img: "/template-5.png" },
  { id: 6, img: "/template-2.png" },
];

export default function Home() {
  const router = useRouter();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((p) => (p + 1) % looks.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const look = looks[active];

  return (
    <>
      {/* HERO */}
      <div className="min-h-screen overflow-hidden transition-colors duration-700" style={{ backgroundColor: look.bg }}>
        <div className="relative flex items-center min-h-[600px] px-6">
          <div className="w-[35%] z-20">
            <p className="text-xs italic">Drop 01</p>
            <h1 className="text-5xl font-black leading-none mt-2">TRY IT <br />YOUR FACE <br />INFINITE STYLES.</h1>
            <p className="text-sm mt-4 text-black/60">Built for the street.</p>
            <div className="flex gap-2 mt-6">
              {looks.map((l, i) => (
                <button key={l.id} onClick={() => setActive(i)} className={`w-8 h-8 rounded-full overflow-hidden border-2 ${i === active ? "border-black" : "border-black/20"}`}>
                  <Image src={l.img} alt="" width={32} height={32} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 relative flex justify-center items-end h-[750px]">
            <div key={look.id} className="relative z-30 h-[750px] w-[450px] overflow-hidden">
              <Image src={look.img} alt="" fill className="object-cover object-top" priority />
            </div>
          </div>
        </div>
        <div className="flex justify-between px-6 pb-4 text-xs">
          <span>0{active + 1} / 0{looks.length}</span>
        </div>
      </div>

      {/* STRIP */}
      <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } } .marquee-track { animation: marquee 5s linear infinite; }`}</style>
      <div className="overflow-hidden bg-black text-white py-3 whitespace-nowrap">
        <div className="marquee-track inline-flex">
          <span className="text-2xl font-black pr-4">TRY IT ✦ AI TRY-ON ✦ TRY IT ✦ AI TRY-ON ✦ TRY IT ✦ AI TRY-ON ✦&nbsp;</span>
          <span className="text-2xl font-black pr-4">TRY IT ✦ AI TRY-ON ✦ TRY IT ✦ AI TRY-ON ✦ TRY IT ✦ AI TRY-ON ✦&nbsp;</span>
        </div>
      </div>

      {/* TEMPLATES */}
      <div className="px-6 py-14 bg-[#E8E0D6]">
        <p className="text-xs italic">THE DROP</p>
        <h2 className="text-4xl font-black">SIX STYLES. ONE RUN.</h2>
        <div className="flex gap-4 overflow-x-auto mt-8 pb-2">
          {templates.map((t) => (
            <div key={t.id} className="min-w-[280px] shrink-0 bg-white rounded-xl p-2">
              <div className="w-full h-[420px] rounded-lg bg-[#F0EBE3] flex items-center justify-center overflow-hidden">
                <Image src={t.img} alt={`Template ${t.id}`} width={400} height={500} className="w-full h-full object-contain" />
              </div>
              <p className="font-bold mt-2">Look 0{t.id}</p>
              <button onClick={() => router.push("/try-on")} className="bg-black text-white text-xs px-3 py-2 rounded-full mt-1">TRY IT</button>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="px-6 py-14 bg-white">
        <p className="text-xs italic">HOW IT WORKS</p>
        <h2 className="text-4xl font-black">HOW DOES THE AI WORK?</h2>
        <p className="text-sm text-black/60 mt-2">Your new look is ready in just 3 simple steps.</p>
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <div className="bg-[#E8E0D6] rounded-xl p-5">
            <p className="text-4xl font-black">01</p>
            <p className="font-bold text-lg mt-3">Upload Your Photo</p>
            <p className="text-sm text-black/60 mt-1">Upload a clear photo of yourself. Just make sure your face is clearly visible.</p>
          </div>
          <div className="bg-black text-white rounded-xl p-5">
            <p className="text-4xl font-black">02</p>
            <p className="font-bold text-lg mt-3">Choose a Template</p>
            <p className="text-sm text-white/60 mt-1">Pick your favourite style. The AI will try that outfit on your photo instantly.</p>
          </div>
          <div className="bg-[#E8E0D6] rounded-xl p-5">
            <p className="text-4xl font-black">03</p>
            <p className="font-bold text-lg mt-3">Download Your Result</p>
            <p className="text-sm text-black/60 mt-1">In just a few seconds, your new look is ready. Download it and share it.</p>
          </div>
        </div>
        <div className="bg-[#F0EBE3] rounded-xl p-5 mt-4 flex items-center gap-3">
          <span className="text-2xl">🔒</span>
          <p className="text-sm"><span className="font-bold">Your Photo Is 100% Safe.</span> Your photo is only used for the try-on. We do not save it, and we never share it with anyone.</p>
        </div>
      </div>

      {/* GENERATED */}
      <div className="px-6 py-10 bg-white">
        <p className="text-xs italic">GENERATED BY YOU</p>
        <h2 className="text-4xl font-black">ALREADY TRIED ON TRY IT.</h2>
        <div className="columns-2 md:columns-3 gap-3 mt-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="mb-3 w-full rounded-xl bg-[#F0EBE3] flex items-center justify-center overflow-hidden p-2">
              <Image src={`/generate-${n}.png`} alt="" width={500} height={600} className="w-full h-auto object-contain rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}