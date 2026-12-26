export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const BASE = '/video-gallery/';
    if (url.pathname === BASE.slice(0, -1)) {
      url.pathname = BASE;
      return Response.redirect(url, 308);
    }
    if (!url.pathname.startsWith(BASE)) {
      return new Response('Not found', { status: 404 });
    }
    url.pathname = '/' + url.pathname.slice(BASE.length);
    if (/^\/(?:videos\/escher-(?:ascent|gravities|witness)\.mp4|posters\/escher-(?:ascent|gravities|witness)\.jpg)$/.test(url.pathname)) {
      url.hostname = 'escher.xiaosang.cc';
      return Response.redirect(url, 308);
    }
    let response = await env.ASSETS.fetch(new Request(url, request));
    const location = response.headers.get('location');
    if (location) {
      const redirect = new URL(location, url);
      if (redirect.origin === url.origin) {
        redirect.pathname = BASE + redirect.pathname.replace(/^\//, '');
        const headers = new Headers(response.headers);
        headers.set('location', redirect.toString());
        response = new Response(response.body, { status: response.status, headers });
      }
    }
    return videoResponse(request, response);
  }
};

// The asset binding can ignore the single-byte ranges used by mobile players.
// Restrict this fallback to the gallery's short, size-limited MP4s.
async function videoResponse(request, asset) {
  if (asset.status !== 200 || !asset.headers.get('Content-Type')?.startsWith('video/mp4')) return asset;
  const headers = new Headers(asset.headers);
  headers.set('Accept-Ranges', 'bytes');
  const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get('Range') || '');
  const validator = request.headers.get('If-Range');
  if (request.method !== 'GET' || !range || !(range[1] || range[2]) ||
      (validator && validator !== headers.get('ETag') && validator !== headers.get('Last-Modified'))) {
    return new Response(asset.body, {headers});
  }
  // Most initial loads request the entire file. Keep them streaming.
  const length = Number(headers.get('Content-Length'));
  if (length && range[1] === '0' && !range[2]) {
    headers.set('Content-Range', 'bytes 0-' + (length - 1) + '/' + length);
    return new Response(asset.body, {status: 206, headers});
  }
  const file = await asset.blob();
  const start = range[1] ? Number(range[1]) : Math.max(0, file.size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(file.size - 1, Number(range[2])) : file.size - 1;
  if (start > end) {
    return new Response(null, {status: 416, headers: {'Content-Range': 'bytes */' + file.size}});
  }
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + file.size);
  headers.set('Content-Length', String(end - start + 1));
  return new Response(file.slice(start, end + 1), {status: 206, headers});
}
