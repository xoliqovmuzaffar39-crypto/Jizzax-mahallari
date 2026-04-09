import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  // Bosh sahifa uchun barcha mahallalarni bazadan olish
  const mahallalar = await prisma.mahalla.findMany({
    orderBy: { id: 'asc' }
  });

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 relative">
      <div className="absolute top-0 w-full h-96 bg-gradient-to-b from-[var(--color-jizzax-blue)]/20 to-transparent -z-10" />

      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-white/40 shadow-sm text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-jizzax-blue-dark)] to-[var(--color-jizzax-green-dark)] tracking-tight">
              Jizzax Mahallalari
            </h1>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">Axborot-Interaktiv Portal</p>
          </div>
          <div className="flex-1 max-w-lg min-w-[280px]">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Mahalla, tashkilot yoki rahbarlarni qidirish..." 
                className="w-full bg-white/80 border border-slate-200 rounded-full py-2.5 px-6 outline-none focus:ring-2 focus:ring-[var(--color-jizzax-blue)]/50 focus:border-transparent transition-all shadow-inner text-sm text-slate-700"
              />
              <button className="absolute right-2 top-1.5 p-1.5 bg-[var(--color-jizzax-blue)] text-white rounded-full hover:bg-[var(--color-jizzax-blue-dark)] transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <select className="bg-transparent border border-slate-300 rounded-md py-1.5 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-jizzax-blue)] cursor-pointer hover:bg-slate-50 transition-colors">
              <option value="uz">O'zbek</option>
              <option value="ru">Русский</option>
              <option value="en">English</option>
            </select>
            <Link href="/admin/login" className="text-sm font-medium text-[var(--color-jizzax-blue-dark)] hover:text-[var(--color-jizzax-blue)] transition-colors px-3 py-1.5 rounded-md hover:bg-[var(--color-jizzax-blue)]/10">
              Kirish
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-16">
        
        {/* Mahallalar Blokirovkasi */}
        <section>
          <div className="mb-8 text-center sm:text-left">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Jizzax Shahar Mahallalari</h2>
            <p className="text-slate-600">Shahrimizdagi 34 ta mahalla bo'yicha to'liq va ishonchli ma'lumotlar tarmog'i</p>
          </div>
          <div className="grid grid-cols-2 shadow-sm rounded-xl p-2 bg-white/40 border border-slate-100 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {mahallalar.map((mahalla: any) => (
              <Link 
                href={`/mahalla/${mahalla.id}`} 
                key={mahalla.id}
                className="group relative bg-white border border-slate-200 rounded-xl p-4 hover:border-[var(--color-jizzax-blue)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col items-center justify-center gap-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-jizzax-blue)]/5 to-[var(--color-jizzax-green)]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[var(--color-jizzax-blue)] group-hover:scale-110 transition-transform mb-1 shadow-sm border border-slate-100">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                </div>
                <h3 className="font-semibold text-slate-800 text-center text-sm">{mahalla.name}</h3>
                <span className="text-[10px] text-slate-500 font-medium bg-slate-100 px-2 py-0.5 rounded-full">{mahalla.population} aholi</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Shahar Tashkilotlari Bo'limi */}
          <section className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-800">Shahar Tashkilotlari</h2>
              <button className="text-[var(--color-jizzax-blue-dark)] text-sm font-medium hover:underline">Barchasini ko'rish &rarr;</button>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl flex items-center justify-center text-[var(--color-jizzax-blue-dark)] border border-blue-100">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                    </div>
                    <span className="bg-green-100 text-[var(--color-jizzax-green-dark)] text-xs font-bold px-2 py-1 rounded-md">Ochiq</span>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-1">Davlat Xizmatlari Markazi</h3>
                  <p className="text-sm text-slate-600 mb-4 line-clamp-2">Aholiga onlayn va oflayn rejimda barcha turdagi tezkor va shaffof davlat xizmatlarini ko'rsatish.</p>
                  <div className="flex items-center gap-2">
                    <button className="flex-1 bg-slate-50 border border-slate-200 rounded-lg py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">Ma'lumot</button>
                    <button className="flex-1 bg-[var(--color-jizzax-blue)] text-white rounded-lg py-2 text-sm font-medium hover:bg-[var(--color-jizzax-blue-dark)] transition-colors shadow-sm shadow-blue-200">Murojaat</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Normativ Hujjatlar */}
          <section className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-slate-800">Normativ Hujjatlar</h2>
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="group relative pl-4 border-l-2 border-slate-200 hover:border-[var(--color-jizzax-green)] transition-colors pb-4 last:pb-0">
                  <span className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-slate-300 group-hover:bg-[var(--color-jizzax-green)] transition-colors" />
                  <p className="text-xs text-slate-400 font-medium mb-1">12-Oktabr, 2023-yil</p>
                  <h4 className="font-semibold text-slate-800 text-sm leading-snug group-hover:text-[var(--color-jizzax-blue-dark)] cursor-pointer transition-colors">
                    "Jizzax viloyatini ijtimoiy-iqtisodiy rivojlantirish chora-tadbirlari to'g'risida"gi qarori
                  </h4>
                </div>
              ))}
              <Link href="/hujjatlar" className="w-full mt-2 text-center text-sm font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 py-2.5 rounded-lg border border-slate-200 transition-colors">
                Barcha hujjatlar bazasi
              </Link>
            </div>
          </section>
        </div>
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-8 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Jizzax Mahallalari. Barcha huquqlar himoyalangan.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-white transition-colors">Telegram</Link>
            <Link href="#" className="hover:text-white transition-colors">Facebook</Link>
            <Link href="#" className="hover:text-white transition-colors">Instagram</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
