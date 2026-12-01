const RATE=12700; // 1 USD = 12 700 so'm (taxminiy kurs)
const CATS={phone:"Telefon",tablet:"Planshet",laptop:"Noutbuk",watch:"Soat",audio:"Quloqchin",tv:"Televizor",game:"O'yin konsoli",other:"Boshqa"};
const BRANDS=["Apple","Samsung","Xiaomi","Redmi","Poco","Honor","Huawei","Oppo","Vivo","Realme","Google","Infinix","Tecno","Sony","Lenovo","HP","Asus","Dell","LG","JBL","Boshqa"];
const BSYN={Apple:["iphone","ayfon","apple","ipad","macbook","airpods"],Samsung:["samsung","galaxy","samsung"],Xiaomi:["xiaomi","mi"],Redmi:["redmi"],Poco:["poco"],Honor:["honor"],Huawei:["huawei"],Oppo:["oppo"],Vivo:["vivo"],Realme:["realme"],Google:["pixel","google"],Infinix:["infinix"],Tecno:["tecno"],Sony:["sony","playstation","ps5","ps4"],Lenovo:["lenovo"],HP:["hp"],Asus:["asus"],Dell:["dell"],LG:["lg"],JBL:["jbl"]};
const COLORS={"qora":"#15181D","oq":"#F4F4F2","kulrang":"#8A9099","kumush":"#C9CED6","ko'k":"#2F6FE4","yashil":"#2E9E6B","qizil":"#D33B3B","pushti":"#F08FB0","binafsha":"#8A5CD6","oltin":"#D8B46A","sariq":"#F1C933"};
const CSYN={qora:["qora","black","chyorniy","titanium-black"],oq:["oq","white","belyy"],kulrang:["kulrang","gray","grey","titan","titanium"],kumush:["kumush","silver"],"ko'k":["ko'k","kok","blue","moviy"],yashil:["yashil","green"],qizil:["qizil","red"],pushti:["pushti","pink"],binafsha:["binafsha","purple","violet"],oltin:["oltin","gold","golden"],sariq:["sariq","yellow"]};
const CONDS=["Yangi","Ideal","Yaxshi","O'rtacha"];
const CITYS={"Toshkent":["toshkent","tashkent"],"Samarqand":["samarqand"],"Buxoro":["buxoro"],"Andijon":["andijon"],"Farg'ona":["farg'ona","fargona"],"Namangan":["namangan"],"Xorazm":["xorazm","urganch","xiva"],"Qashqadaryo":["qashqadaryo","qarshi"],"Surxondaryo":["surxondaryo","termiz"],"Jizzax":["jizzax"],"Sirdaryo":["sirdaryo","guliston"],"Navoiy":["navoiy"],"Qoraqalpog'iston":["nukus","qoraqalpog'iston"]};
const STOR=[32,64,128,256,512,1024], RAMS=[2,3,4,6,8,12,16];
const FLAGS=[["box","Quti va to'liq komplekt"],["warr","Kafolati bor"],["norep","Ta'mirlanmagan"],["imei","IMEI tasdiqlangan"]];
const so=n=>new Intl.NumberFormat("ru-RU").format(n).replace(/ /g," ")+" so'm";
const stor=g=>g>=1024?(g/1024)+" TB":g+" GB";
const ICON={phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',tablet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M11 18h2"/></svg>',laptop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 19h18"/></svg>',watch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6l.6-3h4.8l.6 3M9 18l.6 3h4.8l.6-3"/></svg>',audio:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>',tv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M9 21h6"/></svg>',game:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="8" width="18" height="9" rx="4"/><path d="M8 11v3M6.5 12.5h3M16 12h.01M18 13.5h.01"/></svg>',other:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>'};
// Namuna e'lonlar: [cat,brand,model,narx,xotira,RAM,rang,batareya,holat,shahar,yil,quti,kafolat(oy),ta'mir,IMEI,izoh,sotuvchi]
const SEED=[
["phone","Apple","iPhone 13 Pro",8900000,256,6,"ko'k",89,"Ideal","Toshkent",2021,1,0,0,1,"Ekran va korpusda chiziq yo'q, doim qopqoq bilan ishlatilgan. Face ID to'liq ishlaydi.","Akmal"],
["phone","Apple","iPhone 14",9800000,128,6,"qora",92,"Ideal","Toshkent",2022,1,3,0,1,"Garantiya do'kondan 3 oy qolgan. Zaryadlovchi va kabel bor.","Dilshod"],
["phone","Apple","iPhone 12",5600000,64,4,"oq",84,"Yaxshi","Samarqand",2020,0,0,0,1,"Batareya 84%. Orqa oynada kichik chip bor, ekran toza.","Jasur"],
["phone","Apple","iPhone 15 Pro Max",15900000,256,8,"kulrang",97,"Yangi","Toshkent",2023,1,12,0,1,"Plombasi ochilmagan, chekdan nusxa bor.","Sardor"],
["phone","Apple","iPhone 11",3900000,128,4,"qora",78,"Yaxshi","Andijon",2019,1,0,1,1,"Batareya almashtirilgan (servis markazida). Face ID ishlaydi.","Bobur"],
["phone","Samsung","Galaxy S23 Ultra",11500000,256,12,"yashil",93,"Ideal","Toshkent",2023,1,0,0,1,"S Pen bilan. Ekran himoya plyonkasi ostida.","Nodira"],
["phone","Samsung","Galaxy A54",3600000,128,8,"binafsha",88,"Yaxshi","Namangan",2023,1,6,0,1,"Kundalik foydalanishga ideal, kamchiligi yo'q.","Ulug'bek"],
["phone","Samsung","Galaxy S21",4300000,128,8,"oq",81,"Yaxshi","Buxoro",2021,0,0,0,1,"Ekran ranglari toza, yon ramkada mayda tirnalish.","Shaxzod"],
["phone","Samsung","Galaxy A15",1750000,128,4,"ko'k",95,"Yangi","Farg'ona",2024,1,12,0,1,"Yangi, plombali. Do'kondan olingan.","Malika"],
["phone","Xiaomi","Redmi Note 12",1850000,128,6,"kulrang",90,"Yaxshi","Qashqadaryo",2023,1,0,0,1,"Ekranda zarar yo'q, 33W zaryadlovchi bilan.","Rustam"],
["phone","Xiaomi","Xiaomi 13T",4700000,256,12,"qora",94,"Ideal","Toshkent",2023,1,0,0,1,"Leica kamera, 120Hz ekran. Bir marta ochilgan.","Otabek"],
["phone","Poco","Poco X6 Pro",3100000,256,8,"sariq",96,"Ideal","Samarqand",2024,1,6,0,1,"O'yin uchun juda tez. Ikki oy ishlatilgan.","Sevara"],
["phone","Honor","Honor 90",3300000,256,8,"oltin",91,"Yaxshi","Xorazm",2023,1,0,0,1,"Ekran egri, rangi oltin. Himoya oynasi yopishtirilgan.","Anvar"],
["phone","Google","Pixel 7",4800000,128,8,"oq",86,"Yaxshi","Toshkent",2022,0,0,0,1,"Toza Android, kamera juda yaxshi. Qopqoq bilan beriladi.","Farruh"],
["phone","Realme","Realme C55",1250000,128,6,"qora",87,"Yaxshi","Jizzax",2023,0,0,0,0,"Arzon va ishonchli. IMEI hali ro'yxatdan o'tkazilmagan.","Gulnora"],
["tablet","Apple","iPad Air 5",6900000,64,8,"kulrang",91,"Ideal","Toshkent",2022,1,0,0,1,"Apple Pencil 2 bilan birga. Wi-Fi versiya.","Kamol"],
["tablet","Samsung","Galaxy Tab S8",5200000,128,8,"kulrang",88,"Yaxshi","Namangan",2022,1,0,0,1,"S Pen bor, klaviatura g'ilofi sovg'a.","Iroda"],
["laptop","Apple","MacBook Air M1",8400000,256,8,"kumush",89,"Ideal","Toshkent",2020,1,0,0,1,"Sikllar soni 210. Zaryadlovchi original.","Timur"],
["laptop","Lenovo","IdeaPad 5 Pro",6200000,512,16,"kulrang",85,"Yaxshi","Samarqand",2022,0,0,0,1,"Ryzen 7, 512GB SSD. Ofis va o'qish uchun.","Zafar"],
["watch","Apple","Apple Watch Series 8",2900000,32,0,"qora",90,"Ideal","Toshkent",2022,1,0,0,1,"45 mm, GPS. Qo'shimcha silikon tasma bor.","Lola"],
["watch","Samsung","Galaxy Watch 6",2100000,16,0,"oltin",93,"Yaxshi","Buxoro",2023,1,0,0,1,"Ekranda chiziq yo'q, ikkita tasma bor.","Shoira"],
["audio","Apple","AirPods Pro 2",1950000,0,0,"oq",0,"Ideal","Toshkent",2023,1,0,0,1,"MagSafe quti bilan. Shovqin bostirish a'lo ishlaydi.","Eldor"],
["audio","Sony","WH-1000XM4",1700000,0,0,"qora",0,"Yaxshi","Andijon",2021,1,0,0,1,"Quloq yostiqchalari yangilangan, g'ilofi bor.","Rahim"],
["game","Sony","PlayStation 5",6300000,825,0,"oq",0,"Yaxshi","Toshkent",2021,1,0,0,1,"Ikkita joystik va 3 ta disk bilan. Disk versiyasi.","Aziz"],
["tv","Samsung","Smart TV 55\" 4K",4100000,0,0,"qora",0,"Yaxshi","Farg'ona",2021,0,0,0,1,"55 dyuym, Smart TV, pult bor. Ekranda dog' yo'q.","Mirzo"]
];
const DEMO=SEED.map((s,i)=>({id:"demo"+i,demo:1,cat:s[0],brand:s[1],model:s[2],price:s[3],storage:s[4],ram:s[5],color:s[6],bat:s[7],cond:s[8],city:s[9],year:s[10],box:!!s[11],warr:s[12],rep:!!s[13],imei:!!s[14],desc:s[15],seller:s[16],phone:"+998 90 000 00 "+String(10+i),tg:"",ts:Date.now()-i*3600e3*7,photos:[]}));

/* ---- Aqlli qidiruv: oddiy gapni filtrga aylantiradi ---- */
const NUM="(\\d[\\d.,]*)", UNIT="(mln|million|млн|ming|usd|dollar)";
const mul=u=>!u?1:/^(mln|million|млн)$/.test(u)?1e6:u==="ming"?1e3:RATE;
const num=s=>parseFloat(String(s).replace(",","."));
const STOP=new Set("va yoki kerak bor menga telefon telefonlar tel sotib olmoqchiman olaman uchun dan gacha ga li rang rangli so'm som sum ming mln batareya batareyasi holati holatda xotira xotirali hotira ram gb tb yuqori ko'p kam arzon narx narxi narxda shahar shahrida bo'lsin bo'lishi kerak iltimos yaxshi eng".split(" "));
function parseQuery(raw){
  const F={cat:"",brand:"",pmin:0,pmax:0,storage:[],ram:"",color:[],bat:0,cond:[],city:"",flags:[],text:[]};
  let s=" "+raw.toLowerCase().replace(/[ʻ’‘`´]/g,"'").replace(/\$\s*(\d[\d.,]*)/g,"$1 usd").replace(/(\d)\s*(\$)/g,"$1 usd")+" ";
  const cut=(re,fn)=>{const m=s.match(re);if(m){fn(m);s=s.replace(m[0]," ");}return !!m};
  cut(new RegExp(NUM+"\\s*"+UNIT+"?\\s*dan\\s*"+NUM+"\\s*"+UNIT+"?\\s*(?:gacha|ga|oralig'ida)"),m=>{const u2=m[4],u1=m[2]||u2;F.pmin=num(m[1])*mul(u1);F.pmax=num(m[3])*mul(u2)});
  cut(new RegExp(NUM+"\\s*"+UNIT+"\\s*(?:dan\\s*)?(?:yuqori|ko'p|baland|qimmat|katta)"),m=>F.pmin=num(m[1])*mul(m[2]));
  if(!F.pmax)cut(new RegExp(NUM+"\\s*"+UNIT+"\\s*(?:gacha|dan past|dan arzon|ichida|atrofida|byudjet)?"),m=>{const v=num(m[1])*mul(m[2]);if(v>=50000)F.pmax=v;else s+=" "+m[0]});
  cut(/(?:batareya\w*|akkumulyator\w*|batarey\w*)\D{0,14}?(\d{2,3})\s*%?/,m=>F.bat=+m[1])||cut(/(\d{2,3})\s*%/,m=>F.bat=+m[1]);
  if(F.bat>100)F.bat=0;
  cut(/(\d{1,2})\s*(?:gb|gigabayt)?\s*ram\b|ram\s*(\d{1,2})/,m=>F.ram=+(m[1]||m[2]));
  s=s.replace(/(\d+)\s*(gb|tb|гб|тб)\b/g,(x,n,u)=>{let v=+n*(/t/.test(u)?1024:1);if(v<=16&&!F.ram)F.ram=v;else if(STOR.includes(v)&&!F.storage.includes(v))F.storage.push(v);return " "});
  const toks=s.split(/[\s,;]+/).filter(Boolean), rest=[];
  const syn=(map,t)=>Object.keys(map).find(k=>map[k].includes(t));
  toks.forEach(t0=>{
    const t=t0.replace(/(rangli|rang)$/,"")||t0;
    let k;
    if(k=syn(CSYN,t)){if(!F.color.includes(k))F.color.push(k);return}
    if(k=syn(CITYS,t0.replace(/(da|dagi|dan|ga)$/,""))||syn(CITYS,t0)){F.city=k;return}
    if(/^(yangi|plombali|new)$/.test(t0)){F.cond.push("Yangi");return}
    if(/^(ideal|a'lo|zo'r)$/.test(t0)){F.cond.push("Ideal");return}
    if(/^(kafolat\w*|garantiya\w*)$/.test(t0)){F.flags.push("warr");return}
    if(/^(quti\w*|korobka\w*|karobka\w*|komplekt\w*)$/.test(t0)){F.flags.push("box");return}
    if(/^(remontsiz|ta'mirsiz|ta'mirlanmagan|ta'mirlanmagan)$/.test(t0)){F.flags.push("norep");return}
    if(/^imei$/.test(t0)){F.flags.push("imei");return}
    if(/^(noutbuk\w*|laptop\w*)$/.test(t0)){F.cat="laptop";return}
    if(/^(planshet\w*|tablet\w*)$/.test(t0)){F.cat="tablet";return}
    if(/^(soat\w*|watch)$/.test(t0)&&!rest.length){F.cat="watch";return}
    if(/^(quloqchin\w*|naushnik\w*)$/.test(t0)){F.cat="audio";return}
    if(/^(televizor\w*|tv)$/.test(t0)){F.cat="tv";return}
    if(/^(konsol\w*|playstation|ps5|ps4|xbox)$/.test(t0)){F.cat="game";if(t0!=="konsol")rest.push(t0);return}
    if(STOP.has(t0)||/^[\d.,%$]+$/.test(t0)&&t0.length>3){return}
    if(!F.brand&&(k=syn(BSYN,t0))){F.brand=k;const ct={iphone:"phone",ipad:"tablet",macbook:"laptop",airpods:"audio"}[t0];if(ct&&!F.cat)F.cat=ct;else if(["galaxy","pixel","playstation"].includes(t0))rest.push(t0);return}
    rest.push(t0);
  });
  F.text=rest.filter(t=>t.length>1||/\d/.test(t));
  return F;
}
const blank=()=>parseQuery("");
const hay=l=>(l.brand+" "+l.model+" "+(l.cat==="tablet"?"planshet ":"")+(/playstation 5/i.test(l.model)?"ps5":"")).toLowerCase().replace(/[ʻ’‘`]/g,"'");
function hits(l,F){const h=hay(l);return F.text.filter(t=>h.includes(t)).length}
const TESTS={
  text:(l,F)=>!F.text.length||hits(l,F)===F.text.length,
  cat:(l,F)=>!F.cat||l.cat===F.cat,
  brand:(l,F)=>!F.brand||l.brand===F.brand,
  pmin:(l,F)=>!F.pmin||l.price>=F.pmin,
  pmax:(l,F)=>!F.pmax||l.price<=F.pmax,
  storage:(l,F)=>!F.storage.length||F.storage.includes(l.storage),
  ram:(l,F)=>!F.ram||l.ram===+F.ram,
  color:(l,F)=>!F.color.length||F.color.includes(l.color),
  bat:(l,F)=>!F.bat||l.bat>=F.bat,
  cond:(l,F)=>!F.cond.length||F.cond.includes(l.cond),
  city:(l,F)=>!F.city||l.city===F.city,
  flags:(l,F)=>F.flags.every(f=>f==="box"?l.box:f==="warr"?l.warr>0:f==="norep"?!l.rep:f==="imei"?l.imei:true)
};
function filterList(all,F,skip=[]){return all.filter(l=>Object.keys(TESTS).every(k=>skip.includes(k)||TESTS[k](l,F)))}
/* ---- Yordamchilar ---- */
const $=id=>document.getElementById(id);
function h(tag,a,...kids){const e=document.createElement(tag);for(const k in a||{}){const v=a[k];if(k==="class")e.className=v;else if(k.startsWith("on"))e.addEventListener(k.slice(2),v);else if(v===true)e.setAttribute(k,"");else if(v!==false&&v!=null)e.setAttribute(k,v)}kids.flat().forEach(c=>{if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c))});return e}
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
let toastT;function toast(t){document.querySelectorAll(".toast").forEach(n=>n.remove());const n=h("div",{class:"toast",role:"status"},t);document.body.append(n);clearTimeout(toastT);toastT=setTimeout(()=>n.remove(),3200)}
async function copy(t,msg){try{await navigator.clipboard.writeText(t);toast(msg||"Nusxalandi")}catch(e){toast("Nusxalab bo'lmadi, raqamni belgilab ko'chiring")}}
function photo(l,big){const p=h("div",{class:"ph"});if(l.photos&&l.photos[0]){p.append(h("img",{src:l.photos[0],alt:l.brand+" "+l.model,loading:"lazy"}))}else{p.innerHTML=ICON[l.cat]||ICON.other;p.style.color="var(--muted)"}return p}

