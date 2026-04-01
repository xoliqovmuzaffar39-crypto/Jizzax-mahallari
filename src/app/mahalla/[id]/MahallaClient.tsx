"use client";

import Image from "next/image";
import { useState } from "react";

export default function MahallaClient({ mahalla, categories }: { mahalla: any, categories: string[] }) {
  const [activeTab, setActiveTab] = useState("Ma'lumot");
  const [selectedXodim, setSelectedXodim] = useState<any | null>(null);
  
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !message) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/murojaat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mahallaId: mahalla.id,
          fullName,
          phone,
          message
        }),
      });
      if (res.ok) {
        setSubmitSuccess(true);
        setFullName("");
        setPhone("");
        setMessage("");
        alert("Arizangiz muvaffaqiyatli qabul qilindi!");
      } else {
         alert("Xatolik yuz berdi. Iltimos qayta urinib ko'ring.");
      }
    } catch (err) {
      console.error(err);
      alert("Xatolik yuz berdi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Mahalla Yettiligi</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Mahallamiz ravnaqi va farovonligi uchun xizmat qiluvchi jamoa</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6">
          {mahalla.xodimlar.map((xodim: any, idx: number) => (
            <div 
              key={idx} 
              onClick={() => setSelectedXodim(xodim)}
              className="group w-72 bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`h-64 w-full bg-gradient-to-br ${xodim.color || 'from-slate-600 to-slate-500'} relative overflow-hidden flex items-center justify-center text-white`}>
                {xodim.imageUrl ? (
                  <Image 
                    src={xodim.imageUrl} 
                    alt={xodim.role} 
                    fill 
                    className="object-cover object-top opacity-90 drop-shadow-2xl translate-y-4 group-hover:scale-110 transition-transform duration-500" 
                  />
                ) : (
                  <span className="text-4xl opacity-50">👤</span>
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center p-5 bg-white z-10 relative">
                <div className={`absolute -top-5 w-10 h-10 rounded-full bg-gradient-to-br ${xodim.color || 'from-slate-600 to-slate-500'} border-4 border-white flex items-center justify-center text-white shadow-sm`}>
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h3 className="font-bold text-lg text-slate-800 text-center mt-2">{xodim.name}</h3>
                <p className="text-xs font-bold text-[var(--color-jizzax-blue-dark)] text-center uppercase tracking-wider mt-1">{xodim.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal Overlay for Xodim */}
      {selectedXodim && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm" onClick={() => setSelectedXodim(null)}>
          <div 
            className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative animate-in fade-in zoom-in duration-300 max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedXodim(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-white/20 hover:bg-slate-200 text-slate-600 hover:text-slate-800 rounded-full transition-colors backdrop-blur-md"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            
            <div className={`w-full md:w-2/5 h-64 md:h-auto bg-gradient-to-br ${selectedXodim.color || 'from-slate-600 to-slate-500'} relative flex items-center justify-center text-white`}>
              {selectedXodim.imageUrl ? (
                <Image 
                  src={selectedXodim.imageUrl} 
                  alt={selectedXodim.role} 
                  fill 
                  className="object-cover object-top opacity-95 drop-shadow-2xl translate-y-4" 
                />
              ) : (
                <span className="text-6xl opacity-50">👤</span>
              )}
            </div>
            
            <div className="w-full md:w-3/5 p-8 md:p-10 flex flex-col overflow-y-auto">
              <p className={`text-xs font-bold uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r ${selectedXodim.color || 'from-slate-600 to-slate-500'} mb-1`}>{selectedXodim.role}</p>
              <h3 className="font-bold text-3xl mb-6 text-slate-800">{selectedXodim.name}</h3>
              
              <div className="flex gap-4 border-b border-slate-100 mb-6 shrink-0">
                {["Ma'lumot", "Vazifalar", "Murojaat"].map(tab => (
                  <button 
                    key={tab} 
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-sm font-semibold transition-colors border-b-2 ${activeTab === tab ? 'border-[var(--color-jizzax-blue)] text-[var(--color-jizzax-blue)]' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              
              <div className="flex-1 mb-6">
                {activeTab === "Ma'lumot" && (
                   <div className="text-slate-600 leading-relaxed text-sm">
                     <p>Ushbu mutaxassis mahalladagi tegishli yo'nalish bo'yicha mas'ul hisoblanadi. O'z vazifasiga mas'uliyat bilan yondashgan holda har doim fuqarolar muammolarini hal qilishga tayyor.</p>
                     <br/>
                     <p><strong>Telefon:</strong> {selectedXodim.phone || '+998 ** *** ** **'}</p>
                     <p><strong>Qabul vaqtlari:</strong> Dushanba - Juma (09:00 - 18:00)</p>
                   </div>
                )}
                {activeTab === "Vazifalar" && (
                   <p className="text-slate-600 leading-relaxed text-sm">
                     {selectedXodim.tasks || "Qonun bilan belgilangan me'yorlarda vazifasini bajaradi."}
                   </p>
                )}
                {activeTab === "Murojaat" && (
                   <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                     <p className="text-sm text-slate-600 mb-2">Quyidagi ariza formasi orqali to'g'ridan to'g'ri xodimga murojaat yuborishingiz mumkin.</p>
                     <input type="text" required value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Ismingiz va Familiyangiz" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[var(--color-jizzax-blue)]" />
                     <input type="tel" required value={phone} onChange={e => setPhone(e.target.value)} placeholder="Telefon raqamingiz" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[var(--color-jizzax-blue)]" />
                     <textarea required value={message} onChange={e => setMessage(e.target.value)} placeholder="Murojaat matni..." rows={3} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[var(--color-jizzax-blue)] resize-none"></textarea>
                     <button type="submit" disabled={submitting} className={`w-full py-3 mt-2 rounded-xl font-bold text-sm bg-gradient-to-r hover:brightness-110 text-white shadow-md transition-all ${selectedXodim.color || 'from-slate-600 to-slate-500'} ${submitting ? 'opacity-70' : ''}`}>
                       {submitting ? "Jo'natilmoqda..." : "Murojaatni jo'natish"}
                     </button>
                   </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tadbirkorlik Subyektlari va Muassasalar */}
      <div className="grid lg:grid-cols-2 gap-8">
        <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative">
           <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Tadbirkorlar</h2>
              <button className="text-[var(--color-jizzax-green-dark)] text-sm font-semibold">{mahalla.tadbirkorlar.length} ta obe'kt</button>
           </div>
           
           {mahalla.tadbirkorlar.length > 0 ? (
             <div className="mt-6 space-y-4 max-h-96 overflow-y-auto pr-2">
                {mahalla.tadbirkorlar.map((t: any) => (
                  <div key={t.id} className="flex gap-4 p-4 border border-slate-100 rounded-2xl hover:shadow-md transition-shadow">
                    <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex-shrink-0 flex items-center justify-center text-2xl">
                       🏪
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{t.name}</h4>
                      <p className="text-xs font-medium text-[var(--color-jizzax-blue-dark)] mb-1">{t.category}</p>
                      {t.address && <p className="text-xs text-slate-500">{t.address}</p>}
                    </div>
                  </div>
                ))}
             </div>
           ) : (
             <p className="text-slate-500">Hozirda tadbirkorlik subyektlari kiritilmagan.</p>
           )}
        </section>

        <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
           <h2 className="text-2xl font-bold text-slate-800 mb-6">Tashkilotlar va Muassasalar</h2>
           {mahalla.tashkilotlar.length > 0 ? (
             <div className="flex flex-col gap-4 max-h-96 overflow-y-auto pr-2">
                {mahalla.tashkilotlar.map((t: any) => (
                  <div key={t.id} className="p-5 bg-gradient-to-br from-slate-50 to-white border border-slate-100 rounded-2xl">
                    <h4 className="font-bold text-lg text-slate-800 mb-2">{t.name}</h4>
                    <p className="text-sm text-slate-600 mb-4 h-10 line-clamp-2">{t.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold bg-white text-[var(--color-jizzax-blue)] px-3 py-1 rounded-full border border-blue-100">{t.category}</span>
                    </div>
                  </div>
                ))}
             </div>
           ) : (
             <p className="text-slate-500">Hozirda tashkilotlar kiritilmagan.</p>
           )}
        </section>
      </div>

      {/* Investitsiya Imkoniyatlari */}
      {mahalla.investitsiyalar.length > 0 && (
        <section className="mb-10 mt-16">
          <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="grid md:grid-cols-2">
              <div className="p-10 flex flex-col justify-center text-white relative z-10">
                <h2 className="text-3xl font-bold mb-4">Investitsiya Imkoniyatlari</h2>
                <p className="text-slate-300 leading-relaxed mb-8">
                  Mahallamiz hududidagi bo'sh yerlar va binolarni auksion orqali xarid qiling. Kichik biznes va tadbirkorlik uchun qulay imkoniyatlar.
                </p>
                <div className="flex flex-col gap-3">
                  {mahalla.investitsiyalar.map((inv: any) => (
                    <div key={inv.id} className="bg-white/10 hover:bg-white/20 p-4 rounded-xl transition-colors backdrop-blur-sm">
                      <h4 className="font-bold text-lg">{inv.title}</h4>
                      <p className="text-sm text-slate-300 line-clamp-2 mt-1">{inv.description}</p>
                      <div className="mt-2 text-xs font-semibold text-[var(--color-jizzax-green)]">{inv.type} | {inv.area} m²</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="h-64 md:h-auto w-full bg-slate-800 relative hidden md:block">
                <iframe 
                  src="https://yandex.ru/map-widget/v1/?ll=67.8422%2C40.1158&z=15&l=sat" 
                  width="100%" 
                  height="100%" 
                  frameBorder="0"
                  className="absolute inset-0 grayscale contrast-125 saturate-50 hover:grayscale-0 hover:saturate-100 transition-all duration-700"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
