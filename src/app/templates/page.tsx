'use client';

import { useState } from 'react';
import Link from 'next/link';

const womenTemplates = [
  { name: 'Kurti', slug: 'kurti', image: 'https://i.pinimg.com/736x/2e/48/9a/2e489a1cdfe0e184a49abe0c193f9d76.jpg' },
  { name: 'Saree', slug: 'saree', image: 'https://i.pinimg.com/736x/ac/47/31/ac4731c4fa8751f1f525b4117627357c.jpg' },
  { name: 'Lehenga', slug: 'lehenga', image: 'https://i.pinimg.com/736x/c8/9f/7d/c89f7d9a53aee045e2a0084ba64dccd1.jpg' },
  { name: 'Abaya', slug: 'abaya', image: 'https://i.pinimg.com/736x/72/df/3c/72df3cd2e816bc7b0ad7efd7c05bafaa.jpg' },
  { name: 'Western Dress', slug: 'western-dress', image: 'https://i.pinimg.com/736x/19/6c/d1/196cd195d3a05011928ba1b2e2f1665c.jpg' },
  { name: 'Shalwar Kameez', slug: 'shalwar-kameez', image: 'https://i.pinimg.com/1200x/76/cf/02/76cf02c623eb24eb4308c3831ba8ce51.jpg' },
];

const menTemplates = [
  { name: 'Formal wear', slug: 'formal-wear', image: 'https://i.pinimg.com/736x/13/39/e8/1339e861799a195fe114dd19dcac4dea.jpg' },
  { name: 'Classy outfit', slug: 'classy-outfit', image: 'https://i.pinimg.com/736x/2d/a8/ae/2da8ae41b98f059bdfb4924a2d2288f6.jpg' },
  { name: 'Wedding outfit', slug: 'wedding-outfits', image: 'https://i.pinimg.com/736x/46/8b/fa/468bfa20a01ec3f943f11d2a3516d8ac.jpg' },
  { name: 'Cocktail', slug: 'cocktail', image: 'https://i.pinimg.com/736x/f1/ef/6e/f1ef6efd0e70b44d564b017a826cdd95.jpg' },
  { name: 'Waistcoat', slug: 'waistcoat', image: 'https://i.pinimg.com/736x/d2/04/cc/d204cc94faaa3f23ad00ed4d05a7ed00.jpg' },
  { name: 'Casual Shirt', slug: 'casual-shirt', image: 'https://i.pinimg.com/1200x/a4/3e/50/a43e50702b791e90800d8d0d59963999.jpg' },
];

export default function TemplatesPage() {
  const [tab, setTab] = useState<'women' | 'men'>('women');
  const list = tab === 'women' ? womenTemplates : menTemplates;

  return (
    <div className="min-h-screen bg-[#E8E0D6] px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs italic text-center">TEMPLATES • CHOOSE YOUR LOOK</p>
        <h1 className="text-4xl md:text-5xl font-black text-center leading-none mt-2">FIND YOUR<br />PERFECT LOOK.</h1>
        <p className="text-center text-black/50 mt-3">Select a category, pick a dress and try it on your photo.</p>

        <div className="flex justify-center gap-3 mt-8">
          <button onClick={() => setTab('women')} className={`px-10 py-3 rounded-full font-bold text-sm ${tab === 'women' ? 'bg-black text-white shadow-lg' : 'bg-white border border-black/10'}`}>Women</button>
          <button onClick={() => setTab('men')} className={`px-10 py-3 rounded-full font-bold text-sm ${tab === 'men' ? 'bg-black text-white shadow-lg' : 'bg-white border border-black/10'}`}>Men</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-10">
          {list.map((t) => (
            <Link key={t.slug} href={`/templates/${t.slug}`} className="block bg-white rounded-[22px] p-3 shadow-sm border border-black/10 overflow-hidden hover:scale-[1.02] transition">
              <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden bg-[#F0EBE3]">
                <img src={t.image} alt={t.name} className="w-full h-full object-cover object-top" />
              </div>
              <p className="font-black text-lg mt-3 px-1 text-center">{t.name}</p>
              <span className="block w-full text-center bg-black text-white font-bold py-3 rounded-full text-sm mt-3">View Designs →</span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/" className="font-bold hover:underline">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}