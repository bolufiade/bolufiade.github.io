/* Gets the page's words and photos from Supabase.
   If Supabase is asleep or slow, the page keeps the last copy it has. */
const Data = (() => {
  const ORDERED = ["story_lines", "photos", "work_history", "skill_groups", "schools", "papers", "honors"];
  const LAST = "last-content";
  const complete = d => d && d.site_text?.length && d.story_lines?.length > 1 && d.portfolio_projects?.length;

  async function table(path) {
    const { url, anonKey } = SUPABASE_CONFIG;
    const r = await fetch(`${url}/rest/v1/${path}`, { headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` }, signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error(path + " " + r.status);
    return r.json();
  }
  async function fresh() {
    const d = {};
    await Promise.all([
      table("site_text?select=key,value").then(r => d.site_text = r),
      table("portfolio_projects?select=*,project_chapters(*)&order=position&project_chapters.order=position").then(r => d.portfolio_projects = r),
      ...ORDERED.map(t => table(`${t}?select=*&order=position`).then(r => d[t] = r))
    ]);
    return complete(d) ? d : null;
  }
  return {
    // what to show straight away: the last copy this visitor saw, or the backup
    start() {
      try { const d = JSON.parse(localStorage.getItem(LAST)); if (complete(d) && d.saved > BACKUP.saved) return d; } catch (e) {}
      return BACKUP;
    },
    // then check Supabase, and update the page only if something changed
    async update(current, show) {
      if (window.PREVIEW) return;
      try {
        const d = await fresh(); if (!d) return;
        const same = Object.keys(d).every(k => JSON.stringify(d[k]) === JSON.stringify(current[k]));
        d.saved = Date.now(); try { localStorage.setItem(LAST, JSON.stringify(d)); } catch (e) {}
        if (!same) show(d);
      } catch (e) { console.info("Showing the saved copy.", e.message); }
    }
  };
})();
