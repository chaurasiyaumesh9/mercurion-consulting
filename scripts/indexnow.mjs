// Sends URLs to IndexNow (Bing and other engines that support it).
// Usage:
//   node scripts/indexnow.mjs https://mercurionconsulting.com/blogs/a https://mercurionconsulting.com/blogs/b
//   node scripts/indexnow.mjs --sitemap   (sends every URL in the live sitemap)
// Run it after the push is live, so the key file and pages can be fetched.
const HOST = "mercurionconsulting.com";
const KEY = "7675577dc01d1477094a3cbe0bfc6507";

let urls = process.argv.slice(2).filter((a) => a.startsWith("https://"));
if (process.argv.includes("--sitemap")) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
if (!urls.length) {
  console.error("Give URLs or --sitemap");
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList: urls,
  }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
process.exit(res.ok ? 0 : 1);
