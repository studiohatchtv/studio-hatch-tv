/* Hakan Yılmaz · Dijital Sanat Masterclass — başvuru sayfası (masterclass.html)
   Başvurular Flow → 📨 Başvurular'a "Masterclass · Hakan Yılmaz" türüyle düşer (katilim_basvuru_gonder).
   E-posta izni verilirse kişi ayrıca bülten/ziyaretçi listesine eklenir (site_bulten_kaydet). */
(function(){
  const SB_URL = "https://uolmzykwvizhmycgymfi.supabase.co", SB_KEY = "sb_publishable_FIJ8mhgoXzlbhtlebcc_Bw_WLHYNFI0";
  const TUR = "Masterclass · Hakan Yılmaz";
  const KAPANIS = new Date("2027-01-06T00:00:00+03:00");
  const A = "assets/cultural-codes/";
  const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const ARR = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
  const IZIN_EPOSTA = "studio HATCH'in dijital sanat programları, masterclass'ları ve etkinliklerinden e-posta ile haberdar olmak istiyorum.";

  // [etiket, tür, ad, zorunlu, seçenekler, ipucu]
  const ALANLAR = [
    ["Ad soyad","text","name",true],
    ["E-posta","email","email",true],
    ["Telefon","tel","phone",true,null,"Sonuç ve hatırlatma için"],
    ["Şehir","text","city",true,null,"Örn. Bursa"],
    ["Yaş aralığı","select","age",true,["18–24","25–34","35–44","45–54","55 ve üzeri"]],
    ["Şu an ne yapıyorsun?","select","status",true,["Öğrenci","Profesyonel (tasarım, sanat, medya)","Akademisyen / eğitmen","Bağımsız sanatçı","Farklı bir alanda çalışıyorum, ilgi duyuyorum","Diğer"]],
    ["Okul / kurum / meslek","text","work",true,null,"Örn. Uludağ Üniversitesi GSF, Grafik Tasarım · 3. sınıf"],
    ["Dijital sanatla ilişkin","select","level",true,["Yeni başlıyorum, merak ediyorum","Hobi olarak üretiyorum","Eğitimini alıyorum","Profesyonel olarak üretiyorum"]],
    ["Kullandığın araçlar","chips","tools",false,["Photoshop / Illustrator","Procreate","Blender / Cinema 4D","After Effects","TouchDesigner","Unreal / Unity","Üretken yapay zekâ (Midjourney, Stable Diffusion vb.)","Kodlama (p5.js, Processing vb.)","Henüz kullanmıyorum"]],
    ["En çok ilgini çeken konular","chips","topics",false,["Yapay zekâ ile görsel üretim","Immersive / projeksiyon","Geleneksel sanatlar (çini, ebru, minyatür, hat)","Generative art","3D ve animasyon","Sergi ve küratörlük"]],
    ["Portfolyo / Instagram bağlantısı","text","portfolio",false,null,"Varsa; şart değil"],
    ["Bu masterclass'a neden katılmak istiyorsun?","textarea","motivation",true,null,"Birkaç cümle yeterli. Seçimde en çok bu yanıtı dikkate alıyoruz."],
    ["Masterclass'tan beklentin ne? Hakan Yılmaz'a sormak istediğin bir soru var mı?","textarea","question",false],
    ["Masterclass'ı nereden duydun?","select","source",false,["Instagram","Arkadaş / tavsiye","Okul / hoca","studio HATCH bülteni","studio HATCH'te gördüm","Diğer"]],
  ];

  function alanHtml([etiket,tur,ad,zorunlu,secenek,ipucu]){
    const id="mc_"+ad, req=zorunlu?"required":"";
    const giris = tur==="textarea" ? `<textarea id="${id}" name="${ad}" rows="4" maxlength="3000" ${req}></textarea>`
      : tur==="select" ? `<select id="${id}" name="${ad}" ${req}><option value="">Seçiniz</option>${secenek.map(o=>`<option>${esc(o)}</option>`).join("")}</select>`
      : tur==="chips" ? `<div class="mc-chips" role="group" aria-labelledby="${id}">${secenek.map(o=>`<label class="mc-chip"><input type="checkbox" name="${ad}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join("")}</div>`
      : `<input id="${id}" name="${ad}" type="${tur}" maxlength="300" ${tur==="email"?'autocomplete="email"':tur==="tel"?'autocomplete="tel" inputmode="tel"':ad==="name"?'autocomplete="name"':ad==="city"?'autocomplete="address-level2"':""} ${req}>`;
    const lbl = tur==="chips" ? `<span class="lbl" id="${id}">${esc(etiket)} <small>Birden fazla seçebilirsin</small></span>` : `<label for="${id}">${esc(etiket)}${zorunlu?' <i>*</i>':""}</label>`;
    return `<div class="hu-f ${tur==="textarea"||tur==="chips"?"wide":""}">${lbl}${giris}${ipucu?`<small>${esc(ipucu)}</small>`:""}</div>`;
  }

  window.mcPage = function(){
    document.title = "Hakan Yılmaz ile Dijital Sanat Masterclass · studio HATCH";
    const acik = new Date() < KAPANIS;
    document.getElementById("mc").innerHTML = `
    <section class="mc-hero"><div class="mc-bg"><img src="${A}kemer-mavi.jpg" alt=""></div><div class="wrap">
      <div class="mc-hero-t">
        <a class="cc-back" href="cultural-codes.html">← Cultural Codes of Türkiye</a>
        <span class="cc-eye"><i></i>Masterclass · Başvuru ile</span>
        <h1><span>Hakan Yılmaz ile</span><b>Dijital Sanat<br>Masterclass</b></h1>
        <p class="lead">Geleneksel sanatlar dijitalde nasıl yeniden doğar? <b>Cultural Codes of Türkiye</b> sergisinin sanatçısı Hakan Yılmaz, çini, ebru, minyatür ve hattı yapay zekâ dahil güncel dijital araçlarla nasıl yorumladığını, sergiyi bir fikirden immersive bir mekâna taşıyan süreci anlatıyor.</p>
        <div class="mc-facts">
          <div><small class="mono">Tarih</small><b>9 Ocak 2027, Cumartesi</b></div>
          <div><small class="mono">Saat</small><b>10.00–12.00</b></div>
          <div><small class="mono">Yer</small><b>studio HATCH · High Garden AVM, Nilüfer</b></div>
          <div><small class="mono">Katılım</small><b>Ücretsiz · sınırlı kontenjan, başvuru ile</b></div>
        </div>
        <div class="hero-cta">${acik?`<a class="btn btn-white" href="#form">Başvur <span class="arr">${ARR}</span></a><span class="mc-son">Son başvuru: 5 Ocak 2027</span>`:`<span class="mc-son">Başvurular kapandı.</span>`}</div>
      </div>
    </div></section>

    <section class="sec mc-sec"><div class="wrap mc-cols">
      <div>
        <span class="hu-eye mono dark">Neler konuşacağız?</span>
        <ul class="mc-list">
          <li><b>Kodlardan görüntüye.</b> Çini, ebru, minyatür, tezhip ve hattın görsel dili; motifler dijital üretime nasıl taşınır?</li>
          <li><b>Yapay zekâ ile çalışmak.</b> Üretken araçlar bir sanatçının elinde nasıl bir araca dönüşür, nerede durmak gerekir?</li>
          <li><b>Ekrandan mekâna.</b> Bir görselin projeksiyonla odayı saran bir deneyime dönüşme süreci.</li>
          <li><b>Soru-cevap.</b> Hakan Yılmaz'la sohbet ve serginin perde arkası.</li>
        </ul>
      </div>
      <aside class="mc-art">
        <img src="${A}hakan-yilmaz.jpg" alt="Hakan Yılmaz" width="96" height="96">
        <small class="mono">Konuşmacı</small>
        <h3>Hakan Yılmaz</h3>
        <p>İstanbul'da çalışan bir sanat tarihçisi ve çağdaş medya sanatçısı. Mimar Sinan Güzel Sanatlar Üniversitesi Sanat Tarihi bölümünden mezun; geleneksel Türk sanatlarını güncel dijital araçlarla yeniden yorumluyor. 8 Ocak'ta açılan <a href="cultural-codes.html">Cultural Codes of Türkiye</a> sergisi Hakan Yılmaz Studio imzası taşıyor.</p>
      </aside>
    </div></section>

    <section class="sec mc-sec mc-how"><div class="wrap">
      <span class="hu-eye mono dark">Kimler için, nasıl seçiyoruz?</span>
      <div class="mc-steps">
        <article><small class="mono">01</small><h3>Kimler için?</h3><p>Dijital sanat, tasarım, animasyon, sanat tarihi ya da yapay zekâ ile üretime ilgi duyan herkes. Öğrenci, profesyonel ya da yeni başlayan; deneyim şartı yok. 18 yaş ve üzeri katılımcılar içindir.</p></article>
        <article><small class="mono">02</small><h3>Başvur</h3><p>Formu 5 Ocak 2027 23.59'a kadar doldur. Seçimde en çok "neden katılmak istiyorsun?" yanıtına bakıyoruz; farklı alanlardan, merakı yüksek bir grup kurmak istiyoruz.</p></article>
        <article><small class="mono">03</small><h3>Sonuç</h3><p>Seçilenlere 7 Ocak'a kadar e-postayla ve telefonla dönüyoruz. Katılımını onaylamayanların yeri yedek listeden doluyor.</p></article>
      </div>
    </div></section>

    <section class="hu-form-sec kt-form-sec mc-form-sec" id="form"><div class="wrap"><div class="hu-form-in">
      <span class="hu-eye mono dark">Başvuru formu</span>
      <h2 class="h2">Seni tanıyalım.</h2>
      ${acik?`<p class="sub">Formu doldurmak 3–4 dakika sürer. Yıldızlı (*) alanlar zorunlu.</p>
      <form id="mcForm" novalidate>
        <div class="hu-grid">${ALANLAR.map(alanHtml).join("")}</div>
        <label class="ck"><input type="checkbox" name="kvkk" required><span>Bilgilerimin masterclass başvurumun değerlendirilmesi ve benimle iletişime geçilmesi amacıyla işlenmesine ilişkin <a href="kvkk.html" target="_blank" rel="noopener">KVKK Aydınlatma Metni</a>'ni okudum. <i>*</i></span></label>
        <label class="ck mc-ck"><input type="checkbox" name="izin_eposta"><span><b>İsteğe bağlı:</b> ${esc(IZIN_EPOSTA)}</span></label>
        <button class="btn btn-blue kt-btn" type="submit" id="mcGonder">Başvuruyu gönder <span class="arr">${ARR}</span></button>
        <p class="hu-status" id="mcDurum" role="status" aria-live="polite"></p>
        <p class="hu-mini">Başvuru, katılım kesinleştiği anlamına gelmez. Kontenjan sınırlı olduğu için seçim yapılır.</p>
      </form>`:`<p class="sub">Masterclass başvuruları 5 Ocak 2027'de kapandı. Yeni programlardan haberdar olmak için <a href="cultural-codes.html#haber">bültene kaydol</a>.</p>`}
    </div></div></section>`;
    if(acik) bagla();
  };

  function bagla(){
    const form=document.getElementById("mcForm"), durum=document.getElementById("mcDurum"), btn=document.getElementById("mcGonder");
    const yaz=(m,hata)=>{ durum.textContent=m; durum.classList.toggle("err",!!hata); };
    form.addEventListener("submit",async e=>{
      e.preventDefault();
      if(!form.checkValidity()){
        const ilk=form.querySelector(":invalid:not(form)"); if(ilk){ ilk.scrollIntoView({behavior:"smooth",block:"center"}); setTimeout(()=>ilk.focus({preventScroll:true}),350); }
        form.classList.add("tried"); yaz("Lütfen yıldızlı (*) alanları doldur.",true); return;
      }
      const fd=new FormData(form), get=k=>String(fd.get(k)||"").trim(), hepsi=k=>fd.getAll(k).map(String);
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(get("email"))){ yaz("Geçerli bir e-posta adresi gir.",true); return; }
      const tel=get("phone").replace(/\D/g,"").replace(/^90(?=\d{10}$)/,"").replace(/^0/,"");
      if(tel.length!==10){ yaz("Telefon numarasını 10 hane olarak yaz (ör. 532 123 45 67).",true); document.getElementById("mc_phone").focus(); return; }
      const izin=fd.get("izin_eposta")==="on";
      const alanlar=ALANLAR.filter(d=>!["name","email","phone","portfolio"].includes(d[2])).map(d=>{
        const v=d[1]==="chips"?hepsi(d[2]).join(", "):get(d[2]); return v?{ etiket:d[0], deger:v }:null;
      }).filter(Boolean);
      alanlar.push({ etiket:"E-posta ile duyuru izni", deger:izin?"Evet":"Hayır" });
      alanlar.push({ etiket:"KVKK", deger:"Aydınlatma metni okundu (masterclass başvuru formu)" });
      btn.disabled=true; yaz("Gönderiliyor…");
      try{
        if(!window.supabase) throw new Error("Bağlantı kurulamadı.");
        const sb=window.supabase.createClient(SB_URL,SB_KEY,{ auth:{ persistSession:false, autoRefreshToken:false, detectSessionInUrl:false } });
        const { error }=await sb.rpc("katilim_basvuru_gonder",{ p_tur:TUR, p_ad:get("name"), p_email:get("email"), p_telefon:"0"+tel, p_sosyal:get("portfolio")||null, p_website:null, p_alanlar:alanlar, p_dosyalar:[] });
        if(error && /zaten başvuru/.test(error.message)){ yaz("Bu e-posta adresiyle daha önce başvurmuşsun; başvurun bize ulaşmış. Bilgilerini değiştirmek istersen hello@studiohatch.tv adresine yaz."); btn.disabled=false; return; }
        if(error) throw new Error(/kapandı/.test(error.message)?"Başvurular kapandı.":error.message);
        if(izin && window.hatchNewsletter){
          const kvkkUrl=new URL("kvkk.html",location.href).href;
          window.hatchNewsletter(get("email"),"Masterclass başvuru formu (Hakan Yılmaz, 9 Ocak 2027). Onaylanan: "+IZIN_EPOSTA+" | KVKK Aydınlatma Metni ("+kvkkUrl+")",{ ad:get("name"), ilgi:["Dijital sanat","Atölyeler"] }).catch(()=>{});
        }
        form.outerHTML=`<div class="hu-done kt-done"><h3>Başvurun bize ulaştı.</h3><p>Teşekkürler, <b>${esc(get("name"))}</b>! Başvuruları 5 Ocak'ta kapatıp değerlendiriyoruz. Seçilirsen 7 Ocak'a kadar <b>${esc(get("email"))}</b> adresine ve telefonuna dönüş yapacağız.</p><a class="btn btn-ink" href="cultural-codes.html">Cultural Codes of Türkiye <span class="arr">${ARR}</span></a></div>`;
        document.getElementById("form").scrollIntoView({ behavior:"smooth" });
      }catch(err){
        yaz("Gönderilemedi: "+err.message,true); btn.disabled=false;
      }
    });
  }
})();
