/* studio HATCH site — ortak + ana sayfa + etkinlik sayfası */
(async function(){
  const I = window.HATCH_I18N;
  const EV = await window.hatchLoad();
  const SET = window.HATCH_SETTINGS || {};
  const FOREVER = "2999-12-31";
  const DEMO = !!window.HATCH_DEMO_MODE;
  const PREVIEW = false;  // canlı: www.studiohatch.tv
  const PILLAR_COLOR = { culture:["var(--culture)","var(--culture-soft)"], wellness:["var(--wellness)","var(--wellness-soft)"], nocturne:["var(--nocturne)","var(--nocturne-soft)"] };
  const JOIN_URL = "katil.html";
  const MAPS = "https://maps.app.goo.gl/r5HJbLXDrATRkBp79";
  const ADRES = "High Garden AVM, Newline Konutları, Ahmet Yesevi Mah., Farabi Cd. E Blok No: 12-E, 16140 Nilüfer/Bursa";

  // dil: ?lang=en > kayıtlı tercih > tr
  let lang = new URLSearchParams(location.search).get("lang");
  if(!lang){ try{ lang = localStorage.getItem("hatch-lang"); }catch(e){} }
  if(lang!=="en") lang="tr";
  const t = () => I[lang];
  const L = o => (o && (o[lang] || o.tr)) || "";
  const esc = s => String(s??"").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const $ = s => document.querySelector(s);
  const loc = () => lang==="tr" ? "tr-TR" : "en-GB";

  const dk = d => d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  const pd = k => new Date(k+"T00:00:00");
  const today = () => dk(new Date());
  const addDays = (k,n) => { const d=pd(k); d.setDate(d.getDate()+n); return dk(d); };
  const fmt = (k,o) => new Intl.DateTimeFormat(loc(), o).format(pd(k));
  const endOf = e => e.end || e.date;
  const isRun = e => e.kind==="run";
  const tag = e => `<span class="tag" style="--c:${PILLAR_COLOR[e.pillar][0]};--cs:${PILLAR_COLOR[e.pillar][1]}">${esc(L(e.tur))}</span>${e.soldOut?`<span class="sold-tag">${esc(t().soldOut)}</span>`:""}`;
  const soldBtn = () => `<span class="btn sold-btn" aria-disabled="true">${esc(t().soldOut)}</span>`;
  // bağlantılarda dil ve demo modu korunur
  const qs = (o={}) => { const p=new URLSearchParams(o); if(lang==="en") p.set("lang","en"); if(DEMO) p.set("demo","1"); const x=p.toString(); return x?"?"+x:""; };
  const evUrl = e => /^HATCH UP/i.test((e.title&&(e.title.tr||e.title))||"") ? `hatch-up.html${qs()}` : `etkinlik.html${qs({id:e.id})}`;   // HATCH UP'ın kendi sayfası var
  const allDay = () => lang==="tr" ? "Tüm gün" : "All day";
  const timeTxt = e => !e.times.length ? allDay() : e.endTime ? `${e.times[0]}–${e.endTime}` : e.times.join(" · ");
  // gösterimler: etkinlik yardımcılarıyla uyumlu olsun diye date/end alanları da var
  const CC_TIX = "https://www.passo.com.tr/tr/etkinlik-grubu/culturel-codes-kulturel-kodlar-immersif-dijital-sergi-studio-hatch-bursa-bilet-passo/1463613";   // Cultural Codes Passo (Flow'da bilet_url boşsa bu kullanılır)
  const ALLSH = (window.HATCH_SHOWS||[]).map(g=>({ ...g, date:g.start||"2000-01-01", end:g.end||FOREVER, show:true, ...(!g.ticketUrl&&/cultural codes of t/i.test((g.title&&g.title.tr)||"")?{ticketUrl:CC_TIX}:{}) })).filter(g=>g.end>=today());
  const SH = ALLSH.filter(g=>g.cat!=="galeri");   // biletli immersive gösterimler
  const GL = ALLSH.filter(g=>g.cat==="galeri");   // Dijital Galeri: ücretsiz eserler
  const shUrl = g => /cultural codes of t/i.test((g.title&&g.title.tr)||"") ? `cultural-codes.html${qs()}` : `gosterim.html${qs({id:g.id})}`;   // kendi özel sayfası olan gösterim
  const onNow = g => g.date<=today();
  const until = k => lang==="tr" ? fmt(k,{day:"numeric",month:"long"})+" "+t().until : t().until+" "+fmt(k,{day:"numeric",month:"long"});
  const shWhen = g => onNow(g) ? (g.end===FOREVER ? t().openEnded : until(g.end)) : `${t().opens} · ${fmt(g.date,{day:"numeric",month:"long",...(g.date.slice(0,4)!==today().slice(0,4)?{year:"numeric"}:{})})}`;
  // dikey story video: sessiz başlar, görünürken oynar; ses ve durdurma düğmeleri
  const VB = `<span class="vid-badge mono"><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l7 4-7 4z" fill="currentColor"/></svg>Video</span>`;
  const mediaHtml = x => x.video
    ? `<div class="story${x.cat==="galeri"?" wide":""}" data-story><video src="${esc(x.video)}" poster="${esc(x.poster||x.image)}" muted loop playsinline preload="metadata" aria-label="${esc(L(x.title))}"></video>
        <div class="st-bar"><i></i></div><span class="st-tag mono">${esc(lang==="tr"?"Video":"Video")}</span>
        <button class="st-play" type="button" aria-label="${lang==="tr"?"Oynat":"Play"}"><svg width="30" height="30" viewBox="0 0 10 10"><path d="M2.5 1.2l6.2 3.8-6.2 3.8z" fill="currentColor"/></svg></button>
        <button class="st-snd" type="button" aria-label="${lang==="tr"?"Sesi aç":"Unmute"}" data-off="1">${SND_OFF}</button></div>`
    : `<div class="ev-img ${x.blend?"blend":""}"><img src="${esc(x.image)}" alt=""></div>`;
  // mini galeri: masaüstünde ızgara (6 kare, fazlası "+N"), telefonda kaydırmalı şerit; dokununca tam ekran
  const galHtml = x => {
    const g=x.gallery||[]; if(!g.length) return "";
    const tr=lang==="tr", fazla=g.length-6;
    return `<section class="gal" aria-label="${tr?"Fotoğraf galerisi":"Photo gallery"}"><div class="gal-h"><h2>${tr?"Galeri":"Gallery"}</h2><span class="mono">${g.length} ${tr?"fotoğraf":(g.length>1?"photos":"photo")}</span></div>
      <div class="gal-grid">${g.map((u,i)=>`<button type="button" class="gal-i${i>=6?" gal-x":""}" onclick="hatchLb(${i})" aria-label="${tr?"Fotoğrafı büyüt":"Open photo"} ${i+1}/${g.length}"><img src="${esc(u)}" alt="" loading="lazy">${i===5&&fazla>0?`<span class="gal-more">+${fazla}</span>`:""}</button>`).join("")}</div></section>`;
  };
  let LB=[];
  window.hatchLb = i => {
    let lb=document.querySelector(".lb");
    if(!lb){
      document.body.insertAdjacentHTML("beforeend",`<div class="lb" role="dialog" aria-modal="true" hidden><img alt=""><button class="lb-x" type="button" aria-label="${lang==="tr"?"Kapat":"Close"}">×</button><button class="lb-p" type="button" aria-label="${lang==="tr"?"Önceki":"Previous"}">‹</button><button class="lb-n" type="button" aria-label="${lang==="tr"?"Sonraki":"Next"}">›</button><span class="lb-c mono"></span></div>`);
      lb=document.querySelector(".lb"); const im=lb.querySelector("img");
      const git=d=>{ lb.dataset.i=(+lb.dataset.i+d+LB.length)%LB.length; goster(); };
      const goster=()=>{ const k=+lb.dataset.i; im.src=LB[k]; lb.querySelector(".lb-c").textContent=`${k+1} / ${LB.length}`; [1,-1].forEach(d=>{ const p=new Image(); p.src=LB[(k+d+LB.length)%LB.length]; }); lb.querySelectorAll(".lb-p,.lb-n").forEach(b=>b.hidden=LB.length<2); };
      const kapat=()=>{ lb.hidden=true; document.documentElement.style.overflow=""; if(lb._geri) lb._geri.focus(); };
      lb._goster=goster;
      lb.querySelector(".lb-x").onclick=kapat; lb.querySelector(".lb-p").onclick=()=>git(-1); lb.querySelector(".lb-n").onclick=()=>git(1);
      lb.addEventListener("click",e=>{ if(e.target===lb) kapat(); });
      document.addEventListener("keydown",e=>{ if(lb.hidden) return; if(e.key==="Escape") kapat(); else if(e.key==="ArrowLeft") git(-1); else if(e.key==="ArrowRight") git(1); });
      let x0=null; lb.addEventListener("touchstart",e=>{ x0=e.touches[0].clientX; },{passive:true});
      lb.addEventListener("touchend",e=>{ if(x0==null) return; const dx=e.changedTouches[0].clientX-x0; x0=null; if(Math.abs(dx)>45) git(dx<0?1:-1); });
    }
    lb._geri=document.activeElement; lb.dataset.i=i; lb.hidden=false; document.documentElement.style.overflow="hidden"; lb._goster(); lb.querySelector(".lb-x").focus();
  };
  const giseHtml = () => `<p class="gise"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9a2 2 0 0 0 0 4v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-5a2 2 0 0 0 0-4V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg><span>${esc(t().gise)}</span></p>`;
  const buyBar = x => x.ticketUrl && !x.soldOut ? `<div class="buybar"><div><b>${esc(L(x.title))}</b><small>${esc([L(x.price),t().giseKisa].filter(Boolean).join(" · "))}</small></div><a class="btn btn-blue" href="${esc(x.ticketUrl)}" target="_blank" rel="noopener">${esc(t().tickets)} <span class="arr">${ARR}</span></a></div>` : "";
  const faqHtml = list => list.map(x=>`<details class="faq"><summary>${esc(x.q)}<i aria-hidden="true"></i></summary><p>${esc(x.a)}</p></details>`).join("");
  const NL_ILGI = [["Immersive deneyimler","Immersive shows"],["Atölyeler","Workshops"],["Etkinlikler & konserler","Events & concerts"],["Wellness","Wellness"],["Tasarım ürünleri & mağaza","Design store"]];
  // bülten formu (ana sayfa + Cultural Codes sayfası; sayfada tek form olmalı — id'ler ortak)
  const nlFormHtml = () => `<form class="nl-form nl2" onsubmit="event.preventDefault(); hatchNl(this)">
          <label class="sr" for="nlMail">${esc(t().nlPh)}</label><input id="nlMail" type="email" required placeholder="${esc(t().nlPh)} *" autocomplete="email" maxlength="200">
          <div class="nl-opt"><span>${esc(t().nlOpt)}</span>
            <label class="sr" for="nlAd">${esc(t().nlAd)}</label><input id="nlAd" placeholder="${esc(t().nlAd)}" autocomplete="name" maxlength="120">
            <div class="nl-tel"><b>0</b><label class="sr" for="nlTel">${esc(t().nlTel)}</label><input id="nlTel" type="tel" inputmode="numeric" placeholder="${esc(t().nlTel)} · 5xx xxx xx xx" autocomplete="tel-national" maxlength="14" oninput="hatchTel(this)"></div>
            <div class="nl-ilgi" role="group" aria-label="${esc(t().nlIlgi)}"><small>${esc(t().nlIlgi)}</small>${NL_ILGI.map(([v,en])=>`<button type="button" class="nl-chip" data-v="${esc(v)}" aria-pressed="false" onclick="this.classList.toggle('on'); this.setAttribute('aria-pressed',this.classList.contains('on'))">${esc(lang==="tr"?v:en)}</button>`).join("")}</div>
          </div>
          <label class="ck"><input type="checkbox" id="nlIzin" required><span>${t().nlIzin.replace("{kvkk}",`<a href="kvkk.html${qs()}" target="_blank">${esc(t().kvkkLink)}</a>`)}</span></label>
          <label class="ck" id="nlTelIzinW" hidden><input type="checkbox" id="nlTelIzin"><span>${esc(t().nlTelIzin)}</span></label>
          <button class="btn btn-blue">${esc(t().nlBtn)} <span class="arr">${ARR}</span></button></form>
        <div class="nl-ok" id="nlOk">${esc(t().nlOk)}</div><p class="fine">${esc(t().nlFine)}</p>`;
  const ayar = k => (lang==="en" && SET[k+"_en"]) || SET[k] || "";
  const SND_OFF = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M23 9l-6 6M17 9l6 6"/></svg>`;
  const SND_ON = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14"/></svg>`;
  const ARR = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

  function setLang(l){
    lang=l; try{ localStorage.setItem("hatch-lang",l); }catch(e){}
    const u=new URL(location.href); if(l==="en") u.searchParams.set("lang","en"); else u.searchParams.delete("lang");
    history.replaceState(null,"",u); render();
  }
  window.hatchLang = setLang;

  // GEÇİCİ: HATCH UP · Yılbaşı Edition (20 Aralık) — bant etkinlik bitince (21 Aralık) kendiliğinden kalkar
  const huAktif = () => new Date() < new Date("2026-12-21T00:00:00+03:00");
  // ana sayfa şeridi (banner'ın altı): 20 Aralık bitene kadar HATCH UP, sonra Cultural Codes
  const huStrip = () => { const tr=lang==="tr"; return `<a class="hx-strip" href="hatch-up.html${qs()}"><img class="hx-s-img" src="assets/hatch-up/poster.jpg" alt="" loading="lazy"><div class="wrap">
      <span class="hx-s-eye mono">${tr?"Bu pazar · giriş ücretsiz":"This Sunday · free entry"}</span>
      <span class="hx-s-t"><small class="mono">vol-01 · ${tr?"yılbaşı edition":"holiday edition"}</small><b lang="en">HATCH UP <i>creative pop-up market</i></b><em>${tr?"20 Aralık Pazar 12.00–22.00 · 33 marka, atölyeler, lezzet durakları":"Sun 20 Dec, 12:00–22:00 · 33 makers, workshops, food"}</em></span>
      <span class="hx-s-btn">${tr?"Keşfet":"Explore"} <span class="arr">${ARR}</span></span></div></a>`; };
  function huBand(){
    const tr=lang==="tr";
    if(huAktif()) return `<a href="hatch-up.html"><b>HATCH UP · Yılbaşı Edition</b> · ${tr?"20 Aralık Pazar 12.00–22.00 · 30'dan fazla marka, atölyeler · Giriş ücretsiz":"Sun 20 Dec, 12:00–22:00 · 30+ makers, workshops · Free entry"} <span aria-hidden="true">→</span></a>`;
    return "";
  }
  // Masterclass başvuru bandı: 5 Ocak 2027 23.59'a kadar tüm sayfalarda (masterclass sayfası hariç)
  function mcBand(){
    if(new Date() >= new Date("2027-01-06T00:00:00+03:00")) return "";
    const tr=lang==="tr";
    return `<a href="masterclass.html"><b>${tr?"Hakan Yılmaz ile Dijital Sanat Masterclass":"Digital Art Masterclass with Hakan Yılmaz"}</b> · <span class="mc-bl">${tr?"9 Ocak Cumartesi 10.00–12.00 · Ücretsiz, başvuru ile · Son başvuru 5 Ocak":"Sat 9 Jan, 10:00–12:00 · Free, by application · Apply by 5 Jan"}</span><span class="mc-bs">${tr?"9 Ocak · Başvur":"9 Jan · Apply"}</span> <span aria-hidden="true">→</span></a>`;
  }
  function shell(){
    document.documentElement.lang = lang;
    const n=t().nav, ids=["gosterimler","program","makers","visit"];
    const home = !document.body.dataset.page || document.body.dataset.page==="home";
    const hu = home ? "" : huBand();   // ana sayfada kırmızı bant banner'ın altında (#huStrip)
    const cc = home || document.body.dataset.page==="cc" ? "" : ccBand();
    const mc = hu || document.body.dataset.page==="mc" ? "" : mcBand();
    const band = DEMO ? t().proto : hu ? hu : mc ? mc : cc ? cc : (ayar("duyuru") ? esc(ayar("duyuru")) : (PREVIEW ? (lang==="tr" ? "<b>Önizleme.</b> Site henüz yayında değil; program Flow'dan canlı geliyor." : "<b>Preview.</b> Not public yet; the program is live from Flow.") : ""));
    $("#proto").innerHTML = band; $("#proto").style.display = band ? "" : "none"; $("#proto").classList.toggle("hu-band", !!(hu||mc) && !DEMO); $("#proto").classList.toggle("cc-band", !hu && !mc && !!cc && !DEMO); document.body.classList.toggle("band-on", !!band);
    $("#nav").innerHTML = n.map((x,i)=> i===0
        ? `<div class="nav-dd"><a class="nav-top" href="index.html${qs()}#gosterimler" aria-haspopup="true">${esc(x)}</a>
            <div class="dd">${t().navArt.map(([a,b,h])=>`<a href="index.html${qs()}#${h}"><b>${esc(a)}</b><small>${esc(b)}</small></a>`).join("")}</div></div>`
        : `<a href="${ids[i]==="visit"?"ziyaret.html"+qs():"index.html"+qs()+"#"+ids[i]}">${esc(x)}</a>`).join("") + `<a class="nav-join" href="${JOIN_URL}">${esc(t().join)}</a>`;
    $("#hdR").innerHTML = `<div class="lang" role="group" aria-label="Dil / Language"><button class="${lang==="tr"?"on":""}" onclick="hatchLang('tr')">TR</button><button class="${lang==="en"?"on":""}" onclick="hatchLang('en')">EN</button></div>
      <a class="btn hd-join" href="${JOIN_URL}">${esc(t().join)}</a><a class="btn btn-blue" href="index.html${qs()}#gosterimler">${esc(t().tickets)}</a>`;
    $("#ft").innerHTML = footer();
  }
  function footer(){
    const c=t().ftCols;
    return `<div class="wrap"><div class="ft-g">
      <div><span class="logo" aria-label="studio HATCH"></span><div class="slogan">${esc(t().ftAbout)}</div></div>
      <div><h4>${c[0]}</h4><ul>${t().ftLinks.map(([a,h])=>`<li><a href="index.html${qs()}${h}">${esc(a)}</a></li>`).join("")}</ul></div>
      <div><h4>${c[1]}</h4><ul>${t().ftLinks2.map(([a,h])=>`<li><a href="${h==="#join"?JOIN_URL:h==="#visit"?"ziyaret.html"+qs():"index.html"+qs()+h}">${esc(a)}</a></li>`).join("")}</ul></div>
      <div><h4>${c[2]}</h4><ul><li><a href="https://instagram.com/${esc(SET.instagram||"studiohatchtv")}" target="_blank" rel="noopener">Instagram</a></li><li><a href="mailto:${esc(SET.eposta||"hello@studiohatch.tv")}">${esc(SET.eposta||"hello@studiohatch.tv")}</a></li></ul></div>
    </div><div class="ft-gise">${giseHtml()}</div><div class="ft-b"><span>© ${new Date().getFullYear()} studio HATCH · ${esc(t().rights)} · <a href="kvkk.html${qs()}" style="text-decoration:underline">${esc(t().kvkkLink)}</a></span><a href="${MAPS}" target="_blank" rel="noopener">${esc(ADRES)}</a></div></div>`;
  }

  // bugünkü seanslar: geçenler soluk, sıradaki vurgulu
  function slotsHtml(e){
    if(!e.times.length) return "";
    const now=new Date(), hm=String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
    const running = e.date<=today() && endOf(e)>=today();
    const kalan = running ? e.times.filter(x=>x>hm).length : 0;
    const label = !running ? fmt(e.date,{weekday:"long",day:"numeric",month:"long"}) : kalan ? t().todaySlots : (endOf(e)>today() ? t().noMoreToday : (lang==="tr"?"Bugünkü seanslar bitti":"Today's sessions are over"));
    let nextFound=false;
    const chips=e.times.map(x=>{ let c="slot"; if(kalan){ if(x<=hm) c+=" past"; else if(!nextFound){ c+=" next"; nextFound=true; } } return `<span class="${c}">${esc(x)}</span>`; }).join("");
    return `<div class="slots-l">${esc(label)}</div><div class="slots-r">${chips}</div>`;
  }

  /* ---------- ANA SAYFA ---------- */
  const st = { pillar:"", day:null }; let heroItem=null;
  function home(){
    const pg=$("#progGise"); if(pg) pg.innerHTML=giseHtml();
    const gelecek = EV.filter(e=>endOf(e)>=today());
    const f = SH.find(g=>g.featured&&g.start) || SH.find(g=>g.featured&&onNow(g)) || SH.find(onNow) || SH.find(g=>g.featured) || gelecek.find(e=>e.featured) || SH[0] || gelecek.find(isRun) || gelecek[0];
    heroItem = f; $("#hero").classList.toggle("hero-cc", !!(f&&f.show&&/cultural codes of t/i.test((f.title&&f.title.tr)||"")));
    const fUrl = f && (f.show ? shUrl(f) : evUrl(f));
    if(!f){
      $("#hero").innerHTML = `<div class="wrap"><div class="rv"><div class="eyebrow">studio HATCH · Nilüfer, Bursa</div>
        <h1><span>${lang==="tr"?"Deneyimler · Local Makers · Buluşmalar":"Experiences · Local Makers · Meet-ups"}</span>${esc(t().ftAbout)}</h1>
        <p class="lead">${esc(t().spaceP)}</p><div class="hero-cta" style="margin-top:28px"><a class="btn btn-white" href="#visit">${esc(t().visitH)} <span class="arr">${ARR}</span></a></div></div>
        <div class="hero-art tech"><img src="assets/oda-mavi.jpg" alt=""></div></div>`;
    } else {
    const simdi = f.date<=today();
    $("#hero").innerHTML = `<div class="wrap">
      <div class="rv">
        <div class="eyebrow mono">${simdi?`<span class="live"></span>${esc(t().nowShowing)}${f.show&&f.end!==FOREVER?` · ${lang==="tr"?"Son gün "+fmt(f.end,{day:"numeric",month:"long"}):"Last day "+fmt(f.end,{day:"numeric",month:"long"})}`:""}`:(lang==="tr"?"Yakında":"Coming up")+(f.show?" · "+fmt(f.date,{day:"numeric",month:"long"}):"")} · ${esc(f.show ? (lang==="tr"?"Immersive gösterim":"Immersive show") : L(f.tur))}</div>
        <h1>${f.show ? `${f.artist?`<span>${esc(f.artist)}</span>`:L(f.sub)?`<span>${esc(L(f.sub))}</span>`:""}${esc(L(f.title))}` : (()=>{ const [a,b]=L(f.title).split(": "); return b?`<span>${esc(a)}</span>${esc(b)}`:esc(a); })()}</h1>
        <p class="lead">${esc(L(f.short))}</p>
        ${f.show&&f.artist&&/cultural codes of t/i.test(f.title.tr||"")?`<div class="hx-art"><img src="${CC_A}hakan-yilmaz.jpg" alt="" width="56" height="56"><span><small class="mono">${lang==="tr"?"Sanatçı":"Artist"}</small><b>Hakan Yılmaz</b><em>${lang==="tr"?"Sanat tarihçisi · Çağdaş medya sanatçısı":"Art historian · Contemporary media artist"}</em></span></div>`:""}<div class="slots">${f.show && !simdi ? "" : f.show && !f.times.length && L(f.hours) ? `<div class="slots-l">${esc(t().shHours)}</div><div class="slots-r"><span class="slot next">${esc(L(f.hours))}</span></div>` : slotsHtml(f)}</div>
        <div class="hero-cta">${f.soldOut?soldBtn():""}${f.ticketUrl&&!f.soldOut?`<a class="btn btn-white" href="${esc(f.ticketUrl)}" target="_blank" rel="noopener">${esc(t().buy)} <span class="arr">${ARR}</span></a>`:""}<a class="btn ${f.ticketUrl&&!f.soldOut?"btn-line":"btn-white"}" href="${fUrl}">${esc(f.show?t().explore:t().details)}</a></div>
      </div>
      <div class="hero-art tech"><img class="${f.blend?"blend":""}" src="${esc(f.show&&/cultural codes of t/i.test(f.title.tr||"")?CC_A+"hero-loop.jpg":f.image)}" alt="" fetchpriority="high">${f.durationMin?`<div class="badge-40"><b>${f.durationMin}'</b><small>${esc(t().minutes)}</small></div>`:""}</div>
    </div>`;
    }
    heroVideo();
    if($("#huStrip")){ const hx=huAktif(), g=hx||!!friStrip()||(new Date()<CC_BANT_SON&&!/cultural codes of t/i.test((heroItem&&heroItem.title&&heroItem.title.tr)||"")); $("#huStrip").hidden=!g; $("#huStrip").innerHTML = hx ? huStrip() : friStrip() || (g && !/cultural codes of t/i.test((heroItem&&heroItem.title&&heroItem.title.tr)||"") ? ccStrip() : ""); document.body.classList.toggle("cc-on", g); }
    const tk=["Deneyimler","Local Makers","Buluşmalar",...["culture","wellness","nocturne"].map(p=>t().pillars[p][0])]; const tkH=tk.map(x=>`<span>${x}</span>`).join("");
    $("#ticker").innerHTML = `<div class="ticker-t" aria-hidden="true">${tkH+tkH+tkH+tkH}</div>`;
    $("#showsW").innerHTML = GL.length ? renderArt() : renderShows();
    $("#programH").innerHTML = `<div><h2 class="h2">${esc(t().upcoming)}</h2><p class="sub">${esc(t().upcomingSub)}</p></div><div class="filters" id="filters"></div>`;
    renderProgram();
    const cnt = p => EV.filter(e=>e.pillar===p && endOf(e)>=today()).length + (p==="culture"?SH.length:0);
    $("#pillarsH").innerHTML = `<div><h2 class="h2">${t().pillarsH}</h2><p class="sub">${esc(t().pillarsSub)}</p></div>`;
    $("#pillars").innerHTML = ["culture","wellness","nocturne"].map(p=>`<a class="pillar ${p} rv" href="#program" onclick="hatchPillar('${p}')"><span class="shape"></span>
      <div><h3>${t().pillars[p][0]}</h3><p>${esc(t().pillars[p][1])}</p></div>
      <div class="n"><span>${cnt(p)} ${esc(t().events)}</span>${ARR}</div></a>`).join("");
    const GAL=["oda-frida","oda-turuncu","oda-geyik","oda-meyve","oda-ziyaretci"];
    $("#space").innerHTML = `<div class="wrap"><div class="dg-top rv"><div><div class="mono dg-eye"><span class="live"></span>${esc(t().spaceEye)} · ${esc(t().spaceCap)}</div><h2 class="h2">${t().spaceH}</h2></div><p class="sub">${esc(t().spaceP)}</p></div>
      <div class="dg-specs rv">${t().st.map(([a,b],i)=>`<div><span class="mono">0${i+1}</span><b>${esc(a)}</b><small>${esc(b)}</small></div>`).join("")}</div>
      <div class="dg-grid">${GAL.map((g,i)=>`<figure class="dg-f f${i} rv"><img src="assets/${g}.jpg" alt="${esc(t().gal[i])}" loading="lazy"><figcaption class="mono">${String(i+1).padStart(2,"0")} / ${esc(t().gal[i])}</figcaption></figure>`).join("")}</div></div>`;
    $("#makers").innerHTML = `<div class="makers-txt rv"><h2 class="h2">${t().makersH}</h2><p class="sub" style="color:var(--ink)">${esc(t().makersP)}</p><div><a class="btn btn-blue" href="#visit">${esc(t().makersBtn)} <span class="arr">${ARR}</span></a></div></div>
      <div class="makers-img rv"><img src="assets/magaza.jpg" alt="" loading="lazy"></div>`;
    $("#join").innerHTML = `<div class="join rv"><div><h2 class="h2">${t().joinH}</h2><p class="sub" style="color:#fff;opacity:.85">${esc(t().joinP)}</p></div>
      <div class="join-opts">${t().joinOpts.map(([a,b],i)=>`<a class="join-opt" href="${JOIN_URL}?tur=${["tasarimci","atolye","etkinlik"][i]}#form"><span><small>${a}</small><b>${esc(b)}</b></span>${ARR}</a>`).join("")}</div></div>`;
    $("#visitG").innerHTML = `<div class="card rv"><h2 class="h2">${esc(t().visitH)}</h2>
        <dl class="kv"><dt>${esc(t().where)}</dt><dd>studio HATCH — High Garden AVM<br>Newline Konutları, Farabi Cd.<br>E Blok No: 12-E<br>16140 Nilüfer / Bursa</dd>
        <dt>${esc(t().hours)}</dt><dd>${ayar("saatler") ? esc(ayar("saatler")).replace(/\n/g,"<br>") : `<span class="todo">${esc(t().hoursTodo)}</span>`}</dd>
        <dt>${esc(t().giseH)}</dt><dd>${esc(t().gise)}</dd>
        <dt>${esc(t().contact)}</dt><dd><a href="mailto:${esc(SET.eposta||"hello@studiohatch.tv")}">${esc(SET.eposta||"hello@studiohatch.tv")}</a><br><a href="https://instagram.com/${esc(SET.instagram||"studiohatchtv")}" target="_blank" rel="noopener">@${esc(SET.instagram||"studiohatchtv")}</a></dd></dl>
        <div class="vz-acts" style="margin-top:26px"><a class="btn btn-ink" href="ziyaret.html${qs()}">${lang==="tr"?"Ziyaret rehberi":"Visitor guide"} <span class="arr">${ARR}</span></a><a class="btn" href="${MAPS}" target="_blank" rel="noopener">${esc(t().map)} ↗</a></div></div>
      <div class="card rv" style="background:var(--blue-soft)"><h2 class="h2">${esc(t().nlH)}</h2><p class="sub" style="color:var(--ink)">${esc(t().nlP)}</p>
        ${nlFormHtml()}</div>`;
  }
  function showCard(g){
    const now=onNow(g);
    return `<article class="sh-card rv"><a class="row-link" href="${shUrl(g)}" aria-label="${esc(L(g.title))}"></a>
      <div class="sh-img ${g.blend?"blend":""}"><img src="${esc(g.image)}" alt="" loading="lazy">${g.video?VB:""}<span class="sh-badge ${now?"on":""}">${now?`<span class="live"></span>`:""}${esc(now?t().showing:t().soon)}</span></div>
      <div class="sh-txt">${L(g.sub)?`<small>${esc(L(g.sub))}</small>`:""}<h3>${esc(L(g.title))}</h3><p>${esc(L(g.short))}</p>
        <div class="sh-meta"><b>${esc(shWhen(g))}</b>${L(g.hours)?`<span class="sep">·</span><span>${esc(L(g.hours))}</span>`:""}${g.durationMin?`<span class="sep">·</span><span>${g.durationMin} ${esc(t().minutes)}</span>`:""}</div>
        <span class="sh-go">${esc(t().explore)} ${ARR}</span></div></article>`;
  }
  function renderShows(skip){
    const list=SH.filter(g=>g.id!==skip);
    const ghost=`<article class="sh-card sh-ghost rv"><div><span class="shape"></span><h3>${esc(t().ghostH)}</h3><p>${esc(t().ghostP)}</p></div>
      <a class="btn btn-white" href="index.html${qs()}#visit" onclick="setTimeout(()=>document.getElementById('nlMail')&&document.getElementById('nlMail').focus(),600)">${esc(t().ghostBtn)} <span class="arr">${ARR}</span></a></article>`;
    return `<div class="sec-h"><div><h2 class="h2">${skip?esc(t().shOther):t().showsH}</h2>${skip?"":`<p class="sub">${esc(t().showsSub)}</p>`}</div>
        <div class="sh-arrows"><button onclick="hatchSlide(this,-1)" aria-label="${esc(t().prev)}">${ARR}</button><button onclick="hatchSlide(this,1)" aria-label="${esc(t().next)}">${ARR}</button></div></div>
      <div class="sh-track" tabindex="0">${list.map(showCard).join("")}${ghost}</div>`;
  }
  window.hatchSlide = (btn,d) => { const tr=btn.closest(".sec,#more").querySelector(".sh-track"); const c=tr.querySelector(".sh-card"); tr.scrollBy({ left:d*((c?c.offsetWidth:300)+20), behavior:"smooth" }); };
  function renderProgram(){
    const chips=[["",t().all,"var(--ink)"],["culture",t().pillars.culture[0],"var(--culture)"],["wellness",t().pillars.wellness[0],"var(--wellness)"],["nocturne",t().pillars.nocturne[0],"var(--nocturne)"]];
    $("#filters").innerHTML = chips.map(([k,l,c])=>`<button class="fchip ${st.pillar===k?"on":""}" style="--c:${c}" onclick="hatchPillar('${k}')"><i></i>${esc(l)}</button>`).join("");
    // gösterimler de takvimde: her gün, Immersive Gösteri olarak
    const SHEV = SH.map(g=>({ ...g, pillar:"culture", kind:"run", tur:{tr:"Immersive gösterim",en:"Immersive show"},
      title:{tr:(L(g.sub)?g.sub.tr+": ":"")+g.title.tr, en:(L(g.sub)?(g.sub.en||g.sub.tr)+": ":"")+(g.title.en||g.title.tr)} }));
    const list0 = [...SHEV, ...EV].filter(e=>!st.pillar || e.pillar===st.pillar);
    const onDay = (e,k) => e.date<=k && endOf(e)>=k;
    const t0=today();
    let days="";
    for(let i=0;i<14;i++){
      const k=addDays(t0,i), on=list0.filter(e=>onDay(e,k));
      days+=`<button class="day ${i===0?"today":""} ${st.day===k?"on":""} ${on.length?"":"empty"}" onclick="hatchDay('${k}')" aria-pressed="${st.day===k}">
        <small>${i===0?(lang==="tr"?"Bugün":"Today"):esc(fmt(k,{weekday:"short"}))}</small><b>${pd(k).getDate()}</b>
        <span class="dots">${on.slice(0,3).map(e=>`<i style="background:${PILLAR_COLOR[e.pillar][0]}"></i>`).join("")}</span></button>`;
    }
    $("#days").innerHTML = days;
    $("#clearDay").innerHTML = st.day ? `<button class="clear-day" onclick="hatchDay(null)">← ${esc(t().showAll)}</button>` : "";
    const list = (st.day ? list0.filter(e=>onDay(e,st.day)) : list0.filter(e=>endOf(e)>=t0 && e.date<=addDays(t0,45)))
      .sort((a,b)=>(a.date+(a.times[0]||"")).localeCompare(b.date+(b.times[0]||"")));
    $("#rows").innerHTML = list.length ? list.map(e=>`<article class="row">
        <a class="row-link" href="${e.show?shUrl(e):evUrl(e)}" aria-label="${esc(L(e.title))}"></a>
        <div class="dt">${isRun(e)&&e.date<=(st.day||t0)?`<b style="font-size:.62em">${esc(t().everyDay)}</b><small>${endOf(e)===FOREVER?esc(t().showing):"→ "+esc(fmt(endOf(e),{day:"numeric",month:"short"}))}</small>`:`<b>${pd(e.date).getDate()}</b><small>${esc(fmt(e.date,{month:"short"}))} · ${esc(fmt(e.date,{weekday:"short"}))}</small>`}</div>
        <div>${tag(e)}<h3>${esc(L(e.title))}</h3><p>${esc(L(e.short))}</p>
          <div class="meta"><b>${esc(e.show ? (L(e.hours) || (e.times.length?e.times.join(" · "):"")) : timeTxt(e))}</b>${e.show&&e.durationMin?`<span class="sep">·</span><span>${e.durationMin} ${esc(t().minutes)}</span>`:""}<span class="sep">·</span><span>${e.soldOut?`<b class="sold-txt">${esc(t().soldOut)}</b>`:e.ticketUrl?esc(L(e.price)):e.show?esc(L(e.price)||t().tixSoon):esc(t().free)}</span></div></div>
        <div class="th" style="--cs:${PILLAR_COLOR[e.pillar][1]}"><img src="${esc(e.image)}" alt="" loading="lazy">${e.video?VB:""}</div>
        <span class="go">${ARR}</span></article>`).join("")
      : `<div class="empty-msg">${esc(t().nothing)}</div>`;
  }
  window.hatchTel = inp => {
    let d=inp.value.replace(/\D/g,""); if(d.startsWith("90")&&d.length>10) d=d.slice(2); d=d.replace(/^0+/,"").slice(0,10);
    inp.value=[d.slice(0,3),d.slice(3,6),d.slice(6,8),d.slice(8,10)].filter(Boolean).join(" ");
    const w=$("#nlTelIzinW"); w.hidden=!d; if(!d) $("#nlTelIzin").checked=false;
  };
  window.hatchNl = async form => {
    const btn=form.querySelector("button.btn"), mail=$("#nlMail").value.trim();
    const ad=$("#nlAd").value.trim(), tel=$("#nlTel").value.replace(/\D/g,""), izinTel=$("#nlTelIzin").checked;
    const ilgi=[...form.querySelectorAll(".nl-chip.on")].map(b=>b.dataset.v);
    if(tel && tel.length!==10){ alert(lang==="tr"?"Telefon numarasını 10 hane olarak yaz (ör. 532 123 45 67) ya da boş bırak.":"Enter a 10-digit phone number or leave it empty."); $("#nlTel").focus(); return; }
    const kvkkUrl=new URL("kvkk.html",location.href).href;
    const metin=(lang==="tr"?"Web sitesi bülten kaydı. Onaylanan: ":"Website newsletter sign-up. Agreed: ")+t().nlIzin.replace("{kvkk}",t().kvkkLink+" ("+kvkkUrl+")")+(izinTel?" | "+t().nlTelIzin:"");
    btn.disabled=true;
    try{
      if(!DEMO) await window.hatchNewsletter(mail, metin, { ad, telefon:tel?"0"+tel:"", izinTel, ilgi });
      form.style.display="none"; $("#nlOk").style.display="block";
    }catch(x){ btn.disabled=false; alert(lang==="tr"?"Kaydedilemedi. E-posta adresini kontrol edip tekrar dene.":"Couldn't sign you up. Check the address and try again."); }
  };
  window.hatchPillar = p => { st.pillar=p; renderProgram(); };
  window.hatchDay = k => { st.day = st.day===k ? null : k; renderProgram(); };

  /* ---------- ETKİNLİK SAYFASI ---------- */
  function eventPage(){
    const id=new URLSearchParams(location.search).get("id");
    const e=EV.find(x=>x.id===id);
    if(!e){
      $("#evHero").className="ev-hero"; $("#evHero").style.setProperty("--c","var(--blue)");
      $("#evHero").innerHTML=`<div class="wrap" style="grid-template-columns:1fr"><div><div class="crumb"><a href="index.html${qs()}#program">← ${esc(t().evBack)}</a></div><h1>${lang==="tr"?"Bu etkinlik artık programda değil":"This event is no longer listed"}</h1></div></div>`;
      $("#evBody").innerHTML=""; $("#more").innerHTML=""; return;
    }
    const [c]=PILLAR_COLOR[e.pillar];
    document.title = `${L(e.title)} · studio HATCH`;
    const dateTxt = isRun(e) ? `${t().everyDay} · ${lang==="tr" ? fmt(endOf(e),{day:"numeric",month:"long"})+" "+t().until : t().until+" "+fmt(endOf(e),{day:"numeric",month:"long"})}` : fmt(e.date,{weekday:"long",day:"numeric",month:"long"});
    const dur = e.durationMin ? `${e.durationMin} ${t().minutes}` : (e.endTime && e.times[0] ? (()=>{ const [h1,m1]=e.times[0].split(":"), [h2,m2]=e.endTime.split(":"); return ((h2*60+ +m2)-(h1*60+ +m1))+" "+t().minutes; })() : "");
    $("#evHero").className = "ev-hero "+e.pillar; $("#evHero").style.setProperty("--c", c);
    $("#evHero").innerHTML = `<div class="wrap"><div>
        <div class="crumb"><a href="index.html${qs()}#program">← ${esc(t().evBack)}</a></div>
        <span class="tag" style="background:rgba(255,255,255,.16);color:#fff">${esc(L(e.tur))}</span>${e.soldOut?`<span class="sold-tag">${esc(t().soldOut)}</span>`:""}
        <h1>${esc(L(e.title))}</h1><p class="lead">${esc(L(e.short))}</p></div>
      ${mediaHtml(e)}</div>`;
    LB=e.gallery||[];
    $("#evBody").innerHTML = `<div class="txt">${L(e.desc).map(p=>`<p>${esc(p)}</p>`).join("")}${galHtml(e)}
        ${L(e.know).length?`<h2>${esc(t().evKnow)}</h2><ul class="know" style="--c:${c}">${L(e.know).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}</div>
      <aside class="side"><dl>
        <div><dt>${esc(t().evDate)}</dt><dd>${esc(dateTxt)}</dd></div>
        <div><dt>${esc(e.times.length>1?t().evSessions:t().evTime)}</dt><dd>${e.times.length>1&&isRun(e)?`<div class="slots-r" style="margin-top:6px">${slotsHtml(e).split('<div class="slots-r">')[1].replace(/<\/div>$/,"")}</div>`:esc(timeTxt(e))}</dd></div>
        ${dur?`<div><dt>${esc(t().evDuration)}</dt><dd>${esc(dur)}</dd></div>`:""}
        <div><dt>${esc(t().evPlace)}</dt><dd>studio HATCH — High Garden AVM<br><span style="font-weight:400;font-size:14px;color:var(--muted)">Farabi Cd. E Blok No: 12-E, Nilüfer/Bursa</span><br><a href="${MAPS}" target="_blank" rel="noopener" style="font-size:14px;color:var(--blue)">${esc(t().map)} ↗</a></dd></div>
        <div><dt>${esc(t().evPrice)}</dt><dd>${e.soldOut?`<b class="sold-txt">${esc(t().soldOut)}</b>${e.ticketUrl&&L(e.price)?` · <s>${esc(L(e.price))}</s>`:""}`:esc(e.ticketUrl?L(e.price):t().noTicket)}</dd></div></dl>
        ${e.soldOut?`${soldBtn()}<p class="sold-note">${esc(t().soldNote)}</p>`:e.ticketUrl?`<a class="btn btn-blue" href="${esc(e.ticketUrl)}" target="_blank" rel="noopener">${esc(t().buy)} <span class="arr">${ARR}</span></a>${giseHtml()}`:""}
        <div class="acts"><button class="btn" onclick="hatchIcs()">📅 ${esc(t().addCal)}</button><button class="btn" onclick="hatchShare()">↗ ${esc(t().share)}</button></div></aside>`;
    const more = EV.filter(x=>x.id!==e.id && !isRun(x) && x.date>=today()).sort((a,b)=>(a.pillar===e.pillar?0:1)-(b.pillar===e.pillar?0:1) || a.date.localeCompare(b.date)).slice(0,3);
    $("#more").innerHTML = `<h2 class="h2" style="font-size:clamp(28px,3vw,40px)">${esc(t().evMore)}</h2><div class="rows">${more.map(x=>`<article class="row"><a class="row-link" href="${evUrl(x)}" aria-label="${esc(L(x.title))}"></a>
        <div class="dt"><b>${pd(x.date).getDate()}</b><small>${esc(fmt(x.date,{month:"short"}))}</small></div>
        <div>${tag(x)}<h3>${esc(L(x.title))}</h3><div class="meta"><b>${esc(timeTxt(x))}</b></div></div>
        <div class="th" style="--cs:${PILLAR_COLOR[x.pillar][1]}"><img src="${esc(x.image)}" alt="" loading="lazy">${x.video?VB:""}</div><span class="go">${ARR}</span></article>`).join("")}</div>`;
    $("#more").insertAdjacentHTML("beforeend", buyBar(e));
    // Google etkinlik kartı için yapılandırılmış veri
    const ld={ "@context":"https://schema.org", "@type":"Event", name:L(e.title), description:L(e.short),
      startDate: e.times[0] ? `${e.date}T${e.times[0]}:00+03:00` : e.date, endDate: e.endTime?`${e.date}T${e.endTime}:00+03:00`:`${endOf(e)}T23:00:00+03:00`,
      eventAttendanceMode:"https://schema.org/OfflineEventAttendanceMode", eventStatus:"https://schema.org/EventScheduled",
      image:[new URL(e.image,location.href).href],
      location:{ "@type":"Place", name:"studio HATCH — High Garden AVM", address:{ "@type":"PostalAddress", streetAddress:"Ahmet Yesevi Mah., Farabi Cd. Newline Konutları E Blok No: 12-E", addressLocality:"Nilüfer", addressRegion:"Bursa", postalCode:"16140", addressCountry:"TR" } },
      organizer:{ "@type":"Organization", name:"studio HATCH", url:"https://www.studiohatch.tv" },
      ...(e.ticketUrl?{offers:{ "@type":"Offer", url:e.ticketUrl, availability:e.soldOut?"https://schema.org/SoldOut":"https://schema.org/InStock" }}:{}) };
    let s=document.getElementById("ld"); if(!s){ s=document.createElement("script"); s.type="application/ld+json"; s.id="ld"; document.head.appendChild(s); }
    s.textContent=JSON.stringify(ld);
    window.hatchIcs = () => {
      const st=(e.date+"T"+(e.times[0]||"10:00")).replace(/[-:]/g,"")+"00";
      const en=e.endTime ? (e.date+"T"+e.endTime).replace(/[-:]/g,"")+"00" : (()=>{ const d=new Date(`${e.date}T${e.times[0]||"10:00"}:00`); d.setMinutes(d.getMinutes()+(e.durationMin||60)); return dk(d).replace(/-/g,"")+"T"+String(d.getHours()).padStart(2,"0")+String(d.getMinutes()).padStart(2,"0")+"00"; })();
      const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//studio HATCH//TR","BEGIN:VEVENT",`UID:${e.id}@studiohatch.tv`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,"").slice(0,15)}Z`,
        `DTSTART;TZID=Europe/Istanbul:${st}`,`DTEND;TZID=Europe/Istanbul:${en}`,`SUMMARY:${L(e.title).replace(/[,;]/g,"\\$&")}`,"LOCATION:studio HATCH — High Garden AVM\\, Farabi Cd. E Blok No: 12-E\\, 16140 Nilüfer/Bursa",`URL:${location.href}`,"END:VEVENT","END:VCALENDAR"].join("\r\n");
      const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"})); a.download=`studiohatch-${e.id}.ics`; a.click();
    };
    window.hatchShare = async () => {
      if(navigator.share){ try{ await navigator.share({ title:L(e.title), url:location.href }); }catch(x){} return; }
      try{ await navigator.clipboard.writeText(location.href); toast(t().copied); }catch(x){}
    };
  }
  /* ---------- GÖSTERİM SAYFASI ---------- */
  // Dijital Galeri: müze duvar etiketi dili (biletli gösterim kartlarından ayrışsın)
  const labelRow = (g,i) => `<li class="rv"><a href="${shUrl(g)}">
      <span class="lb-img"><img src="${esc(g.image)}" alt="" loading="lazy"></span>
      <span class="lb-txt"><span class="lb-no mono">${esc(t().glWork)} ${String(i+1).padStart(2,"0")}${L(g.place)?` · ${esc(L(g.place))}`:""}</span>
        ${g.artist?`<span class="lb-artist"${/^[\x00-\x7F]*$/.test(g.artist)?' lang="en"':""}>${esc(g.artist)}</span>`:""}<span class="lb-title">${esc(L(g.title))}</span>${L(g.tech)?`<span class="lb-tech">${esc(L(g.tech))}</span>`:""}</span>
      <span class="lb-go" aria-hidden="true">${ARR}</span></a></li>`;
  const galPanel = list => `<div class="art-lh mono"><span><i class="gl-dot"></i>${esc(t().glBack)}</span><span class="free">${esc(t().glFree)}</span></div>
      <ol class="labels">${list.map(labelRow).join("")}</ol><p class="gl-note">${esc(t().glFreeP)}</p>`;
  function renderGallery(skip){
    const list=GL.filter(g=>g.id!==skip);
    if(!list.length) return "";
    return `<div class="sec-h"><div><h2 class="h2">${esc(t().glOther)}</h2></div></div><div class="art-r solo">${galPanel(list)}</div>`;
  }
  // Ana sayfa: biletli gösterimler (sol) + ücretsiz galeri (sağ) tek bölümde
  function renderArt(){
    const many=SH.length>1;
    return `<div class="sec-h"><div><h2 class="h2">${t().artH}</h2><p class="sub">${esc(t().artSub)}</p></div></div>
      <div class="art-split">
        <div class="art-l"><div class="art-lh mono"><span>${esc(t().navArt[0][0])}</span><span>${many?`<span class="sh-arrows"><button onclick="hatchSlide(this,-1)" aria-label="${esc(t().prev)}">${ARR}</button><button onclick="hatchSlide(this,1)" aria-label="${esc(t().next)}">${ARR}</button></span>`:esc(t().artTicket)}</span></div>
          ${SH.length?`<div class="sh-track art-track" tabindex="0">${SH.map(showCard).join("")}</div>`:`<div class="art-empty">${esc(t().ghostH)}</div>`}</div>
        <aside class="art-r" id="galeri">${galPanel(GL)}</aside>
      </div>`;
  }
  function galPage(g){
    document.title = `${L(g.title)}${g.artist?" · "+g.artist:""} · Dijital Galeri · studio HATCH`;
    $("#evHero").style.setProperty("--c","#0B0B12");
    $("#evHero").classList.add("gl-hero");
    $("#evHero").innerHTML = `<div class="wrap"><div><div class="crumb"><a href="index.html${qs()}#galeri">← ${esc(t().glBack)}</a></div>
        <span class="tag" style="background:rgba(124,255,178,.14);color:#7CFFB2"><span class="live"></span>${esc(t().glFree)}</span>
        <h1>${g.artist?`<span>${esc(g.artist)}</span>`:""}${esc(L(g.title))}</h1><p class="lead">${esc(L(g.short))}</p>
        <div class="hero-cta" style="margin-top:26px"><a class="btn btn-white" href="ziyaret.html${qs()}">${esc(t().glVisit)} <span class="arr">${ARR}</span></a></div></div>
      ${mediaHtml(g)}</div>`;
    const facts=[[t().glArtist, g.artist], [t().glTech, L(g.tech)], [t().glWhere, L(g.place)], [t().shHours, L(g.hours)], [t().glEntry, t().glEntryV]].filter(x=>x[1]);
    $("#shFacts").innerHTML = `<div class="wrap"><dl class="sh-facts">${facts.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div>`;
    $("#shFacts").classList.add("gl-facts");
    LB=g.gallery||[];
    $("#evBody").innerHTML = `<div class="txt">${L(g.desc).map(p=>`<p>${esc(p)}</p>`).join("")}${galHtml(g)}
        ${g.artistUrl?`<p style="margin-top:22px"><a class="text-link" href="${esc(g.artistUrl)}" target="_blank" rel="noopener" style="color:var(--blue);font-weight:600">${esc(t().glArtistSite)} ↗</a></p>`:""}</div>
      <aside class="side"><div class="gl-free-card"><b>${esc(t().glEntryV)}</b><p>${esc(t().glFreeP)}</p></div>
        <dl><div><dt>${esc(t().glWhere)}</dt><dd>${esc(L(g.place)||"studio HATCH")}<br><span style="font-weight:400;font-size:14px;color:var(--muted)">studio HATCH — High Garden AVM, Farabi Cd. E Blok No: 12-E, Nilüfer/Bursa</span><br><a href="${MAPS}" target="_blank" rel="noopener" style="font-size:14px;color:var(--blue)">${esc(t().map)} ↗</a></dd></div></dl>
        <div class="acts" style="grid-template-columns:1fr"><button class="btn" onclick="hatchShare()">↗ ${esc(t().share)}</button></div></aside>`;
    $("#more").innerHTML = renderGallery(g.id) + (SH.length ? `<div style="margin-top:56px">${renderShows()}</div>` : "");
    const ld={ "@context":"https://schema.org", "@type":"ExhibitionEvent", name:L(g.title), description:L(g.short), isAccessibleForFree:true,
      startDate:g.start||today(), eventAttendanceMode:"https://schema.org/OfflineEventAttendanceMode", eventStatus:"https://schema.org/EventScheduled",
      image:[new URL(g.image,location.href).href], ...(g.artist?{performer:{ "@type":"Person", name:g.artist }}:{}),
      location:{ "@type":"Place", name:"studio HATCH — High Garden AVM", address:{ "@type":"PostalAddress", streetAddress:"Ahmet Yesevi Mah., Farabi Cd. Newline Konutları E Blok No: 12-E", addressLocality:"Nilüfer", addressRegion:"Bursa", postalCode:"16140", addressCountry:"TR" } },
      organizer:{ "@type":"Organization", name:"studio HATCH", url:"https://www.studiohatch.tv" } };
    let sc=document.getElementById("ld"); if(!sc){ sc=document.createElement("script"); sc.type="application/ld+json"; sc.id="ld"; document.head.appendChild(sc); }
    sc.textContent=JSON.stringify(ld);
    window.hatchShare = async () => {
      if(navigator.share){ try{ await navigator.share({ title:L(g.title), url:location.href }); }catch(x){} return; }
      try{ await navigator.clipboard.writeText(location.href); toast(t().copied); }catch(x){}
    };
  }
  function showPage(){
    const id=new URLSearchParams(location.search).get("id");
    const g=ALLSH.find(x=>x.id===id);
    if(g && g.cat==="galeri") return galPage(g);
    const back=`<div class="crumb"><a href="index.html${qs()}#gosterimler">← ${esc(t().shBack)}</a></div>`;
    if(!g){
      $("#evHero").style.setProperty("--c","var(--blue)");
      $("#evHero").innerHTML=`<div class="wrap" style="grid-template-columns:1fr"><div>${back}<h1>${esc(t().shNotFound)}</h1></div></div>`;
      $("#shFacts").innerHTML=""; $("#evBody").innerHTML=""; $("#more").innerHTML=SH.length?renderShows():""; return;
    }
    const now=onNow(g);
    document.title = `${L(g.title)}${L(g.sub)?" · "+L(g.sub):""} · studio HATCH`;
    $("#evHero").style.setProperty("--c","var(--blue)");
    $("#evHero").innerHTML = `<div class="wrap"><div>${back}
        <span class="tag" style="background:rgba(255,255,255,.16);color:#fff">${now?`<span class="live"></span>`:""}${esc(now?t().showing:t().soon)} · ${lang==="tr"?"Immersive gösterim":"Immersive show"}</span>
        <h1>${L(g.sub)?`<span>${esc(L(g.sub))}</span>`:""}${esc(L(g.title))}</h1><p class="lead">${esc(L(g.short))}</p>
        <div class="hero-cta" style="margin-top:26px">${g.ticketUrl?`<a class="btn btn-white" href="${esc(g.ticketUrl)}" target="_blank" rel="noopener">${esc(t().buy)} <span class="arr">${ARR}</span></a>`:""}</div></div>
      ${mediaHtml(g)}</div>`;
    const facts=[[t().evDate, shWhen(g)], [t().evSessions, g.times.join(" · ")], [t().shHours, L(g.hours)], [t().evDuration, g.durationMin?`${g.durationMin} ${t().minutes}`:""], [t().shAge, L(g.age)], [t().evPrice, g.ticketUrl && (!L(g.price) || /^(passo'da|on passo)$/i.test(L(g.price).trim())) ? t().pasGise : L(g.price)]].filter(x=>x[1]);
    $("#shFacts").innerHTML = facts.length ? `<div class="wrap"><dl class="sh-facts">${facts.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div>` : "";
    const is=L(g.is), isnt=L(g.isnt), faq=[...L(g.faq), ...window.hatchFaq(ayar("genel_sss"))].filter((x,i,a)=>a.findIndex(y=>(y.q||y[0]||"").toLocaleLowerCase().trim()===(x.q||x[0]||"").toLocaleLowerCase().trim())===i), about=ayar("immersive_nedir");
    LB=g.gallery||[];
    $("#evBody").innerHTML = `<div class="txt">
        ${L(g.desc).map(p=>`<p>${esc(p)}</p>`).join("")}${galHtml(g)}
        ${is.length||isnt.length?`<h2>${esc(t().shWhat)}</h2><div class="isnt">
          ${is.length?`<div class="yes"><h3>${esc(t().shIs)}</h3><ul>${is.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}
          ${isnt.length?`<div class="no"><h3>${esc(t().shIsnt)}</h3><ul>${isnt.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}</div>`:""}
        ${about?`<div class="about"><h3>${esc(t().shAbout)}</h3><p>${esc(about)}</p></div>`:""}
        ${faq.length?`<h2>${esc(t().shFaq)}</h2><div class="faqs">${faqHtml(faq)}</div>`:""}</div>
      <aside class="side">${g.times.length&&now?`<div class="slots-l" style="color:var(--muted)">${slotsHtml(g).split('<div class="slots-r">')[0].replace(/<[^>]+>/g,"")}</div><div class="slots-r" style="margin:8px 0 22px">${slotsHtml(g).split('<div class="slots-r">')[1].replace(/<\/div>$/,"")}</div>`:""}
        <dl><div><dt>${esc(t().evPlace)}</dt><dd>studio HATCH — High Garden AVM<br><span style="font-weight:400;font-size:14px;color:var(--muted)">Farabi Cd. E Blok No: 12-E, Nilüfer/Bursa</span><br><a href="${MAPS}" target="_blank" rel="noopener" style="font-size:14px;color:var(--blue)">${esc(t().map)} ↗</a></dd></div></dl>
        ${g.ticketUrl?`<a class="btn btn-blue" href="${esc(g.ticketUrl)}" target="_blank" rel="noopener">${esc(t().buy)} <span class="arr">${ARR}</span></a>${giseHtml()}`:""}
        <div class="acts" style="grid-template-columns:1fr"><button class="btn" onclick="hatchShare()">↗ ${esc(t().share)}</button></div></aside>`;
    $("#more").innerHTML = (SH.length>1 ? renderShows(g.id) : "") + `<div style="margin-top:40px"><a class="btn btn-ink" href="index.html${qs()}#program">${esc(t().shEvents)} <span class="arr">${ARR}</span></a></div>`;
    $("#more").insertAdjacentHTML("beforeend", buyBar(g));
    const ld=[{ "@context":"https://schema.org", "@type":"Event", name:L(g.sub)?`${L(g.sub)}: ${L(g.title)}`:L(g.title), description:L(g.short),
      startDate:g.start||today(), ...(g.end!==FOREVER?{endDate:g.end}:{}), eventAttendanceMode:"https://schema.org/OfflineEventAttendanceMode", eventStatus:"https://schema.org/EventScheduled",
      image:[new URL(g.image,location.href).href],
      location:{ "@type":"Place", name:"studio HATCH — High Garden AVM", address:{ "@type":"PostalAddress", streetAddress:"Ahmet Yesevi Mah., Farabi Cd. Newline Konutları E Blok No: 12-E", addressLocality:"Nilüfer", addressRegion:"Bursa", postalCode:"16140", addressCountry:"TR" } },
      organizer:{ "@type":"Organization", name:"studio HATCH", url:"https://www.studiohatch.tv" },
      ...(g.ticketUrl?{offers:{ "@type":"Offer", url:g.ticketUrl, availability:"https://schema.org/InStock" }}:{}) }];
    if(faq.length) ld.push({ "@context":"https://schema.org", "@type":"FAQPage", mainEntity:faq.map(x=>({ "@type":"Question", name:x.q, acceptedAnswer:{ "@type":"Answer", text:x.a } })) });
    let sc=document.getElementById("ld"); if(!sc){ sc=document.createElement("script"); sc.type="application/ld+json"; sc.id="ld"; document.head.appendChild(sc); }
    sc.textContent=JSON.stringify(ld);
    window.hatchShare = async () => {
      if(navigator.share){ try{ await navigator.share({ title:L(g.title), url:location.href }); }catch(x){} return; }
      try{ await navigator.clipboard.writeText(location.href); toast(t().copied); }catch(x){}
    };
  }
  // Ana sayfa banner videosu: yalnız masaüstü; telefonda, veri tasarrufunda ve "hareketi azalt"ta görsel kalır
  function heroVideo(){
    const u = String(ayar("hero_video")||"").trim(), art = $("#hero .hero-art");
    const ok = /^assets\/video\/[\w-]+\.(mp4|webm)$/.test(u) || /^https:\/\/uolmzykwvizhmycgymfi\.supabase\.co\/storage\/v1\/object\/public\/site-gorselleri\/[\w\/.-]+\.(mp4|webm)$/.test(u);
    if(!art || !ok || !matchMedia("(min-width:981px)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData)) return;
    const v = document.createElement("video");
    v.className = "hero-vid"; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.preload = "auto";
    v.setAttribute("muted",""); v.setAttribute("playsinline",""); v.setAttribute("aria-hidden","true"); v.tabIndex = -1;
    v.src = u;
    v.addEventListener("playing", ()=>art.classList.add("vid-on"), { once:true });
    v.addEventListener("error", ()=>v.remove(), { once:true });
    art.insertBefore(v, art.querySelector(".badge-40"));
    const p = v.play(); if(p && p.catch) p.catch(()=>{});
    document.addEventListener("visibilitychange", ()=>{ if(!v.isConnected) return; document.hidden ? v.pause() : v.play().catch(()=>{}); });
  }

  // Art görünümü: hero alt etiketi + fareyle hareket eden ışık (fener)
  function artHero(){
    const hero=$("#hero"); if(!hero || !document.body.classList.contains("art")) return;
    const ek=()=>{ if(!hero.querySelector(".art-meta")){ const d=document.createElement("div"); d.className="art-meta"; d.innerHTML=`<div class="wrap"><span><i></i>${lang==="tr"?"Kaydır":"Scroll"}</span><span>Art · Culture · Technology — Nilüfer, Bursa</span></div>`; hero.appendChild(d);} };
    new MutationObserver(ek).observe(hero,{childList:true}); ek();
    if(matchMedia("(pointer:fine)").matches) hero.addEventListener("pointermove",e=>{ const a=hero.querySelector(".hero-art"); if(!a) return; const r=hero.getBoundingClientRect(); a.style.setProperty("--mx",((e.clientX-r.left)/r.width*100).toFixed(1)+"%"); a.style.setProperty("--my",((e.clientY-r.top)/r.height*100).toFixed(1)+"%"); }, { passive:true });
  }
  artHero();

  function stories(){
    const az = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData);
    document.querySelectorAll("[data-story]").forEach(box=>{
      const v=box.querySelector("video"), bar=box.querySelector(".st-bar i"), snd=box.querySelector(".st-snd"), play=box.querySelector(".st-play");
      const durum=()=>box.classList.toggle("paused", v.paused);
      v.addEventListener("play",durum); v.addEventListener("pause",durum); durum();
      v.addEventListener("timeupdate",()=>{ if(v.duration) bar.style.width=(v.currentTime/v.duration*100)+"%"; });
      const oynat=()=>{ v.play().catch(()=>{}); };
      box.addEventListener("click",ev=>{ if(ev.target.closest(".st-snd")) return; v.paused?oynat():v.pause(); });
      snd.addEventListener("click",()=>{ v.muted=!v.muted; snd.innerHTML=v.muted?SND_OFF:SND_ON; snd.setAttribute("aria-label", v.muted?(lang==="tr"?"Sesi aç":"Unmute"):(lang==="tr"?"Sesi kapat":"Mute")); if(v.paused) oynat(); });
      if("IntersectionObserver" in window){
        new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting && x.intersectionRatio>.5){ if(!az && !box.dataset.elle) oynat(); } else if(!v.paused){ v.pause(); } }),{ threshold:[0,.5,1] }).observe(box);
      } else if(!az) oynat();
      play.addEventListener("click",()=>{ box.dataset.elle=""; });
    });
    // telefonda sabit "Bilet al" çubuğu: üstteki bilet düğmesi görünmezken çıkar
    const bb=document.querySelector(".buybar");
    if(bb && "IntersectionObserver" in window){ const hero=document.querySelector("#evHero"); new IntersectionObserver(es=>bb.classList.toggle("on", !es[0].isIntersecting),{ rootMargin:"-40% 0px 0px 0px" }).observe(hero); }
  }
  function toast(m){ const el=$("#toast"); el.textContent=m; el.classList.add("on"); setTimeout(()=>el.classList.remove("on"),1800); }

  /* ---------- ortak ---------- */
  function reveal(){
    const els=[...document.querySelectorAll(".rv:not(.in)")];
    // ilk ekranda görünenler beklemeden belirsin
    els.filter(x=>x.getBoundingClientRect().top < innerHeight).forEach(x=>requestAnimationFrame(()=>x.classList.add("in")));
    if(!("IntersectionObserver" in window)){ els.forEach(x=>x.classList.add("in")); return; }
    const io=new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target); } }),{ rootMargin:"0px 0px -8% 0px" });
    els.forEach(x=>io.observe(x));
  }
  /* ---------- KVKK ---------- */
  function kvkkPage(){
    const metin = ayar("kvkk") || L(window.HATCH_KVKK_TASLAK);
    document.title = `${t().kvkkLink} · studio HATCH`;
    // tek satırlık kısa paragraflar başlık olur
    $("#legal").innerHTML = `<div class="crumb"><a href="index.html${qs()}">← studio HATCH</a></div><h1>${esc(t().kvkkLink)}</h1>`+
      metin.split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean).map(p=>{ const [ilk,...kalan]=p.split("\n"); const bas=ilk.length<70 && !/[.:;,]$/.test(ilk.trim());
        return bas ? `<h2>${esc(ilk)}</h2>${kalan.length?`<p>${esc(kalan.join("\n")).replace(/\n/g,"<br>")}</p>`:""}` : `<p>${esc(p).replace(/\n/g,"<br>")}</p>`; }).join("");
  }
  // ===== Ziyaret et (ziyaret.html) =====
  const VZ = {
    tr:{ title:"Ziyaret et", eye:"Ziyaret et", h1:"Ziyaretini<br>planla.", lead:"Bursa Nilüfer'de, High Garden AVM'de immersive gösterimler, tasarım mağazası, atölyeler ve etkinlikler. Gelmeden önce bilmen gereken her şey burada.",
      acik:"Şu an açık", kapanir:"22:00'ye kadar", acilir:"Bugün 12:00'de açılıyor", kapali:"Şu an kapalı · yarın 12:00'de açılır", yol:"Yol tarifi al",
      chips:[["bilet","Bilet"],["ulasim","Ulaşım"],["neler","Neler var?"],["grup","Gruplar"],["sss","SSS"]],
      qHours:"Saatler", qAdres:"Adres", qBilet:"Bilet", qBiletT:"Passo uygulaması, passo.com.tr ve studio HATCH gişesi", qIletisim:"İletişim",
      bH:"Bilet nasıl alınır?", bP:"Biletler Passo'da ve gişemizde satılır. Özellikle hafta sonları için biletini önceden almanı öneririz.",
      bOn:"Online", bOnT:"Passo uygulaması veya passo.com.tr üzerinden gün ve seans seçerek al; biletin telefonuna gelir.", bOnB:"Gösterimleri gör",
      bGise:"Gişeden", bGiseT:"studio HATCH'teki gişeden de bilet alabilirsin. Uygunluk seansın doluluğuna bağlıdır.",
      bNow:"Şu an gösterimde", bBuy:"Bilet al", bInfo:"Detaylar",
      uH:"Nasıl gelinir?", uP:"studio HATCH, Nilüfer'deki High Garden AVM'de, Newline Konutları E Blok'ta.", uNav:"Navigasyon uygulamanda “studio HATCH” ya da “High Garden AVM” araması seni doğrudan getirir.",
      eH:"Erişilebilirlik",
      nH:"Seni neler bekliyor?", nP:"Bir ziyarette gösterim, alışveriş ve atölyeyi bir araya getirebilirsin.",
      n:[["oda-frida","Immersive gösterimler","Dört bir yanını saran görüntü ve sesle, içinde dolaştığın dijital sanat deneyimleri.","index.html#gosterimler","Gösterimler"],
         ["magaza","HATCH Shop","Bağımsız tasarımcıların ürünlerinden oluşan tasarım mağazası; her gün 12:00–22:00 arası açık.","index.html#makers","HATCH Shop"],
         ["seramik","Atölyeler & etkinlikler","Seramikten amuta, buluşmalardan konserlere; takvimde her hafta yeni bir program.","index.html#program","Takvim"],
         ["wellness-yoga","Wellness","Immersive alanda yoga, nefes ve meditasyon seansları.","index.html#program","Seanslar"]],
      sure:"Ziyaretin ne kadar sürer?", sureT:"Immersive gösterim yaklaşık 40 dakika sürer. Mağaza ile birlikte 1–1,5 saat ayırmanı öneririz.",
      gH:"Grup ziyaretleri & özel etkinlikler", gP:"Okulların, kurumların ve arkadaş gruplarının ziyaretleri için birlikte plan yapalım.",
      g:[["🎒","Okul & eğitim grupları","Öğrencilere dijital sanatı içinden deneyimleten gösterim ve atölye programları."],
         ["🏢","Kurumsal & takım etkinlikleri","Takımına özel gösterim, atölye ya da immersive alanda buluşma."],
         ["🎉","Özel gösterim & kutlamalar","Doğum günü, lansman ve özel davetler için alanı birlikte kurgulayalım."]],
      gBtn:"Grup ziyareti için yaz", gKonu:"Grup ziyareti talebi",
      cH:"Üretici, tasarımcı ya da atölye yürütücüsü müsün?", cP:"Ürünlerini mağazamıza getir, atölye aç ya da bir etkinlik fikrini birlikte hayata geçirelim.", cBtn:"Hemen katıl",
      sH:"Sıkça sorulanlar" },
    en:{ title:"Visit", eye:"Visit", h1:"Plan your<br>visit.", lead:"Immersive shows, a design store, workshops and events at High Garden AVM in Nilüfer, Bursa. Everything you need to know before you come.",
      acik:"Open now", kapanir:"until 10pm", acilir:"Opens today at 12pm", kapali:"Closed now · opens tomorrow at 12pm", yol:"Get directions",
      chips:[["bilet","Tickets"],["ulasim","Getting here"],["neler","What's on"],["grup","Groups"],["sss","FAQ"]],
      qHours:"Hours", qAdres:"Address", qBilet:"Tickets", qBiletT:"Passo app, passo.com.tr and the studio HATCH box office", qIletisim:"Contact",
      bH:"How to buy tickets", bP:"Tickets are sold on Passo and at our box office. We recommend booking ahead, especially at weekends.",
      bOn:"Online", bOnT:"Pick a day and session on the Passo app or passo.com.tr; your ticket arrives on your phone.", bOnB:"See the shows",
      bGise:"Box office", bGiseT:"You can also buy tickets at the box office at studio HATCH, subject to availability.",
      bNow:"Now showing", bBuy:"Tickets", bInfo:"Details",
      uH:"Getting here", uP:"studio HATCH is at High Garden AVM in Nilüfer, Newline Konutları, Block E.", uNav:"Search for “studio HATCH” or “High Garden AVM” in your maps app.",
      eH:"Accessibility",
      nH:"What's waiting for you", nP:"Combine a show, some shopping and a workshop in one visit.",
      n:[["oda-frida","Immersive shows","Digital art experiences you walk through, with image and sound all around you.","index.html#gosterimler","Shows"],
         ["magaza","HATCH Shop","A design store featuring independent designers; open daily 12pm–10pm.","index.html#makers","HATCH Shop"],
         ["seramik","Workshops & events","From ceramics to handstands, meet-ups to concerts — something new every week.","index.html#program","Calendar"],
         ["wellness-yoga","Wellness","Yoga, breathwork and meditation sessions in the immersive room.","index.html#program","Sessions"]],
      sure:"How long should I plan?", sureT:"The immersive show takes about 40 minutes. Allow 1–1.5 hours including the store.",
      gH:"Group visits & private events", gP:"Let's plan visits for schools, companies and groups of friends together.",
      g:[["🎒","Schools & education","Show and workshop programmes that let students experience digital art from the inside."],
         ["🏢","Corporate & team events","A private screening, workshop or gathering in the immersive room."],
         ["🎉","Private screenings & celebrations","Birthdays, launches and private events — let's design the space together."]],
      gBtn:"Enquire about a group visit", gKonu:"Group visit enquiry",
      cH:"Are you a maker, designer or workshop leader?", cP:"Bring your products to our store, run a workshop or bring an event idea to life with us.", cBtn:"Join us",
      sH:"Frequently asked" }
  };
  function visitPage(){
    const v=VZ[lang]||VZ.tr, mail=SET.eposta||"hello@studiohatch.tv", ig=SET.instagram||"studiohatchtv";
    document.title = `${v.title} · studio HATCH`;
    const [sa,dk]=new Date().toLocaleTimeString("en-GB",{ timeZone:"Europe/Istanbul", hour:"2-digit", minute:"2-digit", hour12:false }).split(":").map(Number), m=sa*60+dk;
    const durum = m>=720 && m<1320 ? `<span class="vz-st on"><i></i>${esc(v.acik)} · ${esc(v.kapanir)}</span>` : m<720 ? `<span class="vz-st"><i></i>${esc(v.acilir)}</span>` : `<span class="vz-st off"><i></i>${esc(v.kapali)}</span>`;
    const saat = ayar("saatler") ? esc(ayar("saatler")).replace(/\n/g,"<br>") : "";
    const simdi = SH.filter(onNow);
    const faq = window.hatchFaq(ayar("genel_sss"));
    $("#vz").innerHTML = `
    <section class="vz-hero"><div class="wrap">
      <div class="vz-hero-t"><span class="hu-eye mono">${esc(v.eye)}</span><h1>${v.h1}</h1><p class="lead">${esc(v.lead)}</p>
        <div class="vz-row">${durum}</div>
        <div class="hero-cta"><a class="btn btn-white" href="#bilet">${esc(t().tickets)} <span class="arr">${ARR}</span></a><a class="btn hu-ghost" href="${MAPS}" target="_blank" rel="noopener">${esc(v.yol)} ↗</a></div></div>
      <div class="vz-hero-img"><img src="assets/oda-ziyaretci.jpg" alt=""></div>
    </div></section>
    <div class="wrap"><dl class="vz-quick">
      <div><dt class="mono">${esc(v.qHours)}</dt><dd>${saat||"—"}</dd></div>
      <div><dt class="mono">${esc(v.qAdres)}</dt><dd>High Garden AVM<br>Farabi Cd. E Blok No: 12-E<br>16140 Nilüfer / Bursa<br><a href="${MAPS}" target="_blank" rel="noopener">${esc(t().map)} ↗</a></dd></div>
      <div><dt class="mono">${esc(v.qBilet)}</dt><dd>${esc(v.qBiletT)}</dd></div>
      <div><dt class="mono">${esc(v.qIletisim)}</dt><dd><a href="mailto:${esc(mail)}">${esc(mail)}</a><br><a href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener">@${esc(ig)}</a></dd></div>
    </dl>
    <nav class="vz-chips" aria-label="${esc(v.title)}">${v.chips.filter(([id])=>id!=="sss"||faq.length).map(([id,a])=>`<a href="#${id}">${esc(a)}</a>`).join("")}</nav></div>

    <section class="sec vz-sec" id="bilet"><div class="wrap">
      <div class="vz-head"><h2 class="h2">${esc(v.bH)}</h2><p class="sub">${esc(v.bP)}</p></div>
      <div class="vz-2">
        <div class="vz-box"><span class="vz-n mono">01</span><h3>${esc(v.bOn)}</h3><p>${esc(v.bOnT)}</p><a class="btn btn-blue" href="index.html${qs()}#gosterimler">${esc(v.bOnB)} <span class="arr">${ARR}</span></a></div>
        <div class="vz-box"><span class="vz-n mono">02</span><h3>${esc(v.bGise)}</h3><p>${esc(v.bGiseT)}</p>${saat?`<p class="vz-mini">${saat}</p>`:""}</div>
      </div>
      ${simdi.length?`<h3 class="vz-h3">${esc(v.bNow)}</h3><div class="vz-shows">${simdi.map(g=>`<article class="vz-show"><img src="${esc(g.image)}" alt="" loading="lazy"><div><b>${esc(L(g.sub)?L(g.sub)+": "+L(g.title):L(g.title))}</b><small>${esc(L(g.hours)||g.times.join(" · "))}${g.durationMin?` · ${g.durationMin} ${esc(t().minutes)}`:""}</small>
        <div class="vz-acts">${g.ticketUrl?`<a class="btn btn-blue" href="${esc(g.ticketUrl)}" target="_blank" rel="noopener">${esc(v.bBuy)} <span class="arr">${ARR}</span></a>`:""}<a class="btn" href="${shUrl(g)}">${esc(v.bInfo)}</a></div></div></article>`).join("")}</div>`:""}
    </div></section>

    <section class="sec vz-sec vz-alt" id="ulasim"><div class="wrap vz-2 vz-ul">
      <div><h2 class="h2">${esc(v.uH)}</h2><p class="sub">${esc(v.uP)}</p>
        ${ayar("ulasim")?`<div class="vz-txt">${ayar("ulasim").split(/\n\s*\n/).map(p=>`<p>${esc(p).replace(/\n/g,"<br>")}</p>`).join("")}</div>`:`<p class="vz-txt">${esc(v.uNav)}</p>`}
        <a class="btn btn-ink" href="${MAPS}" target="_blank" rel="noopener">${esc(v.yol)} ↗</a>
        ${ayar("erisim")?`<h3 class="vz-h3">${esc(v.eH)}</h3><div class="vz-txt">${ayar("erisim").split(/\n\s*\n/).map(p=>`<p>${esc(p).replace(/\n/g,"<br>")}</p>`).join("")}</div>`:""}</div>
      <a class="vz-map" href="${MAPS}" target="_blank" rel="noopener" aria-label="${esc(v.yol)}"><span class="vz-pin" aria-hidden="true"></span><b>studio HATCH</b><small>${esc(ADRES)}</small><em>${esc(t().map)} ↗</em></a>
    </div></section>

    <section class="sec vz-sec" id="neler"><div class="wrap">
      <div class="vz-head"><h2 class="h2">${esc(v.nH)}</h2><p class="sub">${esc(v.nP)}</p></div>
      <div class="vz-cards">${v.n.map(([img,h,p,href,cta])=>`<a class="vz-card" href="${href.replace("index.html","index.html"+qs())}"><div class="vz-ci"><img src="assets/${img}.jpg" alt="" loading="lazy"></div><h3>${esc(h)}</h3><p>${esc(p)}</p><span class="vz-go">${esc(cta)} ${ARR}</span></a>`).join("")}</div>
      <div class="vz-time"><b>${esc(v.sure)}</b><span>${esc(v.sureT)}</span></div>
    </div></section>

    <section class="sec vz-sec vz-alt" id="grup"><div class="wrap">
      <div class="vz-head"><h2 class="h2">${esc(v.gH)}</h2><p class="sub">${esc(v.gP)}</p></div>
      <div class="vz-groups">${v.g.map(([ic,h,p])=>`<div class="vz-g"><span aria-hidden="true">${ic}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join("")}</div>
      <div class="vz-acts" style="margin-top:26px"><a class="btn btn-blue" href="mailto:${esc(mail)}?subject=${encodeURIComponent(v.gKonu)}">${esc(v.gBtn)} <span class="arr">${ARR}</span></a><a class="btn" href="${JOIN_URL}?tur=etkinlik#form">${esc(v.cBtn)}</a></div>
    </div></section>

    <section class="sec"><div class="wrap"><div class="vz-cta">
      <div><h2>${esc(v.cH)}</h2><p>${esc(v.cP)}</p></div>
      <a class="btn btn-white" href="${JOIN_URL}">${esc(v.cBtn)} <span class="arr">${ARR}</span></a>
    </div></div></section>

    ${faq.length?`<section class="sec" id="sss" style="padding-top:0"><div class="wrap hu-faq"><div><h2 class="h2">${esc(v.sH)}</h2></div><div class="faqs">${faqHtml(faq)}</div></div></section>`:""}`;
  }

  /* ---------- CULTURAL CODES OF TÜRKİYE (cultural-codes.html) — ilk gösterim 8 Ocak 2027 ---------- */
  const CC_ILK = new Date("2027-01-08T00:00:00+03:00"), CC_BANT_SON = new Date("2027-02-01T00:00:00+03:00");
  const CC_A = "assets/cultural-codes/";
  const CC_GAL = ["foy-kapak.jpg","kemer-mavi.jpg","kemer-kizil.jpg","kare-1.jpg","kemer-altin.jpg","kare-2.jpg","kare-3.jpg"];
  const CC = {
    tr:{ title:"Immersive dijital sergi", eye:"Immersive dijital sergi · Çok yakında", eyeOn:"Immersive dijital sergi · Şimdi gösterimde",
      lead:"Pazırık halısından günümüze uzanan 2.500 yıllık bir görsel bellek yolculuğu. Çinilerin, desenlerin ve kemerlerin sakladığı kodlar ışık, ses ve hareketle studio HATCH'in immersive odasında yeniden canlanıyor.",
      ilk:"İlk gösterim", tarih:"8 Ocak 2027", tixK:"Bilet", tixV:"Satışta · Passo", gun:"gün kaldı", cta1:"Bilet al", cta2:"Teaser'ı izle",
      aboutK:"Sergi", aboutH:"Anadolu'nun görsel hafızası, dijital bir anlatıda.",
      about:["Sanat tarihçisi ve çağdaş medya sanatçısı Hakan Yılmaz tarafından studio HATCH için özel olarak tasarlanan Cultural Codes, Türk görsel kültürünün farklı coğrafyalarda ve kültürel karşılaşmalar içinde geçirdiği dönüşümleri ele alıyor.",
             "Bozkırın dokumalarından mimari yapılara, yazılı anıtlardan Cumhuriyet'in modernleşme deneyimine uzanan seçili eserler; dijital hareket, ışık ve ses aracılığıyla yeniden yorumlanıyor.",
             "28 dakikalık bu görsel-işitsel deneyim, kültürel belleğin izlerini geçmişten bugüne taşıyarak izleyiciyi çevreleyen yeni bir anlatıya dönüştürüyor."],
      facts:[["Tür","Immersive dijital sergi"],["Üretim","Hakan Yılmaz Studio"],["İlk gösterim","8 Ocak 2027"],["Deneyim süresi","28 dakika"],["Yer","studio HATCH · High Garden AVM, Nilüfer / Bursa"],["Bilet","Biletler Passo'da satışta."]],
      artK:"Sanatçı", artName:"Hakan Yılmaz", artRole:"Sanat tarihçisi · Çağdaş medya sanatçısı",
      art:["Hakan Yılmaz, İstanbul'da çalışan bir sanat tarihçisi ve çağdaş medya sanatçısı. Mimar Sinan Güzel Sanatlar Üniversitesi Sanat Tarihi bölümünden mezun olan Yılmaz; çini, ebru, minyatür, tezhip ve hat gibi geleneksel Türk sanatlarını yapay zekâ dahil güncel dijital araçlarla yeniden yorumluyor.",
           "Selçuklu geometrisi, Osmanlı minyatürü ve tezhibi en çok beslendiği kaynaklar arasında. 14. yüzyıl çini motiflerinden yola çıkan “Gate of Eternity” serisi New York'taki Metropolitan Museum'a kadar uzandı; işleri İBB Dijital Deneyim Merkezi'ndeki “Gelenekten Geleceğe” sergisinde de yer aldı."],
      artQ:"Kendi kültüründe kök salmayan bir sanatçı, başka hiçbir kültürde kök salamaz.",
      teaserH:"Bir dakikalık ön bakış", teaserP:"Sesi açmak için hoparlör simgesine dokun.", vGenis:"Cultural Codes of Türkiye teaser (yatay)", vDikey:"Cultural Codes of Türkiye teaser (dikey)",
      galK:"Görseller", galH:"Kodlar, kemerler, renkler", galOpen:"Görseli büyüt",
      nlK:"Haber al", nlH:"Özel seansları ilk sen duy.", nlP:"Cultural Codes of Türkiye'nin özel seansları ve yeni programlar bültende ilk duyurulur.",
      back:"Immersive Gösterimler", band:"Çok yakında · İlk gösterim 8 Ocak 2027", bandOn:"Şimdi gösterimde", bandBtn:"Keşfet" },
    en:{ title:"Immersive digital exhibition", eye:"Immersive digital exhibition · Coming soon", eyeOn:"Immersive digital exhibition · Now showing",
      lead:"A 2,500-year journey through visual memory, from the Pazyryk carpet to today. The codes hidden in tiles, patterns and arches come alive with light, sound and motion in studio HATCH's immersive room.",
      ilk:"Opens", tarih:"8 January 2027", tixK:"Tickets", tixV:"On sale · Passo", gun:"days to go", cta1:"Buy tickets", cta2:"Watch the teaser",
      aboutK:"Exhibition", aboutH:"Anatolia's visual memory, told digitally.",
      about:["Designed especially for studio HATCH by art historian and contemporary media artist Hakan Yılmaz, Cultural Codes explores how Turkish visual culture has transformed across different geographies and cultural encounters.",
             "Selected works, from the weavings of the steppe to architecture, from written monuments to the Republic's experience of modernisation, are reinterpreted through digital motion, light and sound.",
             "This 28-minute audiovisual experience carries the traces of cultural memory from the past to the present, turning them into a new narrative that surrounds the visitor."],
      facts:[["Type","Immersive digital exhibition"],["Created by","Hakan Yılmaz Studio"],["Opens","8 January 2027"],["Duration","28 minutes"],["Venue","studio HATCH · High Garden AVM, Nilüfer / Bursa"],["Tickets","Tickets on sale on Passo."]],
      artK:"Artist", artName:"Hakan Yılmaz", artRole:"Art historian · Contemporary media artist",
      art:["Hakan Yılmaz is an art historian and contemporary media artist based in Istanbul. A graduate of the Art History department at Mimar Sinan Fine Arts University, he reinterprets traditional Turkish arts such as tile, marbling, miniature, illumination and calligraphy through today's digital tools, including artificial intelligence.",
           "Seljuk geometry, Ottoman miniatures and illumination are among his main sources of inspiration. His “Gate of Eternity” series, built on 14th-century tile motifs, made its way to the Metropolitan Museum in New York, and his work was featured in the “From Tradition to the Future” exhibition at the IBB Digital Experience Center."],
      artQ:"An artist who is not rooted in their own culture cannot take root in any other culture.",
      teaserH:"A one-minute preview", teaserP:"Tap the speaker icon to turn the sound on.", vGenis:"Cultural Codes of Türkiye teaser (landscape)", vDikey:"Cultural Codes of Türkiye teaser (vertical)",
      galK:"Images", galH:"Codes, arches, colours", galOpen:"Open image",
      nlK:"Stay posted", nlH:"Hear about special sessions first.", nlP:"Special sessions for Cultural Codes of Türkiye and new programmes are announced in the newsletter first.",
      back:"Immersive Shows", band:"Coming soon · Opens 8 January 2027", bandOn:"Now showing", bandBtn:"Explore" } };
  const ccC = () => CC[lang]||CC.tr;
  const ccAcik = () => new Date() >= CC_ILK;
  // ana sayfa banner'ı (hero'nun altında) ve diğer sayfalardaki üst bant
  const ccStrip = () => { const c=ccC(), on=ccAcik(); return `<a class="cc-strip" href="cultural-codes.html${qs()}"><img class="cc-s-img" src="${CC_A}hero-loop.jpg" alt="" loading="lazy"><div class="wrap">
      <span class="cc-s-eye mono">${esc(on?c.bandOn:(lang==="tr"?"Çok yakında":"Coming soon"))}</span>
      <span class="cc-s-t"><small class="mono">${esc(c.title)}</small><b lang="en">Cultural <i>Codes of Türkiye</i></b><em>${esc(on?c.bandOn:(lang==="tr"?"İlk gösterim 8 Ocak 2027":"Opens 8 January 2027"))}<span class="cc-s-hq"> · studio HATCH</span></em></span>
      <span class="cc-s-btn">${esc(c.bandBtn)} <span class="arr">${ARR}</span></span></div></a>`; };
  // Frida son günler şeridi: gösterim bitene kadar
  const friStrip = () => { const fr=SH.find(g=>/frida/i.test((g.title&&g.title.tr)||"")&&g.end!==FOREVER&&onNow(g)); if(!fr) return ""; const tr=lang==="tr", son=fmt(fr.end,{day:"numeric",month:"long"});
    return `<a class="cc-strip fr-strip" href="${esc(fr.ticketUrl||shUrl(fr))}" ${fr.ticketUrl?'target="_blank" rel="noopener"':""}><img class="cc-s-img" src="${esc(fr.image)}" alt="" loading="lazy"><div class="wrap">
      <span class="cc-s-eye mono fr-eye">${tr?"Son günler":"Final days"}</span>
      <span class="cc-s-t"><small class="mono">${tr?"Immersive gösterim · Kökler ve İzler":"Immersive show · Roots and Traces"}</small><b>Frida <i>Kahlo</i></b><em><strong class="fr-son">${tr?"Son gün "+son:"Last day "+son}</strong> · ${tr?"her gün 13.00–22.00":"daily 1pm–10pm"}</em></span>
      <span class="cc-s-btn">${esc(t().buy)} <span class="arr">${ARR}</span></span></div></a>`; };
  const ccBand = () => new Date() < CC_BANT_SON ? `<a href="cultural-codes.html${qs()}"><b>Cultural Codes of Türkiye</b> · ${esc(ccAcik()?ccC().bandOn:ccC().band)} <span aria-hidden="true">→</span></a>` : "";
  function ccPage(){
    const c=ccC(), A=CC_A, on=ccAcik(), gun=Math.ceil((CC_ILK-new Date())/864e5);
    document.title = `Cultural Codes of Türkiye · ${c.title} · studio HATCH`;
    LB = CC_GAL.map(f=>A+f);
    const vid=(f,wide,label)=>`<div class="story${wide?" wide":""}" data-story><video src="${A}${f}.mp4" poster="${A}${f}.jpg" muted loop playsinline preload="metadata" aria-label="${esc(label)}"></video>
        <div class="st-bar"><i></i></div><span class="st-tag mono">Teaser</span>
        <button class="st-play" type="button" aria-label="${lang==="tr"?"Oynat":"Play"}"><svg width="30" height="30" viewBox="0 0 10 10"><path d="M2.5 1.2l6.2 3.8-6.2 3.8z" fill="currentColor"/></svg></button>
        <button class="st-snd" type="button" aria-label="${lang==="tr"?"Sesi aç":"Unmute"}" data-off="1">${SND_OFF}</button></div>`;
    $("#cc").innerHTML = `
    <section class="cc-hero"><div class="cc-bg"><img src="${A}hero-loop.jpg" alt="" fetchpriority="high"></div>
      <div class="wrap"><div class="cc-hero-t rv">
        <a class="cc-back mono" href="index.html${qs()}#gosterimler">← ${esc(c.back)}</a>
        <span class="cc-eye mono"><i></i>${esc(on?c.eyeOn:c.eye)}</span>
        <h1 lang="en"><b>Cultural</b><span>Codes of Türkiye</span></h1>
        <p class="lead">${esc(c.lead)}</p>
        <div class="cc-date"><div><small class="mono">${esc(c.ilk)}</small><b>${esc(c.tarih)}</b></div>${gun>0?`<div class="cc-cd"><b>${gun}</b><small>${esc(c.gun)}</small></div>`:""}${on?"":`<a class="cc-tix" href="${CC_TIX}" target="_blank" rel="noopener" style="color:inherit"><small class="mono">${esc(c.tixK)}</small><b>${esc(c.tixV)}</b></a>`}</div>
        <div class="hero-cta"><a class="btn btn-white" href="${CC_TIX}" target="_blank" rel="noopener">${esc(c.cta1)} <span class="arr">${ARR}</span></a><a class="btn cc-ghost" href="#teaser">▶ ${esc(c.cta2)}</a></div>
      </div></div></section>
    <section class="sec cc-about"><div class="wrap cc-about-g">
      <div class="rv"><span class="cc-k mono">01 / ${esc(c.aboutK)}</span><h2 class="h2">${esc(c.aboutH)}</h2>${c.about.map(x=>`<p>${esc(x)}</p>`).join("")}</div>
      <dl class="cc-facts rv">${c.facts.map(([k,v])=>`<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </div></section>
    <section class="sec cc-artist"><div class="wrap cc-art-g">
      <figure class="cc-art-p rv"><img src="${A}hakan-yilmaz.jpg" alt="${esc(c.artName)}" loading="lazy" width="276" height="276"></figure>
      <div class="rv"><span class="cc-k mono">02 / ${esc(c.artK)}</span><h2 class="h2">${esc(c.artName)}</h2><p class="cc-art-r mono">${esc(c.artRole)}</p>
        ${c.art.map(x=>`<p>${esc(x)}</p>`).join("")}
        <blockquote class="cc-q">“${esc(c.artQ)}”</blockquote>
        <div class="cc-art-l">${new Date()<new Date("2027-01-06T00:00:00+03:00")?`<a class="btn btn-white" href="masterclass.html">${lang==="tr"?"Masterclass · 9 Ocak · Başvur":"Masterclass · 9 Jan · Apply"} <span class="arr">${ARR}</span></a>`:""}<a class="btn cc-ghost" href="https://instagram.com/hakanyilmaz.io" target="_blank" rel="noopener">Instagram ↗</a><a class="btn cc-ghost" href="https://www.behance.net/hakanyilmaz" target="_blank" rel="noopener">Behance ↗</a></div>
      </div>
    </div></section>
    <section class="sec cc-teaser" id="teaser"><div class="wrap">
      <div class="rv"><span class="cc-k mono">03 / Teaser</span><h2 class="h2">${esc(c.teaserH)}</h2><p class="sub">${esc(c.teaserP)}</p></div>
      <div class="cc-vids">${vid("teaser-genis",true,c.vGenis)}</div>
    </div></section>
    <section class="sec cc-gal"><div class="wrap">
      <div class="rv"><span class="cc-k mono">04 / ${esc(c.galK)}</span><h2 class="h2">${esc(c.galH)}</h2></div>
      <div class="cc-strip-g">${CC_GAL.map((f,i)=>`<button type="button" class="cc-g" onclick="hatchLb(${i})" aria-label="${esc(c.galOpen)} ${i+1}/${CC_GAL.length}"><img src="${A}${f}" alt="" loading="lazy"></button>`).join("")}</div>
    </div></section>
    <section class="sec cc-nl" id="haber"><div class="wrap cc-nl-g">
      <div class="rv"><span class="cc-k mono">05 / ${esc(c.nlK)}</span><h2 class="h2">${esc(c.nlH)}</h2><p class="sub">${esc(c.nlP)}</p><img class="cc-cini" src="${A}cini.png" alt="" loading="lazy"></div>
      <div class="card rv">${nlFormHtml()}</div>
    </div></section>`;
    // arka plan videosu: yalnız masaüstü; telefonda, veri tasarrufunda ve "hareketi azalt"ta görsel kalır
    const bg=$(".cc-bg");
    if(bg && matchMedia("(min-width:981px)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches && !(navigator.connection && navigator.connection.saveData)){
      const v=document.createElement("video"); v.muted=true; v.loop=true; v.autoplay=true; v.playsInline=true; v.preload="auto";
      v.setAttribute("muted",""); v.setAttribute("playsinline",""); v.setAttribute("aria-hidden","true"); v.tabIndex=-1; v.src=A+"hero-loop.mp4";
      v.addEventListener("playing",()=>bg.classList.add("vid-on"),{once:true}); v.addEventListener("error",()=>v.remove(),{once:true});
      bg.appendChild(v); const pr=v.play(); if(pr&&pr.catch) pr.catch(()=>{});
    }
  }
  function render(){ shell(); const pg=document.body.dataset.page; if(pg==="event") eventPage(); else if(pg==="show") showPage(); else if(pg==="kvkk") kvkkPage(); else if(pg==="hatchup") window.hatchupPage(); else if(pg==="katil") window.katilPage(); else if(pg==="mc") window.mcPage(); else if(pg==="visit") visitPage(); else if(pg==="cc") ccPage(); else home(); reveal(); stories(); }
  window.addEventListener("scroll", ()=>$(".hd").classList.toggle("scrolled", scrollY>8), { passive:true });
  window.hatchMenu = () => $("#nav").classList.toggle("open");
  document.addEventListener("click", ev=>{ if(ev.target.closest("#nav a")) $("#nav").classList.remove("open"); });
  // Türkçe büyük harfte "Immersive" → "İMMERSİVE" olmasın: kelimeyi lang="en" ile sar
  const enWord=/immersive/i, enWords=/(immersive)/gi;
  function fixEn(root){
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>enWord.test(n.nodeValue)&&!n.parentElement.closest('[lang^="en"],script,style,title,textarea')?1:2});
    const list=[];while(w.nextNode())list.push(w.currentNode);
    list.forEach(n=>{const f=document.createDocumentFragment();n.nodeValue.split(enWords).forEach((part,i)=>{if(!part)return;if(i%2){const sp=document.createElement("span");sp.lang="en";sp.textContent=part;f.appendChild(sp);}else f.appendChild(document.createTextNode(part));});n.replaceWith(f);});
  }
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)fixEn(n);else if(n.nodeType===3&&n.parentElement)fixEn(n.parentElement);}))).observe(document.body,{childList:true,subtree:true,characterData:false});
  fixEn(document.body);
  render();
  setInterval(()=>{ const s=$("#hero .slots"); if(heroItem&&s) s.innerHTML=slotsHtml(heroItem); }, 60000);
})();
