import { prisma } from "@/lib/prisma";
import Link from "next/link";
import MahallaClient from "./MahallaClient";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function MahallaPage({ params }: { params: { id: string } }) {
  const mahallaId = parseInt(await Promise.resolve(params.id), 10);
  if (isNaN(mahallaId)) return notFound();

  const mahalla = await prisma.mahalla.findUnique({
    where: { id: mahallaId },
    include: {
      xodimlar: true,
      tashkilotlar: true,
      tadbirkorlar: true,
      investitsiyalar: true,
    }
  });

  if (!mahalla) return notFound();

  // Categories mapping that was hardcoded
  const categories = [
    "Oziq-ovqat", "Kiyim-kechak", "Qurilish mollari", "Texnika",
    "Go'zallik salonlari", "Umumiy ovqatlanish", "Avtoservis", "Dorixonalar",
    "Mebel va jihozlar", "Xizmat ko'rsatish", "Ijtimoiy soha", "Logistika",
    "IT va aloqa", "Qishloq xo'jaligi", "Hunarmandchilik", "Boshqa"
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 relative pb-20">
      <div className="absolute top-0 w-full h-96 bg-gradient-to-b from-[var(--color-jizzax-blue)]/20 to-transparent -z-10" />

      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-white/40 shadow-sm text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-[var(--color-jizzax-blue)] text-white flex items-center justify-center group-hover:bg-[var(--color-jizzax-blue-dark)] transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            </div>
            <span className="font-semibold text-slate-700 group-hover:text-[var(--color-jizzax-blue-dark)]">Orqaga</span>
          </Link>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-jizzax-blue-dark)] to-[var(--color-jizzax-green-dark)] tracking-tight">
            {mahalla.name}
          </h1>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-col gap-16">
        
        {/* Mahalla Pasporti */}
        <section className="bg-white rounded-3xl p-8 border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[var(--color-jizzax-blue)]/10 to-[var(--color-jizzax-green)]/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <h2 className="text-3xl font-bold text-slate-800 mb-6 relative">Mahalla Pasporti</h2>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="col-span-2">
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>Tarixi:</strong> {mahalla.history || "Tez orada to'ldiriladi."}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
                  <h4 className="text-2xl font-black text-[var(--color-jizzax-blue)]">{mahalla.population}</h4>
                  <p className="text-xs text-slate-500 font-medium uppercase mt-1">Aholi</p>
                </div>
                <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
                  <h4 className="text-2xl font-black text-[var(--color-jizzax-green)]">{mahalla.households}</h4>
                  <p className="text-xs text-slate-500 font-medium uppercase mt-1">Xonadon</p>
                </div>
                <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
                  <h4 className="text-2xl font-black text-purple-600">{mahalla.tadbirkorlar.length}</h4>
                  <p className="text-xs text-slate-500 font-medium uppercase mt-1">Tadbirkorlar</p>
                </div>
                <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
                  <h4 className="text-2xl font-black text-orange-500">{mahalla.tashkilotlar.length}</h4>
                  <p className="text-xs text-slate-500 font-medium uppercase mt-1">Tashkilotlar</p>
                </div>
              </div>
            </div>
            <div className="h-48 bg-slate-200 rounded-2xl overflow-hidden relative shadow-inner">
               {mahalla.mapUrl ? (
                 <iframe 
                   src={mahalla.mapUrl} 
                   width="100%" 
                   height="100%" 
                   frameBorder="0"
                   allowFullScreen={true}
                   className="absolute inset-0"
                 ></iframe>
               ) : (
                 <div className="absolute inset-0 flex items-center justify-center text-slate-400">Xarita yo'q</div>
               )}
            </div>
          </div>
        </section>

        {/* Mahalla Yettiligi, Modal, Tadbirkorlar va Tashkilotlar - Client Component orqali */}
        <MahallaClient mahalla={mahalla} categories={categories} />

      </main>
    </div>
  );
}
