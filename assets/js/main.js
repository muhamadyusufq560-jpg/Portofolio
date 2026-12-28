const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,FINE=matchMedia("(hover:hover) and (pointer:fine)").matches;
const icon=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`;

const G=[["Keseruan sesi kegiatan bersama peserta dan panitia"],["Serah terima mikrofon di panggung acara"],["Berbicara di depan peserta PKKMB"],["Di panggung acara PKKMB"],["Bersama rekan panitia PKKMB"],["Membawakan acara bersama rekan panitia"],["Penyerahan hadiah Juara I"]].map((g,i)=>[`assets/img/pkkmb-${i+1}.jpg`,g[0]]);
const CERT=[["assets/img/sertifikat-ic-bests-2026.jpg","E-Certificate IC-BESTS 2026, Member of Presenter"]];
const P=[
["Program Kerja · Kepanitiaan","Program kerja menjadi ketua pelaksana PKKMB Politeknik LP3I Jakarta 2026","Memimpin kepanitiaan Pengenalan Kehidupan Kampus bagi Mahasiswa Baru (PKKMB) Politeknik LP3I Jakarta 2026 sebagai ketua pelaksana, mulai dari penyusunan program kerja, koordinasi panitia, hingga pelaksanaan acara. Berikut dokumentasi kegiatannya.",["Program Kerja","Koordinasi Panitia","Pelaksanaan Acara","Dokumentasi"],[["Lihat Dokumentasi (7 foto)","#galeri"]],["Ketua Pelaksana","PKKMB 2026","Kepanitiaan"]],
["Video Production · Project Manager","The Next Branch — Produksi Video","Berperan sebagai Project Manager dalam produksi video The Next Branch, mulai dari perencanaan konsep dan jadwal produksi, pembagian tugas tim, hingga memantau proses syuting dan editing sampai video dipublikasikan di YouTube.",["Perencanaan Produksi","Koordinasi Tim","Manajemen Jadwal","Publikasi Video"],[["Watch on YouTube ↗","https://youtu.be/Tpwjn8zBjt0"]],["Project Manager","Video Production","Team Project"]],
["Human Resource Information System","NahHRIS — Sistem Informasi SDM Berbasis Web","Mengembangkan Human Resource Information System (HRIS) berbasis web untuk membantu pengelolaan administrasi SDM secara digital, mulai dari pendataan karyawan hingga proses administrasi kepegawaian dalam satu sistem yang dapat diakses langsung.",["Data Karyawan","Administrasi SDM","Digitalisasi Proses","Web System"],[["Live System ↗","https://nahhris.netlify.app/"]],["HRIS","Web App","Digital Administration"]],
["Human Resource Administration","PT Nah Skill Issue — HR SOP &amp; Recruitment Documentation","Menyusun dokumentasi Standar Operasional Prosedur (SOP) untuk Tugas Akhir mata kuliah Praktek Manajemen Sumber Daya Manusia, mencakup perencanaan kebutuhan SDM, rekrutmen dan seleksi, onboarding, penilaian kinerja, PHK, pelatihan dan pengembangan, penggajian, hingga disiplin dan sanksi, melalui simulasi pada perusahaan akademik PT Nah Skill Issue.",["Rekrutmen &amp; Seleksi","Onboarding","Penilaian Kinerja","Penggajian SDM"],[["View Project File ↗","https://drive.google.com/file/d/1e8aJ3PRhF1iSppUvG-79ZNj9lRqIc0Nl/view?usp=drivesdk"]],["SOP Documentation","Recruitment Simulation","Group Project"]],
["Academic Research · IC-BESTS 2026","The Influence of Close Friends on Collaborative Learning at Politeknik LP3I Jakarta","Penelitian kuantitatif untuk mengkaji pengaruh peran teman dekat terhadap pembelajaran kolaboratif pada 59 mahasiswa Administrasi Bisnis, diolah dengan regresi linear sederhana menggunakan IBM SPSS v25 dan dipresentasikan pada konferensi IC-BESTS 2026.",["Kuesioner Likert","Uji Validitas &amp; Reliabilitas","Regresi Linear Sederhana","Uji t &amp; R²"],[["View Publication ↗","https://prosiding.lp3ijkt.ac.id/index.php/ic-bests/article/view/194"]],["IBM SPSS v25","Purposive Sampling","Conference Paper"]],
["Financial Management","PT Mayora Indah Tbk — Analisis Keuangan Komparatif","Menganalisis laporan keuangan PT Mayora Indah Tbk periode FY2024–FY2025, mencakup laporan laba rugi, neraca, arus kas, rasio keuangan, Average Collection Period, hingga forecasting keuangan dan analisis saham.",["Income Statement","Balance Sheet","Cash Flow","Financial Ratio"],[["View Project File ↗","https://drive.google.com/file/d/1kK524mUX3tzEwR1PjebJYG_7qjDwQnNP/view?usp=drivesdk"]],["Financial Forecasting","Stock Analysis","Group Project"]],
["UI/UX Design · Prototype","MealMate — Desain UI Aplikasi Pemesanan Makanan","Merancang antarmuka (UI) aplikasi pemesanan makanan MealMate menggunakan Figma, mulai dari penyusunan alur pengguna, tata letak halaman, hingga prototipe interaktif yang dapat dicoba langsung.",["User Flow","Wireframe","UI Design","Interactive Prototype"],[["View Figma Prototype ↗","https://www.figma.com/proto/HluLd1I4QCAwP1VLSReoIk/PROTOTYPE-MEALMATE?node-id=1-2&amp;t=HEFJQuxkUbBlJxov-1&amp;scaling=scale-down&amp;content-scaling=fixed&amp;page-id=0%3A1&amp;starting-point-node-id=1%3A2&amp;show-proto-sidebar=1"]],["Figma","Mobile App","UI Prototype"]]];

// pembuka singkat: bisa dilewati dengan klik atau Escape
const reveal=()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target);$$("[data-n]",e.target).forEach(count)}}),{threshold:.08});$$(".rv").forEach(e=>o.observe(e))};
const count=el=>{if(RM)return;const n=+el.dataset.n,d=+(el.dataset.d||0),t0=performance.now();requestAnimationFrame(function f(t){const k=Math.min(1,Math.max(0,(t-t0)/1300));el.textContent=(n*(1-(1-k)**3)).toFixed(d);if(k<1)requestAnimationFrame(f)})};
(()=>{const I=$("#intro");let done=false;const h=new Date().getHours();
$("span",I).textContent=(h<4||h>=18?"Selamat malam":h<11?"Selamat pagi":h<15?"Selamat siang":"Selamat sore")+", saya";
const end=()=>{if(done)return;done=true;I.classList.add("out");reveal();setTimeout(()=>I.remove(),700)};
I.onclick=end;addEventListener("keydown",e=>e.key==="Escape"&&end());setTimeout(end,RM||location.hash?0:1700)})();

// navigasi
const hd=$("#hd"),links=$("#links"),menu=$("#menu");
const onS=()=>hd.classList.toggle("on",scrollY>20);addEventListener("scroll",onS,{passive:true});onS();
const tog=v=>{links.classList.toggle("on",v);menu.setAttribute("aria-expanded",links.classList.contains("on"))};
menu.onclick=()=>tog();links.onclick=()=>tog(false);
addEventListener("keydown",e=>{if(e.key==="Escape"&&links.classList.contains("on")){tog(false);menu.focus()}});
document.addEventListener("click",e=>{if(!hd.contains(e.target))tog(false)});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$("a",links).forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))}),{rootMargin:"-40% 0px -55% 0px"});
$$("section[id]").forEach(s=>so.observe(s));

// fokus yang berganti
if(!RM){const W=["HR & Administrasi SDM","Administrasi Digital","Analisis Laporan Keuangan","Penelitian Kuantitatif"],rt=$("#rot");let i=0;
setInterval(()=>{i=(i+1)%W.length;rt.animate([{opacity:1},{opacity:0,transform:"translateY(-6px)"}],250).onfinish=()=>{rt.textContent=W[i];rt.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1}],250)}},3200)}

// topeng Spider-Man: makin dekat kursor ke foto, makin menutup, dan warna foto kembali
(()=>{const ph=$(".ph"),hit=$(".hit");let x=null,y=null,pin=false,p=0,vis=true;
addEventListener("pointermove",e=>{if(e.pointerType==="mouse"){x=e.clientX;y=e.clientY}},{passive:true});
document.documentElement.addEventListener("mouseleave",()=>{x=null});
new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(ph);
hit.onclick=()=>{pin=!pin;hit.setAttribute("aria-pressed",pin)};
(function f(){if(vis){let t=0;if(FINE&&x!==null){const r=hit.getBoundingClientRect(),d=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));t=Math.max(0,1-d/190);t=t*t*(3-2*t)}
const g=pin?1:t,o=p;p+=(g-p)*(RM?1:.08);if(Math.abs(g-p)<.002)p=g;if(p!==o)ph.style.setProperty("--p",p.toFixed(4))}requestAnimationFrame(f)})()})();

// lightbox
const lb=$("#lb");let L=G,k=0,SUB="";
const show=i=>{k=(i+L.length)%L.length;const im=$("img",lb);im.src=L[k][0];im.alt=L[k][1];$("p",lb).innerHTML=L[k][1]+`<small>${L.length>1?`${k+1} / ${L.length} · `:""}${SUB}</small>`;$$(".pr,.nx",lb).forEach(b=>b.hidden=L.length<2);$$(".pr,.nx",lb).forEach(b=>b.style.display=L.length<2?"none":"")};
const openLB=(i,list,sub)=>{L=list;SUB=sub;show(i);lb.showModal()};
$(".pr",lb).onclick=()=>show(k-1);$(".nx",lb).onclick=()=>show(k+1);
let tx=null;lb.addEventListener("touchstart",e=>{tx=e.touches[0].clientX},{passive:true});
lb.addEventListener("touchend",e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;tx=null;if(L.length>1&&Math.abs(d)>50)show(k+(d<0?1:-1))},{passive:true});
$$("[data-cert]").forEach(b=>b.onclick=()=>openLB(0,CERT,"IC-BESTS 2026 · Politeknik LP3I Jakarta"));

// detail proyek
const pd=$("#pd");let cur=0;
const proj=i=>{cur=(i+P.length)%P.length;const p=P[cur],yt="https://youtu.be/Tpwjn8zBjt0";
const media=cur===0?`<div class="gal">${G.map((g,j)=>`<button type="button" data-g="${j}" aria-label="Buka foto ${j+1}: ${g[1]}"><img src="${g[0]}" alt=""></button>`).join("")}</div>`
:cur===1?`<a class="vid" href="${yt}" target="_blank" rel="noopener" aria-label="Tonton video The Next Branch di YouTube"><img src="https://i.ytimg.com/vi/Tpwjn8zBjt0/maxresdefault.jpg" alt=""><span>${icon("play")}</span></a>`
:$(`.wk[data-p="${cur}"] .vis`).innerHTML;
$(".pd",pd).innerHTML=`<div class="med v">${media}</div><div class="d"><div class="cap">${p[0]}</div><h3 id="pdt">${p[1]}</h3><p>${p[2]}</p><ul class="mods">${p[3].map(m=>`<li>${m}</li>`).join("")}</ul><p class="tags">${p[5].join(" · ")}</p>${p[4].map(l=>l[1]==="#galeri"?`<button type="button" class="btn m" data-g="0">Lihat dokumentasi (${G.length} foto)${icon("ar")}</button>`:`<a class="btn m" href="${l[1]}" target="_blank" rel="noopener">${l[0].replace(" ↗","")}${icon("ar")}</a>`).join("")}<div class="pg"><span>${cur+1} / ${P.length}</span><button type="button" data-s="-1" aria-label="Proyek sebelumnya">${icon("l")}</button><button type="button" data-s="1" aria-label="Proyek berikutnya">${icon("r")}</button></div></div>`;pd.scrollTop=0};
$$(".wk").forEach(w=>$("h3 button",w).onclick=()=>{proj(+w.dataset.p);pd.showModal()});
$("#all").onclick=()=>{proj(0);pd.showModal()};
pd.addEventListener("click",e=>{const g=e.target.closest("[data-g]"),s=e.target.closest("[data-s]");if(g)openLB(+g.dataset.g,G,"PKKMB Politeknik LP3I Jakarta 2026");if(s){const v=s.dataset.s;proj(cur+ +v);$(`[data-s="${v}"]`,pd).focus({preventScroll:true})}});
[pd,lb].forEach(d=>{$(".x",d).onclick=()=>d.close();d.addEventListener("click",e=>e.target===d&&d.close());
d.addEventListener("keydown",e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(!s)return;e.stopPropagation();if(d===pd)proj(cur+s);else show(k+s)});
d.addEventListener("close",()=>{document.documentElement.style.overflow=pd.open||lb.open?"hidden":""});
new MutationObserver(()=>{if(d.open)document.documentElement.style.overflow="hidden"}).observe(d,{attributes:true,attributeFilter:["open"]})});

// salin kontak
const toast=$("#toast");let tt;
$$("[data-copy]").forEach(b=>b.onclick=async()=>{let m="Tersalin: "+b.dataset.copy;try{await navigator.clipboard.writeText(b.dataset.copy)}catch(_){m="Gagal menyalin. Salin manual: "+b.dataset.copy}toast.textContent=m;toast.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove("on"),2400)});
