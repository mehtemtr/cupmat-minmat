"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation, useLocale } from "@/contexts/LocaleContext";
import { Trophy, Sparkles, ChevronRight, Calculator, Activity, Newspaper, Gamepad2 } from "lucide-react";
import { LanguageDropdown } from "@/components/LanguageDropdown";
import { MinlanCountdown } from "@/components/MinlanCountdown";

function BirthdayCake() {
  const [isBlownOut, setIsBlownOut] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (isBlownOut) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 6000);
      return () => clearTimeout(timer);
    }
  }, [isBlownOut]);

  // Automatic blow out after 5.5 seconds for demo, or click to blow out
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBlownOut(true);
    }, 5500);
    return () => clearTimeout(timer);
  }, []);

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBlownOut(false);
    setShowConfetti(false);
    // Restart automatic blowout
    setTimeout(() => setIsBlownOut(true), 5500);
  };

  return (
    <div 
      onClick={() => setIsBlownOut(true)}
      className="relative w-full aspect-[4/3] sm:aspect-square md:aspect-[5/4] max-w-[380px] rounded-2xl overflow-hidden border border-pink-500/30 shadow-[0_0_30px_rgba(236,72,153,0.25)] bg-[#070b13] flex flex-col items-center justify-center p-4 cursor-pointer select-none group/cake transition-all duration-300 hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.35)]"
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes flicker {
          0% { transform: scale(1) rotate(-1.5deg); filter: drop-shadow(0 0 3px #f59e0b); }
          50% { transform: scale(1.15) rotate(2deg) translateY(-1px); filter: drop-shadow(0 0 6px #f97316); }
          100% { transform: scale(1) rotate(-0.5deg); filter: drop-shadow(0 0 3px #ef4444); }
        }
        .flame {
          animation: flicker 0.6s infinite ease-in-out;
          transform-origin: bottom center;
        }
        @keyframes puff {
          0% { transform: scale(1) translateY(0); opacity: 1; }
          100% { transform: scale(1.8) translateY(-25px); opacity: 0; }
        }
        .smoke {
          animation: puff 0.9s forwards ease-out;
          transform-origin: center;
        }
        @keyframes float-confetti {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(220px) rotate(360deg); opacity: 0; }
        }
        .confetti-piece {
          position: absolute;
          width: 7px;
          height: 7px;
          animation: float-confetti 3.5s infinite linear;
        }
      `}} />

      {/* Confetti overlay */}
      {showConfetti && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
          {[...Array(18)].map((_, i) => {
            const colors = ['bg-pink-500', 'bg-purple-500', 'bg-yellow-400', 'bg-sky-400', 'bg-emerald-400', 'bg-orange-400'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            const style = {
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2.5}s`,
              transform: `rotate(${Math.random() * 360}deg)`,
            };
            return <div key={i} className={`confetti-piece rounded-sm ${randomColor}`} style={style} />;
          })}
        </div>
      )}

      {/* Wind / Blow animation overlay */}
      {!isBlownOut && (
        <div className="absolute top-4 right-4 text-zinc-400/40 text-lg font-bold animate-pulse z-10 pointer-events-none flex items-center gap-1">
          <span>🌬️</span>
          <span className="text-[10px] tracking-widest uppercase font-black">Üfleniyor...</span>
        </div>
      )}

      {/* Main SVG Graphic */}
      <svg viewBox="0 0 200 200" className="w-[85%] h-[85%] z-10">
        {/* Cake Stand */}
        <path d="M 40 160 L 160 160 L 150 170 L 50 170 Z" fill="#1e293b" />
        <rect x="95" y="170" width="10" height="15" fill="#334155" />
        <ellipse cx="100" cy="185" rx="35" ry="5" fill="#1e293b" />

        {/* Cake Tier 1 (Base) */}
        <rect x="50" y="110" width="100" height="50" rx="6" fill="#311042" />
        {/* Cream / Drip on Tier 1 */}
        <path d="M 50 115 Q 60 123 70 115 Q 80 123 90 115 Q 100 123 110 115 Q 120 123 130 115 Q 140 123 150 115 L 150 110 L 50 110 Z" fill="#9d174d" />

        {/* Cake Tier 2 (Top) */}
        <rect x="65" y="70" width="70" height="40" rx="4" fill="#4c1d95" />
        {/* Cream / Drip on Tier 2 */}
        <path d="M 65 74 Q 72 80 79 74 Q 86 80 93 74 Q 100 80 107 74 Q 114 80 121 74 Q 128 80 135 74 L 135 70 L 65 70 Z" fill="#be185d" />

        {/* 12 Candles */}
        {[
          { x: 72, h: 22 }, { x: 77, h: 20 }, { x: 82, h: 24 }, { x: 87, h: 21 },
          { x: 92, h: 23 }, { x: 97, h: 20 }, { x: 102, h: 20 }, { x: 107, h: 23 },
          { x: 112, h: 21 }, { x: 117, h: 24 }, { x: 122, h: 20 }, { x: 127, h: 22 }
        ].map((c, idx) => {
          const candleY = 70 - c.h;
          const candleColor = idx % 3 === 0 ? "#facc15" : idx % 3 === 1 ? "#38bdf8" : "#fb7185";
          return (
            <g key={idx}>
              {/* Candle Body */}
              <rect x={c.x} y={candleY} width="3.2" height={c.h} fill={candleColor} rx="1" />
              {/* Wick */}
              <line x1={c.x + 1.6} y1={candleY} x2={c.x + 1.6} y2={candleY - 3} stroke="#94a3b8" strokeWidth="1" />
              
              {/* Flame or Smoke */}
              {!isBlownOut ? (
                // Flame
                <path 
                  d={`M ${c.x + 1.6} ${candleY - 3} C ${c.x - 1.4} ${candleY - 7} ${c.x + 4.6} ${candleY - 7} ${c.x + 1.6} ${candleY - 12} C ${c.x - 1.4} ${candleY - 7} ${c.x + 4.6} ${candleY - 7} ${c.x + 1.6} ${candleY - 3}`}
                  fill="#f59e0b"
                  className="flame"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                />
              ) : (
                // Smoke trail (appears once when blown out)
                <path
                  d={`M ${c.x + 1.6} ${candleY - 3} Q ${c.x - 2} ${candleY - 8} ${c.x + 2} ${candleY - 13}`}
                  stroke="#64748b"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  fill="none"
                  className="smoke"
                  style={{ animationDelay: `${idx * 0.03}s` }}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Info / Reset Button */}
      <div className="absolute bottom-3 left-0 right-0 text-center z-20">
        {isBlownOut ? (
          <button 
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30 hover:bg-pink-500/40 transition active:scale-95 font-semibold"
          >
            <span>🔄</span>
            <span>Tekrar Üfle</span>
          </button>
        ) : (
          <span className="text-[9px] text-zinc-400/50 uppercase tracking-widest font-black animate-pulse">
            Söndürmek için pastaya tıkla! 👆
          </span>
        )}
      </div>
    </div>
  );
}

const promoDict = {
  tr: {
    title: "Yıldızların Sahne Almasına Az Kaldı! 🌟",
    text: "Kylian Mbappé, Erling Haaland gollerine; Lamine Yamal, Vinicius Junior, Pedri asist ve gollerine az kaldı. statmatik.com'u takip ederek yenilikleri kaçırmazsınız!"
  },
  en: {
    title: "The Stars Are Ready to Take the Stage! 🌟",
    text: "Not long to go for goals from Kylian Mbappé, Erling Haaland; assists and goals from Lamine Yamal, Vinicius Junior, Pedri. Follow statmatik.com and don't miss out on the latest updates!"
  },
  es: {
    title: "¡Las Estrellas Están Listas para el Escenario! 🌟",
    text: "¡Falta poco para los goles de Kylian Mbappé, Erling Haaland; las asistencias y goles de Lamine Yamal, Vinicius Junior, Pedri. Sigue statmatik.com y no te pierdas las novedades!"
  },
  fr: {
    title: "Les Stars s'Apprêtent à Entrer en Scène ! 🌟",
    text: "Plus que quelques instants avant les buts de Kylian Mbappé, Erling Haaland ; les passes décisives et buts de Lamine Yamal, Vinicius Junior, Pedri. Suivez statmatik.com pour ne rien rater des nouveautés !"
  },
  de: {
    title: "Die Stars Sind Bereit für die Bühne! 🌟",
    text: "Es dauert nicht mehr lange bis zu den Toren von Kylian Mbappé, Erling Haaland; den Assists und Toren von Lamine Yamal, Vinicius Junior, Pedri. Folge statmatik.com, um keine Neuigkeiten zu verpassen!"
  },
  pt: {
    title: "As Estrelas Estão Prontas para o Palco! 🌟",
    text: "Falta pouco para os gols de Kylian Mbappé, Erling Haaland; as assistências e gols de Lamine Yamal, Vinicius Junior, Pedri. Siga statmatik.com e não perca as novidades!"
  },
  it: {
    title: "Le Stelle Sono Ponte a Salire sul Palco! 🌟",
    text: "Manca poco ai gol di Kylian Mbappé, Erling Haaland; agli assist e ai gol di Lamine Yamal, Vinicius Junior, Pedri. Segui statmatik.com per non perderti tutte le novità!"
  },
  ko: {
    title: "스타들의 무대가 곧 시작됩니다! 🌟",
    text: "킬리안 음바페, 엘링 홀란드의 득점, 라민 야말, 비니시우스 주니어, 페드리의 어시스트와 득점이 머지않았습니다. statmatik.com을 팔로우하고 새로운 소식을 놓치지 마세요!"
  },
  ar: {
    title: "النجوم مستعدون لاعتلاء المسرح! 🌟",
    text: "لم يتبق الكثير على أهداف كيليان مبابي وإيرلينغ هالاند؛ وتمريرات وأهداف لامين يامال وفينيسيوس جونيور وبيدري. تابع statmatik.com ولا تفوت المستجدات!"
  }
};

const promoTexts = [
  "Senin için Yamal'ın akıl dolu golleri Amerika'da atması...! statmatik.com'u hemen kaydet.",
  "Luis Díaz'ın sol kanattan fırtına gibi içeri kat edip, üç kişiyi birden arkasında bırakarak topu uzak köşeye asması ve stadyumdaki o çılgın gümbürtü...! statmatik.com",
  "Martínez'in uzatmalarda o bitirici vuruşla kupayı getirdiği an yaşanacak o çılgınlığa eşlik etmek istemez misin? statmatik.com",
  "Vinícius Jr. o baş döndüren çalımları atarken ve sambasını yaparken kalbinin ritmini durdurabilecek misin? Bu büyük şovun parçası olmak için statmatik.com",
  "Martínez veya Maignan’ın fizik kurallarına meydan okuyarak o imkansız topları çizgiden çıkardığı an kalbinin durması... Bu devasa kapışmada yerini almak için statmatik.com’a kaydolmakta gecikme!",
  "Kane'in penaltı noktasına doğru ilerlerken stadyumda oluşan o derin sessizlik ve kalecinin gözlerindeki korku... Senin için şutun ağlarla buluşması? statmatik.com",
  "Haaland’ın o durdurulamaz gol makinesine dönüşeceği o büyük anları beklemek ve rakiplerini tek tek dize getirmek...! Geç kalmadan statmatik.com",
  "Valverde'nin orta sahadan söktüğü topla başlattığı o amansız karşı atak ve tribünlerin o an yaşadığı adrenalin patlaması...! Şampiyonluk yarışında o tek koltuğu kapmak için statmatik.com",
  "Kalabalığın arasından uzanan o dev el, doksanı gören topun çizgiyi geçmesine izin vermiyor ve büyük final rotası tamamen yeniden çiziliyor...! Bu şova ortak olmak için statmatik.com",
  "Oh Hyeon-gyu'nun ceza sahasındaki o bitirici vuruşları ağlarla buluşturması...! statmatik.com",
  "Mbappé'nin o durdurulmaz hızlanmasıyla rakip defansı çaresiz bırakışı ve stadyumdaki o uğultunun çığlığa dönüşmesinden önce senin gollll diye bağırman...! statmatik.com",
  "Bellingham’ın orta sahayı tek başına domine edişini yakından hissetmek...! statmatik.com'u takip et.",
  "Genç dâhinin Amerika stadyumlarını ayağa kaldıracak o akıl dolu resitalleri ve jeneriklik golleri senin için atması...! statmatik.com",
  "De Bruyne'in yeşil sahayı bir satranç tahtası gibi görüp attığı o dâhice pasın, turnuvadaki tüm dengeleri senin lehine değiştirmesi...! statmatik.com",
  "Orkun Kökçü’nün Amerika stadyumlarında iğne deliğinden geçireceği o milimetrik asistleri heyecanla beklemek... statmatik.com’a kaydolmakta gecikme!",
  "Davies’in sol kanattaki durdurulamaz fırtınası ve Gvardiol’ün geçit vermez duvarıyla adrenalin patlaması yaşamak... Zirvedeki tek koltuk için statmatik.com’a kaydol!",
  "Ronaldo'nun son saniyede imkansız bir frikikle stadyumu ayağa kaldırışı ve o muazzam \"SIUUU\" haykırışına eşlik edeceksin! statmatik.com",
  "Griezmann’ın zekası, sahanın her yerine basan o dinamizmi ve turnuvanın tüm gidişatını tek bir dokunuşla senin lehine çevirmesi...! statmatik.com'a kaydolmakta gecikme!",
  "Saka o sağ kanattan içeri kat edip uzak köşeye mermiyi bıraktığı an yaşanacak o adrenalin patlaması...! Büyük şölene erkenden dahil olmak için statmatik.com",
  "Ceza sahasında havada asılı kalan Lewandowski, imkansız bir kafa vuruşu ve tüm planları altüst eden o son saniye golü...! Bu devasa şölende geride kalmamak için statmatik.com",
  "Van Dijk’ın o geçit vermez duvar savunmasıyla rakiplerine sahayı dar ettiği o amansız kapışma anı...!  statmatik.com",
  "Vlahovic'in ceza sahası dışından, o imkansız açıdan topu çatala astığı an yaşanacak o büyük patlamaya ortak olmak...! İlk adımı atmak için statmatik.com",
  "Salah’ın savunmaları çaresiz bırakan o baş döndürücü deparları ve resital tadındaki golleri... statmatik.com’a kaydolmakta gecikme!",
  "Musiala'nın dar alanda üç kişiyi birden bakkala gönderdiği o dâhice çalımları senin için atması ve tribünleri yıkması...! Bu muazzam şovun tam ortasında yer almak için statmatik.com",
  "Son’un ceza sahası dışından atacağı o jeneriklik füzeleri stadyumdaki taraftarlarla aynı saniyede, tam kalbinde hissetmek...! statmatik.com'u sıkı izle."
];

const getPromoText = (now: Date): string => {
  // Reference dates in local timezone
  const d1Start = new Date(2026, 5, 5, 0, 0, 0); // June 5, 2026
  const d2Start = new Date(2026, 5, 6, 0, 0, 0); // June 6, 2026
  const d3Start = new Date(2026, 5, 7, 0, 0, 0); // June 7, 2026

  let cumulativeIndex = 0;

  if (now < d2Start) {
    // Phase 1: Today (June 5) - change every hour
    const diffMs = Math.max(0, now.getTime() - d1Start.getTime());
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    cumulativeIndex = hours;
  } else if (now < d3Start) {
    // Phase 2: Tonight after 00:00 (June 6) - change every 45 minutes
    const diffMs = Math.max(0, now.getTime() - d2Start.getTime());
    const minutes = Math.floor(diffMs / (1000 * 60));
    const slots = Math.floor(minutes / 45);
    cumulativeIndex = 24 + slots;
  } else {
    // Phase 3: Tomorrow after 23:59 (June 7 onwards) - change every 30 minutes in a loop
    const diffMs = Math.max(0, now.getTime() - d3Start.getTime());
    const minutes = Math.floor(diffMs / (1000 * 60));
    const slots = Math.floor(minutes / 30);
    cumulativeIndex = 24 + 32 + slots;
  }

  const idx = cumulativeIndex % promoTexts.length;
  return promoTexts[idx];
};

const getPlayStoreBadgeUrl = (lang: string) => {
  const map: Record<string, string> = {
    en: "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png",
    tr: "https://play.google.com/intl/tr_tr/badges/static/images/badges/tr_badge_web_generic.png",
    es: "https://play.google.com/intl/es/badges/static/images/badges/es_badge_web_generic.png",
    fr: "https://play.google.com/intl/fr/badges/static/images/badges/fr_badge_web_generic.png",
    de: "https://play.google.com/intl/de/badges/static/images/badges/de_badge_web_generic.png",
    pt: "https://play.google.com/intl/pt-BR/badges/static/images/badges/pt-br_badge_web_generic.png",
    ar: "https://play.google.com/intl/ar/badges/static/images/badges/ar_badge_web_generic.png",
    ko: "https://play.google.com/intl/ko/badges/static/images/badges/ko_badge_web_generic.png",
    it: "https://play.google.com/intl/it/badges/static/images/badges/it_badge_web_generic.png",
  };
  return map[lang] || map['en'];
};

export default function EntryPage() {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const [activeBanners, setActiveBanners] = useState<string[]>([]);
  const [currentDate, setCurrentDate] = useState<Date | null>(null);
  const [bannerSrc, setBannerSrc] = useState<string>(`/announcements/afis_${locale}.png`);


  useEffect(() => {
    setBannerSrc(`/announcements/afis_${locale}.png`);
  }, [locale]);

  useEffect(() => {
    const checkDate = () => {
      // Check query parameter for easy testing: ?preview=birthday, ?preview=19mayis, ?preview=kurban, ?preview=istanbul, ?preview=statmatik_promo
      const urlParams = new URLSearchParams(window.location.search);
      const preview = urlParams.get("preview");
      if (preview) {
        // Can be comma-separated list of previews, e.g. ?preview=istanbul,kurban
        setActiveBanners(preview.split(","));
        setCurrentDate(new Date());
        return;
      }

      const now = new Date();
      setCurrentDate(now);
      const year = now.getFullYear();
      const month = now.getMonth(); // 4 = May (0-indexed)
      const date = now.getDate();

      const banners: string[] = [];

      // Labor Day (ABD & Kanada): 7 Eylül 2026 07:00 (TR Saati / UTC+3) - 8 Eylül 2026 06:59:59 (TR Saati / UTC+3)
      const nowTime = now.getTime();
      const laborDayStart = new Date("2026-09-07T07:00:00+03:00").getTime();
      const laborDayEnd = new Date("2026-09-08T06:59:59+03:00").getTime();

      if (nowTime >= laborDayStart && nowTime <= laborDayEnd) {
        banners.push("laborday");
      }

      // 29 Ekim Cumhuriyet Bayramı: 28 Ekim 2026 00:00:00 (TR Saati / UTC+3) - 30 Ekim 2026 00:00:00 (TR Saati / UTC+3)
      const cumhuriyetStart = new Date("2026-10-28T00:00:00+03:00").getTime();
      const cumhuriyetEnd = new Date("2026-10-30T00:00:00+03:00").getTime();
      const allSaintsStart = new Date("2026-11-01T00:00:00+03:00").getTime();
      const allSaintsEnd = new Date("2026-11-03T00:00:00+03:00").getTime();
      if (nowTime >= allSaintsStart && nowTime < allSaintsEnd && !banners.includes("allsaints")) {
        banners.push("allsaints");
      }
      if (year === 2026 && month === 10 && (date === 1 || date === 2) && !banners.includes("allsaints")) {
        banners.push("allsaints");
      }

      // 8 Kasım 2026: Önce Azerbaycan Victory Day (Zafer Günü), arkasından Singapur Deepavali / Diwali (Işık Festivali)
      const nov8Start = new Date("2026-11-08T00:00:00+03:00").getTime();
      const nov8End = new Date("2026-11-09T00:00:00+03:00").getTime();
      if ((nowTime >= nov8Start && nowTime < nov8End) || (year === 2026 && month === 10 && date === 8)) {
        if (!banners.includes("azerbaijan_victory")) banners.push("azerbaijan_victory");
        if (!banners.includes("singapore_deepavali")) banners.push("singapore_deepavali");
      }

      // 24-25 Aralık 2026: Noel Arifesi & Noel Kutlaması (Christmas Eve & Christmas • Evrensel Barış, Umut ve Birlik Mesajı)
      // 23 Aralık 2026 18:00:00 (TR Saati / UTC+3) - 26 Aralık 2026 09:00:00 (TR Saati / UTC+3 — 26 Aralık sabahına kadar, dünya saat dilimlerini kapsayacak şekilde)
      const christmas2026Start = new Date("2026-12-23T18:00:00+03:00").getTime();
      const christmas2026End = new Date("2026-12-26T09:00:00+03:00").getTime();
      if (nowTime >= christmas2026Start && nowTime < christmas2026End) {
        if (!banners.includes("christmas_2026")) banners.push("christmas_2026");
      }

      // 17 Aralık 2026 Perşembe: Tunus Devrim ve Gençlik Günü (Tunisia Revolution and Youth Day • عيد الثورة والشباب • Fête de la Révolution et de la Jeunesse)
      // 16 Aralık 2026 20:00:00 (TR Saati / UTC+3) - 17 Aralık 2026 23:59:59 (TR Saati / UTC+3)
      const dec17TunisiaStart = new Date("2026-12-16T20:00:00+03:00").getTime();
      const dec17TunisiaEnd = new Date("2026-12-17T23:59:59+03:00").getTime();
      if (nowTime >= dec17TunisiaStart && nowTime <= dec17TunisiaEnd) {
        if (!banners.includes("tunisia_revolution")) banners.push("tunisia_revolution");
      }

      // 12 Aralık 2026 Cumartesi: Türkmenistan Uluslararası Tarafsızlık Günü & Kenya Jamhuri Day (Cumhuriyet Günü)
      // 11 Aralık 2026 20:00:00 (TR Saati / UTC+3) - 12 Aralık 2026 23:59:59 (TR Saati / UTC+3)
      const dec12NeutralityStart = new Date("2026-12-11T20:00:00+03:00").getTime();
      const dec12NeutralityEnd = new Date("2026-12-12T23:59:59+03:00").getTime();
      if (nowTime >= dec12NeutralityStart && nowTime <= dec12NeutralityEnd) {
        if (!banners.includes("turkmenistan_neutrality")) banners.push("turkmenistan_neutrality");
        if (!banners.includes("kenya_jamhuri")) banners.push("kenya_jamhuri");
      }

      // 3 Aralık 2026 Perşembe: Dünya Engelliler Günü (International Day of Persons with Disabilities • BM / UN Global Awareness Day)
      // 2 Aralık 2026 20:00:00 (TR Saati / UTC+3) - 3 Aralık 2026 23:59:59 (TR Saati / UTC+3)
      const dec3DisabilityStart = new Date("2026-12-02T20:00:00+03:00").getTime();
      const dec3DisabilityEnd = new Date("2026-12-03T23:59:59+03:00").getTime();
      if (nowTime >= dec3DisabilityStart && nowTime <= dec3DisabilityEnd) {
        if (!banners.includes("world_disability_day")) banners.push("world_disability_day");
      }

      // 26 Kasım 2026 Perşembe: Şükran Günü (Thanksgiving Day - ABD, Brezilya, Hollanda/Leiden, Karayipler & Dünya)
      // 25 Kasım 2026 20:00:00 (TR Saati / UTC+3) - 27 Kasım 2026 09:00:00 (TR Saati / UTC+3, ABD saat dilimlerini kapsayacak şekilde)
      const nov26ThanksgivingStart = new Date("2026-11-25T20:00:00+03:00").getTime();
      const nov26ThanksgivingEnd = new Date("2026-11-27T09:00:00+03:00").getTime();
      if ((nowTime >= nov26ThanksgivingStart && nowTime <= nov26ThanksgivingEnd) || (year === 2026 && month === 10 && date === 26)) {
        if (!banners.includes("thanksgiving")) banners.push("thanksgiving");
      }

      // 24 Kasım Öğretmenler Günü: 23 Kasım 2026 20:00:00 (TR Saati / UTC+3) - 24 Kasım 2026 23:59:59 (TR Saati / UTC+3)
      const nov24TeachersStart = new Date("2026-11-23T20:00:00+03:00").getTime();
      const nov24TeachersEnd = new Date("2026-11-24T23:59:59+03:00").getTime();
      if (nowTime >= nov24TeachersStart && nowTime <= nov24TeachersEnd) {
        if (!banners.includes("24kasim_ogretmenler")) banners.push("24kasim_ogretmenler");
      }

      // 18 Kasım 2026: Hırvatistan Anma Günü (Dan sjećanja na žrtve Domovinskog rata i Dan sjećanja na žrtvu Vukovara i Škabrnje / Croatia Remembrance Day) - 1 Gün Boyunca
      const nov18Start = new Date("2026-11-18T00:00:00+03:00").getTime();
      const nov18End = new Date("2026-11-19T00:00:00+03:00").getTime();
      if ((nowTime >= nov18Start && nowTime < nov18End) || (year === 2026 && month === 10 && date === 18)) {
        if (!banners.includes("croatia_remembrance")) banners.push("croatia_remembrance");
      }

      // 17 Kasım 2026: Slovakya Özgürlük ve Demokrasi Günü (Deň boja za slobodu a demokraciu / Freedom and Democracy Day) - 1 Gün Boyunca
      const nov17Start = new Date("2026-11-17T00:00:00+03:00").getTime();
      const nov17End = new Date("2026-11-18T00:00:00+03:00").getTime();
      if ((nowTime >= nov17Start && nowTime < nov17End) || (year === 2026 && month === 10 && date === 17)) {
        if (!banners.includes("slovakia_freedom")) banners.push("slovakia_freedom");
      }

      // 15 Kasım 2026: Fildişi Sahili Ulusal Barış Günü (Journée Nationale de la Paix / Côte d'Ivoire National Peace Day) - 1 Gün Boyunca
      const nov15Start = new Date("2026-11-15T00:00:00+03:00").getTime();
      const nov15End = new Date("2026-11-16T00:00:00+03:00").getTime();
      if ((nowTime >= nov15Start && nowTime < nov15End) || (year === 2026 && month === 10 && date === 15)) {
        if (!banners.includes("ivory_coast_peace")) banners.push("ivory_coast_peace");
      }

      // 11 Kasım 2026: Polonya Ulusal Bağımsızlık Günü (Narodowe Święto Niepodległości / Polish Independence Day)
      const nov11Start = new Date("2026-11-11T00:00:00+03:00").getTime();
      const nov11End = new Date("2026-11-12T03:00:00+03:00").getTime();
      if ((nowTime >= nov11Start && nowTime < nov11End) || (year === 2026 && month === 10 && date === 11)) {
        if (!banners.includes("poland_independence")) banners.push("poland_independence");
      }

      // 10 Kasım 2026: Gazi Mustafa Kemal Atatürk'ü Anma Günü (9 Kasım 18:00'dan 11 Kasım 00:00'a kadar)
      const nov10Start = new Date("2026-11-09T18:00:00+03:00").getTime();
      const nov10End = new Date("2026-11-11T00:00:00+03:00").getTime();
      if ((nowTime >= nov10Start && nowTime < nov10End) || (year === 2026 && month === 10 && (date === 9 || date === 10))) {
        if (!banners.includes("10kasim")) banners.push("10kasim");
      }

      // 9 Kasım 2026: Azerbaycan State Flag Day (Devlet Bayrağı Günü / Dövlət Bayrağı Günü)
      const nov9Start = new Date("2026-11-09T00:00:00+03:00").getTime();
      const nov9End = new Date("2026-11-10T00:00:00+03:00").getTime();
      if ((nowTime >= nov9Start && nowTime < nov9End) || (year === 2026 && month === 10 && date === 9)) {
        if (!banners.includes("azerbaijan_flag")) banners.push("azerbaijan_flag");
      }

      if (nowTime >= cumhuriyetStart && nowTime < cumhuriyetEnd && !banners.includes("29ekim")) {
        banners.push("29ekim");
      }

      // Turkmenistan National Day of Remembrance and Mourning / Hatyra Güni (6-7 Ekim 2026)
      if (year === 2026 && month === 9) { // 9 = October (0-indexed)
        if (date >= 1 && date <= 2) {
          banners.push("chinanationalday");
        }
        if (date === 5) {
          banners.push("teachersday");
        }
        if (date === 6 || date === 7) {
          banners.push("turkmenistanhatyra");
          banners.push("turkmenistan");
        }
        if (date === 15) {
          banners.push("tunisia_evacuation");
        }
        if (date === 20) {
          banners.push("kenya_mashujaa");
        }
        if (date === 28 || date === 29) {
          banners.push("29ekim");
        }
      }

      if (year === 2026 && month === 8) { // 8 = September (0-indexed)
        if (date >= 24 && date <= 27) {
          banners.push("midautumn");
        }
        if (date === 27 || date === 28) {
          banners.push("turkmenistan");
        }
      }

      if (year === 2026 && month === 7) { // 7 = August (0-indexed)
        if (date === 30) {
          banners.push("30agustos");
        }
      }

      if (year === 2026 && month === 4) {
        if (date === 19) {
          banners.push("19mayis");
        }
        if (date === 20) {
          banners.push("birthday");
        }
        if (date === 29) {
          banners.push("istanbul");
        }
        if (date >= 27 && date <= 30) {
          banners.push("kurban");
        }
        if (date === 30 || date === 31) {
          banners.push("psg");
        }
      }


      setActiveBanners(banners);
    };
    checkDate();
    const interval = setInterval(checkDate, 20000);
    return () => clearInterval(interval);
  }, []);

  const [newsHeadlines, setNewsHeadlines] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    fetch(`/api/news?limit=3&lang=${locale}`)
      .then((res) => {
        if (!res || !res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (data && data.articles && data.articles.length > 0) {
          setNewsHeadlines(data.articles.map((a: any) => a.title));
        }
      })
      .catch((err) => console.error("News ticker fetch error:", err));
  }, [locale]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#04080e] selection:bg-emerald-500/30">

      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent" />
      
      {/* Floating Language Toggle */}
      <div className="fixed right-6 top-6 z-50">
        <LanguageDropdown buttonClassName="flex items-center gap-2 rounded-full border border-white/10 bg-[#060b14]/80 px-4 py-2 text-sm font-bold text-zinc-200 backdrop-blur-md transition hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-white" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-4 py-20">

        <header className="mb-16 w-full">
          <div className="mb-8 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-300">
              <Sparkles className="h-4 w-4" />
              {t("hero.mainBadge")}
            </div>
          </div>
          
          <div className="relative flex overflow-x-hidden border-y border-cyan-500/20 bg-cyan-500/[0.03] py-4 shadow-lg shadow-cyan-500/5 select-none">
            <div className="animate-marquee flex whitespace-nowrap gap-8 items-center">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-6 text-sm sm:text-base font-bold text-slate-200">
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-lg text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shrink-0">
                    <Newspaper className="w-3.5 h-3.5" /> NewsGlo Akış
                  </span>
                  {newsHeadlines.length > 0 ? (
                    newsHeadlines.map((headline, idx) => (
                      <React.Fragment key={idx}>
                        <Link href="/haberler" className="hover:text-cyan-400 transition-colors cursor-pointer font-bold text-white">
                          {headline}
                        </Link>
                        <span className="text-cyan-400 font-extrabold text-xs">✦</span>
                      </React.Fragment>
                    ))
                  ) : (
                    <>
                      <span className="text-white font-extrabold">
                        {t("hero.tickerMathematic")}
                      </span>
                      <span className="text-cyan-400 font-extrabold text-xs">✦</span>
                      <span className="text-emerald-400 font-extrabold">
                        {t("hero.tickerCupMat")}
                      </span>
                      <span className="text-cyan-400 font-extrabold text-xs">✦</span>
                      <span className="text-blue-400 font-extrabold">
                        {t("hero.tickerMinMat")}
                      </span>
                      <span className="text-cyan-400 font-extrabold text-xs">✦</span>
                      <span className="text-cyan-300 font-extrabold">
                        {t("hero.tickerNewsGlo")}
                      </span>
                      <span className="text-cyan-400 font-extrabold text-xs">✦</span>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </header>



        {/* Minlan Countdown Section */}

        {/* 24-25 Aralık Noel Arifesi & Noel Kutlaması (Christmas Eve & Christmas • Evrensel Barış, Umut ve Birlik) Banner */}
        {(activeBanners.includes("christmas_2026") || activeBanners.includes("christmas") || activeBanners.includes("noel") || activeBanners.includes("25aralik")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-emerald-500/45 bg-gradient-to-r from-emerald-950/75 via-[#070b14]/95 to-red-950/60 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_55px_rgba(16,185,129,0.22),0_0_45px_rgba(245,158,11,0.18)] transition duration-500 hover:border-amber-400/80">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-emerald-500/30 via-amber-400/25 to-rose-500/30 opacity-25 blur transition duration-500 group-hover:opacity-45" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">

              {/* Celebration Visual */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-amber-400/50 shadow-[0_0_35px_rgba(245,158,11,0.28)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/christmas_2026.jpg"
                    alt="Merry Christmas • Peace, Hope & Unity • Noel Kutlaması 2026"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Universal Multilingual Celebration Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/15 px-3.5 py-1 text-xs font-black text-amber-200 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🎄✨ 24–25 ARALIK • NOEL ARİFESİ & NOEL KUTLAMASI"
                    : locale === "es"
                    ? "🎄✨ 24–25 DE DICIEMBRE • NOCHEBUENA Y NAVIDAD"
                    : locale === "fr"
                    ? "🎄✨ 24–25 DÉCEMBRE • RÉVEILLON ET NOËL"
                    : locale === "de"
                    ? "🎄✨ 24.–25. DEZEMBER • HEILIGABEND & WEIHNACHTEN"
                    : locale === "it"
                    ? "🎄✨ 24–25 DICEMBRE • VIGILIA E NATALE"
                    : locale === "pt"
                    ? "🎄✨ 24–25 DE DEZEMBRO • VÉSPERA E NATAL"
                    : locale === "ko"
                    ? "🎄✨ 12월 24–25일 • 크리스마스 이브 & 크리스마스"
                    : locale === "ar"
                    ? "🎄✨ 24–25 ديسمبر • ليلة وعيد الميلاد المجيد"
                    : "🎄✨ DECEMBER 24–25 • CHRISTMAS EVE & CHRISTMAS"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Barış, Umut ve Dayanışmanın Evrensel Işığıyla:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-emerald-200 to-rose-200">
                        {`Tüm Dünyaya Mutlu Noeller! 🎄✨`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`Con la Luz Universal de la Paz, la Esperanza y la Unión:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-emerald-200 to-rose-200">
                        {`¡Feliz Navidad a Todo el Mundo! 🎄✨`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Sous la Lumière Universelle de la Paix, de l'Espoir et du Partage :`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-emerald-200 to-rose-200">
                        {`Joyeux Noël au Monde Entier ! 🎄✨`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Im Universellen Licht von Frieden, Hoffnung und Zusammenhalt:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-emerald-200 to-rose-200">
                        {`Frohe Weihnachten in Aller Welt! 🎄✨`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Nella Luce Universale di Pace, Speranza e Unione:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-emerald-200 to-rose-200">
                        {`Buon Natale a Tutto il Mondo! 🎄✨`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Com a Luz Universal da Paz, da Esperança e da União:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-emerald-200 to-rose-200">
                        {`Feliz Natal a Todo o Mundo! 🎄✨`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`평화와 희망, 따뜻한 연대의 보편적 빛과 함께:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-emerald-200 to-rose-200">
                        {`전 세계 모든 분들께 메리 크리스마스! 🎄✨`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`بنور السلام والأمل والأخوّة الإنسانية حول العالم:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-emerald-200 to-rose-200">
                        {`أطيب التمنيات بمناسبة عيد الميلاد المجيد! 🎄✨`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`In the Universal Spirit of Peace, Hope & Togetherness:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-emerald-200 to-rose-200">
                        {`Merry Christmas to All Around the World! 🎄✨`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[595px]">
                  {locale === "tr" ? (
                    "Kültürleri ve coğrafyaları aşan sevgi, paylaşım ve barış duygularıyla Noel'i kutlayan tüm dostlarımızın ve kullanıcılarımızın Noel Arifesi ve Noel Günü'nü en içten dileklerimizle kutluyoruz. Sporun, bilginin ve dostluğun birleştirici ruhuyla dünyanın dört bir yanındaki her eve sağlık, huzur, umut ve mutluluk diliyoruz."
                  ) : locale === "es" ? (
                    "Enviamos nuestros más cálidos deseos a todas las personas y comunidades que celebran la Nochebuena y la Navidad en todo el mundo. Más allá de fronteras y culturas, que el espíritu universal de paz, solidaridad, salud y alegría compartida ilumine cada hogar."
                  ) : locale === "fr" ? (
                    "Nous adressons nos vœux les plus chaleureux à toutes celles et ceux qui célèbrent Noël à travers le monde. Au-delà des frontières et des cultures, que l'esprit universel de paix, de bienveillance, d'espoir et de fraternité illumine chaque foyer."
                  ) : locale === "de" ? (
                    "Wir senden allen Menschen, die weltweit Weihnachten feiern, unsere herzlichsten Grüße. Über alle Grenzen und Kulturen hinweg wünschen wir jedem Zuhause Frieden, Gesundheit, Hoffnung, Wärme und gemeinsame Freude."
                  ) : locale === "it" ? (
                    "Rivolgiamo i nostri auguri più sinceri a tutti coloro che celebrano il Natale in ogni parte del mondo. Oltre ogni confine e cultura, che lo spirito universale di pace, solidarietà, speranza e serenità illumini ogni casa."
                  ) : locale === "pt" ? (
                    "Enviamos nossos mais calorosos votos a todos que celebram o Natal pelo mundo. Além de fronteiras e culturas, que o espírito universal de paz, solidariedade, saúde, esperança e alegria compartilhada ilumine cada lar."
                  ) : locale === "ko" ? (
                    "전 세계 곳곳에서 크리스마스를 맞이하는 모든 분들께 따뜻한 축하의 마음을 전합니다. 국경과 문화를 넘어 평화와 나눔, 희망과 건강이 모든 가정에 가득하길 기원합니다."
                  ) : locale === "ar" ? (
                    "نتقدم بأصدق التهاني وأطيب التمنيات لكل من يحتفل بعيد الميلاد المجيد في شتى أنحاء العالم. بعيداً عن كل الحدود، نتمنى أن يعمّ السلام والمحبة والأمل والصحة والخير كل بيت وكل إنسان."
                  ) : (
                    "Sending our warmest wishes to everyone celebrating Christmas Eve and Christmas around the globe. Beyond borders and cultures, may the universal spirit of peace, kindness, hope, and togetherness brighten every home and bring health and joy to all."
                  )}
                </p>

                {/* Universal Peace & Togetherness Quote Block */}
                <div className="relative border-l-2 border-amber-400/85 pl-4 py-2.5 bg-amber-500/10 rounded-r-xl max-w-[595px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-amber-100 leading-snug">
                    {locale === "tr"
                      ? "\"Barış, nezaket ve umut; dünyanın her köşesinde aynı sıcaklıkla anlaşılan evrensel dildir.\""
                      : locale === "es"
                      ? "\"La paz, la bondad y la esperanza son el lenguaje universal que une corazones en cada rincón del mundo.\""
                      : locale === "fr"
                      ? "\"La paix, la bienveillance et l'espoir forment le langage universel qui unit les cœurs aux quatre coins du monde.\""
                      : locale === "de"
                      ? "\"Frieden, Güte und Hoffnung sind die universelle Sprache, die Menschen in aller Welt miteinander verbindet.\""
                      : locale === "it"
                      ? "\"La pace, la gentilezza e la speranza sono il linguaggio universale che unisce i cuori in ogni angolo del mondo.\""
                      : locale === "pt"
                      ? "\"A paz, a bondade e a esperança são a linguagem universal que une corações em todos os cantos do mundo.\""
                      : locale === "ko"
                      ? "\"평화와 따뜻함, 그리고 희망은 세상 모든 곳에서 통하는 보편의 언어입니다.\""
                      : locale === "ar"
                      ? "\"السلام واللطف والأمل هي اللغة الإنسانية العالمية التي تجمع القلوب في كل أنحاء العالم.\""
                      : "\"Peace, kindness, and hope are the universal language that brings hearts together in every corner of the world.\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-300 uppercase mt-2">
                    {"— MERRY CHRISTMAS • PEACE, HOPE & UNITY • 24–25 DEC 2026 • STATMATİK"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 17 Aralık Tunus Devrim ve Gençlik Günü (Tunisia Revolution and Youth Day • عيد الثورة والشباب) Banner */}
        {(activeBanners.includes("tunisia_revolution") || activeBanners.includes("tunisia_youth") || activeBanners.includes("17aralik") || activeBanners.includes("tunus_devrim")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-rose-500/50 bg-gradient-to-r from-red-950/70 via-[#070b14]/95 to-amber-950/45 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_55px_rgba(225,29,72,0.28)] transition duration-500 hover:border-rose-400/85">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-red-500/35 via-rose-400/25 to-amber-400/30 opacity-25 blur transition duration-500 group-hover:opacity-45" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">

              {/* Celebration Visual */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-rose-400/50 shadow-[0_0_35px_rgba(225,29,72,0.32)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/tunisia_revolution_day_2026.jpg"
                    alt="17 Aralık Tunus Devrim ve Gençlik Günü • Tunisia Revolution and Youth Day • عيد الثورة والشباب"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Celebration Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-rose-400/50 bg-rose-500/15 px-3.5 py-1 text-xs font-black text-rose-200 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🇹🇳✨ 17 ARALIK • TUNUS DEVRİM VE GENÇLİK GÜNÜ"
                    : locale === "es"
                    ? "🇹🇳✨ 17 DE DICIEMBRE • DÍA DE LA REVOLUCIÓN Y LA JUVENTUD EN TÚNEZ"
                    : locale === "fr"
                    ? "🇹🇳✨ 17 DÉCEMBRE • FÊTE DE LA RÉVOLUTION ET DE LA JEUNESSE EN TUNISIE"
                    : locale === "de"
                    ? "🇹🇳✨ 17. DEZEMBER • TAG DER REVOLUTION UND JUGEND IN TUNESIEN"
                    : locale === "it"
                    ? "🇹🇳✨ 17 DICEMBRE • GIORNATA DELLA RIVOLUZIONE E DELLA GIOVENTÙ IN TUNISIA"
                    : locale === "pt"
                    ? "🇹🇳✨ 17 DE DEZEMBRO • DIA DA REVOLUÇÃO E DA JUVENTUDE NA TUNÍSIA"
                    : locale === "ko"
                    ? "🇹🇳✨ 12월 17일 • 튀니지 혁명과 청년의 날"
                    : locale === "ar"
                    ? "🇹🇳✨ 17 ديسمبر • عيد الثورة والشباب في تونس"
                    : "🇹🇳✨ DECEMBER 17 • TUNISIA REVOLUTION AND YOUTH DAY"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Özgürlük, Onur ve Gençliğin Dinamizmiyle:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-300">
                        {`17 Aralık Tunus Devrim ve Gençlik Günü Kutlu Olsun! 🇹🇳🎉`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`Con Espíritu de Libertad, Dignidad y Juventud:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-300">
                        {`¡Feliz Día de la Revolución y la Juventud, Túnez! 🇹🇳🎉`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Dans l'Esprit de Liberté, de Dignité et de Jeunesse :`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-300">
                        {`Joyeuse Fête de la Révolution et de la Jeunesse, Tunisie ! 🇹🇳🎉`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Im Zeichen von Freiheit, Würde und Jugend:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-300">
                        {`Frohen Tag der Revolution und Jugend, Tunesien! 🇹🇳🎉`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Nel Segno della Libertà, della Dignità e dei Giovani:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-300">
                        {`Buona Giornata della Rivoluzione e della Gioventù, Tunisia! 🇹🇳🎉`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Com Espírito de Liberdade, Dignidade e Juventude:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-300">
                        {`Feliz Dia da Revolução e da Juventude, Tunísia! 🇹🇳🎉`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`자유와 존엄, 청년의 열정으로 빛나는 내일:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-300">
                        {`12월 17일 튀니지 혁명과 청년의 날을 축하합니다! 🇹🇳🎉`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`بروح الحرية والكرامة وطموح الشباب:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-300">
                        {`17 ديسمبر: كل عام وتونس وشبابها بخير في عيد الثورة والشباب! 🇹🇳🎉`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Honoring Freedom, Dignity & the Energy of Youth:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-300">
                        {`Happy Revolution and Youth Day, Tunisia! 🇹🇳🎉`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[595px]">
                  {locale === "tr" ? (
                    "Dost ve kardeş Tunus halkının 17 Aralık Devrim ve Gençlik Günü'nü en içten dileklerimizle kutluyoruz. Spor, bilim, kültür ve gençliğin enerjisiyle geleceğe yürüyen Tunus'a barış, birlik, umut ve refah dolu yarınlar diliyoruz."
                  ) : locale === "es" ? (
                    "Enviamos nuestras más cálidas felicitaciones al pueblo tunecino en el Día de la Revolución y la Juventud (17 de diciembre). Deseamos a Túnez y a su vibrante juventud un futuro lleno de paz, unidad, esperanza y éxito."
                  ) : locale === "fr" ? (
                    "Nous adressons nos vœux les plus chaleureux au peuple tunisien à l'occasion de la Fête de la Révolution et de la Jeunesse du 17 décembre. Nous souhaitons à la Tunisie et à sa jeunesse dynamique paix, unité, espoir et prospérité."
                  ) : locale === "de" ? (
                    "Wir gratulieren dem tunesischen Volk herzlich zum Tag der Revolution und Jugend am 17. Dezember. Tunesien und seiner engagierten Jugend wünschen wir Frieden, Zusammenhalt, Hoffnung und eine erfolgreiche Zukunft."
                  ) : locale === "it" ? (
                    "Rivolgiamo i nostri più sentiti auguri al popolo tunisino per la Giornata della Rivoluzione e della Gioventù del 17 dicembre. Auguriamo alla Tunisia e ai suoi giovani un futuro ricco di pace, unità, speranza e prosperità."
                  ) : locale === "pt" ? (
                    "Enviamos nossos mais sinceros parabéns ao povo tunisiano pelo Dia da Revolução e da Juventude em 17 de dezembro. Desejamos à Tunísia e à sua juventude um futuro de paz, união, esperança e prosperidade."
                  ) : locale === "ko" ? (
                    "12월 17일 튀니지 혁명과 청년의 날을 진심으로 축하합니다. 스포츠와 문화, 청년의 패기로 미래를 향해 나아가는 튀니지 국민 여러분께 평화와 희망, 번영이 가득하길 기원합니다."
                  ) : locale === "ar" ? (
                    "نتقدم بأصدق التهاني للشعب التونسي الشقيق بمناسبة عيد الثورة والشباب في 17 ديسمبر، متمنين لتونس وشبابها المبدع في الرياضة والعلم والثقافة مستقبلاً زاهراً بالسلام والأمل والازدهار."
                  ) : (
                    "Warmest wishes to the people of Tunisia on December 17 Revolution and Youth Day! Wishing Tunisia and its inspiring youth — shining across sports, culture, and innovation — a future filled with peace, unity, hope, and prosperity."
                  )}
                </p>

                {/* Tunisian Poetic Quote Block (Aboul-Qacem Echebbi) */}
                <div className="relative border-l-2 border-rose-400/85 pl-4 py-2.5 bg-rose-500/10 rounded-r-xl max-w-[595px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-rose-100 leading-snug">
                    {locale === "tr"
                      ? "\"Halk bir gün yaşamayı ve özgürlüğü isterse, kader ona mutlaka karşılık verir. — عيد الثورة والشباب مبارك لتونس!\""
                      : locale === "es"
                      ? "\"Si el pueblo un día anhela la vida, el destino habrá de responder. — ¡Feliz 17 de diciembre a Túnez!\""
                      : locale === "fr"
                      ? "\"Si le peuple un jour aspire à vivre, le destin se doit de répondre. — Bonne fête du 17 décembre à la Tunisie !\""
                      : locale === "de"
                      ? "\"Wenn das Volk eines Tages das Leben will, muss das Schicksal antworten. — Herzlichen Glückwunsch zum 17. Dezember, Tunesien!\""
                      : locale === "it"
                      ? "\"Se il popolo un giorno desidera la vita, il destino dovrà rispondere. — Buon 17 dicembre alla Tunisia!\""
                      : locale === "pt"
                      ? "\"Se o povo um dia desejar a vida, o destino certamente responderá. — Feliz 17 de dezembro à Tunísia!\""
                      : locale === "ko"
                      ? "\"국민이 어느 날 삶을 갈망한다면, 운명은 반드시 응답하리라. — 튀니지 12월 17일 혁명과 청년의 날을 축하합니다!\""
                      : locale === "ar"
                      ? "\"إذا الشعب يوماً أراد الحياة، فلا بد أن يستجيب القدر. — عيد ثورة وشباب سعيد لتونس الخضراء!\""
                      : "\"If the people one day will to live, then destiny must surely respond. — Wishing Tunisia a joyful Revolution and Youth Day!\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-300 uppercase mt-2">
                    {"— ABOUL-QACEM ECHEBBI • 17 ARALIK • عيد الثورة والشباب • TUNISIA • STATMATİK"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 12 Aralık Türkmenistan Uluslararası Tarafsızlık Günü (International Day of Neutrality • Halkara Bitaraplyk Güni) Banner */}
        {(activeBanners.includes("turkmenistan_neutrality") || activeBanners.includes("neutrality_day") || activeBanners.includes("tarafsizlik") || activeBanners.includes("bitaraplyk") || activeBanners.includes("12aralik")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-emerald-500/50 bg-gradient-to-r from-emerald-950/70 via-[#070b14]/95 to-amber-950/50 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_55px_rgba(16,185,129,0.28)] transition duration-500 hover:border-emerald-400/85">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-emerald-500/35 via-amber-400/25 to-teal-500/35 opacity-25 blur transition duration-500 group-hover:opacity-45" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">

              {/* Celebration Visual */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-emerald-400/50 shadow-[0_0_35px_rgba(16,185,129,0.32)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/turkmenistan_neutrality_day_2026.jpg"
                    alt="12 Aralık Türkmenistan Uluslararası Tarafsızlık Günü • International Day of Neutrality • Halkara Bitaraplyk Güni"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Celebration Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-3.5 py-1 text-xs font-black text-emerald-200 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🇹🇲🕊️ 12 ARALIK • TÜRKMENİSTAN & ULUSLARARASI TARAFSIZLIK GÜNÜ"
                    : locale === "es"
                    ? "🇹🇲🕊️ 12 DE DICIEMBRE • TURKMENISTÁN Y DÍA INTERNACIONAL DE LA NEUTRALIDAD"
                    : locale === "fr"
                    ? "🇹🇲🕊️ 12 DÉCEMBRE • TURKMÉNISTAN & JOURNÉE INTERNATIONALE DE LA NEUTRALITÉ"
                    : locale === "de"
                    ? "🇹🇲🕊️ 12. DEZEMBER • TURKMENISTAN & INTERNATIONALER TAG DER NEUTRALITÄT"
                    : locale === "it"
                    ? "🇹🇲🕊️ 12 DICEMBRE • TURKMENISTAN & GIORNATA INTERNAZIONALE DELLA NEUTRALITÀ"
                    : locale === "pt"
                    ? "🇹🇲🕊️ 12 DE DEZEMBRO • TURCOMENISTÃO & DIA INTERNACIONAL DA NEUTRALIDADE"
                    : locale === "ko"
                    ? "🇹🇲🕊️ 12월 12일 • 투르크메니스탄 영세중립 & 국제 중립의 날"
                    : locale === "ar"
                    ? "🇹🇲🕊️ 12 ديسمبر • تركمانستان واليوم الدولي للحياد • السلام والدبلوماسية"
                    : "🇹🇲🕊️ DECEMBER 12 • TURKMENISTAN & INTERNATIONAL DAY OF NEUTRALITY"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Barış, Diplomasi ve Kardeşlik Yolunda:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                        {`12 Aralık Türkmenistan & Uluslararası Tarafsızlık Günü Kutlu Olsun! 🇹🇲🕊️`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`Por la Paz, la Diplomacia y la Hermandad Global:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                        {`¡Feliz Día Internacional de la Neutralidad y de Turkmenistán! 🇹🇲🕊️`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Sous le Signe de la Paix, de la Diplomatie et de la Fraternité :`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                        {`Joyeuse Journée Internationale de la Neutralité au Turkménistan ! 🇹🇲🕊️`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Im Zeichen von Frieden, Diplomatie und Völkerverständigung:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                        {`Frohen Internationalen Tag der Neutralität & Grüße an Turkmenistan! 🇹🇲🕊️`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Nel Segno della Pace, della Diplomazia e della Fratellanza:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                        {`Buona Giornata Internazionale della Neutralità al Turkmenistan! 🇹🇲🕊️`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Pela Paz, Diplomacia e Fraternidade entre os Povos:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                        {`Feliz Dia Internacional da Neutralidade ao Turcomenistão! 🇹🇲🕊️`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`평화와 외교, 인류 화합의 길 위에서:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                        {`12월 12일 투르크메니스탄 & 국제 중립의 날을 축하합니다! 🇹🇲🕊️`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`على درب السلام والدبلوماسية والأخوّة بين الشعوب:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                        {`12 ديسمبر: كل عام وتركمانستان والعالم بخير في اليوم الدولي للحياد! 🇹🇲🕊️`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Celebrating Peace, Diplomacy & Global Harmony:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                        {`Happy International Day of Neutrality, Brotherly Turkmenistan! 🇹🇲🕊️`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[595px]">
                  {locale === "tr" ? (
                    "12 Aralık 1995'te Birleşmiş Milletler Genel Kurulu tarafından oybirliğiyle tescillenen kardeş Türkmenistan'ın Daimî Tarafsızlık Statüsünün 31. yıl dönümünü ve BM Uluslararası Tarafsızlık Günü'nü en içten dileklerimizle kutluyoruz. Barış, yapıcı diyalog, dostluk ve sporun birleştirici ruhuyla Türkmenistan halkına ve tüm dünyaya huzur ve refah diliyoruz."
                  ) : locale === "es" ? (
                    "Celebramos con gran afecto el 31.º aniversario de la Neutralidad Permanente de Turkmenistán, reconocida por unanimidad por la Asamblea General de la ONU el 12 de diciembre de 1995, junto con el Día Internacional de la Neutralidad. Deseamos al pueblo hermano de Turkmenistán y al mundo paz duradera, diálogo y prosperidad."
                  ) : locale === "fr" ? (
                    "Nous célébrons chaleureusement le 31e anniversaire de la Neutralité permanente du Turkménistan, reconnue à l'unanimité par l'Assemblée générale des Nations Unies le 12 décembre 1995, ainsi que la Journée internationale de la neutralité. Nous souhaitons au peuple frère turkmène et au monde entier paix, harmonie et prospérité."
                  ) : locale === "de" ? (
                    "Wir gratulieren herzlich zum 31. Jahrestag der ständigen Neutralität Turkmenistans, die am 12. Dezember 1995 einstimmig von der UN-Generalversammlung anerkannt wurde, sowie zum Internationalen Tag der Neutralität. Dem befreundeten turkmenischen Volk und der Welt wünschen wir dauerhaften Frieden, Dialog und Wohlstand."
                  ) : locale === "it" ? (
                    "Celebriamo con sincero affetto il 31° anniversario della Neutralità Permanente del Turkmenistan, riconosciuta all'unanimità dall'Assemblea Generale dell'ONU il 12 dicembre 1995, e la Giornata Internazionale della Neutralità. Auguriamo al fraterno popolo turkmeno e al mondo pace duratura, dialogo e prosperità."
                  ) : locale === "pt" ? (
                    "Celebramos com carinho o 31.º aniversário da Neutralidade Permanente do Turcomenistão, reconhecida por unanimidade pela Assembleia Geral da ONU em 12 de dezembro de 1995, e o Dia Internacional da Neutralidade. Desejamos ao povo irmão do Turcomenistão e a todo o mundo paz, diálogo e prosperidade."
                  ) : locale === "ko" ? (
                    "1995년 12월 12일 유엔(UN) 총회의 만장일치 결의로 공식 인정된 투르크메니스탄 영세중립 지위 31주년과 국제 중립의 날을 진심으로 축하합니다. 평화와 우호, 외교적 대화, 그리고 스포츠가 전하는 화합의 정신 속에서 투르크메니스탄 국민과 전 세계에 평안과 번영이 함께하길 기원합니다."
                  ) : locale === "ar" ? (
                    "نهنئ الشعب التركماني الشقيق والعالم أجمع بالذكرى الحادية والثلاثين لإقرار الحياد الدائم لتركمانستان بإجماع الجمعية العامة للأمم المتحدة في 12 ديسمبر 1995، وبمناسبة اليوم الدولي للحياد، متمنين دوام السلام والوئام والازدهار."
                  ) : (
                    "Warmest congratulations on the 31st anniversary of brotherly Turkmenistan's Permanent Neutrality — unanimously recognized by the UN General Assembly on December 12, 1995 — and the UN International Day of Neutrality. Wishing the people of Turkmenistan and nations worldwide enduring peace, constructive diplomacy, unity, and prosperity."
                  )}
                </p>

                {/* Neutrality & Peace Quote Block */}
                <div className="relative border-l-2 border-emerald-400/85 pl-4 py-2.5 bg-emerald-500/10 rounded-r-xl max-w-[595px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-emerald-200 leading-snug">
                    {locale === "tr"
                      ? "\"Halkara Bitaraplyk güni gutly bolsun! Barışın, diyaloğun ve zeytin dallarının simgelediği daimî tarafsızlık ruhu tüm insanlığa ilham olmaya devam etsin.\""
                      : locale === "es"
                      ? "\"¡Halkara Bitaraplyk güni gutly bolsun! Que el espíritu de neutralidad permanente, simbolizado por la paz y las ramas de olivo, siga inspirando diálogo y armonía en todo el mundo.\""
                      : locale === "fr"
                      ? "\"Halkara Bitaraplyk güni gutly bolsun ! Que l'esprit de neutralité permanente, symbole de paix et de dialogue, continue d'inspirer l'harmonie entre les nations.\""
                      : locale === "de"
                      ? "\"Halkara Bitaraplyk güni gutly bolsun! Möge der Geist der ständigen Neutralität als Zeichen für Frieden, Dialog und Völkerfreundschaft weltweit weiterstrahlen.\""
                      : locale === "it"
                      ? "\"Halkara Bitaraplyk güni gutly bolsun! Che lo spirito della neutralità permanente, simbolo di pace e dialogo, continui a ispirare armonia tra le nazioni.\""
                      : locale === "pt"
                      ? "\"Halkara Bitaraplyk güni gutly bolsun! Que o espírito da neutralidade permanente, símbolo de paz e diálogo, continue inspirando harmonia entre as nações.\""
                      : locale === "ko"
                      ? "\"Halkara Bitaraplyk güni gutly bolsun! 평화와 올리브 가지로 상징되는 영세중립의 정신이 전 세계에 대화와 화합의 영감을 전하길 바랍니다.\""
                      : locale === "ar"
                      ? "\"Halkara Bitaraplyk güni gutly bolsun! لتبقَ روح الحياد الدائم رمزاً للسلام والحوار والتفاهم، ومصدر إلهام للأمم والشعوب كافة.\""
                      : "\"Halkara Bitaraplyk güni gutly bolsun! May the spirit of permanent neutrality, symbolized by peace and olive branches, continue to inspire dialogue, trust, and friendship across the world.\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-300 uppercase mt-2">
                    {"— 12 ARALIK • HALKARA BITARAPLYK GÜNI • INTERNATIONAL DAY OF NEUTRALITY • TURKMENISTAN • STATMATİK"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 12 Aralık Kenya Jamhuri Day (Cumhuriyet ve Bağımsızlık Günü • Siku ya Jamhuri) Banner */}
        {(activeBanners.includes("kenya_jamhuri") || activeBanners.includes("jamhuri") || activeBanners.includes("jamhuri_day")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-red-500/45 bg-gradient-to-r from-red-950/65 via-[#070b14]/95 to-emerald-950/60 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_55px_rgba(220,38,38,0.25)] transition duration-500 hover:border-red-400/80">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-red-500/35 via-amber-400/20 to-emerald-500/35 opacity-25 blur transition duration-500 group-hover:opacity-45" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">

              {/* Celebration Visual */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-red-400/45 shadow-[0_0_35px_rgba(220,38,38,0.28)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/kenya_jamhuri_day_2026.jpg"
                    alt="12 Aralık Kenya Jamhuri Günü (Cumhuriyet Günü) • Kenya Jamhuri Day • Siku ya Jamhuri"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Celebration Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-red-400/50 bg-red-500/15 px-3.5 py-1 text-xs font-black text-red-200 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🇰🇪✨ 12 ARALIK • KENYA JAMHURİ GÜNÜ (CUMHURİYET GÜNÜ)"
                    : locale === "es"
                    ? "🇰🇪✨ 12 DE DICIEMBRE • DÍA DE JAMHURI EN KENIA (DÍA DE LA REPÚBLICA)"
                    : locale === "fr"
                    ? "🇰🇪✨ 12 DÉCEMBRE • JOURNÉE DE JAMHURI AU KENYA (FÊTE DE LA RÉPUBLIQUE)"
                    : locale === "de"
                    ? "🇰🇪✨ 12. DEZEMBER • JAMHURI DAY IN KENIA (TAG DER REPUBLIK)"
                    : locale === "it"
                    ? "🇰🇪✨ 12 DICEMBRE • JAMHURI DAY IN KENYA (FESTA DELLA REPUBBLICA)"
                    : locale === "pt"
                    ? "🇰🇪✨ 12 DE DEZEMBRO • DIA DE JAMHURI NO QUÊNIA (DIA DA REPÚBLICA)"
                    : locale === "ko"
                    ? "🇰🇪✨ 12월 12일 • 케냐 잠후리 데이 (공화국의 날)"
                    : locale === "ar"
                    ? "🇰🇪✨ 12 ديسمبر • يوم جامهوري في كينيا (يوم الجمهورية)"
                    : "🇰🇪✨ DECEMBER 12 • KENYA JAMHURI DAY (REPUBLIC DAY)"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Özgürlük, Birlik ve Cumhuriyet Gururu:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-amber-200 to-emerald-300">
                        {`12 Aralık Kenya Jamhuri Günü (Cumhuriyet Günü) Kutlu Olsun! 🇰🇪🎉`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`Libertad, Unidad y Orgullo Republicano:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-amber-200 to-emerald-300">
                        {`¡Feliz Día de Jamhuri, Kenia! 🇰🇪🎉`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Liberté, Unité et Fierté Républicaine :`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-amber-200 to-emerald-300">
                        {`Joyeuse Fête de Jamhuri au Kenya ! 🇰🇪🎉`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Freiheit, Einheit und Stolz der Republik:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-amber-200 to-emerald-300">
                        {`Frohen Jamhuri Day, Kenia! 🇰🇪🎉`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Libertà, Unità e Orgoglio Repubblicano:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-amber-200 to-emerald-300">
                        {`Buon Jamhuri Day al Kenya! 🇰🇪🎉`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Liberdade, União e Orgulho Republicano:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-amber-200 to-emerald-300">
                        {`Feliz Dia de Jamhuri, Quênia! 🇰🇪🎉`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`자유와 단결, 공화국의 자긍심:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-amber-200 to-emerald-300">
                        {`12월 12일 케냐 잠후리 데이를 축하합니다! 🇰🇪🎉`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`الحرية والوحدة وفخر الجمهورية:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-amber-200 to-emerald-300">
                        {`12 ديسمبر: كل عام وكينيا بخير في يوم جامهوري! 🇰🇪🎉`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Freedom, Unity & Pride of the Republic:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-amber-200 to-emerald-300">
                        {`Happy Jamhuri Day, Kenya! 🇰🇪🎉`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[595px]">
                  {locale === "tr" ? (
                    "Kenya'nın 12 Aralık 1963'te bağımsızlığını kazanması ve 12 Aralık 1964'te Cumhuriyet ilan edişinin yıl dönümü olan Jamhuri Günü'nü en içten dileklerimizle kutluyoruz. Atletizmden futbola dünya sporuna ilham veren dost Kenya halkına barış, birlik ve refah dolu bir gelecek diliyoruz."
                  ) : locale === "es" ? (
                    "Celebramos con gran entusiasmo el Día de Jamhuri, conmemorando la independencia de Kenia el 12 de diciembre de 1963 y su proclamación como República el 12 de diciembre de 1964. Deseamos al gran pueblo keniano paz, unidad y prosperidad duradera."
                  ) : locale === "fr" ? (
                    "Nous célébrons chaleureusement le Jamhuri Day, marquant l'indépendance du Kenya le 12 décembre 1963 et la proclamation de la République le 12 décembre 1964. Nous souhaitons au peuple kenyan paix, unité et prospérité."
                  ) : locale === "de" ? (
                    "Wir gratulieren herzlich zum Jamhuri Day, dem Jahrestag der Unabhängigkeit Kenias am 12. Dezember 1963 und der Ausrufung der Republik am 12. Dezember 1964. Dem kenianischen Volk wünschen wir Frieden, Zusammenhalt und Wohlstand."
                  ) : locale === "it" ? (
                    "Celebriamo con gioia il Jamhuri Day, che commemora l'indipendenza del Kenya il 12 dicembre 1963 e la nascita della Repubblica il 12 dicembre 1964. Auguriamo al popolo keniota pace, unità e prosperità."
                  ) : locale === "pt" ? (
                    "Celebramos com alegria o Dia de Jamhuri, marcando a independência do Quênia em 12 de dezembro de 1963 e sua proclamação como República em 12 de dezembro de 1964. Desejamos ao povo queniano paz, união e prosperidade."
                  ) : locale === "ko" ? (
                    "1963년 12월 12일 독립과 1964년 12월 12일 공화국 수립을 기념하는 케냐 잠후리 데이를 진심으로 축하합니다. 세계 스포츠에 큰 영감을 주는 케냐 국민 여러분께 평화와 화합, 번영이 가득하길 기원합니다."
                  ) : locale === "ar" ? (
                    "نهنئ شعب كينيا الصديق بمناسبة يوم جامهوري الذي يخلّد استقلال كينيا في 12 ديسمبر 1963 وإعلان الجمهورية في 12 ديسمبر 1964، متمنين لهم دوام السلام والوحدة والازدهار."
                  ) : (
                    "Warmest wishes to Kenya on Jamhuri Day, celebrating both Independence on December 12, 1963 and the birth of the Republic on December 12, 1964. Wishing the inspiring people of Kenya enduring peace, unity, sporting excellence, and prosperity."
                  )}
                </p>

                {/* Harambee & Jamhuri Quote Block */}
                <div className="relative border-l-2 border-red-400/85 pl-4 py-2.5 bg-red-500/10 rounded-r-xl max-w-[595px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-red-100 leading-snug">
                    {locale === "tr"
                      ? "\"Heri ya Siku ya Jamhuri! Harambee — hep birlikte el ele vererek barış, özgürlük ve başarı dolu yarınlara!\""
                      : locale === "es"
                      ? "\"¡Heri ya Siku ya Jamhuri! Harambee — unidos avanzando hacia un futuro de libertad, paz y prosperidad.\""
                      : locale === "fr"
                      ? "\"Heri ya Siku ya Jamhuri ! Harambee — avancer ensemble vers un avenir de liberté, de paix et de succès.\""
                      : locale === "de"
                      ? "\"Heri ya Siku ya Jamhuri! Harambee — gemeinsam Hand in Hand in eine Zukunft voller Freiheit, Frieden und Erfolg.\""
                      : locale === "it"
                      ? "\"Heri ya Siku ya Jamhuri! Harambee — uniti insieme verso un futuro di libertà, pace e progresso.\""
                      : locale === "pt"
                      ? "\"Heri ya Siku ya Jamhuri! Harambee — juntos rumo a um futuro de liberdade, paz e prosperidade.\""
                      : locale === "ko"
                      ? "\"Heri ya Siku ya Jamhuri! 하람베(Harambee) — 모두 함께 힘을 모아 자유와 평화, 번영의 내일로!\""
                      : locale === "ar"
                      ? "\"Heri ya Siku ya Jamhuri! هارامبي — معاً يداً بيد نحو مستقبل يسوده السلام والحرية والازدهار.\""
                      : "\"Heri ya Siku ya Jamhuri! Harambee — pulling together in unity toward a bright future of freedom, peace, and shared triumph.\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-emerald-300 uppercase mt-2">
                    {"— 12 ARALIK • SIKU YA JAMHURI • KENYA REPUBLIC DAY • HARAMBEE • STATMATİK"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3 Aralık Dünya Engelliler Günü (International Day of Persons with Disabilities • BM / UN Farkındalık Günü) Banner */}
        {(activeBanners.includes("world_disability_day") || activeBanners.includes("engelliler_gunu") || activeBanners.includes("engelliler") || activeBanners.includes("3aralik") || activeBanners.includes("disability_day")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-violet-500/50 bg-gradient-to-r from-violet-950/65 via-[#070b14]/95 to-cyan-950/55 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_55px_rgba(139,92,246,0.28)] transition duration-500 hover:border-purple-400/85">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-violet-500/35 via-purple-400/25 to-cyan-500/35 opacity-25 blur transition duration-500 group-hover:opacity-45" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">

              {/* Awareness Visual */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-violet-400/50 shadow-[0_0_35px_rgba(139,92,246,0.32)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/world_disability_day_2026.jpg"
                    alt="3 Aralık Dünya Engelliler Günü • International Day of Persons with Disabilities"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-violet-400/50 bg-violet-500/15 px-3.5 py-1 text-xs font-black text-violet-200 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "💜♿ 3 ARALIK DÜNYA ENGELLİLER GÜNÜ • FARKINDALIK, EŞİTLİK & DAYANIŞMA"
                    : locale === "es"
                    ? "💜♿ 3 DE DICIEMBRE • DÍA INTERNACIONAL DE LAS PERSONAS CON DISCAPACIDAD"
                    : locale === "fr"
                    ? "💜♿ 3 DÉCEMBRE • JOURNÉE INTERNATIONALE DES PERSONNES HANDICAPÉES"
                    : locale === "de"
                    ? "💜♿ 3. DEZEMBER • INTERNATIONALER TAG DER MENSCHEN MIT BEHINDERUNG"
                    : locale === "it"
                    ? "💜♿ 3 DICEMBRE • GIORNATA INTERNAZIONALE DELLE PERSONE CON DISABILITÀ"
                    : locale === "pt"
                    ? "💜♿ 3 DE DEZEMBRO • DIA INTERNACIONAL DAS PESSOAS COM DEFICIÊNCIA"
                    : locale === "ko"
                    ? "💜♿ 12월 3일 • 세계 장애인의 날 (포용과 평등, 접근성의 날)"
                    : locale === "ar"
                    ? "💜♿ 3 ديسمبر • اليوم العالمي للأشخاص ذوي الإعاقة • الوعي والشمولية"
                    : "💜♿ DECEMBER 3 • INTERNATIONAL DAY OF PERSONS WITH DISABILITIES"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Engelleri Birlikte Aşalım, Eşit Bir Gelecek Kuralım:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-200 to-cyan-200">
                        {`3 Aralık Dünya Engelliler Günü: Engel Yok, Birlikte Güçlüyüz! 💜✨`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`Superando Barreras, Construyendo un Futuro Inclusivo:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-200 to-cyan-200">
                        {`3 de Diciembre: ¡Sin Límites, Juntos Somos Más Fuertes! 💜✨`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Briser les Barrières, Bâtir un Avenir Inclusif :`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-200 to-cyan-200">
                        {`3 Décembre : Ensemble, Plus Forts et Sans Obstacles ! 💜✨`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Barrieren Abbauen, Inklusion Gemeinsam Leben:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-200 to-cyan-200">
                        {`3. Dezember: Ohne Grenzen, Gemeinsam Stark! 💜✨`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Abbattere le Barriere, Costruire un Futuro Inclusivo:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-200 to-cyan-200">
                        {`3 Dicembre: Oltre Ogni Limite, Più Forti Insieme! 💜✨`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Quebrando Barreiras, Construindo um Futuro Acessível:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-200 to-cyan-200">
                        {`3 de Dezembro: Sem Limites, Juntos Somos Mais Fortes! 💜✨`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`장벽을 넘어 모두를 위한 포용과 평등의 미래로:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-200 to-cyan-200">
                        {`12월 3일 세계 장애인의 날, 함께할 때 우리는 더 강합니다! 💜✨`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`معاً لتذليل العقبات وبناء مستقبل شامل وعادل للجميع:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-200 to-cyan-200">
                        {`3 ديسمبر: اليوم العالمي للأشخاص ذوي الإعاقة — معاً أقوى بلا حدود! 💜✨`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Breaking Barriers, Building an Accessible & Equal Future:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-200 to-cyan-200">
                        {`December 3: International Day of Persons with Disabilities — Stronger Together! 💜✨`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[595px]">
                  {locale === "tr" ? (
                    "3 Aralık Dünya Engelliler Günü; bir kutlama değil, erişilebilirlik, fırsat eşitliği, saygı ve toplumsal dayanışma bilincini güçlendirme günüdür. Spordan eğitime, teknolojiden günlük yaşama kadar her alanda tüm bireylerin eşit katılımını savunuyor; azimleri ve başarılarıyla dünyaya ilham veren paralimpik sporcularımızın ve tüm özel gereksinimli bireylerin her gün yanında duruyoruz."
                  ) : locale === "es" ? (
                    "El 3 de diciembre, Día Internacional de las Personas con Discapacidad, nos recuerda la importancia de la accesibilidad, la igualdad de oportunidades, el respeto y la inclusión plena. Desde el deporte paralímpico hasta la educación y la tecnología, apoyamos un mundo sin barreras donde el talento y la dignidad de cada persona brillen cada día."
                  ) : locale === "fr" ? (
                    "Le 3 décembre, Journée internationale des personnes handicapées, est une journée de sensibilisation dédiée à l'accessibilité, à l'égalité des chances et à la solidarité. Du sport paralympique à l'éducation et à la technologie, nous défendons chaque jour un monde inclusif et sans obstacles où chacun peut pleinement s'épanouir."
                  ) : locale === "de" ? (
                    "Der 3. Dezember, der Internationale Tag der Menschen mit Behinderung, stärkt weltweit das Bewusstsein für Barrierefreiheit, Chancengleichheit und gelebte Inklusion. Vom paralympischen Sport über Bildung bis hin zur digitalen Welt stehen wir jeden Tag für eine respektvolle und barrierefreie Gesellschaft ein."
                  ) : locale === "it" ? (
                    "Il 3 dicembre, Giornata Internazionale delle Persone con Disabilità, rinnova il nostro impegno per l'accessibilità, le pari opportunità, il rispetto e l'inclusione. Dallo sport paralimpico all'istruzione e alla tecnologia, sosteniamo ogni giorno un mondo senza barriere in cui ognuno possa esprimere il proprio potenziale."
                  ) : locale === "pt" ? (
                    "O dia 3 de dezembro, Dia Internacional das Pessoas com Deficiência, reforça a consciência sobre acessibilidade, igualdade de oportunidades, respeito e inclusão. Do esporte paralímpico à educação e à tecnologia, apoiamos todos os dias um mundo sem barreiras onde todos possam participar plenamente."
                  ) : locale === "ko" ? (
                    "12월 3일 세계 장애인의 날은 접근성과 기회의 평등, 존중과 연대의 가치를 되새기는 날입니다. 패럴림픽 스포츠에서 교육과 디지털 기술에 이르기까지, 누구나 장벽 없이 자신의 역량을 마음껏 펼칠 수 있는 포용적인 세상을 StatMatik이 언제나 응원합니다."
                  ) : locale === "ar" ? (
                    "يمثّل الثالث من ديسمبر، اليوم العالمي للأشخاص ذوي الإعاقة، محطة عالمية لتعزيز الوعي بأهمية إتاحة الفرص المتكافئة، والاحترام، والاندماج الكامل في المجتمع. من الرياضة البارالمبية إلى التعليم والتكنولوجيا، نقف كل يوم إلى جانب عالم خالٍ من الحواجز يتيح للجميع المشاركة والإبداع."
                  ) : (
                    "December 3, the International Day of Persons with Disabilities, is a global day of awareness dedicated to accessibility, equal opportunity, dignity, and true inclusion. From the inspiring excellence of Paralympic sports to accessible education and technology, StatMatik stands every day for a barrier-free world where everyone belongs and thrives."
                  )}
                </p>

                {/* Awareness & Inclusion Quote Block */}
                <div className="relative border-l-2 border-violet-400/85 pl-4 py-2.5 bg-violet-500/10 rounded-r-xl max-w-[595px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-violet-200 leading-snug">
                    {locale === "tr"
                      ? "\"Engellemezseniz engeller kalkar! Gerçek engel bedenlerde değil, zihinlerdeki ön yargılardadır. Erişilebilir, adil ve kapsayıcı bir dünya hepimizin ortak sorumluluğudur.\""
                      : locale === "es"
                      ? "\"¡Si no pones barreras, las barreras desaparecen! El verdadero límite nunca está en el cuerpo, sino en los prejuicios. Un mundo accesible e inclusivo es responsabilidad de todos.\""
                      : locale === "fr"
                      ? "\"Si vous ne créez pas d'obstacles, les barrières disparaissent ! Le véritable obstacle réside dans les préjugés. Bâtir un monde accessible et inclusif est notre responsabilité commune.\""
                      : locale === "de"
                      ? "\"Wenn man keine Hürden schafft, verschwinden die Barrieren! Die wahren Grenzen liegen in Vorurteilen. Eine zugängliche und inklusive Welt ist unsere gemeinsame Verantwortung.\""
                      : locale === "it"
                      ? "\"Se non poni ostacoli, le barriere scompaiono! Il vero limite non è nei corpi, ma nei pregiudizi. Costruire un mondo accessibile e inclusivo è una responsabilità comune.\""
                      : locale === "pt"
                      ? "\"Se você não impõe barreiras, os obstáculos desaparecem! O verdadeiro limite está nos preconceitos. Construir um mundo acessível e inclusivo é responsabilidade de todos nós.\""
                      : locale === "ko"
                      ? "\"가로막지 않으면 장벽은 사라집니다! 진정한 장벽은 신체가 아니라 마음속의 편견에 있습니다. 모두가 접근할 수 있는 포용적인 세상은 우리 모두의 책임입니다.\""
                      : locale === "ar"
                      ? "\"إذا لم تضعوا العوائق، تزول الحواجز! الإعاقة الحقيقية ليست في الأجساد بل في الأحكام المسبقة. بناء عالم ميسّر وشامل هو مسؤوليتنا المشتركة جميعاً.\""
                      : "\"When we don't create barriers, barriers disappear! The real obstacle never lies in people, but in environments and prejudices. Building an accessible, fair, and inclusive world is our shared responsibility.\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-violet-300 uppercase mt-2">
                    {"— 3 ARALIK DÜNYA ENGELLİLER GÜNÜ • INTERNATIONAL DAY OF PERSONS WITH DISABILITIES • #PURPLELIGHTUP • STATMATİK"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 26 Kasım Şükran Günü (Thanksgiving Day • ABD, Brezilya, Leiden/Hollanda, Karayipler & Dünya) Banner */}
        {(activeBanners.includes("thanksgiving") || activeBanners.includes("sukrangunu") || activeBanners.includes("sukran_gunu") || activeBanners.includes("thanksgiving_day")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-amber-500/50 bg-gradient-to-r from-amber-950/65 via-[#070b14]/95 to-orange-950/55 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_55px_rgba(245,158,11,0.25)] transition duration-500 hover:border-amber-400/85">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-amber-500/35 via-orange-400/25 to-rose-500/35 opacity-25 blur transition duration-500 group-hover:opacity-45" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-amber-400/50 shadow-[0_0_35px_rgba(245,158,11,0.3)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/thanksgiving_day_2026.jpg"
                    alt="26 Kasım Şükran Günü • Happy Thanksgiving Day • Dia de Ação de Graças"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/15 px-3.5 py-1 text-xs font-black text-amber-200 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🦃🍂 26 KASIM ŞÜKRAN GÜNÜ (THANKSGIVING DAY) • ABD, BREZİLYA & DÜNYA"
                    : locale === "es"
                    ? "🦃🍂 26 DE NOVIEMBRE • DÍA DE ACCIÓN DE GRACIAS (THANKSGIVING DAY)"
                    : locale === "fr"
                    ? "🦃🍂 26 NOVEMBRE • JOUR DE THANKSGIVING (ACTION DE GRÂCE)"
                    : locale === "de"
                    ? "🦃🍂 26. NOVEMBER • THANKSGIVING DAY (ERNTEDANK & DANKBARKEIT)"
                    : locale === "it"
                    ? "🦃🍂 26 NOVEMBRE • GIORNO DEL RINGRAZIAMENTO (THANKSGIVING DAY)"
                    : locale === "pt"
                    ? "🦃🍂 26 DE NOVEMBRO • DIA DE AÇÃO DE GRAÇAS (THANKSGIVING DAY • EUA & BRASIL)"
                    : locale === "ko"
                    ? "🦃🍂 11월 26일 • 추수감사절 (THANKSGIVING DAY • 감사와 나눔의 축제)"
                    : locale === "ar"
                    ? "🦃🍂 26 نوفمبر • عيد الشكر (THANKSGIVING DAY • الامتنان والسلام)"
                    : "🦃🍂 NOVEMBER 26 • HAPPY THANKSGIVING DAY (USA, BRAZIL & GLOBAL)"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Paylaşmanın, Bereketin ve Dostluğun Bayramı:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200">
                        {`26 Kasım Şükran Günü (Thanksgiving Day) Kutlu Olsun! 🦃🍂🥧`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`Gratitud, Abundancia, Familia y Fraternidad:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200">
                        {`¡Feliz Día de Acción de Gracias (Thanksgiving Day)! 🦃🍂🥧`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Gratitude, Partage, Abondance et Fraternité :`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200">
                        {`Joyeux Thanksgiving Day (Fête de l'Action de Grâce) ! 🦃🍂🥧`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Dankbarkeit, Gemeinschaft, Fülle und Freundschaft:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200">
                        {`Frohes Thanksgiving-Fest (Happy Thanksgiving Day)! 🦃🍂🥧`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Gratitudine, Condivisione, Abbondanza e Fratellanza:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200">
                        {`Felice Giorno del Ringraziamento (Happy Thanksgiving)! 🦃🍂🥧`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Gratidão, Partilha, Abundância e União Familiar:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200">
                        {`Feliz Dia de Ação de Graças (Happy Thanksgiving Day)! 🦃🍂🥧`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`풍요로운 수확과 따뜻한 나눔, 가족과 우정의 명절:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200">
                        {`행복한 추수감사절(Happy Thanksgiving Day) 보내세요! 🦃🍂🥧`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`احتفالية الامتنان والعطاء والمحبة والوئام العائلي:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200">
                        {`عيد شكر سعيد (Happy Thanksgiving Day) للجميع! 🦃🍂🥧`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Celebrating Gratitude, Harvest, Family & Global Fellowship:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-200">
                        {`Happy Thanksgiving Day Across the USA & the World! 🦃🍂🥧`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[595px]">
                  {locale === "tr" ? (
                    "Her yıl Kasım ayının dördüncü Perşembe günü başta Amerika Birleşik Devletleri (ABD) ve Brezilya (Dia de Ação de Graças) olmak üzere; Hollanda (Leiden), Karayipler ve dünyanın dört bir yanında aileleri, dostları ve sporseverleri aynı bereket sofrasında buluşturan Şükran Günü'nü (Thanksgiving Day) en içten dileklerimizle kutluyoruz. Geleneksel spor karşılaşmalarının heyecanıyla taçlanan bu anlamlı günde; tüm dünyaya sağlık, bolluk, barış ve paylaşma sevinci diliyoruz."
                  ) : locale === "es" ? (
                    "Celebrado el cuarto jueves de noviembre en los Estados Unidos, Brasil (Dia de Ação de Graças), Países Bajos (Leiden), el Caribe y comunidades de todo el mundo, el Día de Acción de Gracias (Thanksgiving Day) reúne a familias, amigos y aficionados al deporte en torno a la gratitud y la solidaridad. ¡Les deseamos a todos un día lleno de paz, salud, abundancia y alegría compartida!"
                  ) : locale === "fr" ? (
                    "Célébré le quatrième jeudi de novembre aux États-Unis, au Brésil (Dia de Ação de Graças), aux Pays-Bas (Leyde) et à travers le monde, Thanksgiving rassemble les familles, les amis et les passionnés de sport autour des valeurs de gratitude, d'abondance et de partage. Nous vous souhaitons à tous une merveilleuse fête de Thanksgiving emplie de paix, de joie et de fraternité !"
                  ) : locale === "de" ? (
                    "Am vierten Donnerstag im November feiern die Vereinigten Staaten, Brasilien (Dia de Ação de Graças), das niederländische Leiden sowie Gemeinschaften weltweit den Thanksgiving Day im Zeichen der Dankbarkeit, der Ernte und des familiären Zusammenhalts. Wir wünschen allen Familien und Sportfreunden ein herzliches, friedliches und gesegnetes Thanksgiving-Fest!"
                  ) : locale === "it" ? (
                    "Celebrato il quarto giovedì di novembre negli Stati Uniti, in Brasile (Dia de Ação de Graças), a Leida (Paesi Bassi) e in tutto il mondo, il Giorno del Ringraziamento (Thanksgiving Day) unisce famiglie, amici e appassionati di sport nel segno della gratitudine e della condivisione. Auguriamo a tutti una giornata ricca di pace, serenità, abbondanza e calore familiare!"
                  ) : locale === "pt" ? (
                    "Celebrado na quarta quinta-feira de novembro nos Estados Unidos, no Brasil (Dia Nacional de Ação de Graças), em Leiden (Países Baixos) e em diversas partes do mundo, o Dia de Ação de Graças reúne famílias, amigos e fãs do esporte em torno da gratidão, da colheita e da fraternidade. Desejamos a todos muita paz, saúde, fartura e alegria compartilhada!"
                  ) : locale === "ko" ? (
                    "매년 11월 넷째 주 목요일 미국과 브라질(Dia de Ação de Graças), 네덜란드 레이던 및 전 세계 곳곳에서 가족과 이웃, 스포츠 팬들이 한자리에 모여 한 해의 결실과 감사를 나누는 추수감사절(Thanksgiving Day)을 진심으로 축하합니다. 모든 가정에 평화와 건강, 풍요와 따뜻한 행복이 가득하기를 기원합니다!"
                  ) : locale === "ar" ? (
                    "في يوم الخميس الرابع من شهر نوفمبر، يجتمع الملايين في الولايات المتحدة الأمريكية والبرازيل (Dia de Ação de Graças) وهولندا (لايدن) ومختلف أنحاء العالم للاحتفال بعيد الشكر (Thanksgiving Day) وتبادل مشاعر الامتنان والعطاء والتآخي العائلي والرياضي. نتمنى لجميع المحتفلين يوماً مليئاً بالسلام والصحة والوفرة والسعادة!"
                  ) : (
                    "Observed on the fourth Thursday of November across the United States, Brazil (Dia de Ação de Graças), Leiden in the Netherlands, the Caribbean, and communities worldwide, Thanksgiving Day brings families, friends, and sports fans together in a spirit of gratitude, harvest abundance, and fellowship. From family feasts to iconic Thanksgiving matchday traditions, we wish everyone warmth, peace, joy, and countless blessings!"
                  )}
                </p>

                {/* Historic Thanksgiving & Gratitude Quote Block */}
                <div className="relative border-l-2 border-amber-400/85 pl-4 py-2.5 bg-amber-500/10 rounded-r-xl max-w-[595px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-amber-200 leading-snug">
                    {locale === "tr"
                      ? "\"Şükran; geçmişimizi anlamlı kılar, bugüne huzur verir ve yarın için umut dolu bir vizyon yaratır.\""
                      : locale === "es"
                      ? "\"La gratitud da sentido a nuestro pasado, trae paz al día de hoy y crea una visión llena de esperanza para el mañana.\""
                      : locale === "fr"
                      ? "\"La gratitude donne un sens à notre passé, apporte la paix à aujourd'hui et crée une vision pleine d'espoir pour demain.\""
                      : locale === "de"
                      ? "\"Dankbarkeit gibt unserer Vergangenheit Sinn, bringt Frieden für das Heute und schafft eine hoffnungsvolle Vision für das Morgen.\""
                      : locale === "it"
                      ? "\"La gratitudine dà senso al nostro passato, porta pace al presente e crea una visione piena di speranza per il domani.\""
                      : locale === "pt"
                      ? "\"A gratidão dá sentido ao nosso passado, traz paz para o hoje e cria uma visão cheia de esperança para o amanhã.\""
                      : locale === "ko"
                      ? "\"감사는 우리의 과거에 의미를 부여하고, 오늘에 평화를 가져다주며, 내일을 위한 희망찬 비전을 창조합니다.\""
                      : locale === "ar"
                      ? "\"الامتنان يمنح ماضينا معنى، ويجلب السلام ليومنا الحاضر، ويخلق رؤية مشرقة بالأمل للغد.\""
                      : "\"Gratitude makes sense of our past, brings peace for today, and creates a vision for tomorrow.\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— HAPPY THANKSGIVING DAY • 26 NOVEMBER 2026 • USA, BRAZIL & GLOBAL • STATMATİK"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 24 Kasım Öğretmenler Günü (Başöğretmen Gazi Mustafa Kemal Atatürk & Şehit Öğretmenlerimiz) Banner */}
        {(activeBanners.includes("24kasim_ogretmenler") || activeBanners.includes("24kasim") || activeBanners.includes("ogretmenlergunu")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-rose-500/50 bg-gradient-to-r from-red-950/65 via-[#070b14]/95 to-amber-950/50 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_55px_rgba(225,29,72,0.25)] transition duration-500 hover:border-amber-400/80">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-red-600/35 via-amber-400/25 to-rose-600/35 opacity-25 blur transition duration-500 group-hover:opacity-45" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Commemoration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-amber-400/50 shadow-[0_0_35px_rgba(245,158,11,0.28)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/24_kasim_ogretmenler_gunu.jpg"
                    alt="24 Kasım Öğretmenler Günü • Başöğretmen Gazi Mustafa Kemal Atatürk"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-amber-400/50 bg-rose-500/15 px-3.5 py-1 text-xs font-black text-amber-200 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🇹🇷 24 KASIM ÖĞRETMENLER GÜNÜ • BAŞÖĞRETMENİN İZİNDE, SAYGI VE MİNNETLE"
                    : locale === "es"
                    ? "🇹🇷 24 DE NOVIEMBRE DÍA DEL MAESTRO • EN EL CAMINO DE ATATÜRK CON RESPETO Y GRATITUD"
                    : locale === "fr"
                    ? "🇹🇷 24 NOVEMBRE JOURNÉE DES ENSEIGNANTS • SUR LA VOIE D'ATATÜRK AVEC RESPECT ET GRATITUDE"
                    : locale === "de"
                    ? "🇹🇷 24. NOVEMBER TAG DER LEHRER • AUF DEM WEG VON HAUPTLEHRER ATATÜRK"
                    : locale === "it"
                    ? "🇹🇷 24 NOVEMBRE FESTA DEGLI INSEGNANTI • SULLE ORME DI ATATÜRK CON RISPETTO E GRATITUDINE"
                    : locale === "pt"
                    ? "🇹🇷 24 DE NOVEMBRO DIA DOS PROFESSORES • NO CAMINHO DE ATATÜRK COM RESPEITO E GRATIDÃO"
                    : locale === "ko"
                    ? "🇹🇷 11월 24일 스승의 날 • 위대한 스승 아타튀르크의 길을 따라 존경과 감사를 담아"
                    : locale === "ar"
                    ? "🇹🇷 24 نوفمبر يوم المعلم • على خطى المعلم الأول مصطفى كمال أتاتورك بكل وفاء وتقدير"
                    : "🇹🇷 NOVEMBER 24 TEACHERS' DAY • IN THE FOOTSTEPS OF HEAD TEACHER ATATÜRK"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Başöğretmen Gazi Mustafa Kemal Atatürk’ün Emanetini Taşıyan`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200">
                        {`Tüm Öğretmenlerimizin 24 Kasım Öğretmenler Günü Kutlu Olsun! 🇹🇷🕯️📚`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`Honrando el Legado del Maestro Principal Mustafa Kemal Atatürk:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200">
                        {`¡Feliz 24 de Noviembre, Día del Maestro! 🇹🇷🕯️📚`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Porteurs de l'Héritage du Premier Enseignant Mustafa Kemal Atatürk :`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200">
                        {`Joyeuse Journée des Enseignants du 24 Novembre ! 🇹🇷🕯️📚`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Im Geiste des Hauptlehrers Gazi Mustafa Kemal Atatürk:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200">
                        {`Alles Gute zum Tag der Lehrer am 24. November! 🇹🇷🕯️📚`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Custodi dell'Eredità del Primo Insegnante Mustafa Kemal Atatürk:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200">
                        {`Buona Festa degli Insegnanti del 24 Novembre! 🇹🇷🕯️📚`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Honrando o Legado do Professor Principal Mustafa Kemal Atatürk:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200">
                        {`Feliz 24 de Novembro, Dia dos Professores! 🇹🇷🕯️📚`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`영원한 스승 가즈 무스타파 케말 아타튀르크의 유산을 이어가는`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200">
                        {`모든 선생님들의 11월 24일 스승의 날을 축하합니다! 🇹🇷🕯️📚`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`حملة أمانة المعلم الأول الغازي مصطفى كمال أتاتورك:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200">
                        {`كل عام وجميع معلمينا بخير في يوم المعلم 24 نوفمبر! 🇹🇷🕯️📚`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Carrying the Legacy of Head Teacher Gazi Mustafa Kemal Atatürk:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200">
                        {`Happy November 24 Teachers' Day to All Our Devoted Teachers! 🇹🇷🕯️📚`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[595px]">
                  {locale === "tr" ? (
                    "Başta ebedi Başöğretmenimiz Gazi Mustafa Kemal Atatürk olmak üzere; cehaletin ve karanlığın karşısında dimdik dururken hain terör örgütlerinin saldırılarıyla görevi başında şehit edilen kahraman öğretmenlerimizi ve ebediyete irtihal eden tüm eğitim çınarlarımızı rahmet, saygı ve minnetle anıyoruz. Ay-yıldızlı bayrağımızın dalgalandığı her köşede “aklı hür, vicdanı hür, irfanı hür” nesiller yetiştirerek geleceğimize ışık tutan tüm fedakâr öğretmenlerimizin 24 Kasım Öğretmenler Günü kutlu olsun!"
                  ) : locale === "es" ? (
                    "Recordamos con profundo respeto, misericordia y gratitud a nuestro eterno Maestro Principal Gazi Mustafa Kemal Atatürk, a nuestros heroicos maestros martirizados en cumplimiento de su deber por ataques terroristas mientras permanecían firmes contra la ignorancia y la oscuridad, y a todos los educadores fallecidos. ¡Feliz 24 de Noviembre a todos nuestros maestros que iluminan el futuro formando generaciones de «mente libre, conciencia libre y sabiduría libre» en cada rincón donde ondea nuestra bandera!"
                  ) : locale === "fr" ? (
                    "Nous rendons un hommage empreint de respect et de gratitude à notre éternel Premier Enseignant Gazi Mustafa Kemal Atatürk, à nos enseignants héroïques tombés en martyrs dans l'exercice de leurs fonctions lors d'attaques terroristes alors qu'ils se dressaient contre l'ignorance, ainsi qu'à tous nos éducateurs disparus. Joyeuse Journée des Enseignants du 24 Novembre à tous ceux qui forment des générations « libres d'esprit, libres de conscience et libres de savoir » !"
                  ) : locale === "de" ? (
                    "In tiefem Respekt und ewiger Dankbarkeit gedenken wir unseres Hauptlehrers Gazi Mustafa Kemal Atatürk, unserer heldenhaften Lehrerinnen und Lehrer, die im Kampf gegen Unwissenheit und Dunkelheit durch heimtückische Terroranschläge im Dienst zu Märtyrern wurden, sowie aller verstorbenen Pädagogen. Alles Gute zum Tag der Lehrer am 24. November an alle Lehrkräfte, die Generationen mit „freiem Geist, freiem Gewissen und freiem Wissen“ erziehen!"
                  ) : locale === "it" ? (
                    "Ricordiamo con profondo rispetto e gratitudine il nostro eterno Primo Insegnante Gazi Mustafa Kemal Atatürk, i nostri eroici insegnanti caduti martiri in servizio a causa di vili attacchi terroristici mentre combattevano l'ignoranza, e tutti gli educatori scomparsi. Buona Festa degli Insegnanti del 24 Novembre a tutti i docenti che crescono generazioni «libere nella mente, libere nella coscienza e libere nella conoscenza»!"
                  ) : locale === "pt" ? (
                    "Lembramos com profundo respeito e gratidão o nosso eterno Professor Principal Gazi Mustafa Kemal Atatürk, os nossos heroicos professores martirizados no cumprimento do dever por ataques terroristas enquanto permaneciam firmes contra a ignorância, e todos os educadores falecidos. Feliz 24 de Novembro a todos os professores que iluminam o futuro formando gerações de «mente livre, consciência livre e sabedoria livre»!"
                  ) : locale === "ko" ? (
                    "영원한 스승 가즈 무스타파 케말 아타튀르크를 비롯하여, 무지와 어둠에 맞서 사명을 다하다 비열한 테러 공격으로 순직한 영웅적인 교사들과 세상을 떠난 모든 교육자들을 깊은 존경과 감사로 추모합니다. 국기가 휘날리는 모든 곳에서 ‘자유로운 지성, 자유로운 양심, 자유로운 지혜’를 지닌 세대를 길러내는 모든 선생님들의 11월 24일 스승의 날을 진심으로 축하합니다!"
                  ) : locale === "ar" ? (
                    "نستذكر بكل إجلال ورحمة وامتنان معلمنا الأول الخالد الغازي مصطفى كمال أتاتورك، ومعلمينا الأبطال الذين استشهدوا أثناء أداء واجبهم جراء هجمات إرهابية غادرة وهم يقفون بشموخ في وجه الجهل والظلام، وجميع رواد التعليم الراحلين. كل عام وجميع معلمينا المخلصين الذين ينيرون مستقبلنا بتربية أجيال «حرة الفكر، حرة الضمير، حرة العرفان» بألف خير في يوم المعلم 24 نوفمبر!"
                  ) : (
                    "With boundless respect, mercy, and gratitude, we commemorate our eternal Head Teacher Gazi Mustafa Kemal Atatürk, our heroic teachers martyred in the line of duty by treacherous terrorist attacks while standing firm against ignorance and darkness, and all departed educators. Happy November 24 Teachers' Day to all devoted teachers who illuminate our future by raising generations of 'free mind, free conscience, and free wisdom' under our starry flag!"
                  )}
                </p>

                {/* Atatürk Quote Block */}
                <div className="relative border-l-2 border-amber-400/85 pl-4 py-2.5 bg-rose-500/10 rounded-r-xl max-w-[595px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-amber-200 leading-snug">
                    {locale === "tr"
                      ? "\"Unutmayınız ki cumhurbaşkanı bile sınıfta öğretmenden sonra gelir.\""
                      : locale === "es"
                      ? "\"No olvidéis que incluso el Presidente de la República viene después del maestro en el aula.\""
                      : locale === "fr"
                      ? "\"N'oubliez pas que même le Président de la République vient après l'enseignant dans la salle de classe.\""
                      : locale === "de"
                      ? "\"Vergessen Sie nicht, dass selbst der Staatspräsident im Klassenzimmer nach dem Lehrer kommt.\""
                      : locale === "it"
                      ? "\"Non dimenticate che persino il Presidente della Repubblica, in classe, viene dopo l'insegnante.\""
                      : locale === "pt"
                      ? "\"Não se esqueçam de que até mesmo o Presidente da República vem depois do professor na sala de aula.\""
                      : locale === "ko"
                      ? "\"교실에서는 대통령조차 교사 다음이라는 사실을 잊지 마십시오.\""
                      : locale === "ar"
                      ? "\"لا تنسوا أن رئيس الجمهورية نفسه يأتي بعد المعلم داخل الفصل الدراسي.\""
                      : "\"Do not forget that even the President of the Republic comes after the teacher in the classroom.\""}
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-300 mt-1 italic font-bold">
                    {locale === "tr"
                      ? "— Başöğretmen Gazi Mustafa Kemal Atatürk"
                      : "— Head Teacher Gazi Mustafa Kemal Atatürk"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 18 Kasım Hırvatistan Anma Günü (18. studenoga • Dan sjećanja na žrtve Domovinskog rata i Dan sjećanja na žrtvu Vukovara i Škabrnje - Hrvatska) Banner */}
        {(activeBanners.includes("croatia_remembrance") || activeBanners.includes("croatia") || activeBanners.includes("hirvatistan") || activeBanners.includes("remembrance_day")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-rose-500/45 bg-gradient-to-r from-rose-950/60 via-[#070b14]/95 to-blue-950/55 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_50px_rgba(244,63,94,0.22)] transition duration-500 hover:border-amber-400/75">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-rose-500/35 via-white/25 to-blue-500/35 opacity-25 blur transition duration-500 group-hover:opacity-40" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Commemoration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-rose-400/50 shadow-[0_0_35px_rgba(244,63,94,0.28)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/croatia_remembrance_day.jpg"
                    alt="Hırvatistan 18 Kasım Anma Günü • Hrvatska 18. studenoga Dan sjećanja na žrtvu Vukovara i Škabrnje • Croatia Remembrance Day"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-amber-400/50 bg-rose-500/15 px-3.5 py-1 text-xs font-black text-amber-200 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🇭🇷 18 KASIM • HIRVATİSTAN ANMA GÜNÜ (DAN SJEĆANJA • VUKOVAR & ŠKABRNJA)"
                    : locale === "es"
                    ? "🇭🇷 18 DE NOVIEMBRE • DÍA DEL RECUERDO EN CROACIA (DAN SJEĆANJA • VUKOVAR & ŠKABRNJA)"
                    : locale === "fr"
                    ? "🇭🇷 18 NOVEMBRE • JOURNÉE DU SOUVENIR EN CROATIE (DAN SJEĆANJA • VUKOVAR & ŠKABRNJA)"
                    : locale === "de"
                    ? "🇭🇷 18. NOVEMBER • GEDENKTAG IN KROATIEN (DAN SJEĆANJA • VUKOVAR & ŠKABRNJA)"
                    : locale === "it"
                    ? "🇭🇷 18 NOVEMBRE • GIORNATA DELLA MEMORIA IN CROAZIA (DAN SJEĆANJA • VUKOVAR & ŠKABRNJA)"
                    : locale === "pt"
                    ? "🇭🇷 18 DE NOVEMBRO • DIA DA MEMÓRIA NA CROÁCIA (DAN SJEĆANJA • VUKOVAR & ŠKABRNJA)"
                    : locale === "ko"
                    ? "🇭🇷 11월 18일 • 크로아티아 현충일 및 추모의 날 (DAN SJEĆANJA • VUKOVAR & ŠKABRNJA)"
                    : locale === "ar"
                    ? "🇭🇷 18 نوفمبر • يوم الذكرى الوطني في جمهورية كرواتيا (DAN SJEĆANJA)"
                    : "🇭🇷 NOVEMBER 18 • CROATIA REMEMBRANCE DAY (DAN SJEĆANJA • VUKOVAR & ŠKABRNJA)"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`18 Kasım Hırvatistan Anma Günü'nde`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-200 to-sky-400">
                        {`Hırvat Halkının Yanındayız 🇭🇷🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`18 de Noviembre • Día del Recuerdo:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-200 to-sky-400">
                        {`Honramos la Memoria de Croacia 🇭🇷🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`18 Novembre • Journée du Souvenir :`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-200 to-sky-400">
                        {`Hommage et Solidarité avec la Croatie 🇭🇷🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`18. November • Kroatischer Gedenktag:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-200 to-sky-400">
                        {`In stillem Gedenken mit Kroatien 🇭🇷🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`18 Novembre • Giornata della Memoria:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-200 to-sky-400">
                        {`Onore e Vicinanza alla Croazia 🇭🇷🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`18 de Novembro • Dia da Memória:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-200 to-sky-400">
                        {`Homenagem e Respeito à Croácia 🇭🇷🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`11월 18일 크로아티아 추모의 날(Dan sjećanja),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-200 to-sky-400">
                        {`숭고한 희생과 평화를 깊이 기립니다 🇭🇷🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`18 نوفمبر • يوم الذكرى في جمهورية كرواتيا:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-200 to-sky-400">
                        {`تحية إجلال وتضامن مع الشعب الكرواتي 🇭🇷🕯️🕊️`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`November 18 • Croatia Remembrance Day:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-amber-200 to-sky-400">
                        {`Honoring Vukovar, Škabrnja & Eternal Peace 🇭🇷🕯️🕊️`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[595px]">
                  {locale === "tr" ? (
                    "Hırvatistan Cumhuriyeti'nin (Republika Hrvatska) 18 Kasım Anma Günü'nde (Dan sjećanja na žrtve Domovinskog rata i Dan sjećanja na žrtvu Vukovara i Škabrnje); bağımsızlık ve özgürlük uğruna hayatını kaybedenleri derin bir saygıyla anıyor, dost Hırvat halkının acısını ve onurlu hatırasını yürekten paylaşıyoruz. Tuna (Dunav) kıyısında yükselen tarihi Vukovar Su Kulesi'nin (Vukovarski vodotoranj) sarsılmaz direncinden gecenin karanlığını aydınlatan anma fenerlerine (Vukovarski lampioni) uzanan bu anlamlı günde, Hırvatistan'a daima barış, birlik ve huzur diliyoruz."
                  ) : locale === "es" ? (
                    "En este 18 de noviembre, Día del Recuerdo de las Víctimas de la Guerra de la Patria y del Sacrificio de Vukovar y Škabrnja (Dan sjećanja), acompañamos con profundo respeto al pueblo de la República de Croacia. Desde la histórica Torre de Agua de Vukovar (Vukovarski vodotoranj) junto al Danubio hasta la luz de las linternas conmemorativas, deseamos paz eterna, unidad y esperanza para toda la nación croata."
                  ) : locale === "fr" ? (
                    "En ce 18 novembre, Journée du souvenir des victimes de la guerre de Patrie et du sacrifice de Vukovar et Škabrnja (Dan sjećanja), nous nous associons avec un profond respect au recueillement de la République de Croatie. Du château d'eau de Vukovar (Vukovarski vodotoranj), symbole d'unité sur les rives du Danube, aux lanternes du souvenir, que la paix et la fraternité éclairent toujours le peuple croate."
                  ) : locale === "de" ? (
                    "Am 18. November, dem Gedenktag für die Opfer des Heimatkrieges und für das Opfer von Vukovar und Škabrnja (Dan sjećanja), gedenken wir in tiefer Verbundenheit mit der Republik Kroatien. Vom ikonischen Wasserturm von Vukovar (Vukovarski vodotoranj) an der Donau bis zum warmen Licht der Gedenklaternen wünschen wir dem kroatischen Volk beständigen Frieden, Einheit und Zuversicht."
                  ) : locale === "it" ? (
                    "In questo 18 novembre, Giornata della memoria per le vittime della Guerra patriottica e per il sacrificio di Vukovar e Škabrnja (Dan sjećanja), esprimiamo profondo rispetto e vicinanza alla Repubblica di Croazia. Dalla storica Torre dell'Acqua di Vukovar (Vukovarski vodotoranj) lungo il Danubio alle lanterne commemorative, auguriamo pace duratura, unità e serenità al popolo croato."
                  ) : locale === "pt" ? (
                    "Neste 18 de novembro, Dia da Memória das Vítimas da Guerra da Pátria e do Sacrifício de Vukovar e Škabrnja (Dan sjećanja), prestamos nossa solidariedade e profundo respeito à República da Croácia. Da histórica Torre de Água de Vukovar (Vukovarski vodotoranj) às margens do Danúbio até as lanternas memoriais, desejamos paz perpétua, união e esperança ao povo croata."
                  ) : locale === "ko" ? (
                    "11월 18일 크로아티아 공화국의 조국전쟁 희생자 및 부코바르·슈카브르냐 추모의 날(Dan sjećanja)을 맞아, 자유와 독립을 위해 헌신한 분들을 깊은 경의로 추모합니다. 다뉴브강 변의 상징인 부코바르 급수탑(Vukovarski vodotoranj)과 추모 등불(lampioni)의 빛처럼 크로아티아 국민에게 영원한 평화와 단결이 함께하기를 기원합니다."
                  ) : locale === "ar" ? (
                    "في يوم الذكرى الوطني في جمهورية كرواتيا يوم 18 نوفمبر (Dan sjećanja)، نشارك الشعب الكرواتي الصديق مشاعر الوفاء والاحترام لإحياء ذكرى التضحيات من أجل الحرية والاستقلال في فوكوفار وشكابرنيا، متمنين لكرواتيا دوام السلام والوحدة والازدهار."
                  ) : (
                    "On November 18, Croatia's Remembrance Day for the Victims of the Homeland War and the Sacrifice of Vukovar and Škabrnja (Dan sjećanja na žrtve Domovinskog rata i Dan sjećanja na žrtvu Vukovara i Škabrnje), we stand in solemn respect and solidarity with the people of the Republic of Croatia. From the iconic Vukovar Water Tower (Vukovarski vodotoranj) along the Danube to the glowing memorial lanterns (lampioni), may the Croatian tricolor forever stand for unity, dignity, and lasting peace."
                  )}
                </p>

                {/* Historic Croatia & Vukovar Remembrance Motto Block */}
                <div className="relative border-l-2 border-amber-400/85 pl-4 py-2.5 bg-rose-500/10 rounded-r-xl max-w-[595px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-amber-200 leading-snug">
                    {"\"Navik on živi ki zgine pošteno. — Zapamtite Vukovar.\""}
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-300 mt-1 italic">
                    {locale === "tr"
                      ? "\"Onuruyla can veren, ebediyen yaşar. — Vukovar'ı Unutmayın.\" — 18 Kasım Hırvatistan Anma Günü'nde Saygı ve Rahmetle"
                      : locale === "es"
                      ? "\"Vive para siempre quien muere con honor. — Recuerden Vukovar.\" — 18 de Noviembre, Día del Recuerdo en Croacia"
                      : locale === "fr"
                      ? "\"Il vit éternellement, celui qui meurt avec honneur. — Souvenez-vous de Vukovar.\" — 18 Novembre en Croatie"
                      : locale === "de"
                      ? "\"Ewig lebt, wer ehrenvoll stirbt. — Gedenkt Vukovar.\" — 18. November Gedenktag in Kroatien"
                      : locale === "it"
                      ? "\"Vive in eterno chi muore con onore. — Ricordate Vukovar.\" — 18 Novembre Giornata della Memoria in Croazia"
                      : locale === "pt"
                      ? "\"Vive para sempre quem morre com honra. — Lembrem-se de Vukovar.\" — 18 de Novembro na Croácia"
                      : locale === "ko"
                      ? "\"명예롭게 스러진 이는 영원히 살아 숨 쉰다. — 부코바르를 기억하라.\" — 11월 18일 크로아티아 추모의 날"
                      : locale === "ar"
                      ? "\"يحيا إلى الأبد من يموت بشرف. — تذكروا فوكوفار.\" — 18 نوفمبر يوم الذكرى في كرواتيا"
                      : "\"Forever lives he who dies with honor. — Remember Vukovar.\" — November 18 Croatia Remembrance Day"}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-rose-400 uppercase mt-2">
                    {"— REPUBLIKA HRVATSKA • VUKOVAR & ŠKABRNJA • 18. STUDENOGA DAN SJEĆANJA • STATMATİK"}
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 17 Kasım Slovakya Özgürlük ve Demokrasi Günü (17. November • Deň boja za slobodu a demokraciu - Slovensko) Banner */}
        {(activeBanners.includes("slovakia_freedom") || activeBanners.includes("slovakia") || activeBanners.includes("slovakya") || activeBanners.includes("freedom_day")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-blue-500/45 bg-gradient-to-r from-blue-950/60 via-[#070b14]/95 to-rose-950/50 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_50px_rgba(59,130,246,0.22)] transition duration-500 hover:border-rose-400/75">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-white/25 via-blue-500/35 to-rose-500/35 opacity-25 blur transition duration-500 group-hover:opacity-40" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-blue-400/50 shadow-[0_0_35px_rgba(59,130,246,0.28)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/slovakia_freedom_day.jpg"
                    alt="Slovakya 17 Kasım Özgürlük ve Demokrasi Günü • Slovensko 17. November Deň boja za slobodu a demokraciu • Freedom and Democracy Day"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-sky-400/50 bg-blue-500/15 px-3.5 py-1 text-xs font-black text-sky-200 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🇸🇰 17 KASIM • SLOVAKYA ÖZGÜRLÜK VE DEMOKRASİ GÜNÜ (DEŇ BOJA ZA SLOBODU A DEMOKRACIU)"
                    : locale === "es"
                    ? "🇸🇰 17 DE NOVIEMBRE • DÍA DE LA LUCHA POR LA LIBERTAD Y LA DEMOCRACIA EN ESLOVAQUIA"
                    : locale === "fr"
                    ? "🇸🇰 17 NOVEMBRE • JOURNÉE DE LUTTE POUR LA LIBERTÉ ET LA DÉMOCRATIE EN SLOVAQUIE"
                    : locale === "de"
                    ? "🇸🇰 17. NOVEMBER • TAG DES KAMPFES FÜR FREIHEIT UND DEMOKRATIE IN DER SLOWAKEI"
                    : locale === "it"
                    ? "🇸🇰 17 NOVEMBRE • GIORNATA DELLA LOTTA PER LA LIBERTÀ E LA DEMOCRAZIA IN SLOVACCHIA"
                    : locale === "pt"
                    ? "🇸🇰 17 DE NOVEMBRO • DIA DA LUTA PELA LIBERDADE E DEMOCRACIA NA ESLOVÁQUIA"
                    : locale === "ko"
                    ? "🇸🇰 11월 17일 • 슬로바키아 자유와 민주주의 투쟁의 날 (DEŇ BOJA ZA SLOBODU A DEMOKRACIU)"
                    : locale === "ar"
                    ? "🇸🇰 17 نوفمبر • يوم النضال من أجل الحرية والديمقراطية في جمهورية سلوفاكيا"
                    : "🇸🇰 NOVEMBER 17 • SLOVAKIA FREEDOM AND DEMOCRACY DAY (DEŇ BOJA ZA SLOBODU A DEMOKRACIU)"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Slovakya'nın 17 Kasım`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-400 to-rose-400">
                        {`Özgürlük ve Demokrasi Günü Kutlu Olsun! 🇸🇰🕊️`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`¡Feliz Día de la Libertad y la Democracia (17 de Noviembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-400 to-rose-400">
                        {`República Eslovaca! 🇸🇰🕊️`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Bonne Journée de la Liberté et de la Démocratie (17 Novembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-400 to-rose-400">
                        {`République Slovaque ! 🇸🇰🕊️`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Alles Gute zum Tag für Freiheit und Demokratie (17. November),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-400 to-rose-400">
                        {`Slowakische Republik! 🇸🇰🕊️`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Felice Giornata della Libertà e della Democrazia (17 Novembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-400 to-rose-400">
                        {`Repubblica Slovacca! 🇸🇰🕊️`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Feliz Dia da Liberdade e da Democracia (17 de Novembro),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-400 to-rose-400">
                        {`República Eslovaca! 🇸🇰🕊️`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`평화로운 연대와 시민의 용기로 빛나는 날,`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-400 to-rose-400">
                        {`11월 17일 슬로바키아 자유와 민주주의의 날을 축하합니다! 🇸🇰🕊️`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`تهانينا الحارة لجمهورية سلوفاكيا الصديقة`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-400 to-rose-400">
                        {`بمناسبة يوم الحرية والديمقراطية (17 نوفمبر)! 🇸🇰🕊️`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Happy November 17 Freedom and Democracy Day,`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-400 to-rose-400">
                        {`Slovak Republic! 🇸🇰🕊️`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[595px]">
                  {locale === "tr" ? (
                    "Orta Avrupa'nın kalbinde barışçıl dayanışma, sivil cesaret ve özgürlük iradesiyle tarih yazan Slovakya Cumhuriyeti'nin (Slovenská republika) 17 Kasım Özgürlük ve Demokrasi Günü'nü (Deň boja za slobodu a demokraciu) en içten dileklerimizle kutluyoruz. 1989 Kadife Devrimi'nin (Nežná revolúcia) umut dolu ruhundan Bratislava Kalesi'ne ve Yüksek Tatra Dağları'nın zirvelerine uzanan beyaz, mavi ve kırmızı bayrağın; Slovak halkına daima özgürlük, demokrasi, huzur ve refah getirmesini diliyoruz!"
                  ) : locale === "es" ? (
                    "En este 17 de noviembre, Día de la Lucha por la Libertad y la Democracia en Eslovaquia (Deň boja za slobodu a demokraciu), celebramos el coraje cívico, la solidaridad pacífica y el espíritu de la Revolución de Terciopelo (Nežná revolúcia). ¡Que la bandera blanca, azul y roja ondee siempre con libertad, paz y prosperidad desde el Castillo de Bratislava hasta los Altos Tatras!"
                  ) : locale === "fr" ? (
                    "À l'occasion du 17 novembre, Journée de lutte pour la liberté et la démocratie en République slovaque (Deň boja za slobodu a demokraciu), nous saluons avec émotion le courage civique, l'unité pacifique et l'héritage de la Révolution de velours (Nežná revolúcia). Que le drapeau blanc, bleu et rouge rayonne toujours de liberté, de paix et de prospérité de Bratislava aux Hautes Tatras !"
                  ) : locale === "de" ? (
                    "Zum Tag des Kampfes für Freiheit und Demokratie am 17. November (Deň boja za slobodu a demokraciu) gratulieren wir der Slowakischen Republik herzlich! Wir würdigen den friedlichen Mut der Sanften Revolution (Nežná revolúcia) sowie das Engagement des slowakischen Volkes für Freiheit, Demokratie und Zusammenhalt von Bratislava bis zur Hohen Tatra!"
                  ) : locale === "it" ? (
                    "In occasione del 17 novembre, Giornata della lotta per la libertà e la democrazia in Slovacchia (Deň boja za slobodu a demokraciu), rendiamo omaggio al coraggio civile, all'unità pacifica e allo spirito della Rivoluzione di velluto (Nežná revolúcia). Auguri sinceri di libertà, pace e prosperità sotto il tricolore bianco, blu e rosso!"
                  ) : locale === "pt" ? (
                    "Neste 17 de novembro, Dia da Luta pela Liberdade e Democracia na Eslováquia (Deň boja za slobodu a demokraciu), celebramos a coragem cívica, a união pacífica e o legado da Revolução de Veludo (Nežná revolúcia). Desejamos liberdade duradoura, paz e prosperidade a toda a nação eslovaca!"
                  ) : locale === "ko" ? (
                    "11월 17일 슬로바키아 공화국의 자유와 민주주의 투쟁의 날(Deň boja za slobodu a demokraciu)을 진심으로 축하합니다. 1989년 벨벳 혁명(Nežná revolúcia)의 평화로운 용기와 연대 정신이 브라티슬라바 성에서 타트라 산맥까지 하양·파랑·빨강 삼색기 아래 영원히 빛나기를 기원합니다!"
                  ) : locale === "ar" ? (
                    "بمناسبة يوم النضال من أجل الحرية والديمقراطية في جمهورية سلوفاكيا في 17 نوفمبر (Deň boja za slobodu a demokraciu)، نحيّي روح الشجاعة المدنية والتضامن السلمي للشعب السلوفاكي الصديق، متمنين لسلوفاكيا دوام الحرية والسلام والازدهار!"
                  ) : (
                    "On November 17, Freedom and Democracy Day of the Slovak Republic (Deň boja za slobodu a demokraciu), we warmly honor the civic courage, peaceful solidarity, and enduring legacy of the 1989 Gentle/Velvet Revolution (Nežná revolúcia). From Bratislava Castle along the Danube to the majestic peaks of the High Tatras, may the white, blue, and red banner forever wave in freedom, democracy, and prosperity!"
                  )}
                </p>

                {/* Historic Slovakia Freedom & Velvet Revolution Motto Block */}
                <div className="relative border-l-2 border-rose-400/85 pl-4 py-2.5 bg-blue-500/10 rounded-r-xl max-w-[595px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-sky-200 leading-snug">
                    {"\"Sloboda a demokracia sa rodia z odvahy, pravdy a pokojnej jednoty ľudu.\""}
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-300 mt-1 italic">
                    {locale === "tr"
                      ? "\"Özgürlük ve demokrasi; halkın cesaretinden, hakikatten ve barışçıl birliğinden doğar.\" — 17 Kasım Slovakya Özgürlük ve Demokrasi Günü Kutlu Olsun!"
                      : locale === "es"
                      ? "\"La libertad y la democracia nacen del coraje, la verdad y la unidad pacífica del pueblo.\" — ¡Feliz 17 de Noviembre, Día de la Libertad y la Democracia!"
                      : locale === "fr"
                      ? "\"La liberté et la démocratie naissent du courage, de la vérité et de l'unité pacifique du peuple.\" — Joyeux 17 Novembre en Slovaquie !"
                      : locale === "de"
                      ? "\"Freiheit und Demokratie entstehen aus Mut, Wahrheit und friedlicher Einheit des Volkes.\" — Alles Gute zum 17. November in der Slowakei!"
                      : locale === "it"
                      ? "\"La libertà e la democrazia nascono dal coraggio, dalla verità e dall'unità pacifica del popolo.\" — Felice 17 Novembre in Slovacchia!"
                      : locale === "pt"
                      ? "\"A liberdade e a democracia nascem da coragem, da verdade e da união pacífica do povo.\" — Feliz 17 de Novembro na Eslováquia!"
                      : locale === "ko"
                      ? "\"자유와 민주주의는 국민의 용기와 진실, 그리고 평화로운 연대에서 탄생한다.\" — 11월 17일 슬로바키아 자유와 민주주의의 날 경축!"
                      : locale === "ar"
                      ? "\"الحرية والديمقراطية تولدان من الشجاعة والحقيقة والوحدة السلمية للشعب.\" — يوم سعيد للحرية والديمقراطية في سلوفاكيا!"
                      : "\"Freedom and democracy are born from courage, truth, and the peaceful unity of the people.\" — Happy November 17 Slovakia Freedom and Democracy Day!"}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-rose-400 uppercase mt-2">
                    {"— SLOVENSKÁ REPUBLIKA • NEŽNÁ REVOLÚCIA • 17. NOVEMBER DEŇ BOJA ZA SLOBODU A DEMOKRACIU • STATMATİK"}
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 15 Kasım Fildişi Sahili Ulusal Barış Günü (15 Novembre • Journée Nationale de la Paix - Côte d'Ivoire) Banner */}
        {(activeBanners.includes("ivory_coast_peace") || activeBanners.includes("cote_divoire") || activeBanners.includes("fildisi") || activeBanners.includes("peace_day")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-orange-500/45 bg-gradient-to-r from-orange-950/55 via-[#070b14]/95 to-emerald-950/50 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_50px_rgba(249,115,22,0.22)] transition duration-500 hover:border-emerald-400/75">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-orange-500/35 via-white/25 to-emerald-500/35 opacity-25 blur transition duration-500 group-hover:opacity-40" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-orange-400/50 shadow-[0_0_35px_rgba(16,185,129,0.28)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/ivory_coast_peace_day.jpg"
                    alt="Fildişi Sahili 15 Kasım Ulusal Barış Günü • Côte d'Ivoire 15 Novembre Journée Nationale de la Paix • National Peace Day"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-orange-400/50 bg-orange-500/15 px-3.5 py-1 text-xs font-black text-orange-200 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🇨🇮 15 KASIM • FİLDİŞİ SAHİLİ ULUSAL BARIŞ GÜNÜ (JOURNÉE NATIONALE DE LA PAIX)"
                    : locale === "es"
                    ? "🇨🇮 15 DE NOVIEMBRE • DÍA NACIONAL DE LA PAZ DE COSTA DE MARFIL"
                    : locale === "fr"
                    ? "🇨🇮 15 NOVEMBRE • JOURNÉE NATIONALE DE LA PAIX EN CÔTE D'IVOIRE"
                    : locale === "de"
                    ? "🇨🇮 15. NOVEMBER • NATIONALER FRIEDENSTAG DER CÔTE D'IVOIRE (ELFENBEINKÜSTE)"
                    : locale === "it"
                    ? "🇨🇮 15 NOVEMBRE • GIORNATA NAZIONALE DELLA PACE IN COSTA D'AVORIO"
                    : locale === "pt"
                    ? "🇨🇮 15 DE NOVEMBRO • DIA NACIONAL DA PAZ DA COSTA DO MARFIM"
                    : locale === "ko"
                    ? "🇨🇮 11월 15일 • 코트디부아르 국가 평화의 날 (JOURNÉE NATIONALE DE LA PAIX)"
                    : locale === "ar"
                    ? "🇨🇮 15 نوفمبر • اليوم الوطني للسلام في جمهورية كوت ديفوار (ساحل العاج)"
                    : "🇨🇮 NOVEMBER 15 • CÔTE D'IVOIRE NATIONAL PEACE DAY (JOURNÉE NATIONALE DE LA PAIX)"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Fildişi Sahili'nin 15 Kasım`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-emerald-400">
                        {`Ulusal Barış Günü Kutlu Olsun! 🇨🇮🕊️`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`¡Feliz Día Nacional de la Paz (15 de Noviembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-emerald-400">
                        {`República de Costa de Marfil! 🇨🇮🕊️`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Bonne et Heureuse Journée Nationale de la Paix (15 Novembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-emerald-400">
                        {`République de Côte d'Ivoire ! 🇨🇮🕊️`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Alles Gute zum Nationalen Friedenstag (15. November),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-emerald-400">
                        {`Republik Côte d'Ivoire! 🇨🇮🕊️`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Felice Giornata Nazionale della Pace (15 Novembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-emerald-400">
                        {`Repubblica della Costa d'Avorio! 🇨🇮🕊️`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Feliz Dia Nacional da Paz (15 de Novembro),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-emerald-400">
                        {`República da Costa do Marfim! 🇨🇮🕊️`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`화합과 형제애로 빛나는 평화의 대지,`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-emerald-400">
                        {`11월 15일 코트디부아르 국가 평화의 날을 축하합니다! 🇨🇮🕊️`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`تهانينا الحارة لجمهورية كوت ديفوار الصديقة`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-emerald-400">
                        {`بمناسبة اليوم الوطني للسلام (15 نوفمبر)! 🇨🇮🕊️`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Happy November 15 National Peace Day,`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-emerald-400">
                        {`Republic of Côte d'Ivoire! 🇨🇮🕊️`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[595px]">
                  {locale === "tr" ? (
                    "Batı Afrika'nın misafirperverliği, kardeşliği ve birliğiyle parlayan ülkesi Fildişi Sahili Cumhuriyeti'nin (Côte d'Ivoire) 15 Kasım Ulusal Barış Günü'nü (Journée Nationale de la Paix) en içten dileklerimizle kutluyoruz. Yamoussoukro Barış Bazilikası'ndan Abidjan kıyılarına kadar uzanan hoşgörü, toplumsal uyum ve dayanışma ruhunun; turuncu, beyaz ve yeşil bayrak altında Fildişi Sahili halkına daima huzur, birlik ve refah getirmesini diliyoruz!"
                  ) : locale === "es" ? (
                    "En este 15 de noviembre, Día Nacional de la Paz de Costa de Marfil (Journée Nationale de la Paix), celebramos el espíritu de fraternidad, reconciliación, hospitalidad y armonía del pueblo marfileño. ¡Que la bandera naranja, blanca y verde ondee siempre con paz, unidad y prosperidad desde Yamoussoukro y Abiyán hacia todo el mundo!"
                  ) : locale === "fr" ? (
                    "À l'occasion du 15 novembre, Journée Nationale de la Paix en République de Côte d'Ivoire, nous saluons avec émotion l'esprit de fraternité, de dialogue, d'hospitalité et de cohésion nationale du peuple ivoirien. Que les couleurs orange, blanc et vert rayonnent toujours de paix, d'union et de prospérité de Yamoussoukro à Abidjan !"
                  ) : locale === "de" ? (
                    "Zum Nationalen Friedenstag am 15. November (Journée Nationale de la Paix) gratulieren wir der Republik Côte d'Ivoire herzlich! Wir würdigen das Engagement des ivorischen Volkes für Brüderlichkeit, Dialog, Gastfreundschaft und gesellschaftlichen Zusammenhalt und wünschen dauerhaften Frieden, Einheit und Wohlstand!"
                  ) : locale === "it" ? (
                    "In occasione del 15 novembre, Giornata Nazionale della Pace in Costa d'Avorio (Journée Nationale de la Paix), rendiamo omaggio allo spirito di fratellanza, ospitalità, dialogo e armonia del popolo ivoriano. Auguri sinceri di pace duratura, unità e prosperità sotto il tricolore arancione, bianco e verde!"
                  ) : locale === "pt" ? (
                    "Neste 15 de novembro, Dia Nacional da Paz da Costa do Marfim (Journée Nationale de la Paix), celebramos o espírito de fraternidade, hospitalidade, reconciliação e união do povo marfinense. Desejamos paz duradoura, harmonia e muita prosperidade a toda a nação da Costa do Marfim!"
                  ) : locale === "ko" ? (
                    "11월 15일 코트디부아르 공화국의 국가 평화의 날(Journée Nationale de la Paix)을 진심으로 축하합니다. 야무수크로 평화의 대성당에서 아비장에 이르기까지 코트디부아르 국민의 환대와 연대, 평화의 정신이 주황·하양·초록 삼색기 아래 영원히 빛나기를 기원합니다!"
                  ) : locale === "ar" ? (
                    "بمناسبة اليوم الوطني للسلام في جمهورية كوت ديفوار (ساحل العاج) في 15 نوفمبر (Journée Nationale de la Paix)، نحيّي قيم الإخاء والتسامح والضيافة والوئام الوطني لدى الشعب الإيفواري الصديق، متمنين لكوت ديفوار دوام السلام والوحدة والازدهار!"
                  ) : (
                    "On November 15, National Peace Day of the Republic of Côte d'Ivoire (Journée Nationale de la Paix), we warmly celebrate the enduring spirit of brotherhood, hospitality, national harmony, and reconciliation of the Ivorian people. From the Basilica of Our Lady of Peace in Yamoussoukro to the vibrant shores of Abidjan, may the orange, white, and green banner forever wave in unity, peace, and prosperity!"
                  )}
                </p>

                {/* Historic Côte d'Ivoire Peace Motto & Quote Block */}
                <div className="relative border-l-2 border-emerald-400/85 pl-4 py-2.5 bg-emerald-500/10 rounded-r-xl max-w-[595px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-orange-200 leading-snug">
                    {"\"La paix n'est pas un vain mot, c'est un comportement.\""}
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-300 mt-1 italic">
                    {locale === "tr"
                      ? "\"Barış boş bir söz değil, bir davranış biçimidir.\" — 15 Kasım Fildişi Sahili Ulusal Barış Günü Kutlu Olsun!"
                      : locale === "es"
                      ? "\"La paz no es una palabra vacía, es un comportamiento.\" — ¡Feliz 15 de Noviembre, Día Nacional de la Paz!"
                      : locale === "fr"
                      ? "\"Salut ô terre d'espérance, pays de l'hospitalité !\" — Bonne Journée Nationale de la Paix en Côte d'Ivoire !"
                      : locale === "de"
                      ? "\"Frieden ist kein leeres Wort, sondern eine Haltung.\" — Alles Gute zum Nationalen Friedenstag am 15. November!"
                      : locale === "it"
                      ? "\"La pace non è una parola vana, è un comportamento.\" — Felice 15 Novembre, Giornata Nazionale della Pace!"
                      : locale === "pt"
                      ? "\"A paz não é uma palavra vã, é um comportamento.\" — Feliz 15 de Novembro, Dia Nacional da Paz!"
                      : locale === "ko"
                      ? "\"평화는 빈말이 아니라 행동 양식이다.\" — 11월 15일 코트디부아르 국가 평화의 날 경축!"
                      : locale === "ar"
                      ? "\"السلام ليس مجرد كلمة عابرة، بل هو سلوك ومنهج حياة.\" — يوم وطني سعيد للسلام في كوت ديفوار!"
                      : "\"Peace is not an empty word, it is a way of behavior.\" — Happy November 15 Côte d'Ivoire National Peace Day!"}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-emerald-400 uppercase mt-2">
                    {"— CÔTE D'IVOIRE • UNION – DISCIPLINE – TRAVAIL • 15 NOVEMBRE JOURNÉE NATIONALE DE LA PAIX • STATMATİK"}
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 11 Kasım Polonya Ulusal Bağımsızlık Günü (11 Listopada • Narodowe Święto Niepodległości) Banner */}
        {(activeBanners.includes("poland_independence") || activeBanners.includes("polonya") || activeBanners.includes("poland")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-rose-500/45 bg-gradient-to-r from-rose-950/55 via-[#070b14]/95 to-red-950/45 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_50px_rgba(225,29,72,0.22)] transition duration-500 hover:border-rose-400/75">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-white/30 via-rose-500/35 to-amber-500/25 opacity-25 blur transition duration-500 group-hover:opacity-40" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-rose-400/50 shadow-[0_0_35px_rgba(244,63,94,0.28)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/poland_independence_day.jpg"
                    alt="Polonya 11 Kasım Ulusal Bağımsızlık Günü • 11 Listopada Narodowe Święto Niepodległości • Polish Independence Day"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-rose-400/50 bg-rose-500/15 px-3.5 py-1 text-xs font-black text-rose-200 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🇵🇱 11 KASIM • POLONYA ULUSAL BAĞIMSIZLIK GÜNÜ (NARODOWE ŚWIĘTO NIEPODLEGŁOŚCI)"
                    : locale === "es"
                    ? "🇵🇱 11 DE NOVIEMBRE • DÍA DE LA INDEPENDENCIA NACIONAL DE POLONIA"
                    : locale === "fr"
                    ? "🇵🇱 11 NOVEMBRE • FÊTE NATIONALE DE L'INDÉPENDANCE DE LA POLOGNE"
                    : locale === "de"
                    ? "🇵🇱 11. NOVEMBER • NATIONALER UNABHÄNGIGKEITSTAG POLENS"
                    : locale === "it"
                    ? "🇵🇱 11 NOVEMBRE • FESTA NAZIONALE DELL'INDIPENDENZA DELLA POLONIA"
                    : locale === "pt"
                    ? "🇵🇱 11 DE NOVEMBRO • DIA DA INDEPENDÊNCIA NACIONAL DA POLÔNIA"
                    : locale === "ko"
                    ? "🇵🇱 11월 11일 • 폴란드 독립기념일 (NARODOWE ŚWIĘTO NIEPODLEGŁOŚCI)"
                    : locale === "ar"
                    ? "🇵🇱 11 نوفمبر • عيد الاستقلال الوطني لجمهورية بولندا"
                    : "🇵🇱 NOVEMBER 11 • POLAND NATIONAL INDEPENDENCE DAY (NARODOWE ŚWIĘTO NIEPODLEGŁOŚCI)"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Dost Polonya'nın 11 Kasım`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-300 to-red-500">
                        {`Ulusal Bağımsızlık Günü Kutlu Olsun! 🇵🇱✨`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`¡Feliz Día de la Independencia Nacional (11 de Noviembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-300 to-red-500">
                        {`República de Polonia! 🇵🇱✨`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Joyeuse Fête Nationale de l'Indépendance (11 Novembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-300 to-red-500">
                        {`République de Pologne ! 🇵🇱✨`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Alles Gute zum Nationalen Unabhängigkeitstag (11. November),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-300 to-red-500">
                        {`Republik Polen! 🇵🇱✨`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Felice Festa Nazionale dell'Indipendenza (11 Novembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-300 to-red-500">
                        {`Repubblica di Polonia! 🇵🇱✨`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Feliz Dia da Independência Nacional (11 de Novembro),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-300 to-red-500">
                        {`República da Polônia! 🇵🇱✨`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`자유와 불굴의 의지로 되찾은 주권,`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-300 to-red-500">
                        {`11월 11일 폴란드 독립기념일을 축하합니다! 🇵🇱✨`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`تهانينا الحارة لجمهورية بولندا الصديقة`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-300 to-red-500">
                        {`بمناسبة عيد الاستقلال الوطني (11 نوفمبر)! 🇵🇱✨`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Happy November 11 National Independence Day,`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-300 to-red-500">
                        {`Republic of Poland! 🇵🇱✨`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[595px]">
                  {locale === "tr" ? (
                    "123 yıllık esaretin ardından 11 Kasım 1918'de yeniden bağımsızlığına kavuşan, tarih boyunca 'Lehistan sefiri yoldadır' sözüyle hafızalara kazınan 600 yılı aşkın kadim Türk–Leh dostluğunun ortağı Polonya Cumhuriyeti'nin ve dost Polonya halkının Ulusal Bağımsızlık Günü'nü (Narodowe Święto Niepodległości) en içten dileklerimizle kutluyoruz. Beyaz-kırmızı bayrak Varşova'dan tüm dünyaya barış, özgürlük ve gururla dalgalansın!"
                  ) : locale === "es" ? (
                    "En este 11 de noviembre, Día de la Independencia Nacional de Polonia (Narodowe Święto Niepodległości), celebramos el renacimiento de la soberanía polaca en 1918 tras 123 años de particiones. ¡Enviamos nuestros mejores deseos de paz, libertad y prosperidad al pueblo amigo de Polonia!"
                  ) : locale === "fr" ? (
                    "À l'occasion du 11 novembre, Fête Nationale de l'Indépendance de la Pologne (Narodowe Święto Niepodległości), nous saluons le courage historique d'une nation qui a retrouvé sa souveraineté en 1918 après 123 ans de partitions. Excellente fête nationale et prospérité au peuple polonais !"
                  ) : locale === "de" ? (
                    "Zum Nationalen Unabhängigkeitstag am 11. November (Narodowe Święto Niepodległości) gratulieren wir der Republik Polen herzlich! Wir würdigen die Wiedererlangung der staatlichen Souveränität im Jahr 1918 nach 123 Jahren der Teilung und wünschen dem polnischen Volk Frieden, Freiheit und Wohlstand!"
                  ) : locale === "it" ? (
                    "In occasione dell'11 novembre, Festa Nazionale dell'Indipendenza della Polonia (Narodowe Święto Niepodległości), celebriamo la rinascita della sovranità polacca nel 1918 dopo 123 anni di spartizioni. Auguri sinceri di pace, libertà e prosperità a tutto il popolo polacco!"
                  ) : locale === "pt" ? (
                    "Neste 11 de novembro, Dia da Independência Nacional da Polônia (Narodowe Święto Niepodległości), celebramos a restauração da soberania polonesa em 1918 após 123 anos de partições. Parabéns, paz, liberdade e muita prosperidade ao povo polonês!"
                  ) : locale === "ko" ? (
                    "123년의 시련을 이겨내고 1918년 11월 11일 주권을 되찾은 폴란드 공화국의 독립기념일(Narodowe Święto Niepodległości)을 진심으로 축하합니다. 백적기가 바르샤바 하늘 아래 영원히 자유와 평화로 휘날리기를 기원합니다!"
                  ) : locale === "ar" ? (
                    "بمناسبة عيد الاستقلال الوطني لجمهورية بولندا في 11 نوفمبر (Narodowe Święto Niepodległości)، نحيّي المسيرة التاريخية للشعب البولندي الصديق واستعادة سيادته عام 1918، متمنين لبولندا دوام السلام والحرية والازدهار!"
                  ) : (
                    "On November 11, Poland's National Independence Day (Narodowe Święto Niepodległości), we proudly honor the historic restoration of Polish sovereignty in 1918 after 123 years of partition—and over six centuries of enduring diplomatic friendship. May the white-and-red banner wave high forever in freedom, unity, and peace!"
                  )}
                </p>

                {/* Historic Polish National Anthem & Friendship Quote Block */}
                <div className="relative border-l-2 border-rose-400/85 pl-4 py-2.5 bg-rose-500/10 rounded-r-xl max-w-[595px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-rose-200 leading-snug">
                    {"\"Jeszcze Polska nie zginęła, kiedy my żyjemy!\""}
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-300 mt-1 italic">
                    {locale === "tr"
                      ? "\"Biz yaşadığımız sürece Polonya henüz ölmedi!\" — 11 Listopada Narodowe Święto Niepodległości Kutlu Olsun!"
                      : locale === "es"
                      ? "\"¡Polonia aún no ha perecido mientras nosotros vivamos!\" — ¡Feliz 11 Listopada, Día de la Independencia!"
                      : locale === "fr"
                      ? "\"La Pologne n'a pas encore péri tant que nous vivons !\" — Joyeux 11 Listopada, Fête de l'Indépendance !"
                      : locale === "de"
                      ? "\"Noch ist Polen nicht verloren, solange wir leben!\" — Alles Gute zum 11. Listopada!"
                      : locale === "it"
                      ? "\"La Polonia non è ancora perita finché noi viviamo!\" — Felice 11 Listopada, Festa dell'Indipendenza!"
                      : locale === "pt"
                      ? "\"A Polônia ainda não pereceu enquanto nós vivermos!\" — Feliz 11 Listopada, Dia da Independência!"
                      : locale === "ko"
                      ? "\"우리가 살아 있는 한 폴란드는 결코 무너지지 않았다!\" — 11월 11일 폴란드 독립기념일 경축!"
                      : locale === "ar"
                      ? "\"لم تندثر بولندا ما دمنا نحن أحياء!\" — عيد استقلال وطني سعيد لجمهورية بولندا!"
                      : "\"Poland has not yet perished, so long as we still live!\" — Happy November 11 Polish Independence Day!"}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— MAZUREK DĄBROWSKIEGO (1797 / 1918) • NARODOWE ŚWIĘTO NIEPODLEGŁOŚCI • STATMATİK"}
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 10 Kasım Gazi Mustafa Kemal Atatürk'ü Anma Günü & Saat 09:05 Siren ("Tİ" Sesi) ve Saygı Duruşu Daveti */}
        {(activeBanners.includes("10kasim") || activeBanners.includes("10_kasim") || activeBanners.includes("ataturk")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-amber-500/45 bg-gradient-to-r from-zinc-950/95 via-[#070b14]/98 to-red-950/45 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_55px_rgba(245,158,11,0.22)] transition duration-500 hover:border-amber-400/70">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-amber-500/30 via-red-600/25 to-zinc-800/40 opacity-30 blur transition duration-500 group-hover:opacity-45" />
            <div className="relative flex flex-col lg:flex-row items-center gap-6 sm:gap-8">
              
              {/* Left Column: 09:05 Invitation & Siren ("Tİ") Video + Portrait */}
              <div className="w-full lg:w-[46%] flex flex-col items-center gap-3.5 relative">
                <div className="relative w-full aspect-square max-w-[440px] rounded-2xl overflow-hidden border-2 border-amber-400/50 shadow-[0_0_40px_rgba(245,158,11,0.3)] bg-zinc-950">
                  <video
                    id="ataturk-0905-video"
                    src="/10_kasim_0905_siren.mp4"
                    poster="/10_kasim_ataturk.jpg"
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Quick Interactive Invitation + 09:05 "Tİ" Siren Trigger Bar */}
                <div className="w-full max-w-[440px] flex flex-col sm:flex-row items-center justify-between gap-2.5 rounded-2xl border border-amber-400/35 bg-zinc-900/90 px-4 py-3 shadow-lg">
                  <div className="flex items-center gap-2.5 text-left">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-600/25 border border-red-500/50 text-sm animate-pulse">
                      🔊
                    </span>
                    <div>
                      <div className="text-xs font-black text-amber-300 tracking-wide uppercase">
                        {locale === "tr"
                          ? "Saat 09:05 • Saygı Duruşu & Siren ('Tİ' Sesi)"
                          : "09:05 AM • Moment of Silence & Memorial Siren"}
                      </div>
                      <div className="text-[11px] text-zinc-300">
                        {locale === "tr"
                          ? "Önce 1 dk saygı duruşuna davet, ardından 09:05 Tİ sesi"
                          : "Invitation to 1-min silence followed by the 09:05 siren"}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const vid = document.getElementById("ataturk-0905-video") as HTMLVideoElement | null;
                      if (vid) {
                        vid.currentTime = 0;
                        vid.muted = false;
                        vid.volume = 1;
                        vid.play().catch(() => {});
                      }
                    }}
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-amber-500 px-3.5 py-2 text-xs font-black text-white shadow-md shadow-red-600/30 transition hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <span>▶</span>
                    <span>{locale === "tr" ? "Sesli Başlat (09:05)" : "Play with Siren"}</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Multilingual 10 Kasım Commemoration & Invitation to 1-Minute Silence */}
              <div className="w-full lg:w-[54%] text-center lg:text-left flex flex-col justify-center">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-3.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/15 px-3.5 py-1 text-xs font-black text-amber-300 tracking-wider uppercase select-none">
                    {locale === "tr"
                      ? "🇹🇷 10 KASIM • 1881 – 193∞ • ATATÜRK'Ü ANMA GÜNÜ"
                      : locale === "de"
                      ? "🇹🇷 10. NOVEMBER • 1881 – 193∞ • GEDENKTAG FÜR ATATÜRK"
                      : locale === "fr"
                      ? "🇹🇷 10 NOVEMBRE • 1881 – 193∞ • HOMMAGE À ATATÜRK"
                      : locale === "es"
                      ? "🇹🇷 10 DE NOVIEMBRE • 1881 – 193∞ • HOMENAJE A ATATÜRK"
                      : locale === "pt"
                      ? "🇹🇷 10 DE NOVEMBRO • 1881 – 193∞ • HOMENAGEM A ATATÜRK"
                      : locale === "it"
                      ? "🇹🇷 10 NOVEMBRE • 1881 – 193∞ • COMMEMORAZIONE DI ATATÜRK"
                      : locale === "ko"
                      ? "🇹🇷 11월 10일 • 1881 – 193∞ • 아타튀르크 추모의 날"
                      : locale === "ar"
                      ? "🇹🇷 10 نوفمبر • 1881 – 193∞ • ذكرى رحيل مصطفى كمال أتاتورك"
                      : "🇹🇷 NOVEMBER 10 • 1881 – 193∞ • ATATÜRK MEMORIAL DAY"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/50 bg-red-500/15 px-3 py-1 text-xs font-black text-red-300 tracking-wider uppercase animate-pulse">
                    {locale === "tr" ? "🕘 SAAT 09:05 SAYGI DURUŞU DAVETİ" : "🕘 09:05 AM MOMENT OF SILENCE"}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Saat 09:05'te Duran Zaman Değil,`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-red-400">
                        {`Sonsuzluğa Uzanan Sarsılmaz Vefamızdır! 🇹🇷♾️`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Um 09:05 Uhr steht nicht die Zeit still,`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-red-400">
                        {`Sondern unsere ewige Treue zu Mustafa Kemal Atatürk! 🇹🇷♾️`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`À 09h05, ce n'est pas le temps qui s'arrête,`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-red-400">
                        {`Mais l'hommage éternel d'une nation à Atatürk ! 🇹🇷♾️`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`A las 09:05 no se detiene el tiempo,`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-red-400">
                        {`¡Sino nuestra lealtad eterna a Mustafa Kemal Atatürk! 🇹🇷♾️`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`At 09:05 AM, It Is Not Time That Stops—`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-red-400">
                        {`It Is a Nation's EternalGratitude to Atatürk! 🇹🇷♾️`}
                      </span>
                    </>
                  )}
                </h2>

                {/* 09:05 Pre-Siren Invitation Box */}
                <div className="mb-4 rounded-2xl border border-red-500/40 bg-gradient-to-r from-red-950/60 via-zinc-900/90 to-amber-950/40 p-3.5 sm:p-4 text-left shadow-inner">
                  <div className="flex items-center gap-2 text-xs font-black text-amber-300 uppercase tracking-wider mb-1">
                    <span>🕯️</span>
                    <span>
                      {locale === "tr"
                        ? "SAAT 09:05 ÖNCESİ 1 DAKİKALIK SAYGI DURUŞUNA DAVET"
                        : "INVITATION TO 1-MINUTE MOMENT OF SILENCE AT 09:05 AM"}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-100 font-semibold leading-relaxed">
                    {locale === "tr"
                      ? "Cumhuriyetimizin kurucusu, Büyük Önder Gazi Mustafa Kemal Atatürk'ün ebediyete irtihalinin 88. yıl dönümünde; saat 09:05'te siren ('Tİ') sesiyle birlikte tüm ziyaretçilerimizi ve milletimizi Atamızın aziz hatırası önünde 1 dakikalık saygı duruşuna davet ediyoruz."
                      : "On the 88th anniversary of the passing of Gazi Mustafa Kemal Atatürk, founder of the Republic of Turkey, we invite all our visitors to join a 1-minute moment of silence accompanied by the 09:05 AM memorial siren in honor of his eternal memory."}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[600px]">
                  {locale === "tr" ? (
                    <>
                      Sporda, bilimde, adalette ve hayatın her alanında bizlere hedef gösterdiğin <span className="text-amber-300 font-bold">&ldquo;zeki, çevik ve aynı zamanda ahlaklı&rdquo;</span> olma vizyonu, yürüyüşümüzün değişmez pusulasıdır. Bir çift mavi gözün ışığı 88 yıldır hiç sönmedi, sonsuza dek sönmeyecek. Ruhu şad olsun.
                    </>
                  ) : (
                    <>
                      Your timeless vision of being <span className="text-amber-300 font-bold">&ldquo;smart, agile, and moral&rdquo;</span> in sports, science, justice, and every sphere of life remains our guiding compass. We remember Gazi Mustafa Kemal Atatürk with boundless respect, gratitude, and longing.
                    </>
                  )}
                </p>

                {/* Atatürk Immortal Quote Block */}
                <div className="relative border-l-2 border-amber-400/90 pl-4 py-2.5 bg-amber-500/10 rounded-r-xl max-w-[600px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-amber-100 leading-snug">
                    {locale === "tr"
                      ? "\"Benim naçiz vücudum elbet bir gün toprak olacaktır, fakat Türkiye Cumhuriyeti ilelebet payidar kalacaktır. ... Beni görmek demek mutlaka yüzümü görmek demek değildir. Benim fikirlerimi, benim duygularımı anlıyorsanız ve hissediyorsanız bu kafidir.\""
                      : "\"My mortal body will surely turn to dust one day, but the Republic of Turkey will stand forever. ... To see me does not necessarily mean to see my face. If you understand and feel my thoughts and my feelings, that is enough.\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— GAZİ MUSTAFA KEMAL ATATÜRK (1881 – 193∞) • STATMATİK"}
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 9 Kasım Azerbaycan Devlet Bayrağı Günü (State Flag Day / Dövlət Bayrağı Günü) Banner */}
        {(activeBanners.includes("azerbaijan_flag") || activeBanners.includes("bayrak_gunu") || activeBanners.includes("flag_day")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-sky-400/45 bg-gradient-to-r from-sky-950/50 via-[#060b14]/95 to-emerald-950/45 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_45px_rgba(14,165,233,0.22)] transition duration-500 hover:border-sky-400/70">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-sky-500 via-red-500 to-emerald-500 opacity-20 blur transition duration-500 group-hover:opacity-30" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-sky-400/45 shadow-[0_0_35px_rgba(56,189,248,0.28)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/azerbaijan_flag_day.jpg"
                    alt="Azerbaycan 9 Kasım Devlet Bayrağı Günü • 9 Noyabr Dövlət Bayrağı Günü • Azerbaijan State Flag Day"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-sky-400/45 bg-sky-500/10 px-3.5 py-1 text-xs font-black text-sky-300 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🇦🇿 9 KASIM • AZERBAYCAN DEVLET BAYRAĞI GÜNÜ (DÖVLƏT BAYRAĞI GÜNÜ)"
                    : locale === "es"
                    ? "🇦🇿 9 DE NOVIEMBRE • DÍA DE LA BANDERA ESTATAL DE AZERBAIYÁN"
                    : locale === "fr"
                    ? "🇦🇿 9 NOVEMBRE • JOURNÉE DU DRAPEAU NATIONAL DE L'AZERBAÏDJAN"
                    : locale === "de"
                    ? "🇦🇿 9. NOVEMBER • TAG DER STAATSFLAGGE ASERBAIDSCHANS"
                    : locale === "it"
                    ? "🇦🇿 9 NOVEMBRE • GIORNATA DELLA BANDIERA NAZIONALE DELL'AZERBAIGIAN"
                    : locale === "pt"
                    ? "🇦🇿 9 DE NOVEMBRO • DIA DA BANDEIRA NACIONAL DO AZERBAIJÃO"
                    : locale === "ko"
                    ? "🇦🇿 11월 9일 • 아제르바이잔 국기의 날 (STATE FLAG DAY)"
                    : locale === "ar"
                    ? "🇦🇿 9 نوفمبر • يوم العلم الوطني لجمهورية أذربيجان (STATE FLAG DAY)"
                    : "🇦🇿 NOVEMBER 9 • AZERBAIJAN STATE FLAG DAY (DÖVLƏT BAYRAĞI GÜNÜ)"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Can Azerbaycan'ın 9 Kasım`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-red-400 to-emerald-400">
                        {`Devlet Bayrağı Günü Kutlu Olsun! 🇦🇿✨`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`¡Feliz Día de la Bandera Estatal (9 de Noviembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-red-400 to-emerald-400">
                        {`República de Azerbaiyán! 🇦🇿✨`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Joyeuse Journée du Drapeau National (9 Novembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-red-400 to-emerald-400">
                        {`République d'Azerbaïdjan ! 🇦🇿✨`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Alles Gute zum Tag der Staatsflagge (9. November),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-red-400 to-emerald-400">
                        {`Republik Aserbaidschan! 🇦🇿✨`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Felice Giornata della Bandiera Nazionale (9 Novembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-red-400 to-emerald-400">
                        {`Repubblica dell'Azerbaigian! 🇦🇿✨`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Feliz Dia da Bandeira Nacional (9 de Novembro),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-red-400 to-emerald-400">
                        {`República do Azerbaijão! 🇦🇿✨`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`아제르바이잔 공화국의 자랑스러운`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-red-400 to-emerald-400">
                        {`11월 9일 국기의 날(State Flag Day)을 축하합니다! 🇦🇿✨`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`تهانينا الحارة لجمهورية أذربيجان الشقيقة`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-red-400 to-emerald-400">
                        {`بمناسبة يوم العلم الوطني (9 نوفمبر)! 🇦🇿✨`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Happy November 9 State Flag Day,`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-red-400 to-emerald-400">
                        {`Republic of Azerbaijan! 🇦🇿✨`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[590px]">
                  {locale === "tr" ? (
                    "Türklüğün gök mavisini, çağdaşlığın ve hürriyetin al rengini, medeniyetin yeşilini ay-yıldızla buluşturan üç renkli şanlı bayrağın kabul edildiği 9 Kasım Devlet Bayrağı Günü'nü (Dövlət Bayrağı Günü) en içten dileklerimizle kutluyoruz. Bakü'den Şuşa'ya göklerde gururla dalgalanan kardeş Azerbaycan bayrağı ebediyen var olsun!"
                  ) : locale === "es" ? (
                    "En este 9 de noviembre, Día de la Bandera Estatal (Dövlət Bayrağı Günü), celebramos con orgullo la enseña tricolor azul, roja y verde de la República de Azerbaiyán, símbolo eterno de independencia, modernidad y unidad nacional. ¡Enviamos nuestros mejores deseos de paz y prosperidad al pueblo hermano de Azerbaiyán!"
                  ) : locale === "fr" ? (
                    "À l'occasion de la Journée du Drapeau National le 9 novembre (Dövlət Bayrağı Günü), nous saluons avec honneur le drapeau tricolore bleu, rouge et vert de la République d'Azerbaïdjan, symbole éternel d'indépendance, de liberté et d'unité. Excellente fête nationale au peuple azerbaïdjanais !"
                  ) : locale === "de" ? (
                    "Zum Tag der Staatsflagge am 9. November (Dövlət Bayrağı Günü) gratulieren wir der Republik Aserbaidschan herzlich! Die blau-rot-grüne Trikolore steht als stolzes Symbol für Souveränität, Freiheit und nationale Einheit. Wir wünschen dem aserbaidschanischen Volk Frieden, Wohlstand und Erfolg!"
                  ) : locale === "it" ? (
                    "In occasione della Giornata della Bandiera Nazionale del 9 novembre (Dövlət Bayrağı Günü), celebriamo il tricolore blu, rosso e verde della Repubblica dell'Azerbaigian, simbolo eterno di sovranità, libertà e unità nazionale. Auguri sinceri di pace e prosperità a tutto il popolo azerbaigiano!"
                  ) : locale === "pt" ? (
                    "Neste 9 de novembro, Dia da Bandeira Estatal (Dövlət Bayrağı Günü), saudamos com orgulho o pavilhão tricolor azul, vermelho e verde da República do Azerbaijão, símbolo eterno de independência, liberdade e união nacional. Parabéns e muita prosperidade ao povo azerbaijano!"
                  ) : locale === "ko" ? (
                    "11월 9일 아제르바이잔 국기의 날(Dövlət Bayrağı Günü)을 맞아 독립과 자유, 민족 단결의 상징인 청·적·녹 삼색기가 영원히 드높이 휘날리기를 기원합니다. 아제르바이잔 국민 여러분께 평화와 번영의 축하 인사를 전합니다!"
                  ) : locale === "ar" ? (
                    "بمناسبة يوم العلم الوطني لجمهورية أذربيجان في 9 نوفمبر (Dövlət Bayrağı Günü)، نحيّي بكل فخر واعتزاز الراية ثلاثية الألوان التي تجسد السيادة والحرية والوحدة الوطنية من باكو إلى شوشا. كل عام وشعب أذربيجان الشقيق بخير وازدهار!"
                  ) : (
                    "On November 9, State Flag Day (Dövlət Bayrağı Günü), we proudly honor the tricolor national flag of the Republic of Azerbaijan—uniting sky blue, red, and emerald green with the crescent and eight-pointed star as an eternal symbol of sovereignty, freedom, and national unity. Warmest wishes to the people of Azerbaijan!"
                  )}
                </p>

                {/* Historic Quote Block */}
                <div className="relative border-l-2 border-sky-400/80 pl-4 py-2.5 bg-sky-500/10 rounded-r-xl max-w-[590px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-sky-200 leading-snug">
                    {"\"Bir kərə yüksələn bayraq, bir daha enməz!\""}
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-300 mt-1 italic">
                    {locale === "tr"
                      ? "\"Bir kere yükselen bayrak, bir daha inmez!\" — 9 Noyabr Dövlət Bayrağı Gününüz Mübarək!"
                      : locale === "es"
                      ? "\"¡La bandera que se alza una vez, nunca volverá a bajar!\" — ¡Feliz Día de la Bandera Estatal!"
                      : locale === "fr"
                      ? "\"Le drapeau hissé une fois ne redescendra plus jamais !\" — Joyeuse Journée du Drapeau National !"
                      : locale === "de"
                      ? "\"Eine einmal gehisste Flagge wird niemals wieder sinken!\" — Alles Gute zum Tag der Staatsflagge!"
                      : locale === "it"
                      ? "\"La bandiera innalzata una volta non scenderà mai più!\" — Felice Giornata della Bandiera Nazionale!"
                      : locale === "pt"
                      ? "\"A bandeira erguida uma vez jamais voltará a descer!\" — Feliz Dia da Bandeira Nacional!"
                      : locale === "ko"
                      ? "\"한 번 높이 올린 깃발은 다시는 내려오지 않는다!\" — 아제르바이잔 국기의 날 경축!"
                      : locale === "ar"
                      ? "\"الراية التي ترتفع مرة واحدة لن تنكس أبداً!\" — يوم علم وطني مبارك لأذربيجان!"
                      : "\"The flag once raised will never fall!\" — Happy State Flag Day of Azerbaijan!"}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— MƏHƏMMƏD ƏMİN RƏSULZADƏ • AZƏRBAYCAN DÖVLƏT BAYRAĞI GÜNÜ • STATMATİK"}
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 8 Kasım Azerbaycan Zafer Günü (Victory Day / Zəfər Günü) Banner */}
        {(activeBanners.includes("azerbaijan_victory") || activeBanners.includes("zafer_gunu") || activeBanners.includes("zefer_gunu")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-emerald-400/45 bg-gradient-to-r from-sky-950/45 via-[#060b14]/95 to-emerald-950/50 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_45px_rgba(16,185,129,0.22)] transition duration-500 hover:border-emerald-400/70">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-sky-500 via-red-500 to-emerald-500 opacity-20 blur transition duration-500 group-hover:opacity-30" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-emerald-400/45 shadow-[0_0_35px_rgba(16,185,129,0.28)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/azerbaijan_victory_day.jpg"
                    alt="Azerbaycan 8 Kasım Zafer Günü • 8 Noyabr Zəfər Günü • Azerbaijan Victory Day"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-500/10 px-3.5 py-1 text-xs font-black text-emerald-300 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🇦🇿 8 KASIM • AZERBAYCAN ZAFER GÜNÜ (8 NOYABR ZƏFƏR GÜNÜ)"
                    : locale === "es"
                    ? "🇦🇿 8 DE NOVIEMBRE • DÍA DE LA VICTORIA DE AZERBAIYÁN (ZƏFƏR GÜNÜ)"
                    : locale === "fr"
                    ? "🇦🇿 8 NOVEMBRE • JOUR DE LA VICTOIRE DE L'AZERBAÏDJAN (ZƏFƏR GÜNÜ)"
                    : locale === "de"
                    ? "🇦🇿 8. NOVEMBER • TAG DES SIEGES IN ASERBAIDSCHAN (ZƏFƏR GÜNÜ)"
                    : locale === "it"
                    ? "🇦🇿 8 NOVEMBRE • GIORNO DELLA VITTORIA DELL'AZERBAIGIAN (ZƏFƏR GÜNÜ)"
                    : locale === "pt"
                    ? "🇦🇿 8 DE NOVEMBRO • DIA DA VITÓRIA DO AZERBAIJÃO (ZƏFƏR GÜNÜ)"
                    : locale === "ko"
                    ? "🇦🇿 11월 8일 • 아제르바이잔 전승절 (VICTORY DAY • ZƏFƏR GÜNÜ)"
                    : locale === "ar"
                    ? "🇦🇿 8 نوفمبر • يوم النصر في أذربيجان (VICTORY DAY • ZƏFƏR GÜNÜ)"
                    : "🇦🇿 NOVEMBER 8 • AZERBAIJAN VICTORY DAY (ZƏFƏR GÜNÜ)"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Can Azerbaycan'ın 8 Kasım`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-red-300 to-emerald-400">
                        {`Zafer Günü (Zəfər Günü) Kutlu Olsun! 🇦🇿🌺`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`¡Feliz Día de la Victoria (8 de Noviembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-red-300 to-emerald-400">
                        {`República de Azerbaiyán! 🇦🇿🌺`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Joyeux Jour de la Victoire (8 Novembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-red-300 to-emerald-400">
                        {`République d'Azerbaïdjan ! 🇦🇿🌺`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Alles Gute zum Tag des Sieges (8. November),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-red-300 to-emerald-400">
                        {`Republik Aserbaidschan! 🇦🇿🌺`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Felice Giorno della Vittoria (8 Novembre),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-red-300 to-emerald-400">
                        {`Repubblica dell'Azerbaigian! 🇦🇿🌺`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Feliz Dia da Vitória (8 de Novembro),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-red-300 to-emerald-400">
                        {`República do Azerbaijão! 🇦🇿🌺`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`아제르바이잔 공화국의 영광스러운`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-red-300 to-emerald-400">
                        {`11월 8일 전승절(Zəfər Günü)을 축하합니다! 🇦🇿🌺`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`تهانينا الخالصة لجمهورية أذربيجان الشقيقة`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-red-300 to-emerald-400">
                        {`بمناسبة يوم النصر المجيد (8 نوفمبر)! 🇦🇿🌺`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Happy November 8 Victory Day (Zəfər Günü),`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-red-300 to-emerald-400">
                        {`Republic of Azerbaijan! 🇦🇿🌺`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[590px]">
                  {locale === "tr" ? (
                    "\"Bir millet, iki devlet\" şiarıyla kalplerimizin bir attığı kardeş Azerbaycan'ın, Karabağ'ın incisi ve kültür başkenti Şuşa'yı özgürlüğüne kavuşturarak tarihi zaferini taçlandırdığı 8 Kasım Zafer Günü'nü (Zəfər Günü) büyük bir gurur ve coşkuyla kutluyoruz. Vatan toprağı uğruna can veren tüm aziz şehitlerimizi rahmetle, kahraman gazilerimizi minnetle anıyoruz."
                  ) : locale === "es" ? (
                    "Celebramos con profundo orgullo el 8 de noviembre, Día de la Victoria de Azerbaiyán (Zəfər Günü), fecha histórica marcada por la liberación de Shusha, joya cultural de Karabaj. Honramos con respeto la memoria de los héroes y deseamos paz duradera, unidad y prosperidad al pueblo hermano de Azerbaiyán."
                  ) : locale === "fr" ? (
                    "Nous célébrons avec une grande fierté le 8 novembre, Jour de la Victoire en Azerbaïdjan (Zəfər Günü), commémorant le triomphe historique de Choucha, perle culturelle du Karabagh. Sous le symbole de la fleur Khari Bulbul, nous souhaitons paix, unité et prospérité éternelles au peuple azerbaïdjanais."
                  ) : locale === "de" ? (
                    "Zum Tag des Sieges am 8. November (Zəfər Günü) sprechen wir der Republik Aserbaidschan unsere herzlichsten Glückwünsche aus. Im Zeichen der traditionsreichen Chari-Bülbül-Blume und der Kulturhauptstadt Schuscha gedenken wir der Helden und wünschen dem aserbaidschanischen Volk dauerhaften Frieden und Einheit."
                  ) : locale === "it" ? (
                    "Celebriamo con orgoglio l'8 novembre, Giorno della Vittoria dell'Azerbaigian (Zəfər Günü), che ricorda lo storico trionfo nella perla culturale di Shusha. Nel segno del fiore simbolo Khari Bulbul, auguriamo pace duratura, fratellanza e prosperità a tutto il popolo azerbaigiano."
                  ) : locale === "pt" ? (
                    "Celebramos com grande orgulho o dia 8 de novembro, Dia da Vitória do Azerbaijão (Zəfər Günü), data histórica coroada na joia cultural de Shusha. Sob o símbolo da flor Khari Bulbul, desejamos paz duradoura, união e prosperidade ao povo irmão do Azerbaijão!"
                  ) : locale === "ko" ? (
                    "카라바흐의 문화 수도 슈샤의 역사적인 승리를 기념하는 11월 8일 아제르바이잔 전승절(Zəfər Günü)을 진심으로 축하합니다. 평화와 승리의 상징인 하리뷜뷜(Khari Bulbul) 꽃과 함께 모든 영웅들을 기리며 아제르바이잔 국민의 영원한 평화와 번영을 기원합니다."
                  ) : locale === "ar" ? (
                    "نحتفي بكل فخر واعتزاز بيوم النصر في جمهورية أذربيجان الشقيقة (8 نوفمبر - Zəfər Günü)، الذي تُوّج بتحرير مدينة شوشا التاريخية جوهرة قره باغ. نستذكر تضحيات الشهداء الأبرار ونتمنى لشعب أذربيجان الشقيق دوام العزة والسلام والازدهار."
                  ) : (
                    "On November 8, we proudly celebrate Victory Day of the Republic of Azerbaijan (Zəfər Günü), commemorating the historic liberation of Shusha—the cultural pearl of Karabakh. Under the enduring symbol of the Khari Bulbul flower, we honor the memory of all fallen heroes and wish everlasting peace, unity, and prosperity to the people of Azerbaijan."
                  )}
                </p>

                {/* Karabakh / Brotherhood Quote Block */}
                <div className="relative border-l-2 border-emerald-400/80 pl-4 py-2.5 bg-emerald-500/10 rounded-r-xl max-w-[590px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-emerald-200 leading-snug">
                    {"\"Bir millət, iki dövlət! Qarabağ Azərbaycandır! Zəfər Gününüz Mübarək Olsun!\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— 8 NOYABR ZƏFƏR GÜNÜ • XARIBÜLBÜL • STATMATİK"}
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 8 Kasım Singapur Deepavali / Diwali (Işık Festivali) Banner */}
        {(activeBanners.includes("singapore_deepavali") || activeBanners.includes("deepavali") || activeBanners.includes("diwali")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-amber-400/45 bg-gradient-to-r from-amber-950/50 via-[#060b14]/95 to-purple-950/50 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_45px_rgba(245,158,11,0.22)] transition duration-500 hover:border-amber-400/70">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-amber-500 via-fuchsia-500 to-yellow-400 opacity-20 blur transition duration-500 group-hover:opacity-30" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-amber-400/45 shadow-[0_0_35px_rgba(251,191,36,0.3)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/singapore_deepavali.jpg"
                    alt="Singapur 8 Kasım Deepavali / Diwali (Işık Festivali) • Singapore Festival of Lights"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-500/10 px-3.5 py-1 text-xs font-black text-amber-300 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🇸🇬 8 KASIM • SİNGAPUR DEEPAVALI / DIWALI (IŞIK FESTİVALİ)"
                    : locale === "es"
                    ? "🇸🇬 8 DE NOVIEMBRE • SINGAPUR DEEPAVALI / DIWALI (FESTIVAL DE LAS LUCES)"
                    : locale === "fr"
                    ? "🇸🇬 8 NOVEMBRE • SINGAPOUR DEEPAVALI / DIWALI (FÊTE DES LUMIÈRES)"
                    : locale === "de"
                    ? "🇸🇬 8. NOVEMBER • SINGAPUR DEEPAVALI / DIWALI (LICHTERFEST)"
                    : locale === "it"
                    ? "🇸🇬 8 NOVEMBRE • SINGAPORE DEEPAVALI / DIWALI (FESTA DELLE LUCI)"
                    : locale === "pt"
                    ? "🇸🇬 8 DE NOVEMBRO • SINGAPURA DEEPAVALI / DIWALI (FESTIVAL DAS LUZES)"
                    : locale === "ko"
                    ? "🇸🇬 11월 8일 • 싱가포르 디파발리 / 디왈리 (빛의 축제)"
                    : locale === "ar"
                    ? "🇸🇬 8 نوفمبر • سنغافورة ديبافالي / ديوالي (مهرجان الأنوار)"
                    : "🇸🇬 NOVEMBER 8 • SINGAPORE DEEPAVALI / DIWALI (FESTIVAL OF LIGHTS)"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Singapur'da Işığın ve Umudun Bayramı:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-fuchsia-300">
                        {`Deepavali / Diwali (Işık Festivali) Kutlu Olsun! 🇸🇬🪔✨`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`Fiesta de la Luz y la Armonía en Singapur:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-fuchsia-300">
                        {`¡Feliz Deepavali / Diwali (Festival de las Luces)! 🇸🇬🪔✨`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Célébration de la Lumière et de l'Harmonie à Singapour :`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-fuchsia-300">
                        {`Joyeux Deepavali / Diwali (Fête des Lumières) ! 🇸🇬🪔✨`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`Fest des Lichts und der Harmonie in Singapur:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-fuchsia-300">
                        {`Frohes Deepavali / Diwali (Lichterfest)! 🇸🇬🪔✨`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Festa della Luce e dell'Armonia a Singapore:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-fuchsia-300">
                        {`Felice Deepavali / Diwali (Festa delle Luci)! 🇸🇬🪔✨`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Celebração da Luz e da Harmonia em Singapura:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-fuchsia-300">
                        {`Feliz Deepavali / Diwali (Festival das Luzes)! 🇸🇬🪔✨`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`싱가포르를 수놓는 빛과 희망의 향연:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-fuchsia-300">
                        {`디파발리 / 디왈리(Deepavali) 빛의 축제를 축하합니다! 🇸🇬🪔✨`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`إشراقة النور والأمل والوئام في سنغافورة:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-fuchsia-300">
                        {`مهرجان ديبافالي / ديوالي (مهرجان الأنوار) سعيد! 🇸🇬🪔✨`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Radiant Celebration of Light & Harmony in Singapore:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-fuchsia-300">
                        {`Happy Deepavali / Diwali (Festival of Lights)! 🇸🇬🪔✨`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[590px]">
                  {locale === "tr" ? (
                    "Işığın karanlığa, iyiliğin kötülüğe ve bilginin cehalete karşı zaferini simgeleyen Deepavali (Diwali / Işık Festivali) vesilesiyle; Little India'nın ışıltılı sokaklarından Marina Bay'e kadar bu anlamlı günü büyük bir çok kültürlü uyum içinde kutlayan dost Singapur halkına ve tüm dünyadaki dostlarımıza sağlık, barış, bereket ve mutluluk dileriz."
                  ) : locale === "es" ? (
                    "Con motivo de Deepavali (Diwali / Festival de las Luces), que simboliza el triunfo de la luz sobre la oscuridad y del bien sobre el mal, enviamos nuestros más cálidos deseos de paz, alegría y prosperidad al pueblo de Singapur y a todas las comunidades que celebran esta festividad luminosa en el mundo."
                  ) : locale === "fr" ? (
                    "À l'occasion de Deepavali (Diwali / Fête des Lumières), célébrant la victoire de la lumière sur les ténèbres et du bien sur le mal, nous adressons nos vœux les plus chaleureux de paix, de joie et d'harmonie au peuple de Singapour ainsi qu'à toutes celles et ceux qui fêtent cette journée lumineuse."
                  ) : locale === "de" ? (
                    "Anlässlich von Deepavali (Diwali / Lichterfest), dem strahlenden Symbol für den Sieg des Lichts über die Dunkelheit und des Guten über das Böse, wünschen wir den Menschen in Singapur und allen Feiernden weltweit Frieden, Freude, Harmonie und Wohlstand!"
                  ) : locale === "it" ? (
                    "In occasione di Deepavali (Diwali / Festa delle Luci), che celebra il trionfo della luce sull'oscurità e del bene sul male, rivolgiamo i nostri più calorosi auguri di pace, gioia, armonia e prosperità al popolo di Singapore e a tutti coloro che festeggiano nel mondo."
                  ) : locale === "pt" ? (
                    "Por ocasião do Deepavali (Diwali / Festival das Luzes), que celebra o triunfo da luz sobre a escuridão e do bem sobre o mal, enviamos nossos votos mais calorosos de paz, alegria e prosperidade ao povo de Singapura e a todos que celebram esta data especial!"
                  ) : locale === "ko" ? (
                    "어둠에 대한 빛의 승리, 악에 대한 선의 승리를 상징하는 디파발리(Deepavali / 디왈리 빛의 축제)를 맞아 다문화 화합 속에 축제를 즐기는 싱가포르 국민들과 전 세계 모든 분들의 가정에 평화와 기쁨, 풍요가 가득하기를 기원합니다."
                  ) : locale === "ar" ? (
                    "بمناسبة مهرجان ديبافالي / ديوالي (مهرجان الأنوار) الذي يرمز إلى انتصار النور على الظلام والخير على الشر، نتقدم بأطيب التمنيات بالسلام والسعادة والازدهار لشعب سنغافورة الصديق ولجميع المحتفلين بهذا اليوم المشرق حول العالم."
                  ) : (
                    "Celebrating the triumph of light over darkness, good over evil, and knowledge over ignorance! As glowing clay lamps (diyas) and vibrant Rangoli art illuminate Singapore from Little India to Marina Bay, the StatMatik family wishes a joyous, peaceful, and prosperous Deepavali (Diwali) to Singapore and everyone celebrating worldwide!"
                  )}
                </p>

                {/* Universal Light Quote Block */}
                <div className="relative border-l-2 border-amber-400/80 pl-4 py-2.5 bg-amber-500/10 rounded-r-xl max-w-[590px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-amber-200 leading-snug">
                    {locale === "tr"
                      ? "\"Binlerce kandilin ışığı tek bir mumdan yakılabilir ve o mumun ömrü bundan eksilmez. Paylaşılan mutluluk ve ışık daima çoğalır.\" — Deepavali Nalvazhthukkal!"
                      : "\"Thousands of lamps can be lit from a single candle, and the life of the candle will not be shortened. Happiness and light never decrease by being shared.\" — Happy Deepavali!"}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— SINGAPORE DEEPAVALI / DIWALI (FESTIVAL OF LIGHTS) • STATMATİK"}
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 1-2 Kasım All Saints' Day & All Souls' Day (Azizler Günü ve Tüm Ruhları Anma Günü) Banner */}
        {(activeBanners.includes("allsaints") || activeBanners.includes("allsouls") || activeBanners.includes("all_saints")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-amber-400/40 bg-gradient-to-r from-amber-950/45 via-[#060b14]/95 to-indigo-950/45 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_45px_rgba(245,158,11,0.2)] transition duration-500 hover:border-amber-400/65">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-amber-500 via-yellow-400 to-indigo-600 opacity-20 blur transition duration-500 group-hover:opacity-30" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Commemorative Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-amber-400/45 shadow-[0_0_35px_rgba(251,191,36,0.28)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/all_saints_all_souls_day.jpg"
                    alt="All Saints' Day & All Souls' Day • 1-2 November • StatMatik"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Multilingual Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-500/10 px-3.5 py-1 text-xs font-black text-amber-300 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🕯️ 1–2 KASIM • ALL SAINTS' DAY & ALL SOULS' DAY (AZİZLER VE TÜM RUHLAR GÜNÜ)"
                    : locale === "es"
                    ? "🕯️ 1–2 DE NOVIEMBRE • DÍA DE TODOS LOS SANTOS Y FIELES DIFUNTOS"
                    : locale === "fr"
                    ? "🕯️ 1–2 NOVEMBRE • LA TOUSSAINT & COMMÉMORATION DES FIDÈLES DÉFUNTS"
                    : locale === "de"
                    ? "🕯️ 1.–2. NOVEMBER • ALLERHEILIGEN & ALLERSEELEN"
                    : locale === "it"
                    ? "🕯️ 1–2 NOVEMBRE • OGNISSANTI & COMMEMORAZIONE DEI DEFUNTI"
                    : locale === "pt"
                    ? "🕯️ 1–2 DE NOVEMBRO • DIA DE TODOS OS SANTOS & DIA DE FINADOS"
                    : locale === "ko"
                    ? "🕯️ 11월 1–2일 • 모든 성인의 날 & 위령의 날 (ALL SAINTS' & ALL SOULS' DAY)"
                    : locale === "ar"
                    ? "🕯️ 1–2 نوفمبر • عيد جميع القديسين ويوم تذكار الموتى (ALL SAINTS' & ALL SOULS' DAY)"
                    : "🕯️ NOVEMBER 1–2 • ALL SAINTS' DAY & ALL SOULS' DAY"}
                </span>

                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Işık, Huzur ve Vefa İle:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400">
                        {`All Saints' & All Souls' Day (1–2 Kasım) 🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "es" ? (
                    <>
                      {`Con Luz, Paz y Eterno Recuerdo:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400">
                        {`Día de Todos los Santos y Fieles Difuntos 🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "fr" ? (
                    <>
                      {`Dans la Lumière, la Paix et le Souvenir :`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400">
                        {`La Toussaint & Jour des Défunts 🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "de" ? (
                    <>
                      {`In Licht, Frieden und stillem Gedenken:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400">
                        {`Allerheiligen & Allerseelen 🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "it" ? (
                    <>
                      {`Nella Luce, nella Pace e nel Ricordo:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400">
                        {`Ognissanti e Commemorazione dei Defunti 🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "pt" ? (
                    <>
                      {`Com Luz, Paz e Eterna Saudade:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400">
                        {`Dia de Todos os Santos e Dia de Finados 🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "ko" ? (
                    <>
                      {`빛과 평화, 그리고 영원한 기억 속에서:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400">
                        {`모든 성인의 날 & 위령의 날 🕯️🕊️`}
                      </span>
                    </>
                  ) : locale === "ar" ? (
                    <>
                      {`بنور السلام والوفاء والذكرى الخالدة:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400">
                        {`عيد جميع القديسين ويوم تذكار الموتى 🕯️🕊️`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`In Light, Peace, and Eternal Remembrance:`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400">
                        {`All Saints' Day & All Souls' Day 🕯️🕊️`}
                      </span>
                    </>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed mb-4 max-w-[590px]">
                  {locale === "tr" ? (
                    "1–2 Kasım tarihlerinde tüm dünyada idrak edilen All Saints' Day (Azizler Günü) ve All Souls' Day (Tüm Ruhları Anma Günü) vesilesiyle; iyiliğin, merhametin ve insanlığa ışık tutan değerlerin mirasını selamlıyor, aramızdan ayrılan tüm sevdiklerimizi sevgi, vefa ve huzurla anıyoruz. StatMatik ailesi olarak bu anlamlı günleri kutlayan tüm dostlarımıza içsel huzur, birlik ve esenlik dileriz."
                  ) : locale === "es" ? (
                    "En este 1 y 2 de noviembre, con motivo del Día de Todos los Santos y el Día de los Fieles Difuntos, honramos con amor, gratitud y serenidad la memoria de quienes iluminaron nuestras vidas y ya no están entre nosotros. Desde la familia StatMatik, enviamos nuestros más cálidos deseos de paz, esperanza y unión a todas las familias y comunidades del mundo."
                  ) : locale === "fr" ? (
                    "À l'occasion de la Toussaint et de la Commémoration des fidèles défunts les 1er et 2 novembre, nous saluons avec respect, gratitude et sérénité la mémoire de tous nos proches disparus et de ceux qui ont guidé l'humanité par leur bonté. Toute l'équipe de StatMatik souhaite paix, réconfort et fraternité à toutes celles et ceux qui célèbrent ces journées de recueillement."
                  ) : locale === "de" ? (
                    "Anlässlich von Allerheiligen und Allerseelen am 1. und 2. November gedenken wir in Liebe, Dankbarkeit und Stille all jener Menschen, die unser Leben bereichert haben und in unseren Herzen weiterleben. Die StatMatik-Familie wünscht allen, die diese besonderen Tage begehen, tiefen Frieden, Trost und Verbundenheit."
                  ) : locale === "it" ? (
                    "In occasione di Ognissanti e della Commemorazione dei Defunti (1–2 novembre), ricordiamo con affetto, gratitudine e raccoglimento tutti i nostri cari e coloro che hanno lasciato un'impronta di luce e bontà nel mondo. La famiglia StatMatik augura pace, serenità e vicinanza a tutti coloro che vivono queste giornate della memoria."
                  ) : locale === "pt" ? (
                    "Neste 1 e 2 de novembro, celebrando o Dia de Todos os Santos e o Dia de Finados, prestamos uma homenagem repleta de amor, gratidão e paz à memória de todos os entes queridos que permanecem vivos em nossos corações. A família StatMatik deseja serenidade, esperança e união a todos!"
                  ) : locale === "ko" ? (
                    "11월 1일과 2일, 모든 성인의 날(All Saints' Day)과 위령의 날(All Souls' Day)을 맞아 인류에게 사랑과 선함의 빛을 남긴 이들과 우리 곁을 떠나간 소중한 이들을 따뜻한 마음으로 추모합니다. StatMatik 가족은 이 뜻깊은 날을 기리는 전 세계 모든 분들의 가정에 평화와 위로, 희망이 가득하기를 기원합니다."
                  ) : locale === "ar" ? (
                    "بمناسبة عيد جميع القديسين ويوم تذكار الموتى (1–2 نوفمبر)، نستذكر بكل محبة ووفاء وسكينة أرواح الأحبة الذين رحلوا عن عالمنا وتركوا أثراً طيباً ونوراً خالداً في القلوب. تتمنى أسرة StatMatik السلام والطمأنينة والوئام لجميع الشعوب والمجتمعات حول العالم."
                  ) : (
                    "On November 1 and 2, as communities around the world observe All Saints' Day and All Souls' Day, we honor the enduring legacy of kindness, faith, and humanity, and remember with love and gratitude all the cherished souls who have passed before us. The StatMatik family wishes peace, comfort, and serenity to everyone observing these meaningful days of remembrance."
                  )}
                </p>

                {/* Universal Quote Block */}
                <div className="relative border-l-2 border-amber-400/80 pl-4 py-2.5 bg-amber-500/10 rounded-r-xl max-w-[590px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-amber-200 leading-snug">
                    {locale === "tr"
                      ? "\"Sevgiyle hatırlananlar asla kaybolmaz; bıraktıkları iyilik ve ışık, kalplerimizde sonsuza dek yaşamaya devam eder.\""
                      : locale === "es"
                      ? "\"Aquellos que recordamos con amor nunca desaparecen; su luz y bondad viven para siempre en nuestros corazones.\""
                      : locale === "fr"
                      ? "\"Ceux que nous aimons ne disparaissent jamais ; leur lumière et leur bonté continuent de briller éternellement dans nos cœurs.\""
                      : locale === "de"
                      ? "\"Wer im Herzen seiner Lieben lebt, ist nicht tot; sein Licht und seine Güte leuchten für immer weiter.\""
                      : locale === "it"
                      ? "\"Coloro che ricordiamo con amore non muoiono mai; la loro luce continua a brillare per sempre nei nostri cuori.\""
                      : locale === "pt"
                      ? "\"Aqueles que lembramos com amor jamais partem; sua luz e bondade permanecem vivas para sempre em nossos corações.\""
                      : locale === "ko"
                      ? "\"사랑으로 기억되는 이들은 결코 사라지지 않습니다. 그들이 남긴 선함과 빛은 우리 마음속에 영원히 살아 숨 쉽니다.\""
                      : locale === "ar"
                      ? "\"أولئك الذين نتذكرهم بالمحبة لا يغيبون أبداً؛ فنورهم وخيرهم يبقيان حيّين في قلوبنا إلى الأبد.\""
                      : "\"Those we hold in loving memory never truly leave us; their kindness and light live on forever in our hearts.\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— STATMATİK • ALL SAINTS' & ALL SOULS' DAY (1–2 NOVEMBER)"}
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 28-29 Ekim Cumhuriyet Bayramı (Republic Day of Turkey - 103. Yıl) Banner */}
        {(activeBanners.includes("29ekim") || activeBanners.includes("cumhuriyet") || activeBanners.includes("29_ekim")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-red-500/50 bg-gradient-to-r from-red-950/60 via-[#060b14]/95 to-amber-950/40 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_50px_rgba(227,10,23,0.28)] transition duration-500 hover:border-red-500/70">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-red-600 via-amber-500 to-red-700 opacity-25 blur transition duration-500 group-hover:opacity-35" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Atatürk & Republic Day Portrait */}
              <div className="w-full md:w-[44%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border-2 border-red-500/50 shadow-[0_0_40px_rgba(227,10,23,0.35)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/29_ekim_cumhuriyet.jpg"
                    alt="29 Ekim Cumhuriyet Bayramı - Gazi Mustafa Kemal Atatürk"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-red-950/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Celebration & Social/Sports Integrity Message */}
              <div className="w-full md:w-[56%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-red-500/50 bg-red-500/15 px-3.5 py-1 text-xs font-black text-red-300 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr"
                    ? "🇹🇷 29 EKİM CUMHURİYET BAYRAMI • 103. YIL"
                    : "🇹🇷 OCTOBER 29 • REPUBLIC DAY OF TURKEY (103RD ANNIVERSARY)"}
                </span>
                
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>
                      {`Cumhuriyetimizin 103. Yılı Kutlu Olsun!`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-200 to-red-500">
                        {`Emanete Sadakat ve Adalet İradesiyle! 🇹🇷✨`}
                      </span>
                    </>
                  ) : (
                    <>
                      {`Happy 103rd Anniversary of the Republic of Turkey!`}
                      <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-200 to-red-500">
                        {`Standing Firm for Integrity, Justice & Fair Play! 🇹🇷✨`}
                      </span>
                    </>
                  )}
                </h2>

                <div className="space-y-3 text-base sm:text-lg text-zinc-100 font-medium leading-relaxed mb-4 max-w-[600px]">
                  {locale === "tr" ? (
                    <p>
                      Cumhuriyet, şahsi menfaat odaklarının veya saha arkasında dönen kirli oyunların parçası olamayacak kadar büyüktür. Sporda, adalette ve hayatın her alanında temiz bir gelecek inşa etme kararlılığımızla <span className="text-red-400 font-black">Atatürk&apos;ün askerleriyiz.</span> Emanetine sadakatle, 29 Ekim Cumhuriyet Bayramımız kutlu olsun!
                    </p>
                  ) : (
                    <p>
                      The Republic is far too great to be a part of self-serving interest groups or dirty behind-the-scenes games. With our determination to build a clean future in sports, justice, and every sphere of life, <span className="text-red-400 font-black">we are the soldiers of Atatürk.</span> With unwavering loyalty to his legacy, Happy October 29 Republic Day!
                    </p>
                  )}
                </div>

                {/* Atatürk Quote Block */}
                <div className="relative border-l-2 border-amber-500/80 pl-4 py-2.5 bg-red-950/35 rounded-r-xl max-w-[600px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-amber-200 leading-snug">
                    {locale === "tr"
                      ? "\"Ey Türk istikbalinin evladı! İşte, bu ahval ve şerait içinde dahi vazifen, Türk istiklal ve cumhuriyetini kurtarmaktır! ... Ben sporcunun zeki, çevik ve aynı zamanda ahlaklısını severim.\""
                      : "\"O child of the Turkish future! Even under these circumstances and conditions, your duty is to save Turkish independence and the Republic! ... I like the athlete who is smart, agile, and at the same time moral.\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— GAZİ MUSTAFA KEMAL ATATÜRK • CUMHURİYETİMİZİN KURUCUSU"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {/* Kenya 20 Ekim Mashujaa Day (Kahramanlar Günü / Heroes' Day) Banner */}
        {(activeBanners.includes("kenya_mashujaa") || activeBanners.includes("kenya") || activeBanners.includes("mashujaa")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-emerald-500/40 bg-gradient-to-r from-emerald-950/50 via-[#060b14]/95 to-red-950/40 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_40px_rgba(16,185,129,0.2)] transition duration-500 hover:border-emerald-500/60">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-emerald-600 via-red-600 to-amber-500 opacity-20 blur transition duration-500 group-hover:opacity-30" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-emerald-500/40 shadow-[0_0_35px_rgba(16,185,129,0.25)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/kenya_mashujaa_day.jpg"
                    alt="Kenya 20 Ekim Mashujaa Günü (Kahramanlar Günü) - Kenya Mashujaa Day (Heroes' Day) • Siku ya Mashujaa"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Celebration Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1 text-xs font-black text-emerald-300 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "ar"
                    ? "🇰🇪 20 أكتوبر • يوم الأبطال في كينيا (MASHUJAA DAY)"
                    : locale === "fr"
                    ? "🇰🇪 20 OCTOBRE • JOURNÉE DES HÉROS DU KENYA (MASHUJAA DAY)"
                    : locale === "es"
                    ? "🇰🇪 20 DE OCTUBRE • DÍA DE LOS HÉROES DE KENIA (MASHUJAA DAY)"
                    : locale === "de"
                    ? "🇰🇪 20. OKTOBER • HELDENTAG IN KENIA (MASHUJAA DAY)"
                    : locale === "pt"
                    ? "🇰🇪 20 DE OUTUBRO • DIA DOS HERÓIS DO QUÊNIA (MASHUJAA DAY)"
                    : locale === "it"
                    ? "🇰🇪 20 OTTOBRE • GIORNATA DEGLI EROI DEL KENYA (MASHUJAA DAY)"
                    : locale === "ko"
                    ? "🇰🇪 10월 20일 • 케냐 영웅의 날 (MASHUJAA DAY)"
                    : locale === "tr"
                    ? "🇰🇪 20 EKİM • KENYA MASHUJAA GÜNÜ (KAHRAMANLAR GÜNÜ)"
                    : "🇰🇪 OCTOBER 20 • KENYA MASHUJAA DAY (HEROES' DAY)"}
                </span>
                
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>{`Dost Ülke Kenya'nın`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-red-400">{`20 Ekim Mashujaa Günü (Kahramanlar Günü) Kutlu Olsun! 🇰🇪🛡️` }</span></>
                  ) : locale === "ar" ? (
                    <>{`تهانينا الحارة لجمهورية كينيا الصديقة`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-red-400">{`بمناسبة يوم الأبطال (Mashujaa Day)! 🇰🇪🛡️` }</span></>
                  ) : locale === "fr" ? (
                    <>{`Joyeuse Journée des Héros (Mashujaa Day),`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-red-400">{`République du Kenya ! 🇰🇪🛡️` }</span></>
                  ) : locale === "es" ? (
                    <>{`¡Feliz Día de los Héroes (Mashujaa Day),`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-red-400">{`República de Kenia! 🇰🇪🛡️` }</span></>
                  ) : locale === "de" ? (
                    <>{`Alles Gute zum Mashujaa Day (Heldentag),`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-red-400">{`Republik Kenia! 🇰🇪🛡️` }</span></>
                  ) : locale === "pt" ? (
                    <>{`Feliz Dia dos Heróis (Mashujaa Day),`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-red-400">{`República do Quênia! 🇰🇪🛡️` }</span></>
                  ) : locale === "it" ? (
                    <>{`Felice Giornata degli Eroi (Mashujaa Day),`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-red-400">{`Repubblica del Kenya! 🇰🇪🛡️` }</span></>
                  ) : locale === "ko" ? (
                    <>{`케냐 공화국의 자랑스러운`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-red-400">{`영웅의 날 (Mashujaa Day)을 축하합니다! 🇰🇪🛡️` }</span></>
                  ) : (
                    <>{`Happy Mashujaa Day (Heroes' Day),`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-red-400">{`Republic of Kenya! 🇰🇪🛡️` }</span></>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "tr" ? (
                    "Kenya'nın bağımsızlık mücadelesinde fedakârlıklarıyla tarih yazan özgürlük kahramanlarını (Mashujaa) ve ülkenin birliğine, gelişimine, sporuna ve kültürüne değer katan tüm öncülerini saygıyla anıyor; dost Kenya halkının 20 Ekim Mashujaa Günü'nü (Kahramanlar Günü) en içten dileklerimizle kutluyoruz. Heri ya Siku ya Mashujaa!"
                  ) : locale === "ar" ? (
                    "نستذكر بكل فخر واعتزاز أبطال الحرية والاستقلال في كينيا (Mashujaa) وجميع الرواد الذين ساهموا في نهضة البلاد ووحدتها وتألقها الرياضي والثقافي، ونتقدم بأصدق التهاني للشعب الكيني الصديق بمناسبة يوم الأبطال (20 أكتوبر). Heri ya Siku ya Mashujaa!"
                  ) : locale === "fr" ? (
                    "Nous rendons un vibrant hommage aux héros de l'indépendance du Kenya (Mashujaa) ainsi qu'à toutes les figures qui ont façonné l'unité, le progrès et le rayonnement sportif et culturel de la nation. Excellente fête de Mashujaa Day au peuple kényan ami ! Heri ya Siku ya Mashujaa!"
                  ) : locale === "es" ? (
                    "Rendimos un solemne homenaje a los héroes de la independencia de Kenia (Mashujaa) y a todos los pioneros que han forjado la unidad, el progreso y la grandeza deportiva y cultural de la nación. ¡Feliz Mashujaa Day al pueblo hermano de Kenia! Heri ya Siku ya Mashujaa!"
                  ) : locale === "de" ? (
                    "Wir ehren die Freiheitshelden Kenias (Mashujaa) sowie alle Pioniere, die zur Einheit, Entwicklung und zum sportlichen wie kulturellen Glanz des Landes beigetragen haben, und wünschen dem kenianischen Volk einen stolzen und feierlichen Mashujaa Day! Heri ya Siku ya Mashujaa!"
                  ) : locale === "pt" ? (
                    "Prestando uma calorosa homenagem aos heróis da independência do Quênia (Mashujaa) e a todos aqueles que contribuíram para a união, o desenvolvimento e a grandeza esportiva e cultural da nação. Feliz Mashujaa Day ao povo queniano! Heri ya Siku ya Mashujaa!"
                  ) : locale === "it" ? (
                    "Rendiamo omaggio agli eroi dell'indipendenza del Kenya (Mashujaa) e a tutti i pionieri che hanno contribuito all'unità, al progresso e ai trionfi sportivi e culturali della nazione. Felice Mashujaa Day al popolo keniota! Heri ya Siku ya Mashujaa!"
                  ) : locale === "ko" ? (
                    "케냐의 독립을 위해 헌신한 자유의 영웅들(Mashujaa)과 국가의 단결, 발전, 스포츠 및 문화적 위상을 높인 모든 선구자들에게 깊은 경의를 표하며, 케냐 국민들에게 따뜻한 축하의 인사를 전합니다. Heri ya Siku ya Mashujaa!"
                  ) : (
                    "Honoring the courageous freedom fighters and national heroes (Mashujaa) who sacrificed for Kenya's independence, as well as the everyday champions shaping the nation's unity, progress, and sporting legacy. Warmest wishes to the people of Kenya on Mashujaa Day! Heri ya Siku ya Mashujaa!"
                  )}
                </p>

                {/* Kenyan National Anthem & Harambee Quote Block */}
                <div className="relative border-l-2 border-emerald-500/80 pl-4 py-2 bg-emerald-500/10 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-semibold text-emerald-200 leading-snug">
                    {"\"Natujenge taifa letu, Ee, ndio wajibu wetu, Kenya istahili heshima, Tuungane mikono Pamoja kazini!\""}
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 italic">
                    {locale === "tr"
                      ? "\"Milletimizi birlikte inşa edelim, bu bizim en kutsal görevimizdir; Kenya her türlü onura layıktır, el ele verip birlik içinde çalışalım!\""
                      : locale === "fr"
                      ? "\"Bâtissons notre nation, oui, c'est notre devoir ; le Kenya mérite tout l'honneur, unissons nos mains et travaillons ensemble !\""
                      : locale === "es"
                      ? "\"¡Construyamos nuestra nación, sí, es nuestro deber; Kenia merece todo el honor, unamos nuestras manos trabajando juntos!\""
                      : locale === "de"
                      ? "\"Lasst uns unsere Nation aufbauen, ja, das ist unsere Pflicht; Kenia verdient alle Ehre, lasst uns Hand in Hand zusammenarbeiten!\""
                      : locale === "pt"
                      ? "\"Construamos a nossa nação, sim, é o nosso dever; o Quênia merece toda a honra, demos as mãos trabalhando juntos!\""
                      : locale === "it"
                      ? "\"Costruiamo la nostra nazione, sì, è il nostro dovere; il Kenya merita ogni onore, uniamo le mani lavorando insieme!\""
                      : locale === "ko"
                      ? "\"우리의 조국을 함께 건설하자, 그것이 우리의 의무이니. 케냐는 존경받아 마땅하며, 모두 손을 맞잡고 하나 되어 일하자!\""
                      : locale === "ar"
                      ? "\"فلنبنِ وطننا معاً، نعم، هذا هو واجبنا المقدس؛ كينيا تستحق كل المجد والكرامة، فلنتكاتف يداً بيد في العمل!\""
                      : "\"Let one and all arise with hearts both strong and true; service be our earnest endeavor, and our homeland of Kenya, heritage of splendor, firm may we stand to defend!\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— KENYA MİLLİ MARŞI (EE MUNGU NGUVU YETU) • HARAMBEE • STATMATIK"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {/* Tunus 15 Ekim Tahliye Günü (Tunisia Evacuation Day / Eid al-Jala') Banner */}
        {(activeBanners.includes("tunisia_evacuation") || activeBanners.includes("tunus") || activeBanners.includes("tunisia")) && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-red-500/40 bg-gradient-to-r from-red-950/50 via-[#060b14]/95 to-rose-950/40 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_40px_rgba(239,68,68,0.2)] transition duration-500 hover:border-red-500/60">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-red-600 via-rose-500 to-amber-600 opacity-20 blur transition duration-500 group-hover:opacity-30" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-red-500/40 shadow-[0_0_35px_rgba(239,68,68,0.25)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/tunisia_evacuation_day.jpg"
                    alt="Tunus 15 Ekim Tahliye Günü - Tunisia Evacuation Day • عيد الجلاء"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Celebration Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/10 px-3.5 py-1 text-xs font-black text-rose-300 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "ar"
                    ? "🇹🇳 15 أكتوبر • عيد الجلاء المجيد للجمهورية التونسية"
                    : locale === "fr"
                    ? "🇹🇳 15 OCTOBRE • FÊTE DE L'ÉVACUATION DE TUNISIE"
                    : "🇹🇳 15 EKİM • TUNUS TAHLİYE GÜNÜ (EID AL-JALA')"}
                </span>
                
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>{`Dost ve Kardeş Tunus'un`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-200">{`15 Ekim Tahliye Günü (Evacuation Day) Kutlu Olsun! 🇹🇳🕊️` }</span></>
                  ) : locale === "ar" ? (
                    <>{`هنيئاً للشعب التونسي الشقيق`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-200">{`الذكرى الخالدة لعيد الجلاء المجيد! 🇹🇳🕊️` }</span></>
                  ) : locale === "fr" ? (
                    <>{`À la Tunisie Fraternelle,`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-200">{`Joyeuse Fête de l'Évacuation ! 🇹🇳🕊️` }</span></>
                  ) : (
                    <>{`Happy Evacuation Day,`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-red-200 to-amber-200">{`Republic of Tunisia! 🇹🇳🕊️` }</span></>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "tr" ? (
                    "15 Ekim 1963'te son yabancı askeri birliğin Bizerte'den çekilmesiyle kazanılan tam bağımsızlığı ve Tunus'un sarsılmaz egemenliğini simgeleyen Tahliye Günü'nü (Eid al-Jala') en içten dileklerimizle kutluyor; vatanı ve hürriyeti uğruna can veren tüm şehitleri saygı ve rahmetle anıyoruz."
                  ) : locale === "ar" ? (
                    "نرفع أسمى آيات التهاني والتبريكات إلى الشعب التونسي الشقيق بمناسبة عيد الجلاء (15 أكتوبر 1963)، ذكرى جلاء آخر جندي أجنبي عن بنزرت واستكمال السيادة الوطنية الكاملة، مستذكرين بفخر واعتزاز تضحيات الشهداء الأبرار من أجل حرية الوطن وعزته."
                  ) : locale === "fr" ? (
                    "À l'occasion du 15 octobre, marquant l'évacuation du dernier soldat étranger de Bizerte en 1963 et le parachèvement de la souveraineté nationale, nous adressons nos vœux les plus chaleureux au peuple tunisien frère et rendons un vibrant hommage aux martyrs de la patrie."
                  ) : (
                    "Commemorating the historic departure of the last foreign troops from Bizerte on October 15, 1963, marking the triumph of full sovereignty, territorial integrity, and freedom. Warmest congratulations to the brotherly people of Tunisia on Evacuation Day (Eid al-Jala')!"
                  )}
                </p>

                {/* Tunisian Anthem & Poetic Quote Block */}
                <div className="relative border-l-2 border-red-500/80 pl-4 py-2 bg-red-500/10 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-semibold text-rose-200 leading-snug">
                    {"\"إذا الشَّعْبُ يَوْمَاً أَرَادَ الْحَيَاةَ • فَلا بُدَّ أَنْ يَسْتَجِيبَ الْقَدَر\""}
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 italic">
                    {locale === "tr"
                      ? "\"Eğer bir millet bir gün yaşamayı dilerse, muhakkak kader ona boyun eğer.\""
                      : locale === "fr"
                      ? "\"Lorsqu'un jour le peuple veut vivre, le destin doit nécessairement lui répondre.\""
                      : "\"If a people one day wills to live, destiny must inevitably respond.\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— ABOUL-QACEM ECHEBBI • TUNUS MİLLİ MARŞI (HUMAT AL-HIMA) • STATMATIK"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {/* Dynamic Celebrations Section */}
        {activeBanners.includes("chinanationalday") && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-red-500/40 bg-gradient-to-r from-red-950/50 via-[#060b14]/90 to-amber-950/40 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_40px_rgba(239,68,68,0.2)] transition duration-500 hover:border-red-500/60">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-red-600 via-amber-500 to-red-600 opacity-20 blur transition duration-500 group-hover:opacity-30" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-red-500/50 shadow-[0_0_35px_rgba(239,68,68,0.3)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/china_national_day.jpg"
                    alt="Çin Ulusal Günü - China National Day • 国庆节"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Celebration Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/10 px-3.5 py-1 text-xs font-black text-amber-300 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {"🇨🇳 1 YUÈ 10 RÌ • 庆祝中华人民共和国国庆节"}
                </span>
                
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>{`Çin Halk Cumhuriyeti'nin`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-red-400">{`1 Ekim Ulusal Günü Kutlu Olsun! 🇨🇳✨` }</span></>
                  ) : (
                    <>{`Happy National Day,`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-red-400">{`People's Republic of China! 🇨🇳✨` }</span></>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "tr" ? (
                    "Statmatik ailesi olarak tüm Çin halkının, sporcularının ve iş ortaklarımızın 1 Ekim Ulusal Günü'nü ve Altın Hafta tatilini en içten dileklerimizle kutlar; barış, refah, esenlik ve spor dolu günler dileriz!"
                  ) : (
                    "Wishing a very Happy National Day and a joyous Golden Week holiday to all our Chinese friends, partners, athletes, and community! May this season bring prosperity, harmony, and continued success."
                  )}
                </p>

                {/* Dual-language & Chinese greeting box */}
                <div className="relative border-l-2 border-amber-500/80 pl-4 py-2 bg-amber-500/10 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-semibold text-amber-200 leading-snug">
                    {"\"热烈庆祝中华人民共和国国庆节！祝愿大家节日快乐，阖家幸福，万事如意！\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— STATMATIK • DÜNYA KUPASI 2026 PLATFORMU"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {/* 5 Ekim Dünya Öğretmenler Günü (World Teachers' Day) Banner */}
        {activeBanners.includes("teachersday") && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-amber-500/40 bg-gradient-to-r from-[#0d1728]/95 via-[#060b14]/95 to-amber-950/40 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_45px_rgba(245,158,11,0.2)] transition duration-500 hover:border-amber-500/60">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-blue-700 via-amber-600 to-blue-800 opacity-25 blur transition duration-500 group-hover:opacity-35" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Banner Image */}
              <div className="w-full md:w-[48%] flex justify-center relative">
                <div className="relative w-full aspect-[16/9] md:aspect-video rounded-2xl overflow-hidden border border-amber-500/40 shadow-[0_0_35px_rgba(245,158,11,0.25)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/ogretmenler_gunu.jpg"
                    alt="5 Ekim Dünya Öğretmenler Günü - World Teachers' Day - Statmatik"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04080e]/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Message */}
              <div className="w-full md:w-[52%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3.5 py-1 text-xs font-black text-amber-300 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {"🌍 5 EKİM • DÜNYA ÖĞRETMENLER GÜNÜ"}
                </span>
                
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>{`Geleceğe Işık Tutan Öğretmenlerimizin`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400">{`Dünya Öğretmenler Günü Kutlu Olsun! 📚✨` }</span></>
                  ) : (
                    <>{`Empowering Minds, Shaping the Future`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400">{`Happy World Teachers' Day! 📚✨` }</span></>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "tr" ? (
                    "Fikri hür, vicdanı hür, irfanı hür nesiller yetiştirerek geleceğe ışık tutan; fedakârlığı, sabrı ve emeğiyle dünyayı daha aydınlık bir yer haline getiren tüm öğretmenlerimizin 5 Ekim Dünya Öğretmenler Günü'nü minnetle kutlarız."
                  ) : (
                    "Celebrating the dedication, passion, and wisdom of educators worldwide who inspire young minds and build a brighter tomorrow. Happy World Teachers' Day to all dedicated teachers!"
                  )}
                </p>

                {/* Atatürk quote box */}
                <div className="relative border-l-2 border-amber-500/80 pl-4 py-2.5 bg-amber-500/10 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-semibold text-amber-200 italic leading-snug">
                    {locale === "tr" ? (
                      "\"Milletleri kurtaranlar yalnız ve ancak öğretmenlerdir. Öğretmenden, eğiticiden mahrum bir millet, henüz bir millet adını alma yeteneğini kazanamamıştır.\""
                    ) : (
                      "\"Teachers are the one and only people who save nations. A nation lacking educators and teachers has not yet acquired the competence to be called a nation.\""
                    )}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— GAZİ MUSTAFA KEMAL ATATÜRK • BAŞÖĞRETMEN"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {/* Turkmenistan Remembrance and Mourning Day Banner (Hatyra Güni) */}
        {activeBanners.includes("turkmenistanhatyra") && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-emerald-500/40 bg-gradient-to-r from-[#03150e]/95 via-[#060b14]/95 to-emerald-950/50 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_40px_rgba(16,185,129,0.18)] transition duration-500 hover:border-emerald-500/60">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-emerald-700 via-teal-800 to-emerald-900 opacity-20 blur transition duration-500 group-hover:opacity-30" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Memorial Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-emerald-500/40 shadow-[0_0_35px_rgba(16,185,129,0.25)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/turkmenistan_hatyra_guni.jpg"
                    alt="Türkmenistan Anma ve Yas Günü - National Day of Remembrance and Mourning • Hatyra Güni"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#02100a]/50 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Memorial Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1 text-xs font-black text-emerald-300 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {"🇹🇲 6 OKTÝABR • MILLI HATYRA GÜNI"}
                </span>
                
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>{`Dost ve Kardeş Türkmenistan'ın`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400">{`6 Ekim Anma ve Yas Günü (Hatyra Güni) 🇹🇲🕊️` }</span></>
                  ) : (
                    <>{`Turkmenistan's National Day of`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400">{`Remembrance and Mourning (Hatyra Güni) 🇹🇲🕊️` }</span></>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "tr" ? (
                    "1948 Aşkabat Depremi'nde ve vatan müdafaasında hayatını kaybeden tüm kahramanları ve aziz şehitleri rahmet, hürmet ve derin saygıyla anıyoruz. Ruhları şad, mekanları cennet olsun."
                  ) : (
                    "On this National Day of Remembrance and Mourning, we pay solemn and deepest tribute to all the victims of the 1948 Ashgabat earthquake and all fallen heroes who sacrificed their lives for the motherland. May their souls rest in eternal peace."
                  )}
                </p>

                {/* Poetic Turkmen tribute box */}
                <div className="relative border-l-2 border-emerald-500/80 pl-4 py-2 bg-emerald-500/10 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-semibold text-emerald-200 leading-snug">
                    {"\"Watan ugrunda gurban bolanlaryň we pajygaly ýertitremesiniň pidalarynyň ýagty ýadygärligi ebedi ýüregimizde ýaşar.\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-emerald-400 uppercase mt-2">
                    {"— STATMATIK • DÜNYA KUPASI 2026 PLATFORMU"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {activeBanners.includes("turkmenistan") && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-emerald-500/30 bg-gradient-to-r from-emerald-950/40 via-[#060b14]/90 to-amber-950/30 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_40px_rgba(16,185,129,0.18)] transition duration-500 hover:border-emerald-500/50">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-600 opacity-15 blur transition duration-500 group-hover:opacity-25" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-square max-w-[420px] rounded-2xl overflow-hidden border border-emerald-500/40 shadow-[0_0_35px_rgba(16,185,129,0.25)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/turkmenistan_independence.jpg"
                    alt="Türkmenistan Bağımsızlık Günü - Turkmenistan Independence Day"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Celebration Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1 text-xs font-black text-emerald-300 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {"🇹🇲 27 SENTYABR • TÜRKMENISTANYŇ GARAŞSYZLYK GÜNI"}
                </span>
                
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>{`Kardeş Türkmenistan'ın`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-200 to-amber-300">{`27 Eylül Bağımsızlık Günü Kutlu Olsun! 🇹🇲✨` }</span></>
                  ) : (
                    <>{`Happy Independence Day,`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-200 to-amber-300">{`Brotherly Turkmenistan! 🇹🇲✨` }</span></>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "tr" ? (
                    "Dost ve kardeş Türkmenistan'ın bağımsızlığının yıl dönümünü en içten dileklerimizle kutluyor; kadim Türkmen halkına barış, huzur, refah ve aydınlık bir gelecek diliyoruz. Mukaddes Garaşsyzlyk günüňiz gutly bolsun!"
                  ) : (
                    "Warmest congratulations to the brotherly people of Turkmenistan on the anniversary of Independence Day! Wishing enduring peace, sovereignty, prosperity, and continuous success. Mukaddes Garaşsyzlygyňyz gutly bolsun!"
                  )}
                </p>

                {/* Quote Block */}
                <div className="relative border-l-2 border-emerald-500/70 pl-4 py-2 bg-emerald-500/5 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-medium italic text-emerald-200 leading-snug">
                    {"\"Bir suprada tayyn kylynsa ashlar, / Goteriler ol bagtly bashlar, / Bir bolup basanda barlykly dashlar, / Daglar yranmaz, gopmaz bolar ilimiz.\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-emerald-400 uppercase mt-2">
                    {"— MAGTYMGULY PYRAGY (MAHTUMKULU FİRÂKÎ) • STATMATIK"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {activeBanners.includes("midautumn") && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-amber-500/30 bg-gradient-to-r from-amber-950/30 via-[#060b14]/90 to-indigo-950/40 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_40px_rgba(245,158,11,0.18)] transition duration-500 hover:border-amber-500/50">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-amber-600 via-yellow-500 to-indigo-600 opacity-15 blur transition duration-500 group-hover:opacity-25" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-[4/3] sm:aspect-square md:aspect-[4/3] max-w-[420px] rounded-2xl overflow-hidden border border-amber-500/40 shadow-[0_0_35px_rgba(245,158,11,0.25)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/mid_autumn_festival.jpg"
                    alt="Chuseok, Mid-Autumn Festival & Tsukimi Celebration"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Celebration Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3.5 py-1 text-xs font-black text-amber-300 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {"🌕 CHUSEOK • MID-AUTUMN • TSUKIMI 2026"}
                </span>
                
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "ko" ? (
                    <>{`풍요롭고 행복한`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400">{`한가위 추석 되세요! 🌕🌾` }</span></>
                  ) : locale === "tr" ? (
                    <>{`Chuseok, Güz Ortası & Tsukimi`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400">{`Hasat ve Dolunay Bayramı Kutlu Olsun! 🌕🌾` }</span></>
                  ) : (
                    <>{`Happy Chuseok, Mid-Autumn & Tsukimi!`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400">{`Full Moon & Harvest Festival 🌕🌾` }</span></>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "ko" ? (
                    "한가위 보름달처럼 마음까지 풍성하고 넉넉한 추석 명절 보내시길 바랍니다. 소중한 가족, 친지들과 함께 따뜻한 온정을 나누는 뜻깊은 시간 되시기를 진심으로 기원합니다."
                  ) : locale === "tr" ? (
                    "Güney Kore (Chuseok), Çin, Tayvan, Vietnam, Hong Kong (Güz Ortası Festivali) ve Japonya'da (Tsukimi) aynı gökyüzündeki parlak dolunay altında kutlanan bu kadim hasat, birlik ve şükran bayramını kutluyoruz. Tüm insanlığa bereket, sağlık ve huzur getirmesini dileriz."
                  ) : (
                    "Wishing a joyful and prosperous harvest festival to everyone celebrating Chuseok (Korea), the Mid-Autumn Festival (China, Taiwan, Vietnam, Hong Kong), and Tsukimi (Japan)! Under the glowing harvest full moon, may this season bring peace, health, and abundance to you and your loved ones."
                  )}
                </p>

                {/* Quote Block */}
                <div className="relative border-l-2 border-amber-500/70 pl-4 py-2 bg-amber-500/5 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-medium italic text-amber-200 leading-snug">
                    {locale === "ko" ? (
                      "\"더도 말고 덜도 말고 한가위만 같아라. 둥근 보름달처럼 여러분의 꿈과 희망도 가득 차오르길 소망합니다.\""
                    ) : locale === "tr" ? (
                      "\"Dolunayın ışığı karanlığı nasıl aydınlatıyorsa; paylaşmanın, aile bağlarının ve sevginin bereketi de tüm haneleri öyle aydınlatsın.\""
                    ) : (
                      "\"May the glowing light of the harvest full moon bring warmth, togetherness, and infinite blessings to your home.\""
                    )}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— STATMATIK"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {activeBanners.includes("laborday") && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-blue-500/30 bg-gradient-to-r from-blue-950/30 via-[#060b14]/90 to-red-950/30 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_40px_rgba(59,130,246,0.15)] transition duration-500 hover:border-blue-500/50">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-blue-600 via-red-600 to-blue-600 opacity-15 blur transition duration-500 group-hover:opacity-25" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-[4/3] sm:aspect-square md:aspect-[4/3] max-w-[420px] rounded-2xl overflow-hidden border border-blue-500/30 shadow-[0_0_35px_rgba(59,130,246,0.25)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/labor_day.jpg"
                    alt="Happy Labor Day - USA & Canada"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Celebration Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-blue-500/40 bg-blue-500/10 px-3.5 py-1 text-xs font-black text-blue-400 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {"🇺🇸 🇨🇦 LABOR DAY 2026"}
                </span>
                
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>{`Labor Day (İşçi Bayramı)`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-red-400">{`Kutlu Olsun! 🛠️` }</span></>
                  ) : (
                    <>{`Happy Labor Day!`}<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-red-400">{`Honoring All Workers 🛠️` }</span></>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "tr" ? (
                    "ABD ve Kanada başta olmak üzere, azmi ve emeğiyle geleceği inşa eden, üreten ve değer katan tüm çalışanların Labor Day (İşçi Bayramı) gününü kutluyoruz. Alın teri ve özveriyle dünyayı güzelleştiren herkese saygıyla!"
                  ) : (
                    "Wishing a Happy Labor Day to all hardworking individuals across the United States, Canada, and around the world! Today, we honor the passion, dedication, and resilience of workers who build our communities and shape the future."
                  )}
                </p>

                {/* Quote Block */}
                <div className="relative border-l-2 border-amber-500/70 pl-4 py-2 bg-amber-500/5 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-medium italic text-amber-200 leading-snug">
                    {locale === "tr" ? (
                      "\"Hiçbir başarı tesadüf değildir; her büyük eserin arkasında sarsılmaz bir emek ve özveri yatar.\""
                    ) : (
                      "\"No great achievement comes by chance; behind every triumph lies dedicated labor, resilience, and passion.\""
                    )}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— STATMATIK"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {activeBanners.includes("psg") && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-blue-500/20 bg-gradient-to-r from-blue-950/20 via-[#060b14]/80 to-zinc-950/40 p-6 sm:p-8 backdrop-blur-md shadow-2xl transition duration-500 hover:border-blue-500/30">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-blue-650 to-red-650 opacity-10 blur transition duration-500 group-hover:opacity-15" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[42%] flex justify-center relative">
                <div className="relative w-full aspect-[4/3] sm:aspect-square md:aspect-[5/4] max-w-[380px] rounded-2xl overflow-hidden border border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.25)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/psg_champions_league.png"
                    alt="PSG UEFA Champions League Back-to-Back Champions"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 via-transparent to-transparent" />
                </div>
              </div>

              {/* Celebration Message */}
              <div className="w-full md:w-[58%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-black text-blue-400 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "fr" ? "🏆 LIGUE DES CHAMPIONS" : locale === "tr" ? "🏆 ŞAMPİYONLAR LİGİ" : "🏆 CHAMPIONS LEAGUE"}
                </span>
                
                <h2 className="text-xl sm:text-2xl font-black text-white leading-tight mb-3">
                  {locale === "fr" ? (
                    <>{`Paris Saint-Germain (PSG)`}<br />{`sacré champion d'Europe pour la deuxième fois consécutive ! 🏆`}</>
                  ) : locale === "tr" ? (
                    <>{`Paris Saint-Germain (PSG)`}<br />{`Üst Üste İkinci Kez Avrupa Şampiyonu! 🏆`}</>
                  ) : (
                    <>{`Paris Saint-Germain (PSG)`}<br />{`crowned champions of Europe for the second consecutive year! 🏆`}</>
                  )}
                </h2>

                <p className="text-sm text-zinc-300 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "fr" ? (
                    "L'Europe reste rouge et bleu ! Grâce à un jeu collectif spectaculaire et une force mentale hors du commun, le Paris Saint-Germain réalise un doublé historique en conservant son titre de vainqueur de l'UEFA Champions League. Nous célébrons avec fierté ce triomphe légendaire qui confirme la domination parisienne sur le football européen !"
                  ) : locale === "tr" ? (
                    "Avrupa kırmızı ve maviye boyanmaya devam ediyor! Olağanüstü takım oyunu ve sarsılmaz inancıyla Paris Saint-Germain, UEFA Şampiyonlar Ligi şampiyonluk unvanını koruyarak tarihi bir üst üste zafer (doublé) elde etti. Paris'in Avrupa futbolundaki hakimiyetini taçlandıran bu efsanevi zaferi gururla kutluyoruz!"
                  ) : (
                    "Europe remains red and blue! Driven by spectacular teamwork and extraordinary mental strength, Paris Saint-Germain secures a historic back-to-back triumph by retaining the UEFA Champions League title. We proudly celebrate this legendary victory that cements Paris's dominance over European football!"
                  )}
                </p>

                {/* Quote Block */}
                <div className="relative border-l-2 border-red-500/60 pl-4 py-1.5 bg-red-500/5 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-medium italic text-red-300 leading-snug">
                    {locale === "fr" ? (
                      `"Un combat héroïque, une victoire méritée. Paris conserve sa couronne et trône au sommet de l'Europe !"`
                    ) : locale === "tr" ? (
                      `"Kahramanca bir mücadele, hak edilmiş bir zafer. Paris tacını koruyor ve Avrupa'nın zirvesindeki yerini sağlamlaştırıyor!"`
                    ) : (
                      `"A heroic battle, a well-deserved victory. Paris keeps its crown and reigns at the absolute summit of Europe!"`
                    )}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-red-400 uppercase mt-2">
                    {locale === "fr" ? "— PARIS CHAMPION" : locale === "tr" ? "— ŞAMPİYON PARİS" : "— PARIS CHAMPIONS"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {activeBanners.includes("kurban") && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-emerald-500/20 bg-gradient-to-r from-emerald-950/20 via-[#060b14]/85 to-zinc-950/40 p-6 sm:p-8 backdrop-blur-md shadow-2xl transition duration-500 hover:border-emerald-500/30">
            
            {/* Custom Animations for Eid */}
            <style dangerouslySetInnerHTML={{ __html: `
              @keyframes float-eid {
                0% { transform: translateY(80px) scale(0.6) rotate(0deg); opacity: 0; }
                15% { opacity: 0.5; }
                85% { opacity: 0.5; }
                100% { transform: translateY(-280px) scale(1.1) rotate(15deg); opacity: 0; }
              }
              .eid-star-1 { animation: float-eid 9s infinite ease-in-out; left: 15%; animation-delay: 0s; }
              .eid-star-2 { animation: float-eid 12s infinite ease-in-out; left: 35%; animation-delay: 3.5s; }
              .eid-star-3 { animation: float-eid 8s infinite ease-in-out; left: 55%; animation-delay: 1.2s; }
              .eid-star-4 { animation: float-eid 10s infinite ease-in-out; left: 78%; animation-delay: 5s; }
            `}} />

            {/* Eid Particle elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
              <span className="absolute text-2xl eid-star-1 select-none">✨</span>
              <span className="absolute text-xl eid-star-2 select-none">🌙</span>
              <span className="absolute text-2xl eid-star-3 select-none">🕌</span>
              <span className="absolute text-xl eid-star-4 select-none">✨</span>
            </div>

            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-emerald-600 to-amber-500 opacity-10 blur transition duration-500 group-hover:opacity-15" />
            
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8 z-10">
              
              {/* Celebration Graphic */}
              <div className="w-full md:w-[42%] flex justify-center relative">
                <div className="relative w-full aspect-[4/3] sm:aspect-square md:aspect-[5/4] max-w-[380px] rounded-2xl overflow-hidden border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.25)] bg-[#070b13] flex flex-col items-center justify-center p-4 transition-all duration-300">
                  {/* Beautiful Glowing Mosque & Crescent Moon Graphic */}
                  <svg viewBox="0 0 200 200" className="w-[85%] h-[85%]">
                    {/* Crescent Moon */}
                    <path d="M 120 40 A 50 50 0 1 0 160 110 A 42 42 0 1 1 120 40 Z" fill="#fbbf24" filter="drop-shadow(0 0 8px rgba(251,191,36,0.5))" />
                    
                    {/* Stars */}
                    <circle cx="60" cy="50" r="1.5" fill="#fff" opacity="0.8" />
                    <circle cx="85" cy="35" r="2" fill="#fff" filter="drop-shadow(0 0 2px #fff)" />
                    <circle cx="150" cy="30" r="1.5" fill="#fff" opacity="0.5" />
                    <circle cx="45" cy="80" r="2.5" fill="#fbbf24" filter="drop-shadow(0 0 3px #fbbf24)" />
                    
                    {/* Mosque Dome Base */}
                    <rect x="50" y="140" width="100" height="30" rx="3" fill="#047857" />
                    {/* Mosque Main Dome */}
                    <path d="M 65 140 C 65 95 135 95 135 140 Z" fill="#059669" />
                    {/* Dome Pinnacle */}
                    <line x1="100" y1="95" x2="100" y2="85" stroke="#fbbf24" strokeWidth="2" />
                    <path d="M 98 85 L 102 85 L 100 81 Z" fill="#fbbf24" />
                    
                    {/* Minaret Left */}
                    <rect x="35" y="110" width="12" height="60" rx="1" fill="#065f46" />
                    <path d="M 32 110 L 50 110 L 41 98 Z" fill="#fbbf24" />
                    
                    {/* Minaret Right */}
                    <rect x="153" y="110" width="12" height="60" rx="1" fill="#065f46" />
                    <path d="M 150 110 L 168 110 L 159 98 Z" fill="#fbbf24" />
                    
                    {/* Arch Door */}
                    <path d="M 90 170 C 90 152 110 152 110 170 Z" fill="#064e3b" />
                  </svg>
                  
                  <div className="absolute bottom-4 left-0 right-0 text-center">
                    <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-[3px] bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-500/20">
                      KURBAN BAYRAMI
                    </span>
                  </div>
                </div>
              </div>

              {/* Celebration Message */}
              <div className="w-full md:w-[58%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-black text-emerald-400 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {"🕌 BAYRAMINIZ KUTLU OLSUN"}
                </span>
                
                <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    "Kurban Bayramınız Mübarek Olsun! 💫"
                  ) : (
                    "Eid al-Adha Mubarak! 💫"
                  )}
                </h2>

                <p className="text-base sm:text-lg text-zinc-200 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "tr" ? (
                    "Kurban Bayramı'nın ülkemize, milletimize ve tüm insanlığa barış, huzur, sağlık ve mutluluk getirmesini dileriz. Sevdiklerinizle birlikte nice mutlu ve huzurlu bayramlara!"
                  ) : (
                    "We wish Eid al-Adha brings peace, serenity, health, and happiness to you, your family, and all humanity. Have a blessed and joyful holiday with your loved ones!"
                  )}
                </p>

                {/* Islamic/Tradition quote or message */}
                <div className="relative border-l-2 border-amber-500/60 pl-4 py-1.5 bg-amber-500/5 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-semibold italic text-amber-300 leading-snug">
                    {locale === "tr" ? (
                      "\"Bayramlar, kırgınlıkların unutulduğu, sevgi ve saygının katlanarak çoğaldığı en özel günlerdir. Paylaştıkça çoğalan kurban ibadetinin kabul olmasını dileriz.\""
                    ) : (
                      "\"Holidays are the most special days when resentments are forgotten, and love and respect multiply. We wish that the sacrifices shared bring blessing and unity.\""
                    )}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— Statmatik Ekibi"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {activeBanners.includes("istanbul") && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-red-500/20 bg-gradient-to-r from-red-950/20 via-[#060b14]/80 to-zinc-950/40 p-6 sm:p-8 backdrop-blur-md shadow-2xl transition duration-500 hover:border-red-500/30">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-red-750 to-amber-650 opacity-10 blur transition duration-500 group-hover:opacity-15" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8 animate-fade-in">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[42%] flex justify-center relative">
                <div className="relative w-full aspect-[4/3] sm:aspect-square md:aspect-[5/4] max-w-[380px] rounded-2xl overflow-hidden border border-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.25)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/istanbul_conquest.png"
                    alt="İstanbul'un Fethi'nin 573. Yıl Dönümü"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 via-transparent to-transparent" />
                </div>
              </div>

              {/* Celebration Message */}
              <div className="w-full md:w-[58%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-black text-red-400 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {locale === "tr" ? "🇹🇷 İSTANBUL'UN FETHİ" : "🏰 CONQUEST OF ISTANBUL"}
                </span>
                
                <h2 className="text-xl sm:text-2xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>{`İstanbul'un Fethi'nin`}<br />{`573. Yıl Dönümü Kutlu Olsun! 🏰`}</>
                  ) : (
                    <>{`Happy 573rd Anniversary of`}<br />{`the Conquest of Istanbul! 🏰`}</>
                  )}
                </h2>

                <p className="text-sm text-zinc-300 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "tr" ? (
                    "29 Mayıs 1453'te, askeri dehası ve sarsılmaz inancıyla bir çağı kapatıp yeni bir çağ açan Fatih Sultan Mehmet Han ve kahraman ordusunu rahmet, minnet ve saygıyla anıyoruz. Tarihin akışını değiştiren bu şanlı zafer, milletimizin gücünün ve azminin en büyük nişanesidir."
                  ) : (
                    "On May 29, 1453, Sultan Mehmed the Conqueror and his heroic army reshaped history, bringing an end to an era and ushering in a new one. We commemorate with respect, gratitude, and mercy the legacy of this glorious victory that stands as a symbol of determination and vision."
                  )}
                </p>

                {/* Quote Block */}
                <div className="relative border-l-2 border-amber-500/60 pl-4 py-1.5 bg-amber-500/5 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-medium italic text-amber-300 leading-snug">
                    {locale === "tr" ? (
                      `"Ya ben İstanbul'u alırım, ya İstanbul beni!"`
                    ) : (
                      `"Either I will conquer Istanbul, or Istanbul will conquer me!"`
                    )}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {locale === "tr" ? "— FATİH SULTAN MEHMET" : "— SULTAN MEHMED THE CONQUEROR"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {activeBanners.includes("30agustos") && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-red-500/30 bg-gradient-to-r from-red-950/30 via-[#060b14]/90 to-zinc-950/50 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_40px_rgba(220,38,38,0.15)] transition duration-500 hover:border-red-500/50">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-red-600 via-amber-600 to-red-600 opacity-15 blur transition duration-500 group-hover:opacity-25" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[45%] flex justify-center relative">
                <div className="relative w-full aspect-[4/3] sm:aspect-square md:aspect-[4/3] max-w-[420px] rounded-2xl overflow-hidden border border-red-500/30 shadow-[0_0_35px_rgba(239,68,68,0.3)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <picture>
                    <source media="(max-width: 640px)" srcSet="/30-agustos-9x16.jpeg" />
                    <img
                      src="/30-agustos.jpeg"
                      alt="30 Ağustos Zafer Bayramı"
                      className="w-full h-full object-cover select-none pointer-events-none"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Celebration Message */}
              <div className="w-full md:w-[55%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/10 px-3.5 py-1 text-xs font-black text-red-400 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {"🇹🇷 30 AĞUSTOS ZAFER BAYRAMI"}
                </span>
                
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>{`30 Ağustos Zafer Bayramımız`}<br /><span className="text-red-500">{`Kutlu Olsun!` }</span></>
                  ) : (
                    <>{`Happy August 30`}<br /><span className="text-red-500">{`Victory Day!` }</span></>
                  )}
                </h2>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "tr" ? (
                    "Büyük Taarruz'un 104. yılında; başta Gazi Mustafa Kemal Atatürk ve silah arkadaşları olmak üzere, bu toprakları bize vatan kılan tüm kahramanlarımızı saygı, rahmet ve minnetle anıyoruz."
                  ) : (
                    "On the 104th anniversary of the Great Offensive, we remember with respect, mercy, and gratitude all our heroes, especially Gazi Mustafa Kemal Atatürk and his comrades in arms."
                  )}
                </p>

                {/* Quote Block */}
                <div className="relative border-l-2 border-amber-500/70 pl-4 py-2 bg-amber-500/5 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-medium italic text-amber-200 leading-snug">
                    {locale === "tr" ? (
                      "\"Zafer, 'Zafer benimdir' diyebilenindir. Başarı ise, 'Başaracağım' diye başlayarak sonunda 'Başardım' diyebilenindir.\""
                    ) : (
                      "\"Victory is for those who can say 'Victory is mine'. Success belongs to those who start saying 'I will succeed' and end up saying 'I succeeded'.\""
                    )}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— MUSTAFA KEMAL ATATÜRK"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {activeBanners.includes("19mayis") && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-red-500/20 bg-gradient-to-r from-red-950/20 via-[#060b14]/80 to-zinc-950/40 p-6 sm:p-8 backdrop-blur-md shadow-2xl transition duration-500 hover:border-red-500/30">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-red-600 to-amber-600 opacity-10 blur transition duration-500 group-hover:opacity-15" />
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              
              {/* Celebration Image */}
              <div className="w-full md:w-[42%] flex justify-center relative">
                <div className="relative w-full aspect-[4/3] sm:aspect-square md:aspect-[5/4] max-w-[380px] rounded-2xl overflow-hidden border border-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.25)] bg-zinc-900 group-hover:scale-[1.01] transition-transform duration-300">
                  <img
                    src="/19_mayis_celebration.png"
                    alt="19 Mayıs Atatürk'ü Anma, Gençlik ve Spor Bayramı"
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 via-transparent to-transparent" />
                </div>
              </div>

              {/* Celebration Message */}
              <div className="w-full md:w-[58%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-black text-red-400 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {"🇹🇷 19 MAYIS ÖZEL"}
                </span>
                
                <h2 className="text-xl sm:text-2xl font-black text-white leading-tight mb-3">
                  {locale === "tr" ? (
                    <>{`19 Mayıs Atatürk'ü Anma,`}<br />{`Gençlik ve Spor Bayramı Kutlu Olsun!`}</>
                  ) : (
                    <>{`Commemoration of Atatürk,`}<br />{`Youth and Sports Day Happy May 19th!`}</>
                  )}
                </h2>

                <p className="text-sm text-zinc-300 leading-relaxed mb-4 max-w-[580px]">
                  {locale === "tr" ? (
                    "Gazi Mustafa Kemal Atatürk'ün Samsun'a çıkışıyla yaktığı bağımsızlık meşalesini bugün de aynı coşku ve inançla taşıyoruz. Atatürk'ün Türk gençliğine armağan ettiği bu kutlu bayram hepimize kutlu olsun!"
                  ) : (
                    "We carry the independence torch lit by Gazi Mustafa Kemal Atatürk with his landing in Samsun, with the same enthusiasm and faith today. Happy May 19th to all of us!"
                  )}
                </p>

                {/* Quote Block */}
                <div className="relative border-l-2 border-amber-500/60 pl-4 py-1.5 bg-amber-500/5 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-xs sm:text-sm font-medium italic text-amber-300 leading-snug">
                    {"\"Ey Türk gençliği! Birinci vazifen; Türk istiklalini, Türk cumhuriyetini, ilelebet muhafaza ve müdafaa etmektir. Muhtaç olduğun kudret, damarlarındaki asil kanda mevcuttur!\""}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-amber-400 uppercase mt-2">
                    {"— MUSTAFA KEMAL ATATÜRK"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {activeBanners.includes("birthday") && (
          <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-pink-500/20 bg-gradient-to-r from-purple-950/20 via-[#060b14]/85 to-zinc-950/40 p-6 sm:p-8 backdrop-blur-md shadow-2xl transition duration-500 hover:border-pink-500/30">
            
            {/* Custom Animations for Birthday Balloons */}
            <style dangerouslySetInnerHTML={{ __html: `
              @keyframes float-balloon {
                0% { transform: translateY(150px) scale(0.6) rotate(0deg); opacity: 0; }
                15% { opacity: 0.6; }
                85% { opacity: 0.6; }
                100% { transform: translateY(-380px) scale(1.1) rotate(25deg); opacity: 0; }
              }
              .balloon-1 { animation: float-balloon 8s infinite ease-in-out; left: 10%; animation-delay: 0s; }
              .balloon-2 { animation: float-balloon 11s infinite ease-in-out; left: 25%; animation-delay: 3s; }
              .balloon-3 { animation: float-balloon 7s infinite ease-in-out; left: 48%; animation-delay: 1s; }
              .balloon-4 { animation: float-balloon 9s infinite ease-in-out; left: 72%; animation-delay: 4.5s; }
              .balloon-5 { animation: float-balloon 12s infinite ease-in-out; left: 88%; animation-delay: 1.5s; }
            `}} />

            {/* Balloon Particles container */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
              <span className="absolute text-3xl balloon-1 select-none">🎈</span>
              <span className="absolute text-4xl balloon-2 select-none">🎁</span>
              <span className="absolute text-3xl balloon-3 select-none">🎈</span>
              <span className="absolute text-2xl balloon-4 select-none">✨</span>
              <span className="absolute text-4xl balloon-5 select-none">🎈</span>
            </div>

            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-pink-600 to-purple-600 opacity-10 blur transition duration-500 group-hover:opacity-15" />
            
            <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8 z-10">
              
              {/* Celebration Interactive Component */}
              <div className="w-full md:w-[42%] flex justify-center relative">
                <BirthdayCake />
              </div>

              {/* Celebration Message */}
              <div className="w-full md:w-[58%] text-center md:text-left flex flex-col justify-center">
                <span className="inline-flex self-center md:self-start items-center gap-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 px-3.5 py-1 text-xs font-black text-pink-400 tracking-wider uppercase mb-3.5 select-none animate-pulse">
                  {"🎉 DOĞUM GÜNÜ ÖZEL"}
                </span>
                
                <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-3">
                  {"İyi ki Doğdun! 🎂"}
                </h2>

                <p className="text-base sm:text-lg text-zinc-200 font-semibold leading-relaxed mb-4 max-w-[580px]">
                  {"En kıymetlimiz Mehmet Ali Hayri, yeni yaşının sana her zaman sağlık, mutluluk ve başarı getirmesini diliyoruz."}
                </p>

                {/* Love quote / signature block */}
                <div className="relative border-l-2 border-pink-500/60 pl-4 py-1.5 bg-pink-500/5 rounded-r-xl max-w-[580px] text-left">
                  <p className="text-sm font-bold text-pink-300 leading-snug">
                    {"Seni çok seviyoruz! İyi ki varsın! ❤️"}
                  </p>
                  <span className="block text-[10px] font-black tracking-widest text-pink-400 uppercase mt-2">
                    {"— AİLEN"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
        )}

        {activeBanners.includes("statmatik_promo") && (() => {
          const activePromo = promoDict[locale in promoDict ? (locale as keyof typeof promoDict) : "en"];
          const displayText = locale === "tr" && currentDate
            ? getPromoText(currentDate)
            : activePromo.text;
          const splitParts = displayText.includes("statmatik.com")
            ? displayText.split("statmatik.com")
            : [displayText, ""];
          return (
            <div className="w-full mb-12 relative group rounded-3xl overflow-hidden border border-emerald-500/20 bg-gradient-to-r from-emerald-950/20 via-[#060b14]/85 to-zinc-950/40 p-6 sm:p-8 backdrop-blur-md shadow-2xl transition duration-500 hover:border-emerald-500/30">
              <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-600 opacity-10 blur transition duration-500 group-hover:opacity-15" />
              <div className="relative flex flex-col md:flex-row items-center gap-4 sm:gap-6 z-10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-400/20">
                  <span className="text-2xl animate-bounce">⚽</span>
                </div>
                <div className="text-center md:text-left">
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-black text-emerald-400 uppercase mb-2 select-none">
                    {locale === "tr" ? "🔥 GERİ SAYIM BAŞLADI" : "🔥 COUNTDOWN STARTED"}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-white mb-2">
                    {activePromo.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-semibold">
                    {splitParts[0]}
                    {displayText.includes("statmatik.com") && (
                      <span className="text-emerald-400 font-extrabold underline decoration-emerald-400/30 underline-offset-4">statmatik.com</span>
                    )}
                    {splitParts[1]}
                  </p>
                </div>
              </div>
            </div>
          );
        })()}

        <div className="grid w-full gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-2">
          {/* 1. MinMat Card */}
          <Link href="/minmat" className="group relative">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-blue-500 to-indigo-600 opacity-20 blur transition duration-500 group-hover:opacity-40" />
            <div className="relative flex h-full flex-col items-center justify-between rounded-3xl border border-white/10 bg-[#060b14] p-8 text-center transition-transform duration-300 group-hover:-translate-y-2">
              <div>
                <div className="mb-6 mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-500/10 ring-1 ring-blue-400/20 shadow-[0_0_30px_rgba(59,130,246,0.1)] overflow-hidden p-3">
                  <Image 
                    src="/minmat/icon.png" 
                    alt="MinMat Icon" 
                    width={56} 
                    height={56} 
                    className="object-contain"
                  />
                </div>
                <h2 className="mb-2 text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">{t("hero.minMatTitle")}</h2>
                <p className="mb-6 max-w-[280px] mx-auto text-xs sm:text-sm leading-relaxed text-zinc-300 font-medium">
                  {t("hero.minMatDesc")}
                </p>
              </div>
              <div className="flex items-center gap-2 font-bold text-blue-400 text-xs sm:text-sm">
                {t("hero.mindRefresh")} <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>

          {/* 2. Minlan Card */}
          <Link href={process.env.NODE_ENV === "development" ? "/minlan" : "https://statmatik.com/minlan"} className="group relative">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-purple-500 to-indigo-600 opacity-20 blur transition duration-500 group-hover:opacity-40" />
            <div className="relative flex h-full flex-col items-center justify-between rounded-3xl border border-white/10 bg-[#060b14] p-8 text-center transition-transform duration-300 group-hover:-translate-y-2">
              <div>
                <div className="mb-6 mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-purple-500/10 ring-1 ring-purple-400/20 shadow-[0_0_30px_rgba(168,85,247,0.1)] overflow-hidden p-3 text-purple-400">
                  <Image 
                    src="/minlan-logo.png" 
                    alt="MinLan Logo" 
                    width={56} 
                    height={56} 
                    className="object-contain rounded-xl"
                  />
                </div>
                <h2 className="mb-2 text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">{t("hero.minlanTitle")}</h2>
                <p className="mb-6 max-w-[280px] mx-auto text-xs sm:text-sm leading-relaxed text-zinc-300 font-medium">
                  {t("hero.minlanQuote")}<br />{t("hero.minlanDesc")}
                </p>
              </div>
              <div className="flex items-center gap-2 font-bold text-purple-400 text-xs sm:text-sm">
                {t("hero.goToMinLan")} <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>

          {/* 3. CupMat Card */}
          <Link href="/cupmat" className="group relative">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-600 opacity-20 blur transition duration-500 group-hover:opacity-40" />
            <div className="relative flex h-full flex-col items-center justify-between rounded-3xl border border-white/10 bg-[#060b14] p-8 text-center transition-transform duration-300 group-hover:-translate-y-2">
              <div>
                <div className="mb-6 mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500/10 ring-1 ring-emerald-400/20 shadow-[0_0_30px_rgba(52,211,153,0.1)] overflow-hidden p-3">
                  <Image 
                    src="/logo_s_clean.png" 
                    alt="CupMat Icon" 
                    width={56} 
                    height={56} 
                    className="object-contain"
                  />
                </div>
                <h2 className="mb-2 text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">CUPMAT</h2>
                <p className="mb-6 max-w-[280px] mx-auto text-xs sm:text-sm leading-relaxed text-zinc-300 font-medium">
                  {t("hero.cupMatDesc")}
                </p>
              </div>
              <div className="flex items-center gap-2 font-bold text-emerald-400 text-xs sm:text-sm">
                {t("hero.playStart")} <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>

          {/* 4. NewsGlo Card */}
          <Link href="/haberler" className="group relative">
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 opacity-20 blur transition duration-500 group-hover:opacity-40" />
            <div className="relative flex h-full flex-col items-center justify-between rounded-3xl border border-white/10 bg-[#060b14] p-8 text-center transition-transform duration-300 group-hover:-translate-y-2">
              <div>
                <div className="mb-6 mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-500/10 ring-1 ring-cyan-400/20 shadow-[0_0_30px_rgba(6,182,212,0.1)] overflow-hidden p-3 text-cyan-400">
                  <Image 
                    src="/newsglo-logo.jpg" 
                    alt="NewsGlo Logo" 
                    width={56} 
                    height={56} 
                    className="object-contain rounded-xl"
                  />
                </div>
                <h2 className="mb-2 text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">NewsGlo</h2>
                <p className="mb-6 max-w-[280px] mx-auto text-xs sm:text-sm leading-relaxed text-zinc-300 font-medium">
                  {t("hero.newsGloDesc")}
                </p>
              </div>
              <div className="flex items-center gap-2 font-bold text-cyan-400 text-xs sm:text-sm">
                {t("hero.goToNewsGlo")} <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-16 flex flex-col items-center justify-center text-center">
          <a
            href="https://play.google.com/store/apps/details?id=com.statmatik.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-block transition-transform hover:scale-105 active:scale-95"
          >
            <div className="absolute -inset-2 rounded-2xl bg-emerald-500/20 opacity-0 blur-lg transition duration-500 group-hover:opacity-100" />
            <img
              alt="Get it on Google Play"
              src={getPlayStoreBadgeUrl(locale)}
              className="relative h-16 w-auto sm:h-20"
            />
          </a>
        </div>

        <footer className="mt-20 flex items-center gap-8 text-zinc-500">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            <span>AI powered</span>
          </div>
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4" />
            <span>Math logic</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