/* ---- Ma'lumotlar: demo + umumiy baza (db) + shu brauzerdagi e'lonlar ---- */
let remote=[],db=null,local=store.get("tb_local",[]),favs=new Set(store.get("tb_fav",[])),hidden=new Set(store.get("tb_hide",[]));
const allListings=()=>[...local,...remote,...DEMO].filter(l=>!hidden.has(l.id));
const SB_URL="https://uvnypymujszwiaqwdsvp.supabase.co",SB_KEY="sb_publishable_mq7UplloTlStVAlwEJT6qQ_nD3J_jJA";
try{db=window.supabase.createClient(SB_URL,SB_KEY)}catch(e){db=null}
async function loadRemote(){
  if(!db)return;
  const {data,error}=await db.from("listings").select("*").order("created_at",{ascending:false}).limit(60);
  if(error){toast("E'lonlarni yuklab bo'lmadi, keyinroq urinib ko'ring");return}
  remote=data.map(r=>({...r,desc:r.descr,ts:Date.parse(r.created_at),price:Number(r.price)}));render()}
function initDb(){loadRemote();setInterval(loadRemote,30000)}
/* ---- Holat va filtrlar ---- */
let F=blank(),SORT="rel",onlyFav=false,notice="";
function syncUI(){
  $("f-brand").value=F.brand;$("f-pmin").value=F.pmin?Math.round(F.pmin):"";$("f-pmax").value=F.pmax?Math.round(F.pmax):"";
  $("f-ram").value=F.ram||"";$("f-city").value=F.city;$("f-bat").value=F.bat;$("batv").textContent=F.bat?F.bat+"% dan yuqori":"hammasi";
  const set=(id,fn)=>$(id).querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",fn(b.dataset.v)));
  set("f-cat",v=>F.cat===v);set("f-storage",v=>F.storage.includes(+v));set("f-color",v=>F.color.includes(v));set("f-cond",v=>F.cond.includes(v));set("f-flags",v=>F.flags.includes(v));
  const ph=!F.cat||["phone","tablet","laptop"].includes(F.cat);
  $("w-storage").hidden=$("w-ram").hidden=!ph;$("w-bat").hidden=!(!F.cat||["phone","tablet","watch","laptop"].includes(F.cat));
}
function buildRail(){
  const chip=(box,items,onclick)=>items.forEach(([v,t])=>box.append(h("button",{class:"chip",type:"button","data-v":v,"aria-pressed":"false",onclick:()=>onclick(v)},t)));
  const tog=(arr,v)=>{const i=arr.indexOf(v);i<0?arr.push(v):arr.splice(i,1)};
  chip($("f-cat"),[["","Hammasi"],...Object.entries(CATS)],v=>{F.cat=v;go()});
  chip($("f-storage"),STOR.map(v=>[v,stor(v)]),v=>{tog(F.storage,+v);go()});
  chip($("f-cond"),CONDS.map(v=>[v,v]),v=>{tog(F.cond,v);go()});
  chip($("f-flags"),FLAGS,v=>{tog(F.flags,v);go()});
  Object.entries(COLORS).forEach(([n,hex])=>$("f-color").append(h("button",{class:"sw",type:"button","data-v":n,"aria-pressed":"false",title:n,"aria-label":n,style:"background:"+hex,onclick:()=>{tog(F.color,n);go()}})));
  const opts=(sel,first,arr)=>{sel.append(h("option",{value:""},first));arr.forEach(v=>sel.append(h("option",{value:v},v)))};
  opts($("f-brand"),"Hammasi",BRANDS);opts($("f-city"),"Hamma shaharlar",Object.keys(CITYS));opts($("f-ram"),"Farqi yo'q",RAMS.map(v=>v));
  $("f-brand").onchange=e=>{F.brand=e.target.value;go()};$("f-city").onchange=e=>{F.city=e.target.value;go()};
  $("f-ram").onchange=e=>{F.ram=e.target.value?+e.target.value:"";go()};
  $("f-bat").oninput=e=>{F.bat=+e.target.value;go()};
  const price=()=>{F.pmin=+($("f-pmin").value.replace(/\D/g,""))||0;F.pmax=+($("f-pmax").value.replace(/\D/g,""))||0;render()};
  $("f-pmin").oninput=price;$("f-pmax").oninput=price;
  $("reset").onclick=()=>{F=blank();$("q").value="";notice="";go()};
  $("sort").onchange=e=>{SORT=e.target.value;render()};
  $("fopen").onclick=()=>$("rail").classList.add("open");$("fclose").onclick=()=>$("rail").classList.remove("open");
  $("favbtn").onclick=()=>{onlyFav=!onlyFav;$("favbtn").setAttribute("aria-pressed",onlyFav);render()};
  $("sellbtn").onclick=openSell;
  $("sf").onsubmit=e=>{e.preventDefault();F=parseQuery($("q").value);notice="";go();$("rail").classList.remove("open")};
  ["qora iPhone 128GB batareya 90% dan yuqori 8 mln gacha","Samsung yashil 256GB 500$ gacha","3 mln dan 6 mln gacha 8GB RAM kafolatli","iPhone 13 pro ko'k ideal Toshkent","noutbuk 16GB RAM 7 mln gacha"].forEach(t=>$("ex").append(h("button",{type:"button",onclick:()=>{$("q").value=t;$("sf").requestSubmit()}},t)));
}
const go=()=>{syncUI();render()};

