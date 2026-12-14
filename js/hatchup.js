/* HATCH UP · vol-01 Yılbaşı Edition — etkinlik sayfası (hatch-up.html)
   20 Aralık 2026 Pazar 12.00–22.00 · creative pop-up market.
   (Eski başvuru formu git geçmişinde: başvurular 1 Aralık'ta kapandı.) */
(function(){
  const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const ARR = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
  const MAPS = "https://maps.app.goo.gl/r5HJbLXDrATRkBp79";
  const IG = "https://www.instagram.com/";
  const SAYFA = "https://www.studiohatch.tv/hatch-up.html";
  const GONDERI = "https://www.instagram.com/p/DgxVw1UiDst/";
  const PAYLAS_METIN = "20 Aralık Pazar 12.00–22.00, studio HATCH'te HATCH UP: 33 marka, atölyeler, lezzet durakları. Giriş ücretsiz!";
  const HIKAYE = [["assets/hatch-up/story-1.jpg","Kırmızı afiş"],["assets/hatch-up/story-2.jpg","Katılımcılar"]];

  // Afişteki sırayla katılımcılar · [ad, instagram hesabı(lar)] — hesaplar "Meet the makers" gönderisinden
  const MARKALAR = [
    ["Mujj",["mujj.studio","mujj.objects"]], ["Rithe",["rithebalat"]], ["Object or Not Object",["objectornotobject"]],
    ["Morpheracult",["morpheracult"]], ["Lukadiz",["lukadiz.co"]], ["Talia Balat",["talia.balat"]],
    ["Co Label Matcha",["colabelmatcha"]], ["Esvoria",["esvoria.co"]], ["Chikas",["chikasceramics"]],
    ["Sakin Porcelain",["sakinporcelain"]], ["Pel's Ceramic",["pelsceramic"]], ["Cungle Studios",["cungleclo"]],
    ["Balım Pastanesi",["balimpastanesibursa"]], ["Izniceart",["izniceaart"]], ["Tela",["telahaus___"]],
    ["Cross Studio",["cr0ss.studio"]], ["Bilge",["bilge.ceramics"]], ["29Atelier",["no29atolye"]],
    ["Lapatia",["lapatiahome"]], ["Fine, Thanks!",["itsfine.thanks"]], ["Luyi",["luyiaccessory"]],
    ["Oma",["oma.balat"]], ["Serin Sound",["serinsound"]], ["Atölye Aeden",["atolyeaeden"]],
    ["Lotus Fruit",[]], ["21 m2",["yirmibirmetrekare"]], ["Lotus Ceramic",["lotus.ceramicartstudio"]],
    ["Nomad's",["nomadsfelt"]], ["Studyo Pütürtü",["studio.puturtu"]], ["Irmak Sanat Atölyesi",["irmaksanatatolyesi"]],
    ["Moearen",["moearen.co"]], ["Vidin Art",["vidin.art"]], ["Balat Yaşam",["balatyasam"]],
  ];

  const ALANLAR = [
    ["Immersive Room","Dijital sanatla çevrili immersive alanımız bir günlüğüne pazar yerine dönüşüyor."],
    ["Tasarım Marketi","Bağımsız tasarımcılar ve üreticiler: seramik, takı, tekstil, obje, yeni yıl hediyeleri."],
    ["Workshop Alanı","Gün boyu yaratıcı atölyeler. Program çok yakında burada."],
    ["Yeme-İçme Alanı","Lezzet durakları: tatlılar, matcha, kahve ve dahası."],
  ];

  const SSS = [
    ["Giriş ücretli mi?","Hayır. HATCH UP'a giriş ücretsiz ve herkese açık."],
    ["Saat kaçta, nerede?","20 Aralık Pazar, 12.00–22.00 arası. studio HATCH, High Garden AVM, Newline Konutları E Blok No: 12-E, Nilüfer / Bursa."],
    ["Atölyelere nasıl katılırım?","Gün boyu gerçekleşecek atölyelerin ve etkinliklerin programını çok yakında bu sayfada ve Instagram'da paylaşacağız."],
    ["Alışverişte nasıl ödeme yapılıyor?","Her marka kendi satışını yapıyor; kabul edilen ödeme yöntemleri stanttan stanta değişebilir."],
  ];

  window.hatchupPage = function(){
    document.title = "HATCH UP · Yılbaşı Edition · 20 Aralık · studio HATCH";
    const el = document.getElementById("hu");
    el.innerHTML = `
    <section class="hx-hero"><div class="wrap">
      <h1 class="hx-sr">HATCH UP · creative pop-up market · 20 Aralık 12.00–22.00</h1>
      <img class="hx-poster" src="assets/hatch-up/poster.jpg" width="1456" height="988" alt="HATCH UP creative pop-up market afişi: 20 Aralık, 12.00–22.00, immersive room ve tasarım marketi.">
      <dl class="hx-facts">
        <div><dt>Tarih</dt><dd>20 Aralık Pazar</dd></div>
        <div><dt>Saat</dt><dd>12.00–22.00</dd></div>
        <div><dt>Giriş</dt><dd>Ücretsiz, herkese açık</dd></div>
      </dl>
      <div class="hx-cta"><a class="btn hx-btn-w" href="#katilimcilar">Katılımcılar <span class="arr">${ARR}</span></a><a class="btn hx-ghost" href="#paylas">Paylaş</a><a class="btn hx-ghost" href="${MAPS}" target="_blank" rel="noopener">Yol tarifi</a></div>
    </div></section>

    <section class="sec hx-intro"><div class="wrap hx-two">
      <div><span class="hx-eye mono">20 Aralık · Pazar</span><h2 class="h2">Yeni yıla özel<br>bir tasarım marketi.</h2></div>
      <div class="hx-txt">
        <p>studio HATCH'in immersive dijital sanat alanı, bu kez yeni yıla özel bir tasarım marketine dönüşüyor.</p>
        <p>Bağımsız tasarımcılar, özgün ürünler, yaratıcı atölyeler ve lezzet duraklarıyla dolu bir gün. Yeni yıl hediyelerini keşfetmek, tasarımcılarla tanışmak ve sevdiklerinle keyifli bir pazar geçirmek için seni bekliyoruz.</p>
      </div>
    </div>
    <div class="wrap"><div class="hx-zones">${ALANLAR.map(([a,b],i)=>`<div class="hx-zone z${i}"><span class="mono">0${i+1}</span><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join("")}</div></div></section>

    <section class="hx-makers" id="katilimcilar"><div class="wrap">
      <span class="hx-eye mono light">Meet the makers</span>
      <h2 class="h2">${MARKALAR.length} yaratıcı marka<br>tek çatı altında.</h2>
      <p class="hx-list" lang="en">${MARKALAR.map(([ad,ig],i)=>{ const t=`<span class="${i%2?"b":""}">${esc(ad)}</span>`; return ig.length?`<a href="${IG}${esc(ig[0])}/" target="_blank" rel="noopener" title="@${esc(ig[0])}">${t}</a>`:t; }).join('<i aria-hidden="true">, </i>')}</p>
      <p class="hx-note">Markaların adına dokunarak Instagram hesaplarına gidebilirsin.</p>
    </div></section>

    <section class="sec hx-share" id="paylas"><div class="wrap">
      <div class="hx-two">
        <div><span class="hx-eye mono">Paylaş</span><h2 class="h2">Arkadaşlarını<br>da çağır.</h2>
          <p class="hx-sub">Hikâye görsellerinden birini seç, Instagram hikâyende paylaş. <b>@studiohatchtv</b>'yi etiketlemeyi unutma.</p>
          <div class="hx-sh-btns">
            <a class="btn hx-btn-wa" href="https://wa.me/?text=${encodeURIComponent(PAYLAS_METIN+" "+SAYFA)}" target="_blank" rel="noopener">WhatsApp'ta gönder</a>
            <button class="btn hx-btn-line" type="button" id="hxKopyala">Linki kopyala</button>
            <a class="btn hx-btn-line" href="${GONDERI}" target="_blank" rel="noopener">Instagram gönderisi</a>
          </div>
          <p class="hx-sh-durum" id="hxDurum" role="status" aria-live="polite"></p></div>
        <div class="hx-stories">${HIKAYE.map(([src,ad],i)=>`<figure class="hx-story"><img src="${src}" width="1080" height="1920" alt="${esc(ad)} hikâye görseli" loading="lazy"><button class="btn ${i?"hx-btn-b":"hx-btn-r"}" type="button" data-hikaye="${i}">Hikâyende paylaş</button><a class="hx-indir" href="${src}" download="hatch-up-hikaye-${i+1}.jpg">Görseli indir</a></figure>`).join("")}</div>
      </div>
    </div></section>

    <section class="sec hx-prog"><div class="wrap hx-two">
      <div><span class="hx-eye mono">Program</span><h2 class="h2">Gün boyu<br>atölye ve etkinlik.</h2></div>
      <div class="hx-soon"><b>Program çok yakında.</b><p>Atölye saatlerini ve gün boyu etkinlikleri yakında bu sayfada ve Instagram'da paylaşacağız.</p><a class="btn hx-btn-r" href="https://www.instagram.com/studiohatchtv/" target="_blank" rel="noopener">Instagram'da takip et <span class="arr">${ARR}</span></a></div>
    </div></section>

    <section class="hx-visit"><div class="wrap hx-two">
      <div><span class="hx-eye mono blue">Ziyaret</span><h2 class="h2">Hatch Up'ta<br>buluşalım.</h2>
        <dl class="hx-kv"><dt>Yer</dt><dd>studio HATCH — High Garden AVM<br>Newline Konutları, Farabi Cd. E Blok No: 12-E<br>16140 Nilüfer / Bursa</dd><dt>Zaman</dt><dd>20 Aralık 2026 Pazar · 12.00–22.00</dd><dt>Giriş</dt><dd>Ücretsiz, herkese açık</dd></dl>
        <a class="btn hx-btn-b" href="${MAPS}" target="_blank" rel="noopener">Haritada aç <span class="arr">${ARR}</span></a></div>
      <div class="faqs">${SSS.map(([q,a])=>`<details class="faq"><summary>${esc(q)}<i aria-hidden="true"></i></summary><p>${esc(a)}</p></details>`).join("")}</div>
    </div></section>`;

    const ld=document.createElement("script"); ld.type="application/ld+json";
    ld.textContent=JSON.stringify({ "@context":"https://schema.org", "@type":"Event",
      name:"HATCH UP · Yılbaşı Edition — creative pop-up market",
      description:"studio HATCH'in immersive dijital sanat alanında yeni yıla özel tasarım marketi: 30'dan fazla bağımsız marka, atölyeler ve lezzet durakları. Giriş ücretsiz.",
      startDate:"2026-12-20T12:00:00+03:00", endDate:"2026-12-20T22:00:00+03:00",
      eventStatus:"https://schema.org/EventScheduled", eventAttendanceMode:"https://schema.org/OfflineEventAttendanceMode",
      isAccessibleForFree:true, image:["https://www.studiohatch.tv/assets/hatch-up/og.jpg"],
      location:{ "@type":"Place", name:"studio HATCH", address:{ "@type":"PostalAddress", streetAddress:"High Garden AVM, Newline Konutları, Farabi Cd. E Blok No: 12-E", addressLocality:"Nilüfer", addressRegion:"Bursa", postalCode:"16140", addressCountry:"TR" } },
      organizer:{ "@type":"Organization", name:"studio HATCH", url:"https://www.studiohatch.tv" },
      offers:{ "@type":"Offer", price:"0", priceCurrency:"TRY", availability:"https://schema.org/InStock", url:"https://www.studiohatch.tv/hatch-up.html" } });
    document.head.appendChild(ld);
    const ld2=document.createElement("script"); ld2.type="application/ld+json";
    ld2.textContent=JSON.stringify({ "@context":"https://schema.org", "@type":"FAQPage", mainEntity:SSS.map(([q,a])=>({ "@type":"Question", name:q, acceptedAnswer:{ "@type":"Answer", text:a } })) });
    document.head.appendChild(ld2);
    paylasimBagla();
  };

  function paylasimBagla(){
    const durum=document.getElementById("hxDurum"), yaz=m=>{ durum.textContent=m; };
    document.getElementById("hxKopyala").addEventListener("click",async()=>{
      try{ await navigator.clipboard.writeText(SAYFA); yaz("Link kopyalandı."); }catch(e){ yaz(SAYFA); }
    });
    document.querySelectorAll("[data-hikaye]").forEach(b=>b.addEventListener("click",async()=>{
      const [src]=HIKAYE[+b.dataset.hikaye], ad=`hatch-up-hikaye-${+b.dataset.hikaye+1}.jpg`;
      try{
        const blob=await (await fetch(src)).blob(), dosya=new File([blob],ad,{ type:"image/jpeg" });
        if(navigator.canShare && navigator.canShare({ files:[dosya] })){ await navigator.share({ files:[dosya], title:"HATCH UP · 20 Aralık", text:PAYLAS_METIN+" "+SAYFA }); return; }
        const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=ad; document.body.appendChild(a); a.click(); a.remove();
        yaz("Görsel indirildi. Telefonundan Instagram hikâyene ekleyebilirsin.");
      }catch(e){ if(e && e.name!=="AbortError") yaz("Paylaşılamadı; “Görseli indir”i deneyebilirsin."); }
    }));
  }
})();
