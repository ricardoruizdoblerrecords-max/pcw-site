// Merges blog posts / projects managed from /adminlogin (Supabase) into the static data.
const CMS = (() => {
  const { url, anonKey } = CMS_CONFIG;
  const enabled = !!(url && anonKey);
  const headers = { apikey: anonKey, Authorization: "Bearer " + anonKey };
  const rest = (path, opts = {}) => fetch(`${url}/rest/v1/${path}`, { ...opts, headers: { ...headers, ...(opts.headers || {}) } });
  const load = async table => {
    try { const r = await rest(`${table}?select=*`); return r.ok ? await r.json() : []; } catch { return []; }
  };
  const mergeInto = (list, rows, normalize, sorter, newFirst) => {
    const known = new Set(list.map(x => x.slug));
    const bySlug = new Map(list.map(x => [x.slug, x]));
    rows.forEach(r => { r.published === false ? bySlug.delete(r.slug) : bySlug.set(r.slug, normalize(r)); });
    let merged = [...bySlug.values()];
    if (sorter) merged.sort(sorter);
    if (newFirst) merged = [...merged.filter(x => !known.has(x.slug)), ...merged.filter(x => known.has(x.slug))];
    list.splice(0, list.length, ...merged);
  };
  const clean = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined && v !== ""));
  const normPost = r => clean({ slug: r.slug, date: r.date, title: r.title, excerpt: r.excerpt || "", cat: r.cat || "News", image: r.image, content: r.content || "" });
  const normProject = r => ({
    ...clean({ slug: r.slug, title: r.title, cat: r.cat, thumb: r.thumb, location: r.location, type: r.type, size: r.size, architect: r.architect, designer: r.designer, partners: r.partners, managers: r.managers }),
    images: r.images || [], features: r.features || [], summary: r.summary || []
  });

  const ready = !enabled ? Promise.resolve() : Promise.race([
    Promise.all([load("posts"), load("projects")]).then(([posts, projects]) => {
      if (typeof POSTS !== "undefined") mergeInto(POSTS, posts, normPost, (a, b) => (b.date || "").localeCompare(a.date || ""));
      if (typeof PROJECTS !== "undefined") {
        mergeInto(PROJECTS, projects, normProject, null, true);
      }
    }),
    new Promise(res => setTimeout(res, 3500))
  ]);

  const submitRequest = async data => {
    if (!enabled) throw new Error("not-configured");
    const r = await rest("requests", { method: "POST", headers: { "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(data) });
    if (!r.ok) throw new Error("failed");
  };

  return { enabled, ready, submitRequest };
})();
