// Consulta de solo lectura. Uso: node scripts/audit-news-day.mjs 2026-12-20
// Requiere gh autenticado con lectura de Actions. No ejecuta workflows.
import { execFileSync } from 'node:child_process';
const day = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || new Date(day).toISOString().slice(0,10) !== day)
  throw Error('Indica la fecha de Madrid en formato AAAA-MM-DD');
const local = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid' });
const base = 'repos/Tuappinventor/gta-6-hub/actions/workflows/automatic-news.yml';
function get(path) {
  return JSON.parse(execFileSync('gh', ['api', path], {encoding:'utf8', maxBuffer: 16*1024*1024}));
}
const previous = new Date(Date.parse(day)-86400000).toISOString().slice(0,10);
const workflow = get(base);
const rows = [];
for(let page=1;;page++){
  const {workflow_runs:runs} = get(base+'/runs?created='+previous+'..'+day+'&per_page=100&page='+page);
  for(const run of runs) if(local.format(new Date(run.created_at))===day)
    rows.push({utc:run.created_at,event:run.event,result:run.conclusion || run.status,url:run.html_url});
  if(runs.length<100) break;
}
console.log(day, 'Europe/Madrid', 'Estado actual:', workflow.state);
console.table(rows);
if (!rows.length) console.warn('Sin ejecuciones visibles. Comprueba permisos y estado del calendario.');
else console.log('Una ejecución correcta puede haber descartado todas las candidatas. Revisa los resultados editoriales en los enlaces.');
