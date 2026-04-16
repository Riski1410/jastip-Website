"use client";

import Link from "next/link";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      router.push("/");
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#fefce8] flex flex-col items-center justify-center p-4">
      <Link 
        href="/" 
        className="fixed top-6 left-6 neo-button bg-white flex items-center gap-2 text-sm"
      >
        <ArrowLeft size={18} /> Kembali
      </Link>

      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="inline-block p-4 bg-brand-primary border-4 border-black rounded-full shadow-neo mb-4">
            <ShoppingBag className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black italic">Selamat Datang!</h1>
          <p className="font-bold text-gray-600">Masuk ke jastip.in untuk lanjut titip barang</p>
        </div>

        <form onSubmit={handleLogin} className="neo-card space-y-6">
          {error && (
            <div className="bg-red-100 border-2 border-red-600 p-2 font-bold text-red-600 text-sm italic">
              Error: {error}
            </div>
          )}
          <div className="space-y-2">
            <label className="block font-black text-sm uppercase">Email</label>
            <input 
              type="email" 
              placeholder="nama@email.com"
              className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-brand-primary font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block font-black text-sm uppercase">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-2 focus:ring-brand-primary font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full neo-button bg-[#a5f3fc] hover:bg-[#67e8f9] text-lg py-3 mt-4 disabled:bg-gray-400"
          >
            {loading ? "Memproses..." : "Masuk Sekarang"}
          </button>

          <p className="text-center font-bold text-sm pt-2">
            Belum punya akun? {" "}
            <Link href="/register" className="text-brand-primary underline italic">Daftar di sini</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
