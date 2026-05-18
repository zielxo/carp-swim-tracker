"use client";
import { createBrowserClient } from '@supabase/ssr';

export default function HomePage() {
  // Init Supabase Client for browser
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // Login Handler
  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {

        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-6">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700 text-center">
        <h1 className="text-4xl font-extrabold mb-2 tracking-tight">Angler Ledger</h1>  
        
        <button 
          onClick={handleGoogleLogin}
          className="flex items-center justify-center gap-3 w-full bg-white text-slate-900 p-4 rounded-xl font-bold hover:bg-slate-100 transition-all active:scale-95 shadow-lg"
        >
          Continue with Google
        </button>
        
      </div>
    </main>
  );
}