import { CMS_SEED } from "./cmsSeed.js";

export const CMS_KEY = "digital-soul-builder-pro-cms-v1";
export const CMS_ORIGIN = "https://mindstru.site";
const MAX_SIZE = 3_000_000;
const statuses = new Set(["imported", "draft", "ready"]);
const categories = new Set(CMS_SEED.catalog.categories.map(c => c.slug));
const str = x => typeof x === "string";
const obj = x => x !== null && typeof x === "object" && !Array.isArray(x);
const clone = x => JSON.parse(JSON.stringify(x));

export function slugify(text) {
  return String(text || "").toLowerCase().replace(/đ/g,"dj").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}
export function safeUrl(value, relative = false) {
  if (!str(value) || !value.trim()) return "";
  if (relative && /^\/assets\/[a-zA-Z0-9_./%-]+$/.test(value) && !value.includes("..") && !value.includes("%")) return CMS_ORIGIN + value;
  try {
    const u = new URL(value);
    if (u.protocol === "https:" && !u.username && !u.password) return u.href;
  } catch {}
  return "";
}
export function youtubeId(value) {
  try {
    const u = new URL(safeUrl(value));
    const id = u.hostname === "youtu.be" ? u.pathname.split("/")[1] :
      ["youtube.com","www.youtube.com","m.youtube.com"].includes(u.hostname) ?
      u.pathname === "/watch" ? u.searchParams.get("v") : /^\/(shorts|embed)\//.test(u.pathname) ? u.pathname.split("/")[2] : "" : "";
    return /^[\w-]{11}$/.test(id || "") ? id : "";
  } catch { return ""; }
}
export function videoValid(v) {
  if (v == null) return true;
  return obj(v) && str(v.title) && !!v.title.trim() &&
    (v.type === "youtube" ? !!youtubeId(v.url) : v.type === "mp4" && !!safeUrl(v.url,true) && /\.mp4(?:[?#]|$)/i.test(v.url) &&
      (!v.captions || (!!safeUrl(v.captions,true) && /\.vtt(?:[?#]|$)/i.test(v.captions))));
}
export function initialWorkspace() {
  const products = clone(CMS_SEED.catalog.products).map(p => ({ id:"product-"+p.slug, sourceSlug:p.slug, status:"imported", data:p }));
  const articles = clone(CMS_SEED.blogs).map(b => ({ id:"blog-"+b.slug, sourceSlug:b.slug, ...b }));
  const images = new Map();
  for (const x of [...CMS_SEED.catalog.categories,...CMS_SEED.catalog.products,...CMS_SEED.blogs]) {
    if (x.image && !images.has(x.image)) images.set(x.image,{id:"media-"+images.size,type:"image",name:x.shortTitle||x.title,alt:x.alt||"",url:x.image});
  }
  return {version:1,products,articles,media:[...images.values()]};
}
function requireFields(value, fields) {
  if (!obj(value) || fields.some(field=>!str(value[field]))) throw Error("Neispravna struktura zapisa.");
}
export function validateWorkspace(state) {
  if (!obj(state)||state.version!==1||!Array.isArray(state.products)||!Array.isArray(state.articles)||!Array.isArray(state.media)) throw Error("Ovo nije podržana CMS kopija.");
  const ids = new Set();
  for (const list of [state.products,state.articles,state.media]) for(const x of list) {
    requireFields(x,["id"]); if(!x.id||ids.has(x.id))throw Error("Duplirani identifikator."); ids.add(x.id);
  }
  const origProducts=new Set(CMS_SEED.catalog.products.map(p=>p.slug)),origBlogs=new Set(CMS_SEED.blogs.map(b=>b.slug));
  for (const p of state.products) {
    requireFields(p,["sourceSlug","status"]); if(!statuses.has(p.status)||p.sourceSlug&&!origProducts.has(p.sourceSlug))throw Error("Nepoznat status ili izvor proizvoda.");
    requireFields(p.data,["slug","title","description","format","image","alt","currency","purchaseUrl"]);
    if(p.sourceSlug&&p.data.slug!==p.sourceSlug)throw Error("Adresa postojećeg proizvoda ne može se promeniti.");
    if((!str(p.data.price)&&typeof p.data.price!=="number")||!Array.isArray(p.data.categoryIds)||p.data.categoryIds.some(c=>!str(c))||
       !Array.isArray(p.data.features)||p.data.features.some(f=>!str(f)))throw Error("Neispravni podaci proizvoda.");
    if(p.data.video!=null){requireFields(p.data.video,["type","title","url"]);if(p.data.video.captions!==undefined&&!str(p.data.video.captions))throw Error("Neispravan titl.");}
    for(const key of ["shortTitle","note","pagePath","blogPath","imageFit","priceMode"])if(p.data[key]!==undefined&&!str(p.data[key]))throw Error("Neispravno polje proizvoda.");
    if(p.data.collectionIds!==undefined&&(!Array.isArray(p.data.collectionIds)||p.data.collectionIds.some(c=>!str(c))))throw Error("Neispravna kolekcija.");
  }
  for (const b of state.articles) {
    requireFields(b,["sourceSlug","status","slug","title","excerpt","body","image","alt","date","category","sourceUrl","videoUrl","seoTitle","seoDescription"]);
    if(!statuses.has(b.status)||b.sourceSlug&&!origBlogs.has(b.sourceSlug)||b.sourceSlug&&b.slug!==b.sourceSlug)throw Error("Neispravan blog zapis.");
  }
  for (const m of state.media) {
    requireFields(m,["type","name","alt","url"]); if(!["image","video","audio","document"].includes(m.type)||!safeUrl(m.url,true))throw Error("Neispravan medijski link.");
  }
  return state;
}
export function readWorkspace(storage) {
  let raw=null;
  try { raw=storage.getItem(CMS_KEY);return {raw,state:raw===null?initialWorkspace():validateWorkspace(JSON.parse(raw)),error:""}; }
  catch {return {raw,state:initialWorkspace(),error:"Lokalna CMS kopija nije dostupna ili je oštećena. Nije prepisana."};}
}
export function saveWorkspace(storage,state,expectedRaw) {
  try {
    const actual=storage.getItem(CMS_KEY);
    if(actual!==expectedRaw)return {ok:false,error:"CMS je promenjen u drugoj kartici. Preuzmi kopiju pre ponovnog otvaranja."};
    if(actual!==null)validateWorkspace(JSON.parse(actual));
    const raw=JSON.stringify(validateWorkspace(state));
    if(raw.length>MAX_SIZE)return {ok:false,error:"CMS kopija je prevelika. Preuzmi rezervnu kopiju."};
    storage.setItem(CMS_KEY,raw);return {ok:true,raw};
  }catch{return {ok:false,error:"Čuvanje nije uspelo. Postojeća kopija nije namerno prepisana."};}
}
export function parseBackup(raw) {
  if(!str(raw)||raw.length>MAX_SIZE)throw Error("Kopija je prevelika.");
  return validateWorkspace(JSON.parse(raw));
}
export function productError(record,state) {
  const p=record.data;
  if(!p.title.trim()||!p.description.trim()||!p.format.trim())return "Unesi naslov, opis i format.";
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug))return "Unesi ispravnu adresu proizvoda (slug).";
  if(state.products.some(x=>x.id!==record.id&&x.data.slug===p.slug)||(!record.sourceSlug&&CMS_SEED.catalog.products.some(x=>x.slug===p.slug)))return "Adresa proizvoda već postoji.";
  if(!p.categoryIds.length||p.categoryIds.some(c=>!categories.has(c)))return "Izaberi najmanje jednu postojeću kategoriju.";
  if(String(p.price).trim()===""||!Number.isFinite(Number(p.price))||Number(p.price)<0)return "Unesi važeću cenu (0 za besplatan proizvod).";
  if(!["EUR","RSD","USD"].includes(p.currency))return "Izaberi valutu.";
  if(!safeUrl(p.purchaseUrl))return "Unesi ispravan HTTPS prodajni link.";
  if(!safeUrl(p.image,true)||!p.alt.trim())return "Dodaj naslovnicu i njen opis.";
  if(!videoValid(p.video))return "Proveri naslov i adresu videa.";
  return "";
}
export function articleError(b,state) {
  if(!b.title.trim()||!b.excerpt.trim()||!b.body.trim()||!b.category.trim())return "Unesi naslov, sažetak, kategoriju i sadržaj.";
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(b.slug)||state.articles.some(x=>x.id!==b.id&&x.slug===b.slug)||(!b.sourceSlug&&CMS_SEED.blogs.some(x=>x.slug===b.slug)))return "Adresa članka je neispravna ili zauzeta.";
  if(b.image&&(!safeUrl(b.image,true)||!b.alt.trim()))return "Proveri sliku i njen opis.";
  if(b.videoUrl&&!safeUrl(b.videoUrl,true))return "Proveri video link.";
  if(!/^\d{4}-\d{2}-\d{2}$/.test(b.date)||Number.isNaN(Date.parse(b.date)))return "Unesi datum.";
  return "";
}
// Only approved local records are included; untouched or still-draft existing products keep the original public version.
// Importing this JSON into the live site remains a separate, reviewed publishing step.
export function buildCatalog(state) {
  const catalog=clone(CMS_SEED.catalog);
  for(const item of state.products.filter(p=>p.status==="ready")) {
    const error=productError(item,state);if(error)throw Error(item.data.title+": "+error);
    const p={...item.data,price:Number(item.data.price),features:item.data.features.filter(x=>x.trim())};
    const idx=catalog.products.findIndex(x=>x.slug===item.sourceSlug);
    if(idx>=0)catalog.products[idx]=p;else catalog.products.push(p);
  }
  return catalog;
}
export function blankProduct() {
  return {id:crypto.randomUUID(),sourceSlug:"",status:"draft",data:{slug:"",title:"",shortTitle:"",description:"",format:"PDF",image:"",alt:"",imageFit:"contain",currency:"EUR",price:"",categoryIds:[],features:[],note:"",purchaseUrl:"",video:null}};
}
export function blankArticle() {
  return {id:crypto.randomUUID(),sourceSlug:"",status:"draft",slug:"",title:"",excerpt:"",body:"",category:"Digitalni proizvodi i online poslovanje",date:new Date().toISOString().slice(0,10),image:"",alt:"",sourceUrl:"",videoUrl:"",seoTitle:"",seoDescription:""};
}
export const CMS_CATEGORIES=CMS_SEED.catalog.categories.map(c=>({id:c.slug,label:c.title}));
