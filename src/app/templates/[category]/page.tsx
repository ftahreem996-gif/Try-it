import Link from 'next/link';
export const instant = false;

const categories: Record<string, { title: string; items: { name: string; image: string }[] }> = {
  kurti: {
    title: 'Kurti',
    items: [
      { name: 'Floral Kurti', image: 'https://i.pinimg.com/736x/2e/48/9a/2e489a1cdfe0e184a49abe0c193f9d76.jpg' },
      { name: 'Embroidered Kurti', image: 'https://i.pinimg.com/736x/d7/d5/b2/d7d5b2c70f80fbca854b914914c6d254.jpg' },
      { name: 'Cotton Kurti', image: 'https://i.pinimg.com/736x/e0/1b/73/e01b73867d328917c89ffd21b8ba0ea3.jpg' },
      { name: 'Silk Kurti', image: 'https://i.pinimg.com/1200x/19/9a/78/199a783a1b6c6702e0d5344c11cd92b2.jpg' },
    ],
  },
  saree: {
    title: 'Saree',
    items: [
      { name: 'Silk Saree', image: 'https://i.pinimg.com/736x/ac/47/31/ac4731c4fa8751f1f525b4117627357c.jpg' },
      { name: 'Georgette Saree', image: 'https://i.pinimg.com/736x/af/8e/63/af8e63581681fe43f3dcd3d980601bfd.jpg' },
      { name: 'Cotton Saree', image: 'https://i.pinimg.com/736x/2d/01/1d/2d011d2ea509af661e1b899fed3a35ac.jpg' },
      { name: 'Banarasi Saree', image: 'https://i.pinimg.com/736x/c0/93/ae/c093ae4e1ed8892165d768ad3d75a78d.jpg' },
    ],
  },
  lehenga: {
    title: 'Lehenga',
    items: [
      { name: 'Bridal Lehenga', image: 'https://i.pinimg.com/736x/c8/9f/7d/c89f7d9a53aee045e2a0084ba64dccd1.jpg' },
      { name: 'Party Lehenga', image: 'https://i.pinimg.com/736x/98/a4/26/98a426c988daf0682d510d527a3d2dec.jpg' },
      { name: 'Simple Lehenga', image: 'https://i.pinimg.com/736x/a5/ab/37/a5ab37e46296715ae6d6272010172c2f.jpg' },
    ],
  },
  abaya: {
    title: 'Abaya',
    items: [
      { name: 'Black Abaya', image: 'https://i.pinimg.com/736x/72/df/3c/72df3cd2e816bc7b0ad7efd7c05bafaa.jpg' },
      { name: 'Embroidered Abaya', image: 'https://i.pinimg.com/736x/af/b0/9f/afb09f5fe944a554d80b6211731bb6a1.jpg' },
      { name: 'Open Abaya', image: 'https://i.pinimg.com/736x/93/e0/bf/93e0bf2becbed8b416a3d039c5643e6f.jpg' },
    ],
  },
  'western-dress': {
    title: 'Western Dress',
    items: [
      { name: 'Royal look', image: 'https://i.pinimg.com/736x/19/6c/d1/196cd195d3a05011928ba1b2e2f1665c.jpg' },
      { name: 'Office look', image: 'https://i.pinimg.com/736x/de/5e/1d/de5e1d670cf3146f990cb65a7b12fb59.jpg' },
      { name: 'Boss look', image: 'https://i.pinimg.com/736x/44/31/8d/44318d9435ee68f65547275b9cd7f244.jpg' },
    ],
  },
  'formal-wear': {
    title: 'Formal Wear',
    items: [
      { name: 'Sparky top', image: 'https://i.pinimg.com/736x/2c/15/d1/2c15d1eedaf175b713aec6a99d92c44b.jpg' },
      { name: 'Embroidered Shalwar', image: 'https://i.pinimg.com/736x/9e/ef/36/9eef3674b6e995bb1f5433ddb269057d.jpg' },
      { name: 'Printed Shalwar', image: 'https://i.pinimg.com/1200x/0d/68/50/0d6850bca1a297d69c091c4ea8e6023e.jpg' },
    ],
  },
  sherwani: {
    title: 'Sherwani',
    items: [
      { name: 'Classic Sherwani', image: 'https://i.pinimg.com/736x/8a/1b/3c/8a1b3c9e5f2a4b6d8c9e0f1a2b3c4d5e.jpg' },
      { name: 'Royal Sherwani', image: 'https://i.pinimg.com/736x/3f/2a/7b/3f2a7b8c1d9e4f5a6b7c8d9e0f1a2b3c.jpg' },
      { name: 'Wedding Sherwani', image: 'https://i.pinimg.com/736x/5c/9e/2d/5c9e2d4a7b8c1f3e5d6a9b0c2e4f7a8.jpg' },
    ],
  },
  'classy-outfit': {
    title: 'Classy outfit',
    items: [
      { name: 'bellbottom outfit', image: 'https://i.pinimg.com/736x/33/e0/84/33e084e0138da0a43ec2cc14b9a9f9c9.jpg' },
      { name: 'Dating  outfit', image: 'https://i.pinimg.com/736x/e6/e6/10/e6e6109f452f57f7581f8a9bc8f5f788.jpg' },
      { name: 'Black wear', image: 'https://i.pinimg.com/736x/37/b2/5a/37b25ac0059951f7a68f374c7a49b98d.jpg' },
    ],
  },
  'wedding-outfits': {
    title: 'wedding outfits',
    items: [
      { name: 'Classic White', image: 'https://i.pinimg.com/736x/71/c0/2b/71c02b1b551a68590a5f5d44bbf6c269.jpg' },
      { name: 'Classic blue', image: 'https://i.pinimg.com/736x/b8/df/9b/b8df9be71b924870631857f2df374b5f.jpg' },
      { name: 'Brown fit', image: 'https://i.pinimg.com/736x/6b/ae/b3/6baeb3f30c6a0fa27aa9e0cd4448c190.jpg' },
    ],
  },
  cocktail: {
    title: 'Cocktail',
    items: [
      { name: 'Black cocktail', image: 'https://i.pinimg.com/1200x/41/76/21/4176219ab8d8dc41cc0845e2753fbf02.jpg' },
      { name: 'Navy cocktail', image: 'https://i.pinimg.com/1200x/8d/bd/25/8dbd2563fc90f0822d7cf036ec45db86.jpg' },
      { name: 'Grey cocktail', image: 'https://i.pinimg.com/1200x/b6/70/9a/b6709a1dc4e3fc5cc0efd86b890bcb90.jpg' },
    ],
  },
  waistcoat: {
    title: 'Waistcoat',
    items: [
      { name: 'Classic Waistcoat', image: 'https://i.pinimg.com/1200x/40/98/29/4098295a25b19b6662295ea21159fae8.jpg' },
      { name: 'Embroidered Waistcoat', image: 'https://i.pinimg.com/1200x/2b/f0/bc/2bf0bcfe1678fcf5924246dc4f6b503e.jpg' },
      { name: 'Black Waistcoat', image: 'https://i.pinimg.com/736x/99/48/91/994891f3106d367ac21506ae7c705871.jpg' },
    ],
  },
  'casual-shirt': {
    title: 'Casual Shirt',
    items: [
      { name: 'White Shirt', image: 'https://i.pinimg.com/736x/0b/ca/59/0bca592895441720165474dcc6da225f.jpg' },
      { name: 'Black Shirt', image: 'https://i.pinimg.com/736x/c0/3e/53/c03e53cb2d640de2b047bdeed3b82eca.jpg' },
      { name: 'Checked Shirt', image: 'https://i.pinimg.com/736x/67/82/b3/6782b31bad16ee0a849f3a22a74bd9ac.jpg' },
    ],
  },
};

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const key = decodeURIComponent(category).toLowerCase().trim().replace(/\s+/g, '-');
  const data = categories[key];

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#E8E0D6]">
        <p className="text-black/50 font-bold">Category not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#E8E0D6] px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs italic text-center">TEMPLATES • {data.title.toUpperCase()}</p>
        <h1 className="text-4xl md:text-5xl font-black text-center leading-none mt-2">{data.title} Collection</h1>
        <p className="text-center text-black/50 mt-3">Choose a design and try it on your photo.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">
          {data.items.map((item) => (
            <div key={item.name} className="bg-white rounded-[22px] p-3 shadow-sm border border-black/10 overflow-hidden hover:scale-[1.02] transition">
              <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden bg-[#F0EBE3]">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover object-top" />
              </div>
              <p className="font-black text-[15px] mt-3 px-1 text-center">{item.name}</p>
              <Link href={`/try-on?templateImage=${encodeURIComponent(item.image)}&templateName=${encodeURIComponent(item.name)}`} className="block w-full text-center bg-black text-white font-bold py-3 rounded-full text-sm mt-3">
                Try It →
              </Link>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/templates" className="font-bold hover:underline">← Back to Templates</Link>
        </div>
      </div>
    </div>
  );
}