'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Creation {
  id: number;
  result_image: string;
  created_at: string;
}

export default function MyCreationsPage() {
  const [creations, setCreations] = useState<Creation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    fetchCreations();
  }, []);

  const fetchCreations = async () => {
    try {
      const res = await fetch('/api/creations');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load creations');
      setCreations(data.creations);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E8E0D6] px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs italic text-center">MY CREATIONS • YOUR LOOKS</p>
        <h1 className="text-4xl md:text-5xl font-black text-center leading-none mt-2">MY<br />CREATIONS.</h1>
        <p className="text-center text-black/50 mt-3">All your AI try-ons saved in one place.</p>

        {loading && (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-black/10 border-t-black rounded-full animate-spin"></div>
            <p className="text-black/50 mt-4">Loading your creations...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-red-500 mb-4 font-bold">{error}</p>
            <Link href="/login" className="font-bold hover:underline">Please login to view your creations</Link>
          </div>
        )}

        {!loading && !error && creations.length === 0 && (
          <div className="text-center py-16 bg-white rounded-[24px] shadow-sm border border-black/10 max-w-md mx-auto px-8 mt-10">
            <div className="text-6xl mb-4">✨</div>
            <h2 className="text-2xl font-black mb-2">No creations yet</h2>
            <p className="text-black/50 mb-8 text-sm">Start your first virtual try-on and see the magic.</p>
            <Link href="/try-on" className="inline-block bg-black text-white font-bold py-3 px-8 rounded-full">
              Start Trying Now
            </Link>
          </div>
        )}

        {!loading && creations.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-10">
            {creations.map((creation) => (
              <div key={creation.id} className="bg-white rounded-[22px] p-3 shadow-sm border border-black/10 overflow-hidden hover:scale-[1.02] transition">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#F0EBE3] cursor-pointer" onClick={() => setSelectedImage(creation.result_image)}>
                  <img src={creation.result_image} alt="Try-on result" className="w-full h-full object-cover" />
                </div>
                <p className="text-xs text-black/40 mt-3 px-1">
                  {new Date(creation.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
                <a href={creation.result_image} download={`try-it-${creation.id}.png`} className="block text-center bg-black text-white py-3 rounded-full font-bold text-sm mt-3">
                  Download
                </a>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6" onClick={() => setSelectedImage(null)}>
          <button className="absolute top-6 right-6 text-white text-3xl" onClick={() => setSelectedImage(null)}>×</button>
          <img src={selectedImage} alt="Full view" className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}