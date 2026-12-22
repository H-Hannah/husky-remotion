import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const published = ['01-mudpig', '02-wariwari', '03-hanakakusen'];
const limits = [15,15,15,15,15,10,10,5];
const threshold = 85;

export function assess(row) {
  const [,slug,title,source,...rest] = row.map(v => v.trim());
  const scores = rest.slice(0,8);
  if (row.length !== 15 || !slug || !title || !source || rest.some(v => !v)) {
    return {status:'待补资料', pass:false};
  }
  if (scores.some((v,i) => !/^\d+$/.test(v) || Number(v)>limits[i])) {
    return {status:'分值越界或格式错误', pass:false};
  }
  const total = scores.reduce((sum,v)=>sum+Number(v),0);
  const pass = total >= threshold;
  return {total,pass,status:pass?'可立项':'差'+(threshold-total)+'分'};
}

function list() {
  const data = readFileSync(new URL('../docs/topics.tsv',import.meta.url),'utf8');
  const seen = new Set(published);
  return data.replace(/^\uFEFF/,'').split(/\r?\n/).slice(1).filter(r=>r.trim()).map(r=>{
    const row = r.split('\t').map(v=>v.trim());
    const [id,slug,title] = row;
    if (slug && seen.has(slug)) throw Error('重复目录 '+slug);
    if (slug) seen.add(slug);
    return {id,slug,title,...assess(row)};
  }).sort((a,b)=>(b.total??-1)-(a.total??-1));
}

export function requireTopic(slug) {
  if (published.includes(slug)) return;
  const topic = slug && list().find(t=>t.slug===slug);
  if (!topic?.pass) throw Error('选题未通过 85 分门槛，请检查 docs/topics.tsv '+(topic?.status??'未登记'));
  console.log(slug,topic.total,'分，可立项');
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  if (process.argv[2]) requireTopic(process.argv[2]);
  else console.table(list().map(({id,slug,title,total,status})=>({编号:id,目录:slug,选题:title,总分:total??'—',状态:status})));
}
