// Copies the site's content from Supabase into js/backup.js.
// GitHub runs this twice a week, so the backup never goes out of date.
import { readFile, writeFile } from "node:fs/promises";
const config = await readFile("js/config.js", "utf8");
const url = config.match(/url:\s*"(https:[^"]+)"/)[1], key = config.match(/anonKey:\s*"([^"]+)"/)[1];
const get = async path => {
  const r = await fetch(`${url}/rest/v1/${path}`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
  if (!r.ok) throw new Error(`${path}: ${r.status} ${await r.text()}`);
  return r.json();
};
const data = {
  saved: Date.now(),
  site_text: await get("site_text?select=key,value"),
  portfolio_projects: await get("portfolio_projects?select=*,project_chapters(*)&order=position&project_chapters.order=position")
};
for (const t of ["story_lines", "photos", "work_history", "skill_groups", "schools", "papers", "honors"]) data[t] = await get(`${t}?select=*&order=position`);
if (data.story_lines.length < 2 || !data.portfolio_projects.length || !data.site_text.length) throw new Error("Supabase came back empty, so the old backup was kept.");
await writeFile("js/backup.js", `/* A copy of everything in Supabase, used only when Supabase can't be reached.
   Don't edit this by hand. Edit in Supabase, and this file is refreshed for you. */
const BACKUP = ${JSON.stringify(data, null, 2)};
if (typeof module !== "undefined") module.exports = BACKUP;
`);
console.log("Backup saved.");