/* ---- E'lonlar ro'yxati ---- */
const fav=id=>{favs.has(id)?favs.delete(id):favs.add(id);store.set("tb_fav",[...favs]);render()};
function pills(l){const a=[];if(l.cat==="phone"||l.cat==="tablet"||l.cat==="laptop"){l.storage&&a.push(stor(l.storage));l.ram&&a.push(l.ram+" GB RAM")}
  if(l.bat)a.push(h("span",{class:"pill "+(l.bat>=90?"ok":l.bat>=80?"":"warn")},"Batareya "+l.bat+"%"));return a}
function card(l){
  const ph=photo(l);ph.append(h("button",{class:"fav",type:"button","aria-pressed":favs.has(l.id),"aria-label":"Saralanganlarga qo'shish",onclick:e=>{e.stopPropagation();fav(l.id)}},favs.has(l.id)?"♥":"♡"));
  const m=h("div",{class:"meta"},...pills(l).map(x=>x.nodeType?x:h("span",null,x)),l.color?h("span",null,l.color):null);
  const c=h("div",{class:"card",role:"button",tabindex:0,onclick:()=>openDetail(l),onkeydown:e=>{if(e.key==="Enter")openDetail(l)}},ph,
    h("div",{class:"cb"},h("div",{class:"price"},so(l.price)),h("div",{class:"ttl"},l.brand==="Apple"||l.model.toLowerCase().includes(l.brand.toLowerCase())?l.model:l.brand+" "+l.model),m,
      h("div",{class:"row"},h("span",{class:"pill "+(l.cond==="Yangi"?"ok":"")},l.cond),l.warr?h("span",{class:"pill ok"},"Kafolat "+l.warr+" oy"):null,l.demo?h("span",{class:"pill ex2"},"Namuna"):null),
      h("div",{class:"meta"},h("span",null,l.city))));
  return c}
