import { ShoppingBag, Globe, Mail, MessageCircle, LogOut, User } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };
    fetchUser();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.refresh();
  };

  return (
    <main className="min-h-screen py-10 px-4 max-w-2xl mx-auto space-y-16">
      
      {/* Header / Brand Section */}
      <section className="text-center space-y-4">
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-brand-primary border-4 border-black rounded-full flex items-center justify-center shadow-neo">
            <ShoppingBag className="w-12 h-12 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-black italic tracking-tight">jastip.in</h1>
        <p className="text-xl font-bold">Jembatan titip barang dari mana saja!</p>
        
        <div className="flex justify-center gap-4 pt-4">
          {!loading && (
            <>
              {user ? (
                <div className="space-y-4 w-full flex flex-col items-center">
                  <div className="neo-card bg-white py-2 px-4 flex items-center gap-2">
                    <User size={18} />
                    <span className="font-bold text-sm">Halo, {user.user_metadata?.full_name || user.email}</span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="neo-button bg-red-400 hover:bg-red-500 flex items-center gap-2"
                  >
                    <LogOut size={18} /> Logout
                  </button>
                </div>
              ) : (
                <>
                  <Link href="/login" className="neo-button bg-[#a5f3fc] hover:bg-[#67e8f9]">Login</Link>
                  <Link href="/register" className="neo-button bg-[#fdba74] hover:bg-[#fb923c]">Daftar</Link>
                </>
              )}
            </>
          )}
        </div>
      </section>

      {/* Info Card 1 - How it works (The Saweria way) */}
      <section className="neo-card flex flex-col items-start gap-4">
        <p className="font-bold">Jastip.in membantu kamu belanja barang impian dari luar negeri dengan mudah melaui bantuan para traveler.</p>
        <ul className="list-disc list-inside font-semibold space-y-2">
            <li>Beli Barang Luar Negeri</li>
            <li>Cek Kurs Real-time</li>
            <li>Pembayaran Aman</li>
            <li>Tracking via Leaflet Maps</li>
        </ul>
        <p className="text-sm font-medium">Dana dapat dengan mudah dicairkan ke semua rekening bank dan e-wallet di Indonesia.</p>
      </section>

      {/* Step Section (The "Cara Memulai" Style) */}
      <section className="relative neo-card">
        <div className="neo-tag bg-[#fca5a5]">cara mulai</div>
        <ol className="list-decimal list-inside font-bold space-y-3 pt-2">
          <li>Daftarkan dirimu</li>
          <li>Verifikasi akun kamu</li>
          <li>Tentukan item yang ingin dititip</li>
          <li>Bayar dan pantau posisi traveler</li>
          <li>Barang sampai di rumahmu!</li>
        </ol>
      </section>

      {/* CTA Join Section */}
      <section className="text-center space-y-6">
         <div className="flex justify-center">
            <div className="w-20 h-20 bg-[#f9a8d4] border-4 border-black rounded-2xl rotate-6 flex items-center justify-center shadow-neo">
                 <Globe className="w-10 h-10 text-black" />
            </div>
         </div>
         <h2 className="text-2xl font-black italic">siap mulai jastip hari ini?</h2>
         <button className="neo-button bg-[#fdba74] hover:bg-[#fb923c] w-full max-w-xs text-lg py-4">Daftar Sekarang</button>
      </section>

      {/* Pricing / Tax Box (The Blue Box Style) */}
      <section className="relative neo-card">
        <div className="neo-tag bg-[#67e8f9]">biaya jasa</div>
        <p className="font-bold pt-2">
          Setiap transaksi sukses akan terkena biaya layanan sebesar 5%-8% tergantung wilayah.
        </p>
        <p className="font-bold mt-4">
          Penarikan dana dari traveler ke e-wallet lokal dikenakan biaya flat IDR 5.000 saja!
        </p>
      </section>

      {/* FAQ/Contact Promo */}
      <section className="neo-card bg-[#fecaca] text-center py-10 space-y-4">
          <h2 className="text-2xl font-black italic">bingung?<br/>ada pertanyaan?<br/>hubungi kami dulu</h2>
          <div className="flex justify-center gap-4 pt-4">
            <button className="neo-button bg-white">Hubungi Admin</button>
            <button className="neo-button bg-[#a5f3fc]">Lihat FAQ</button>
          </div>
      </section>

      {/* Footer Style */}
      <footer className="pt-10 border-t-2 border-dashed border-black">
        <div className="flex justify-between items-start">
          <div className="font-bold text-sm">
            <p>Made with 💙 from Jastip.in</p>
            <p className="mt-4">PT Jastip Cari Berkah</p>
          </div>
          <div className="flex flex-col items-end gap-2 font-bold text-sm underline italic">
            <a href="#">Syarat & Ketentuan</a>
            <a href="#">Kebijakan Privasi</a>
            <a href="#">FAQ</a>
            <div className="flex gap-4 mt-2">
              <MessageCircle size={20} />
              <Mail size={20} />
            </div>
          </div>
        </div>
      </footer>

    </main>
  );
}
