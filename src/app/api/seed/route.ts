import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Bazadagi barcha avvalgi ma'lumotlarni tozalaymiz (xavfsiz test uchun)
    await prisma.xodim.deleteMany({});
    await prisma.tashkilot.deleteMany({});
    await prisma.tadbirkor.deleteMany({});
    await prisma.investitsiya.deleteMany({});
    await prisma.murojaat.deleteMany({});
    await prisma.mahalla.deleteMany({});

    // 1-Mahalla (Toshloq Mahallasi namuna sifatida)
    const mahalla1 = await prisma.mahalla.create({
      data: {
        name: "Toshloq Mahallasi",
        population: 4520,
        households: 1120,
        history: "\"Toshloq\" mahallasi Jizzax shahrining qadimiy hududlaridan biri bo'lib, o'zining savdo-sotiq an'analari bilan tanilgan. Hozirda 4500 dan ortiq aholi istiqomat qiladi.",
        mapUrl: "https://yandex.com/map-widget/v1/?ll=67.8422%2C40.1158&z=13&l=map",
        xodimlar: {
          create: [
            { role: "Mahalla Raisi", name: "Alisher Ubaydullayev", imageUrl: "/images/yettilik/mahalla_raisi.png", color: "from-blue-600 to-cyan-500", tasks: "Fuqarolar bilan to'g'ridan-to'g'ri muloqot qilish" },
            { role: "Hokim Yordamchisi", name: "Jasur Razzoqov", imageUrl: "/images/yettilik/hokim_yordamchisi.png", color: "from-green-600 to-emerald-500", tasks: "Tadbirkorlik va biznesni rivojlantirish" },
            { role: "Yoshlar Yetakchisi", name: "Bekzod Karimov", imageUrl: "/images/yettilik/yoshlar_yetakchisi.png", color: "from-orange-500 to-yellow-500", tasks: "Yoshlar bandligi va muammolari bilan ishlash" },
            { role: "Xotin-qizlar Faoli", name: "Nargiza To'rayeva", imageUrl: "/images/yettilik/xotin_qizlar.png", color: "from-pink-500 to-rose-400", tasks: "Ayollarni ijtimoiy himoya qilish va kasbga o'qitish" },
            { role: "Profilaktika Inspektori", name: "Sanjar Xoliqov", imageUrl: "/images/yettilik/profilaktika.png", color: "from-indigo-600 to-blue-800", tasks: "Huquqbuzarlikni barvaqt oldini olish" },
            { role: "Soliq Inspektori", name: "Davron Tursunov", imageUrl: "/images/yettilik/soliq.png", color: "from-purple-600 to-fuchsia-500", tasks: "Soliq tushumlari va hisobotlari" },
            { role: "Ijtimoiy Xodim", name: "Dilnoza Ahmedova", imageUrl: "/images/yettilik/ijtimoiy_xodim.png", color: "from-teal-500 to-cyan-400", tasks: "Ehtiyojmand oilalarga moddiy va ma'naviy yordam ko'rsatish" },
          ]
        },
        tashkilotlar: {
          create: [
            { name: "24-sonli Umumiy O'rta Ta'lim Maktabi", category: "Ta'lim", description: "Bolalarni zamonaviy bilimlarga o'rgatuvchi va tarbiya beruvchi ta'lim muassasasi." },
            { name: "3-sonli Oila Poliklinikasi", category: "Tibbiyot", description: "Aholiga birlamchi tibbiy-sanitariya yordamini kafolatli ko'rsatuvchi muassasa." },
          ]
        },
        tadbirkorlar: {
          create: [
            { name: "\"Toshloq Baraka\" Markazi", category: "Oziq-ovqat" },
            { name: "\"Go'zallik Olami\" Saloni", category: "Go'zallik salonlari" },
            { name: "\"Mebel House\" do'koni", category: "Mebel va jihozlar" }
          ]
        },
        investitsiyalar: {
          create: [
            { title: "Sanoat zonasi bo'sh yer uchastkasi", type: "Yer", area: 1500, description: "Kichik biznes rivojlantirish uchun bo'sh joy." },
            { title: "Eski omborxona binosi", type: "Bino", area: 350, description: "Ta'mirtalab bino ijaraga beriladi." }
          ]
        }
      }
    });

    // Dummy loop to generate 33 more basic mahallalar just to populate the home page
    const insertData = [];
    for (let i = 2; i <= 34; i++) {
        insertData.push({
            name: `Mahalla ${i}`,
            population: Math.floor(Math.random() * 5000) + 2000,
            households: Math.floor(Math.random() * 1000) + 500,
        });
    }
    await prisma.mahalla.createMany({
        data: insertData
    });

    return NextResponse.json({ message: "Database seeded successfully!" });
  } catch (error) {
    console.error("Error seeding:", error);
    return NextResponse.json({ error: "Failed to seed database" }, { status: 500 });
  }
}
