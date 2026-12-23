export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const id = url.searchParams.get('p') || '';
  const res = await next();
  const isHome = url.pathname === '/' || url.pathname === '/index.html';
  const isHtml = (res.headers.get('content-type') || '').includes('text/html');
  if (request.method !== 'GET' || !isHome || !isHtml || res.status !== 200 ||
      !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) return res;

  try {
    // Lit la clé publique déjà présente dans config.js
    const cfg = await (await env.ASSETS.fetch(new URL('/config.js', url))).text();
    const base = cfg.match(/SUPABASE_URL['"]?\s*[:=]\s*['"]([^'"]+)/)[1];
    const key = cfg.match(/SUPABASE_KEY['"]?\s*[:=]\s*['"]([^'"]+)/)[1];
    const r = await fetch(base + '/rest/v1/products?id=eq.' + id +
      '&visible=eq.true&select=name,base_price,promo_price,product_images(url,position)',
      { headers: { apikey: key } });
    const p = (await r.json())[0];
    if (!p) return res;

    const esc = s => String(s).replace(/[&<>"]/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const img = (p.product_images || []).sort((a, b) => a.position - b.position)[0];
    const price = new Intl.NumberFormat('fr-FR').format(p.promo_price ?? p.base_price) + ' FCFA';
    const tags = {
      'og:type': 'product',
      'og:site_name': 'KBZ SHOP',
      'og:title': p.name + ' - ' + price,
      'og:description': 'Disponible chez KBZ SHOP. Livraison à Abidjan.',
      'og:url': url.origin + '/?p=' + id
    };
    if (img) tags['og:image'] = new URL(img.url, url.origin).href;
    const html = Object.entries(tags)
      .map(([k, v]) => '<meta property="' + k + '" content="' + esc(v) + '">').join('');

    const out = new HTMLRewriter()
      .on('meta[property^="og:"]', { element: e => e.remove() })
      .on('meta[name^="twitter:"]', { element: e => e.remove() })
      .on('head', { element: e => e.append(html, { html: true }) })
      .transform(res.clone());
    const page = new Response(out.body, out);
    page.headers.delete('etag');
    return page;
  } catch (e) {
    return res; // En cas de problème, la page normale s'affiche
  }
}