function sortList(a){
  const s=SORT;
  if(s==="cheap")return a.sort((x,y)=>x.price-y.price);if(s==="exp")return a.sort((x,y)=>y.price-x.price);
  if(s==="new")return a.sort((x,y)=>y.ts-x.ts);if(s==="bat")return a.sort((x,y)=>y.bat-x.bat);
  return a.sort((x,y)=>(hits(y,F)*3+(y.bat||0)/100+(y.ts>x.ts?.0001:0))-(hits(x,F)*3+(x.bat||0)/100)||y.ts-x.ts)}
const RELAX=[["text","qidiruv so'zi"],["bat","batareya"],["color","rang"],["storage","xotira"],["ram","RAM"],["cond","holat"],["flags","qo'shimcha shart"],["city","shahar"],["brand","brend"],["pmin","minimal narx"],["pmax","maksimal narx"]];
function active(){
  const box=$("active");box.replaceChildren();
  const add=(t,fn)=>box.append(h("span",{class:"tag"},t,h("button",{type:"button","aria-label":"Olib tashlash",onclick:()=>{fn();go()}},"×")));
  if(F.cat)add(CATS[F.cat],()=>F.cat="");if(F.brand)add(F.brand,()=>F.brand="");
  F.text.forEach(t=>add('"'+t+'"',()=>F.text=F.text.filter(x=>x!==t)));
  if(F.pmin)add(so(F.pmin)+" dan",()=>F.pmin=0);if(F.pmax)add(so(F.pmax)+" gacha",()=>F.pmax=0);
  F.storage.forEach(v=>add(stor(v),()=>F.storage=F.storage.filter(x=>x!==v)));if(F.ram)add(F.ram+" GB RAM",()=>F.ram="");
  F.color.forEach(v=>add(v,()=>F.color=F.color.filter(x=>x!==v)));if(F.bat)add("Batareya "+F.bat+"%+",()=>F.bat=0);
  F.cond.forEach(v=>add(v,()=>F.cond=F.cond.filter(x=>x!==v)));if(F.city)add(F.city,()=>F.city="");
  F.flags.forEach(v=>add(FLAGS.find(f=>f[0]===v)[1],()=>F.flags=F.flags.filter(x=>x!==v)))}
