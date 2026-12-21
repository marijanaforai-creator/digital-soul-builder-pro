// Only local browser storage. Do not store credentials or API keys here.
export const DRAFT_KEY = "digital-soul-builder-pro-draft";
const FORMAT = "digital-soul-builder-pro";
const VERSION = 1;
const MAX_LENGTH = 5_000_000;
const PALETTES = ["Indigo","Plava","Smaragd","Bordo","Žalfija","Pesak","Grafit"];
const string = value => typeof value === "string";
const object = value => value !== null && typeof value === "object" && !Array.isArray(value);

export function validateProject(value) {
  if (!object(value) || !Array.isArray(value.pages) || !value.pages.length ||
      !string(value.siteName) || !PALETTES.includes(value.palette)) {
    throw new Error("Datoteka ne sadrži ispravan projekat Builder Pro.");
  }
  if (value.schemaVersion !== undefined && value.schemaVersion !== VERSION) {
    throw new Error("Ova verzija projekta nije podržana.");
  }
  if (value.format !== undefined && value.format !== FORMAT) {
    throw new Error("Datoteka nije rezervna kopija Builder Pro.");
  }
  const pageIds = new Set();
  for (const page of value.pages) {
    if (!object(page) || !string(page.id) || !page.id || pageIds.has(page.id) ||
        !string(page.name) || !string(page.path) || !Array.isArray(page.sections) || !page.sections.length) {
      throw new Error("Projekat sadrži neispravnu stranicu.");
    }
    pageIds.add(page.id);
    const sectionIds = new Set();
    for (const section of page.sections) {
      if (!object(section) || !string(section.id) || !section.id || sectionIds.has(section.id) ||
          !string(section.type) || !string(section.title) || !string(section.description) ||
          !["cream","sage","dark"].includes(section.tone)) {
        throw new Error("Projekat sadrži neispravnu sekciju.");
      }
      sectionIds.add(section.id);
      for (const name of ["button","buttonAction","buttonTarget","layout","fontFamily","titleColor","textColor","backgroundColor"]) {
        if (section[name] !== undefined && !string(section[name])) throw new Error("Neispravna svojstva sekcije.");
      }
      for (const name of ["titleBold","titleItalic","descriptionBold","descriptionItalic"]) {
        if (section[name] !== undefined && typeof section[name] !== "boolean") throw new Error("Neispravan stil teksta.");
      }
    }
  }
  const pageId = pageIds.has(value.pageId) ? value.pageId : value.pages[0].id;
  return { pages:value.pages, pageId, siteName:value.siteName, palette:value.palette };
}

export function parseProject(raw) {
  if (!string(raw) || raw.length > MAX_LENGTH) throw new Error("Datoteka je prevelika ili neispravna.");
  return validateProject(JSON.parse(raw));
}

export function encodeProject(project) {
  return JSON.stringify({format:FORMAT,schemaVersion:VERSION,...validateProject(project)});
}

// Legacy unversioned drafts are accepted as well. Invalid data is never overwritten.
export function readDraft(storage) {
  let raw = null;
  try {
    raw = storage.getItem(DRAFT_KEY);
    return raw === null ? {kind:"empty",raw:null,project:null} : {kind:"valid",raw,project:parseProject(raw)};
  } catch {
    return {kind:raw === null ? "unavailable" : "invalid",raw,project:null};
  }
}

// Compare the exact contents last observed: do not overwrite another open tab's newer draft.
export function writeDraft(storage, project, expectedRaw) {
  try {
    const current = storage.getItem(DRAFT_KEY);
    if (current !== expectedRaw) return {ok:false,reason:"conflict"};
    if (current !== null) {
      try { parseProject(current); } catch { return {ok:false,reason:"invalid"}; }
    }
    const raw = encodeProject(project);
    if (raw.length > MAX_LENGTH) return {ok:false,reason:"size"};
    storage.setItem(DRAFT_KEY,raw);
    return {ok:true,raw};
  } catch {
    return {ok:false,reason:"storage"};
  }
}
