'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    try {
      const endpoint = isSignUp ? '/api/auth/sign-up/email' : '/api/auth/sign-in/email';
      const body: any = { email, password };
      if (isSignUp) body.name = name;
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || data.error || 'Something went wrong');
      if (isSignUp) {
        setMessage('Account created! You can now log in.');
        setIsSignUp(false);
        setName('');
        setPassword('');
      } else {
        router.push('/try-on');
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E8E0D6] flex items-center justify-center p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-[28px] shadow-xl overflow-hidden border border-black/10">
        <div className="hidden md:flex flex-col justify-between bg-black p-12 text-white">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center font-black text-xl">T</div>
              <span className="text-2xl font-black">Try It</span>
            </div>
            <h2 className="text-4xl font-black leading-tight mb-4">Try before<br />you buy.</h2>
            <p className="text-white/60 text-lg">See how any outfit looks on you — instantly, with AI. No more guessing.</p>
          </div>
          <div className="space-y-4">
            {[
              { icon: '✨', text: '2 free credits on signup' },
              { icon: '⚡', text: 'Instant AI results' },
              { icon: '💾', text: 'Save and download your try-ons' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3 text-white/80">
                <span className="text-2xl">{item.icon}</span>
                <span className="font-bold">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 md:p-12">
          <div className="md:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 bg-black rounded-xl flex items-center justify-center text-white font-black">T</div>
            <span className="text-xl font-black">Try It</span>
          </div>
          <h1 className="text-3xl font-black mb-2">{isSignUp ? 'Create Account' : 'Welcome Back'}</h1>
          <p className="text-black/50 mb-8">{isSignUp ? 'Sign up and get 2 free credits' : 'Log in to continue trying'}</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp && (
              <div>
                <label className="block text-sm font-bold mb-1.5">Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full border border-black/10 rounded-xl px-4 py-3 bg-[#F0EBE3] focus:outline-none focus:ring-2 focus:ring-black" placeholder="Your name" />
              </div>
            )}
            <div>
              <label className="block text-sm font-bold mb-1.5">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full border border-black/10 rounded-xl px-4 py-3 bg-[#F0EBE3] focus:outline-none focus:ring-2 focus:ring-black" placeholder="you@email.com" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1.5">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} className="w-full border border-black/10 rounded-xl px-4 py-3 bg-[#F0EBE3] focus:outline-none focus:ring-2 focus:ring-black" placeholder="At least 8 characters" />
            </div>

            {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">{error}</div>}
            {message && <div className="bg-green-50 border border-green-200 text-green-600 text-sm px-4 py-3 rounded-xl">{message}</div>}

            <button type="submit" disabled={loading} className="w-full bg-black text-white font-bold py-3.5 rounded-full disabled:opacity-50">
              {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Log In'}
            </button>
          </form>

          <p className="text-center text-sm text-black/50 mt-6">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button onClick={() => { setIsSignUp(!isSignUp); setError(''); setMessage(''); }} className="font-bold text-black hover:underline">
              {isSignUp ? 'Log in' : 'Sign up'}
            </button>
          </p>
          <div className="text-center mt-8">
            <Link href="/" className="text-black/40 text-sm hover:text-black">← Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}