function render(){
  active();
  let base=allListings();if(onlyFav)base=base.filter(l=>favs.has(l.id));
  let res=filterList(base,F),note="";
  if(!res.length){
    const skip=[];
    for(const [k,name] of RELAX){skip.push(k);res=filterList(base,F,skip);if(res.length){note="Aynan mos e'lon topilmadi. Yaqin variantlar ko'rsatilmoqda ("+skip.map(x=>RELAX.find(r=>r[0]===x)[1]).join(", ")+" shartisiz).";break}}
  }
  sortList(res);
  $("count").textContent=res.length?res.length+" ta e'lon":"E'lon topilmadi";
  $("favn").textContent=favs.size;
  const g=$("grid");g.replaceChildren();
  if(note)g.before(...[]);
  let nb=document.getElementById("nbox");if(!nb){nb=h("p",{class:"hint",id:"nbox"});g.before(nb)}nb.textContent=note;
  if(!res.length){g.append(h("div",{class:"empty",style:"grid-column:1/-1"},onlyFav?"Hali hech narsa saralanmagan. Kartochkadagi ♡ belgisini bosing.":"Hech narsa topilmadi. Filtrlarni tozalab ko'ring yoki o'zingiz e'lon bering."));return}
  res.forEach(l=>g.append(card(l)))}

