'use client';

interface PricingPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PricingPopup({ isOpen, onClose }: PricingPopupProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-[#E8E0D6] rounded-[28px] shadow-2xl p-6 w-full max-w-md relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full font-bold">×</button>

        <div className="text-center mb-6">
          <div className="text-5xl mb-3">✨</div>
          <h2 className="text-2xl font-black">Out of Credits</h2>
          <p className="text-black/50 mt-2 text-sm">You have used all your free credits. Buy more credits to continue trying on outfits.</p>
        </div>

        <div className="space-y-3">
          <div className="bg-white border border-black/10 rounded-2xl p-4 flex justify-between items-center">
            <div>
              <p className="font-black text-lg">5 Credits</p>
              <p className="text-sm text-black/50">Small pack</p>
            </div>
            <p className="font-black text-xl">Rs. 200</p>
          </div>

          <div className="bg-black text-white rounded-2xl p-4 flex justify-between items-center relative">
            <span className="absolute -top-2 right-4 bg-white text-black text-[10px] font-black px-2 py-0.5 rounded-full">MOST POPULAR</span>
            <div>
              <p className="font-black text-lg">20 Credits</p>
              <p className="text-sm text-white/60">Most popular</p>
            </div>
            <p className="font-black text-xl">Rs. 700</p>
          </div>

          <div className="bg-white border border-black/10 rounded-2xl p-4 flex justify-between items-center">
            <div>
              <p className="font-black text-lg">50 Credits</p>
              <p className="text-sm text-black/50">Best value</p>
            </div>
            <p className="font-black text-xl">Rs. 1500</p>
          </div>
        </div>

        <p className="text-center text-xs text-black/40 mt-6">Payment system coming soon. For now, please create a new account.</p>
      </div>
    </div>
  );
}