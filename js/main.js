/* ====== EDIT ME: your numbers ====== */
  const WHATSAPP = "254745505324";   // international format, no + or spaces
  const PHONE    = "+254745505324";   // E.164 — dials from any country, not just Kenya
  const PHONE_ALT = "+254181725325";  // calls only (no WhatsApp on this line)

  document.getElementById('callLink').href = "tel:" + PHONE;
  document.getElementById('fabCall').href = "tel:" + PHONE;
  ['callLink2','sheetNum2'].forEach(id=>{
    const el = document.getElementById(id);
    if (el) el.href = "tel:" + PHONE_ALT;
  });

  /* ====== Call button ======
     Phones hand tel: straight to the dialer. Desktops have no dialer, so there
     we show a small card with the number instead of letting the tap do nothing. */
  const callSheet = document.getElementById('callSheet');
  function showCallSheet(){
    if (!callSheet) return;
    callSheet.hidden = false;
    callSheet.querySelector('.call-sheet-num').focus();
  }
  /* The href is a real tel: link, so a phone hands the tap to the dialer and this
     page goes to the background. If we are still visible a moment later, no dialer
     answered — so show the number to copy instead of letting the tap do nothing. */
  ['callLink','fabCall'].forEach(id=>{
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', ()=>{
      setTimeout(()=>{ if (!document.hidden) showCallSheet(); }, 900);
    });
  });
  if (callSheet){
    callSheet.querySelector('[data-call-close]').addEventListener('click', ()=>{ callSheet.hidden = true; });
    document.addEventListener('keydown', e=>{ if (e.key === 'Escape') callSheet.hidden = true; });
    document.addEventListener('click', e=>{
      if (callSheet.hidden) return;
      if (!callSheet.contains(e.target) && !e.target.closest('#callLink,#fabCall')) callSheet.hidden = true;
    });
    const copy = callSheet.querySelector('[data-call-copy]');
    copy.addEventListener('click', async ()=>{
      let done = false;
      try { await navigator.clipboard.writeText(PHONE); done = true; }
      catch {
        const t = document.createElement('textarea');
        t.value = PHONE; t.setAttribute('readonly','');
        t.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(t); t.select();
        try { done = document.execCommand('copy'); } catch { done = false; }
        t.remove();
      }
      copy.textContent = done ? 'Copied ✓' : 'Copy failed';
      setTimeout(()=>{ copy.textContent = 'Copy number'; }, 1800);
    });
  }

  document.querySelectorAll('[data-wa]').forEach(el=>{
    el.addEventListener('click', e=>{
      e.preventDefault();
      const msg = encodeURIComponent(el.getAttribute('data-wa'));
      window.open(`https://wa.me/${WHATSAPP}?text=${msg}`,'_blank');
    });
  });

  document.getElementById('yr').textContent = new Date().getFullYear();

  const burger=document.getElementById('burger'), menu=document.getElementById('menu');
  burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}));

  /* ====== EDIT ME: your social media links (put your real page/handle URLs) ====== */
  const SOCIAL = {
  // Only real, verified profiles. Add more (with its ICONS entry) when created.
  // Change a handle below if it differs from the TikTok one — it is the link only.
  TikTok    : "https://www.tiktok.com/@gmwassubietech",
  Instagram : "https://www.instagram.com/gmwassubietech",
  X         : "https://x.com/gmwassubietech",
  YouTube   : "https://www.youtube.com/channel/UCxahd5f0KrdYQGU__6qC7kA"
};
  const ICONS = {
    Facebook :'<svg viewBox="0 0 24 24"><path d="M14 9h3V6h-3c-1.66 0-3 1.34-3 3v2H8v3h3v7h3v-7h2.5l.5-3H14V9.5c0-.28.22-.5.5-.5z"/></svg>',
    Instagram:'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.2"/></svg>',
    TikTok   :'<svg viewBox="0 0 24 24"><path d="M16 3c.3 2 1.6 3.5 3.6 3.7v2.4c-1.3 0-2.6-.4-3.6-1.1V15a5 5 0 1 1-5-5c.3 0 .6 0 .9.1v2.6A2.4 2.4 0 1 0 13 15V3h3z"/></svg>',
    X        :'<svg viewBox="0 0 24 24"><path d="M17.5 3h3l-6.6 7.6L21.7 21h-6l-4.7-5.7L5.5 21h-3l7-8L2.1 3H8.3l4.2 5.2zm-1 16h1.7L7.6 4.8H5.8z"/></svg>',
    YouTube  :'<svg viewBox="0 0 24 24"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.7 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5A3 3 0 0 0 22 15.8 31 31 0 0 0 22.3 12 31 31 0 0 0 22 8.2zM10 15V9l5.2 3z"/></svg>',
    X        :'<svg viewBox="0 0 24 24"><path d="M17.5 3h3l-6.6 7.6L21.7 21h-6l-4.7-5.7L5.5 21h-3l7-8L2.1 3H8.3l4.2 5.2zm-1 16h1.7L7.6 4.8H5.8z"/></svg>',
    LinkedIn :'<svg viewBox="0 0 24 24"><path d="M6.9 8.6H3.6V21h3.3zM5.25 3.4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM21 21h-3.3v-6c0-1.5-.54-2.5-1.9-2.5-1 0-1.6.7-1.9 1.4-.1.25-.12.6-.12.94V21h-3.3s.04-10.9 0-12h3.3v1.7c.44-.68 1.22-1.65 3-1.65 2.2 0 3.84 1.43 3.84 4.5z"/></svg>'
  };
  function buildSocial(id){
    const box=document.getElementById(id); if(!box) return;
    Object.keys(SOCIAL).forEach(name=>{
      const url=SOCIAL[name]; if(!url) return;
      const a=document.createElement('a');
      a.href=url; a.target="_blank"; a.rel="noopener"; a.setAttribute('aria-label',name);
      a.innerHTML=ICONS[name]; box.appendChild(a);
    });
  }
  buildSocial('socialContact'); buildSocial('socialFooter');

  /* ====== Recent jobs gallery ======
     Data-driven, and the section stays hidden until a real photo actually loads:
     - an image whose file is missing removes its own figure (no empty frames)
     - if no image loads at all, #jobs stays hidden (no empty section ships)
     To add a job: add one entry here + drop the WebP into assets/jobs/
     (see assets/jobs/README.md). */
  const JOBS = [
    {
      src: "assets/jobs/xv-before.webp",
      alt: "Dusty Subaru Impreza hatch in salvage condition before restoration",
      cap: "Impreza XV salvage — before"
    },
    {
      src: "assets/jobs/xv-front-damage.webp",
      alt: "Impreza front end with damaged bumper detached and headlight resting on the grille",
      cap: "Damaged front end"
    },
    {
      src: "assets/jobs/gh2-engine-out.webp",
      alt: "Empty engine bay of a Subaru Impreza GH2 with the engine removed",
      cap: "Engine stripped out (GH2)"
    },
    {
      src: "assets/jobs/xv-paint.webp",
      alt: "Impreza during paint work, front end stripped and body covered with tarpaulin",
      cap: "Paint work in progress"
    },
    {
      src: "assets/jobs/xv-after.webp",
      alt: "Restored Impreza with front bumper and headlights refitted, restoration 90 percent complete",
      cap: "Same car, 90% complete"
    }
  ];
  function buildJobs(){
    const section = document.getElementById('jobs');
    const grid = document.getElementById('jobsGrid');
    if (!section || !grid || !JOBS.length) return;
    JOBS.forEach(job=>{
      const fig = document.createElement('figure');
      fig.className = 'job';
      const img = document.createElement('img');
      img.src = job.src;
      img.alt = job.alt;
      /* Eager on purpose: the section starts hidden, and browsers never
         fetch lazy images inside a hidden container — the load event
         that unhides it would never fire and the gallery would stay
         invisible. */
      img.decoding = 'async';
      img.addEventListener('load', ()=>{ section.hidden = false; });
      img.addEventListener('error', ()=>{
        fig.remove();
        if (!grid.querySelector('.job')) section.hidden = true;
      });
      const cap = document.createElement('figcaption');
      cap.textContent = job.cap;
      fig.appendChild(img);
      fig.appendChild(cap);
      grid.appendChild(fig);
    });
  }
  buildJobs();

  /* ====== Booking form -> WhatsApp ====== */
  function sendBooking(){
    const val=id=>(document.getElementById(id).value||"").trim();
    const name=val('bkName'), phone=val('bkPhone'), chassis=val('bkChassis'),
          model=val('bkModel'), year=val('bkYear'),
          svc=document.getElementById('bkService').value, area=val('bkArea'),
          when=val('bkWhen'), notes=val('bkNotes');
    let ok=true;
    [['bkName',name],['bkService',svc]].forEach(([f,v])=>{
      const el=document.getElementById(f);
      if(!v){el.classList.add('bk-err'); ok=false;} else el.classList.remove('bk-err');
    });
    /* Phone is required — count digits so 07xx, 2547xx and +2547xx all pass */
    const phoneEl=document.getElementById('bkPhone');
    const digits = phone.replace(/\D/g,'');
    if (digits.length < 9){ phoneEl.classList.add('bk-err'); phoneEl.focus(); ok=false; }
    else phoneEl.classList.remove('bk-err');
    if(!ok) return;
    let m="*BOOKING — SUBIE TECH*\n";
    m+="\nName: "+name;
    m+="\nPhone: "+phone;
    const car=[model,year].filter(Boolean).join(" ");
    if(car) m+="\nSubaru: "+car;
    if(chassis) m+="\nChassis: "+chassis;
    m+="\nService: "+svc;
    if(area) m+="\nLocation: "+area;
    if(when) m+="\nPreferred: "+when;
    if(notes) m+="\nDetails: "+notes;
    window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m),"_blank");
  }
  document.getElementById('bkSend').addEventListener('click', sendBooking);