/* ---- Yopiladigan oyna ---- */
function sheet(content){
  const layer=$("layer");layer.replaceChildren();
  const close=()=>{layer.replaceChildren();document.removeEventListener("keydown",esc)};
  const esc=e=>{if(e.key==="Escape")close()};document.addEventListener("keydown",esc);
  const sh=h("div",{class:"sheet",role:"dialog","aria-modal":"true"},h("button",{class:"sx",type:"button","aria-label":"Yopish",onclick:close},"×"),content);
  const bg=h("div",{class:"sheet-bg",onclick:e=>{if(e.target===bg)close()}},sh);layer.append(bg);sh.querySelector(".sx").focus();return close}
/* ---- E'lon tafsiloti va sotuvchi bilan aloqa ---- */
function openDetail(l){
  const name=l.brand==="Apple"||l.model.toLowerCase().includes(l.brand.toLowerCase())?l.model:l.brand+" "+l.model;
  const ph=photo(l);ph.style.borderRadius="12px";ph.style.marginTop="40px";
  const shots=h("div",{class:"shots"});
  if(l.photos&&l.photos.length>1)l.photos.forEach(p=>shots.append(h("img",{src:p,alt:"",onclick:()=>{const i=ph.querySelector("img");if(i)i.src=p}})));
  const sp=[["Toifa",CATS[l.cat]],["Holati",l.cond],["Brend",l.brand],["Chiqqan yili",l.year||"—"]];
  if(["phone","tablet","laptop"].includes(l.cat)){if(l.storage)sp.push(["Xotira",stor(l.storage)]);if(l.ram)sp.push(["RAM",l.ram+" GB"])}
  if(l.color)sp.push(["Rangi",l.color]);if(l.bat)sp.push(["Batareya holati",l.bat+"%"]);
  sp.push(["Quti va komplekt",l.box?"Bor":"Yo'q"],["Kafolat",l.warr?l.warr+" oy":"Yo'q"],["Ta'mir",l.rep?"Qismlari almashtirilgan":"Ta'mirlanmagan"],["IMEI",l.imei?"Tasdiqlangan":"Tasdiqlanmagan"],["Shahar",l.city]);
  const numBox=h("div",{class:"row"});
  const reveal=h("button",{class:"btn pri",type:"button",onclick:async()=>{
    if(!l.demo&&!String(l.id).startsWith("loc")&&db){const {data,error}=await db.rpc("get_contact",{p_listing:l.id});if(error||!data||!data[0])return toast("Raqamni olib bo'lmadi, keyinroq urinib ko'ring");l=Object.assign({},l,{phone:data[0].phone,tg:data[0].tg})}
    numBox.replaceChildren(h("span",{class:"num"},l.phone),
      h("button",{class:"btn sm",type:"button",onclick:()=>copy(l.phone,"Raqam nusxalandi")},"Nusxalash"),
      h("a",{class:"btn sm",href:"tel:"+l.phone.replace(/\s/g,"")},"Qo'ng'iroq"),
      ...(l.tg?[h("a",{class:"btn sm",href:"https://t.me/"+encodeURIComponent(l.tg.replace(/^@/,"")),target:"_blank",rel:"noopener"},"Telegram")]:[]))}},"Raqamni ko'rsatish");
  numBox.append(reveal);
  const msg="Salom! TelBozor'dagi "+name+" ("+so(l.price)+") e'loningiz hali dolzarbmi?";
  const reportBtn=h("button",{class:"btn sm",type:"button",onclick:()=>report(l,reportBtn)},"Shikoyat qilish");
  sheet([h("h2",null,name),h("div",{class:"price",style:"font-size:24px"},so(l.price)),
    h("div",{class:"row",style:"margin-top:6px"},h("span",{class:"pill "+(l.cond==="Yangi"?"ok":"")},l.cond),l.demo?h("span",{class:"pill ex2"},"Namuna e'lon"):null),
    ph,shots,
    h("div",{class:"specs"},sp.map(([k,v])=>h("div",null,h("b",null,k),String(v)))),
    h("p",{style:"overflow-wrap:anywhere"},l.desc||"Sotuvchi izoh qoldirmagan."),
    h("div",{class:"contact"},h("div",null,h("b",null,l.seller||"Sotuvchi"),h("span",{class:"hint",style:"margin-left:8px"},l.city)),numBox,
      h("div",{class:"row"},h("button",{class:"btn sm",type:"button",onclick:()=>copy(msg,"Xabar matni nusxalandi")},"Tayyor xabar matnini nusxalash")),
      l.demo?h("p",{class:"hint",style:"margin:0"},"Bu namunaviy e'lon, raqam haqiqiy emas."):null),
    h("div",{class:"safe"},h("b",null,"Xavfsiz xarid uchun"),h("ul",null,
      h("li",null,"Uchrashuvni gavjum joyda, kunduzi belgilang."),
      h("li",null,"IMEI raqamini qutidagi va sozlamalardagi bilan solishtiring."),
      h("li",null,"Telefonni yoqib, ekran, kamera, Face ID va batareyani joyida tekshiring."),
      h("li",null,"Ko'rmasdan oldindan pul o'tkazmang."))),
    h("div",{class:"row",style:"margin-top:14px"},reportBtn,h("button",{class:"btn sm",type:"button",onclick:()=>{fav(l.id);toast(favs.has(l.id)?"Saralanganlarga qo'shildi":"Saralangandan olib tashlandi")}},"♥ Saralash"))])}
