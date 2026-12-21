import test from "node:test";
import assert from "node:assert/strict";
import { DRAFT_KEY, readDraft, writeDraft, parseProject, encodeProject } from "./projectDraft.js";

const project = {pages:[{id:"home",name:"Početna",path:"/",sections:[{id:"hero",type:"Hero sekcija",title:"Moj sajt",description:"Tekst",tone:"cream",titleColor:"#123456"}]}],pageId:"home",siteName:"Digital Soul",palette:"Indigo"};
function storage(start=null) {
  let value=start;
  return {getItem:key=>{assert.equal(key,DRAFT_KEY);return value},setItem:(key,raw)=>{assert.equal(key,DRAFT_KEY);value=raw}};
}
test("new project saves and reloads without losing content",()=>{
  const s=storage();assert.equal(readDraft(s).kind,"empty");
  const saved=writeDraft(s,project,null);assert.equal(saved.ok,true);
  assert.deepEqual(readDraft(s).project,project);
});
test("the original unversioned draft is restored",()=>{
  assert.deepEqual(readDraft(storage(JSON.stringify(project))).project,project);
});
test("portable backup preserves sections, styles, and site settings",()=>{
  assert.deepEqual(parseProject(encodeProject(project)),project);
});
test("invalid local record is not replaced",()=>{
  const s=storage("{oops");assert.equal(readDraft(s).kind,"invalid");
  assert.deepEqual(writeDraft(s,project,"{oops"),{ok:false,reason:"invalid"});
  assert.equal(s.getItem(DRAFT_KEY),"{oops");
});
test("second tab cannot overwrite a changed draft",()=>{
  const s=storage();const first=writeDraft(s,project,null);
  assert.equal(first.ok,true);assert.deepEqual(writeDraft(s,{...project,siteName:"Other tab"},null),{ok:false,reason:"conflict"});
  assert.equal(readDraft(s).project.siteName,"Digital Soul");
});
test("storage quota errors are reported",()=>{
  const s={getItem:()=>null,setItem:()=>{throw new Error("QuotaExceeded")}};
  assert.deepEqual(writeDraft(s,project,null),{ok:false,reason:"storage"});
});
test("invalid structure or unsupported version is rejected",()=>{
  assert.throws(()=>parseProject(JSON.stringify({...project,pages:[]})));
  assert.throws(()=>parseProject(JSON.stringify({...project,schemaVersion:2})));
  assert.throws(()=>parseProject(JSON.stringify({...project,palette:"unknown"})));
});
test("stale page selection falls back to first page",()=>{
  assert.equal(parseProject(JSON.stringify({...project,pageId:"missing"})).pageId,"home");
});
test("optional malformed render values are rejected",()=>{
  const malformed=structuredClone(project);malformed.pages[0].sections[0].titleColor={bad:1};
  assert.throws(()=>parseProject(JSON.stringify(malformed)));
});
