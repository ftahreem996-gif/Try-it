'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import PricingPopup from '@/components/PricingPopup';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';

export default function TryOnContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateImage = searchParams.get('templateImage');
  const templateName = searchParams.get('templateName');

  const [personImage, setPersonImage] = useState<File | null>(null);
  const [personPreview, setPersonPreview] = useState<string>('');
  const [clothingImage, setClothingImage] = useState<File | null>(null);
  const [clothingPreview, setClothingPreview] = useState<string>('');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPricing, setShowPricing] = useState(false);

  useEffect(() => {
    if (templateImage) {
      setClothingPreview(templateImage);
      if (templateName) setSelectedTemplate(templateName);
      const proxyUrl = `/api/proxy-image?url=${encodeURIComponent(templateImage)}`;
      fetch(proxyUrl)
        .then((res) => {
          if (!res.ok) throw new Error(`Proxy failed: ${res.status}`);
          return res.blob();
        })
        .then((blob) => {
          const file = new File([blob], 'template.jpg', { type: blob.type });
          setClothingImage(file);
        })
        .catch(() => {
          setError('Template image could not load. Please upload manually.');
          setClothingImage(null);
        });
    }
  }, [templateImage, templateName]);

  const handlePersonUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) { setPersonImage(file); setPersonPreview(URL.createObjectURL(file)); }
  };

  const handleClothingUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) { setClothingImage(file); setClothingPreview(URL.createObjectURL(file)); setSelectedTemplate(''); }
  };

  const handleGenerate = async () => {
    if (!personImage || !clothingImage) { setError('Please upload both photos'); return; }
    setLoading(true); setError(''); setResult('');
    const formData = new FormData();
    formData.append('personImage', personImage);
    formData.append('clothingImage', clothingImage);
    try {
      const res = await fetch('/api/generate', { method: 'POST', body: formData });
      const data = await res.json();
      if (res.status === 402) { setShowPricing(true); return; }
      if (!res.ok) throw new Error(data.error || 'Try-on failed');
      setResult(data.image);

      // Header ke credits foran update karo
      if (data.creditsLeft !== undefined) {
        localStorage.setItem('userCredits', String(data.creditsLeft));
        window.dispatchEvent(new Event('creditsUpdated'));
      }
      router.refresh();
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#E8E0D6] px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs italic text-center">TRY IT • AI TRY-ON</p>
        <h1 className="text-4xl md:text-5xl font-black text-center leading-none mt-2">TRY IT ON<br />YOUR FACE.</h1>
        <p className="text-center text-black/60 mt-3">Upload your photo and outfit, AI will do the rest.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {/* YOUR PHOTO - SMALLER CARD */}
          <div className="bg-white rounded-[24px] p-5 shadow-sm border border-black/10 overflow-hidden">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-black text-lg">01 • YOUR PHOTO</p>
                <p className="text-sm text-black/50 mt-1">Upload a clear full-body photo</p>
              </div>
              <span className="bg-[#E8E0D6] text-xs font-bold px-3 py-1.5 rounded-full">YOU</span>
            </div>
            <label className="block mt-4 cursor-pointer">
              <input type="file" accept="image/*" onChange={handlePersonUpload} className="hidden" />
              {personPreview ? (
                <div className="relative w-full h-[380px] rounded-2xl overflow-hidden bg-[#F0EBE3]">
                  <img src={personPreview} alt="Person" className="w-full h-full object-cover object-top" />
                  <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black text-white text-xs font-bold px-5 py-2.5 rounded-full">Change Photo</span>
                </div>
              ) : (
                <div className="w-full h-[380px] rounded-2xl border-2 border-dashed border-black/20 bg-[#F0EBE3] flex flex-col items-center justify-center text-center px-6">
                  <span className="text-5xl"></span>
                  <p className="font-black text-xl mt-4">Upload Your Photo</p>
                  <p className="text-sm text-black/50 mt-2">JPG / PNG • Face should be clearly visible</p>
                  <span className="bg-black text-white text-sm font-bold px-6 py-3 rounded-full mt-5">Choose Photo +</span>
                </div>
              )}
            </label>
            {personPreview && <p className="text-xs text-green-600 font-bold mt-3">✓ Photo uploaded</p>}
          </div>

          {/* OUTFIT - SMALLER CARD */}
          <div className="bg-white rounded-[24px] p-5 shadow-sm border border-black/10 overflow-hidden">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-black text-lg">02 • OUTFIT</p>
                <p className="text-sm text-black/50 mt-1">Upload a photo of the outfit</p>
              </div>
              <span className="bg-black text-white text-xs font-bold px-3 py-1.5 rounded-full">OUTFIT</span>
            </div>
            {selectedTemplate && <p className="text-sm text-pink-600 font-bold mt-3 bg-pink-50 px-3 py-2 rounded-full inline-block">Selected: {selectedTemplate}</p>}
            <label className="block mt-4 cursor-pointer">
              <input type="file" accept="image/*" onChange={handleClothingUpload} className="hidden" />
              {clothingPreview ? (
                <div className="relative w-full h-[380px] rounded-2xl overflow-hidden bg-[#F0EBE3]">
                  <img src={clothingPreview} alt="Clothing" className="w-full h-full object-cover" />
                  <span className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black text-white text-xs font-bold px-5 py-2.5 rounded-full">Change Outfit</span>
                </div>
              ) : (
                <div className="w-full h-[380px] rounded-2xl border-2 border-dashed border-black/20 bg-[#F0EBE3] flex flex-col items-center justify-center text-center px-6">
                  <span className="text-5xl"></span>
                  <p className="font-black text-xl mt-4">Upload Outfit</p>
                  <p className="text-sm text-black/50 mt-2">Upload a photo of the outfit you want to try on</p>
                  <span className="bg-black text-white text-sm font-bold px-6 py-3 rounded-full mt-5">Choose Outfit +</span>
                </div>
              )}
            </label>
            {clothingPreview && <p className="text-xs text-green-600 font-bold mt-3">✓ Outfit uploaded</p>}
          </div>
        </div>

        <div className="text-center mt-10">
          <button onClick={handleGenerate} disabled={loading} className="bg-black text-white font-bold py-4 px-14 rounded-full text-lg shadow-lg disabled:opacity-50 transition hover:scale-105">
            {loading ? 'Generating...' : 'Generate Try-On'}
          </button>
          {error && <p className="text-red-500 mt-4 font-bold">{error}</p>}
          <p className="text-xs text-black/40 mt-3">Your photo is 100% safe.</p>
        </div>

        {result && personPreview && (
          <div className="mt-14">
            <h2 className="text-3xl font-black text-center">YOUR RESULT IS READY</h2>
            <p className="text-sm text-black/50 text-center mt-2">Drag the slider up and down to compare before / after.</p>
            <div className="mt-6">
              <BeforeAfterSlider beforeImage={personPreview} afterImage={result} />
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <a href={result} download="try-it-result.png" className="bg-black text-white font-bold py-3 px-8 rounded-full">Download Image</a>
              <button onClick={() => { setResult(''); setPersonPreview(''); setPersonImage(null); }} className="bg-white font-bold py-3 px-8 rounded-full border border-black/10">Try Another</button>
            </div>
          </div>
        )}
      </div>
      <PricingPopup isOpen={showPricing} onClose={() => setShowPricing(false)} />
    </div>
  );
}