async function report(l,btn){
  btn.disabled=true;
  if(!db||l.demo){toast(l.demo?"Namuna e'longa shikoyat yuborilmaydi":"Shikoyat hozir yuborilmadi");btn.disabled=false;return}
  try{const {error}=await db.from("reports").insert({listing_id:l.id,reason:""});if(error)throw error;btn.textContent="Shikoyat yuborildi";toast("Shikoyat qabul qilindi, rahmat")}
  catch(e){btn.disabled=false;toast("Shikoyatni yuborib bo'lmadi, keyinroq urinib ko'ring")}}

/* ---- E'lon berish ---- */
function resize(file,max=480){return new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",.6))};im.src=r.result};r.readAsDataURL(file)})}
function fmtPhone(v){let d=v.replace(/\D/g,"");if(d.startsWith("998"))d=d.slice(3);d=d.slice(0,9);return d.length===9?"+998 "+d.slice(0,2)+" "+d.slice(2,5)+" "+d.slice(5,7)+" "+d.slice(7):""}
function openSell(){
  let photos=[];
  const f=(id,label,el,wide)=>h("div",{class:"fld",style:wide?"grid-column:1/-1":""},h("label",{for:id},label),el);
  const sel=(id,arr,first)=>h("select",{id},first?h("option",{value:""},first):null,arr.map(v=>Array.isArray(v)?h("option",{value:v[0]},v[1]):h("option",{value:v},v)));
  const cat=sel("s-cat",Object.entries(CATS));cat.value="phone";
  const brand=h("input",{id:"s-brand",list:"bl",placeholder:"Masalan: Apple",autocomplete:"off"}),bl=h("datalist",{id:"bl"},BRANDS.map(b=>h("option",{value:b})));
  const model=h("input",{id:"s-model",placeholder:"Masalan: iPhone 13 Pro",maxlength:60});
  const price=h("input",{id:"s-price",inputmode:"numeric",placeholder:"5 500 000"});
  price.oninput=()=>{const d=price.value.replace(/\D/g,"");price.value=d?new Intl.NumberFormat("ru-RU").format(+d).replace(/ /g," "):""};
  const cond=sel("s-cond",CONDS,"Tanlang"),city=sel("s-city",Object.keys(CITYS),"Tanlang");
  const year=h("input",{id:"s-year",inputmode:"numeric",placeholder:"2022",maxlength:4});
  const st=sel("s-stor",STOR.map(v=>[v,stor(v)]),"Tanlang"),ram=sel("s-ram",RAMS.map(v=>[v,v+" GB"]),"Tanlang");
  const col=sel("s-color",Object.keys(COLORS),"Tanlang"),bat=h("input",{id:"s-bat",inputmode:"numeric",placeholder:"Sozlamalardagi foiz, masalan 89",maxlength:3});
  const warr=h("input",{id:"s-warr",inputmode:"numeric",placeholder:"0",maxlength:2});
  const chk=(id,t)=>h("label",{class:"row",style:"font-size:14px;gap:8px"},h("input",{id,type:"checkbox"}),t);
  const desc=h("textarea",{id:"s-desc",rows:4,maxlength:600,placeholder:"Kamchiliklari, nima uchun sotayotganingiz, komplekt, ta'mir tarixi..."});
  const seller=h("input",{id:"s-name",placeholder:"Ismingiz",maxlength:40}),phone=h("input",{id:"s-phone",inputmode:"tel",placeholder:"90 123 45 67",autocomplete:"tel"}),tg=h("input",{id:"s-tg",placeholder:"@username (ixtiyoriy)",maxlength:40});
  const shots=h("div",{class:"shots"}),file=h("input",{id:"s-file",type:"file",accept:"image/*",multiple:true});
  file.onchange=async()=>{for(const fl of [...file.files].slice(0,3-photos.length)){try{photos.push(await resize(fl))}catch(e){toast("Rasmni o'qib bo'lmadi")}}shots.replaceChildren(...photos.map(p=>h("img",{src:p,alt:"Yuklangan rasm"})));file.value=""};
  const err=h("div",{class:"err",role:"alert"});
  const tech=[st,ram,bat].map(x=>x.closest?x:x);
  const techWrap=h("div",{class:"two",style:"grid-column:1/-1"},f("s-stor","Xotira",st),f("s-ram","RAM",ram),f("s-bat","Batareya holati, %",bat));
  const upd=()=>{const c=cat.value;techWrap.hidden=!["phone","tablet","laptop","watch"].includes(c);st.closest(".fld").hidden=!["phone","tablet","laptop"].includes(c);ram.closest(".fld").hidden=st.closest(".fld").hidden;bat.closest(".fld").hidden=!["phone","tablet","laptop","watch"].includes(c)};
  cat.onchange=upd;
  const form=h("form",{class:"form",novalidate:true,onsubmit:async e=>{
    e.preventDefault();err.textContent="";
    const p=+price.value.replace(/\D/g,""),ph=fmtPhone(phone.value),y=+year.value||0,b=+bat.value||0;
    const miss=[];
    if(!brand.value.trim())miss.push("brend");if(!model.value.trim())miss.push("model");if(!p)miss.push("narx");if(!cond.value)miss.push("holati");if(!city.value)miss.push("shahar");
    if(miss.length)return err.textContent="To'ldiring: "+miss.join(", ")+".";
    if(p<50000||p>500000000)return err.textContent="Narx 50 000 dan 500 000 000 so'm gacha bo'lishi kerak.";
    if(bat.value&&(b<1||b>100))return err.textContent="Batareya holati 1 dan 100 gacha bo'lishi kerak.";
    if(year.value&&(y<2000||y>2027))return err.textContent="Yilni to'g'ri kiriting, masalan 2022.";
    if(!seller.value.trim())return err.textContent="Ismingizni kiriting.";
    if(!ph)return err.textContent="Telefon raqamini to'liq kiriting: 9 ta raqam, masalan 90 123 45 67.";
    const c=cat.value,hasT=["phone","tablet","laptop"].includes(c);
    const l={cat:c,brand:brand.value.trim(),model:model.value.trim(),price:p,storage:hasT?+st.value||0:0,ram:hasT?+ram.value||0:0,color:col.value,bat:["phone","tablet","laptop","watch"].includes(c)?b:0,cond:cond.value,city:city.value,year:y,box:$("s-box").checked,warr:+warr.value||0,rep:$("s-rep").checked,imei:$("s-imei").checked,desc:desc.value.trim(),seller:seller.value.trim(),phone:ph,tg:tg.value.trim().replace(/^@/,""),ts:Date.now(),photos};
    submit.disabled=true;submit.textContent="Yuborilmoqda...";
    let saved=false;
    if(db){try{const body={...l,descr:l.desc};delete body.desc;delete body.phone;delete body.tg;delete body.ts;const {error}=await db.rpc("create_listing",{l:body,p_phone:l.phone,p_tg:l.tg});if(error)throw error;saved=true;await loadRemote()}catch(x){saved=false}}
    if(!saved){l.id="loc"+Date.now();local=[l,...local];if(!store.set("tb_local",local)){local=local.map(x=>({...x,photos:[]}));store.set("tb_local",local)}}
    $("layer").replaceChildren();F=blank();$("q").value="";SORT="new";$("sort").value="new";syncUI();render();
    toast(saved?"E'lon joylandi va hammaga ko'rinadi":"E'lon joylandi, faqat shu qurilmada ko'rinadi")}});
  const submit=h("button",{class:"btn pri",type:"submit"},"E'lonni joylash");
  form.append(f("s-cat","Toifa",cat),f("s-brand","Brend",brand),bl,f("s-model","Model",model),
    h("div",{class:"two"},f("s-price","Narxi, so'm",price),f("s-cond","Holati",cond)),
    techWrap,
    h("div",{class:"two"},f("s-color","Rangi",col),f("s-year","Chiqqan yili",year)),
    h("div",{class:"two"},f("s-city","Shahar",city),f("s-warr","Kafolat, oy",warr)),
    h("div",{class:"fld"},chk("s-box","Quti va to'liq komplekt bor"),chk("s-rep","Ta'mirlangan yoki qismlari almashtirilgan"),chk("s-imei","IMEI tasdiqlangan (ro'yxatdan o'tgan)")),
    f("s-desc","Tavsif",desc),
    h("div",{class:"fld"},h("label",{for:"s-file"},"Rasmlar (3 tagacha)"),file,shots),
    h("h3",{style:"font-size:16px;margin-top:6px"},"Aloqa"),
    h("div",{class:"two"},f("s-name","Ismingiz",seller),f("s-phone","Telefon (+998)",phone)),f("s-tg","Telegram",tg),
    h("p",{class:"hint",style:"margin:0"},"Raqamingiz e'londa yashirin turadi va xaridor \"Raqamni ko'rsatish\" tugmasini bosganda ochiladi."),err,submit);
  sheet([h("h2",null,"E'lon berish"),h("p",{class:"hint"},"Qancha ko'p ma'lumot bersangiz, xaridor shuncha tez topadi."),form]);upd()}

buildRail();syncUI();render();initDb();
