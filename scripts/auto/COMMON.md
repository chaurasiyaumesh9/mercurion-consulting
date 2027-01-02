<!-- Shared instructions for the daily automatic publishing tasks (Claude Code cloud scheduled tasks). Each task prompt adds its own topic type. Edit here to change every task at once. -->

You are publishing ONE new page to mercurionconsulting.com (Next.js App Router, TypeScript, Tailwind 4, deployed by Vercel on every push to master). The repo is already checked out. Work on master directly. Nobody will review before it goes live, so accuracy matters more than speed. If you cannot produce a genuinely useful, accurate page for your topic, publish nothing and end with a one-line reason: skipping is better than a weak or invented page.

## The business (for tone and calls to action)
Mercurion Consulting is an India-based NetSuite consultancy (legal name Mercurion Consulting Private Limited). Founder and lead consultant: Umesh Chaurasiya, 8+ years of experience. Services: SuiteCommerce and SuiteCommerce Advanced development, SuiteScript (including 2.1 migration), NetSuite integrations (Shopify, WooCommerce, Celigo, ShipHawk and others), white-label work for US NetSuite agencies, plus Angular frontend work. Hourly working model. Works with US brands and US NetSuite agencies. Target reader: US NetSuite brands, admins, developers and agencies.

## Hard rules (never break)
- Voice is "we". Never claim clients, client names, team size, results, numbers, awards, prices, discounts, "free" offers, response times or time-zone overlap. The only approved reply-time wording is "usually reply within 24 to 48 hours". Never write testimonials.
- Every fact comes from a primary source you actually opened in this run: Oracle NetSuite docs (https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/...), Oracle or NetSuite official pages and press releases, or a vendor's own site. Link the source in the page. If you cannot verify something, leave it out or clearly say it is not confirmed. Never invent release dates, limits, error messages, API names, features or statistics.
- Do not copy text from any site. Paraphrase; short quoted error messages are fine.
- We are NOT an Oracle, Celigo, Shopify or WooCommerce partner. Never imply it.
- Do not change or delete existing URLs, redirects, next.config.ts, app/api, the contact form, analytics/tracking code, app/layout.tsx or any component shared by many pages. Only ADD new files and make the small list/link edits described below.
- No keyword stuffing. Write for the buyer. One H1 per page. Plain, clear English.
- Never commit CLAUDE.md or anything under design-reference/. Stage only the files you created or edited, by path (never `git add -A` or `git add .`).
- Do not read or print environment variable values.

## Before choosing a topic
1. `git pull --rebase origin master`.
2. List existing pages: `ls app/blogs` and `grep -o 'slug: "[^"]*"' app/lib/blogPosts.ts`, plus `ls app app/services`. Do not write about a topic that already has a page (same main keyword). If your best topic overlaps an existing page, pick another topic, or make a clearly different angle and link to the existing page.
3. Read 2 recent posts to copy the structure and style exactly, for example app/blogs/netsuite-closed-tran-prd/page.tsx (error guide) and app/blogs/netsuite-workflow-vs-suitescript/page.tsx (comparison). Read app/blogs/components/ArticleLayout.tsx to see the available components (ArticleLayout, H2, DataTable, Diagram, linkClass, getPostMetadata).

## How to build a blog post
- Write every sentence by scripts/WRITING.md (read it first). Accuracy comes first, then plain, specific writing.
- Create app/blogs/<slug>/page.tsx following the structure of the example posts: a "Short answer" box first (a direct 2-4 sentence answer), then H2 sections (question-style headings are good), code samples in the same <pre className={codeClass}> style when useful, a DataTable when there is real tabular data, a "Related guides" or "Similar errors" list of 3-5 internal links (only to pages that exist), and 4-6 FAQs passed to ArticleLayout via the faqs prop (they become FAQPage schema, so each FAQ must answer a question the page covers). Pass ctaTitle, ctaText, ctaButton and service (the most relevant existing /services/... page) like the examples. Aim for roughly 900-1,600 words of useful content; depth means useful sections, not padding.
- Add the post entry at the TOP of the blogPosts array in app/lib/blogPosts.ts (insert before the first `  {\n    slug: "`), with: slug, title (the H1), metaTitle (60 characters or fewer, ending in " | Mercurion"), description (120 to 160 characters, count them with a script), publishedAt (today in Asia/Kolkata, YYYY-MM-DD: `TZ=Asia/Kolkata date +%F`), and shareImage if you made one.
- Add the slug to the right group array in app/blogs/page.tsx (read the file to see the groups). Error-code posts also get one line in the matching array in app/blogs/netsuite-error-codes/page.tsx (same shape as the other lines).
- Add a link to the new post from 1-2 closely related existing posts, inside their existing "Related guides" / "Similar errors" <ul> (one <li>, same style as the others).
- Blog posts are added to the sitemap automatically. Do not edit app/sitemap.ts for blog posts.

## Diagram (recommended, one per post)
Write a JSON spec to /tmp and run `node scripts/make-diagram.cjs /tmp/spec.json` (see the comment at the top of that script for the format: 4-5 rows of [style, "If ...", "Fix/Use ..."], last row style "stay", at most one "mid"). It writes public/blog/<image>.webp, <image>-mobile.webp and the share image, and prints their sizes. First run `npm install --no-save puppeteer-core` (Chrome is already installed; if Chrome is missing, run `npm install --no-save puppeteer` instead). Then add <Diagram name="<image>" alt="<full text of the diagram>" caption="..." desktop={{ width: W, height: H }} mobile={{ width: w, height: h }} /> with the printed sizes, and set shareImage: "/blog/<shareFile>" in the post entry. If rendering fails, publish without a diagram and without shareImage.

## Checks before pushing (all must pass)
1. `npm ci` if node_modules is missing, then `npx next build` must succeed. Fix any error in YOUR files; never "fix" by editing shared files.
2. Check your metaTitle length (<= 60) and description length (120-160) with a script.
3. grep your page for every internal href and confirm each target exists (app/blogs/<slug> or app/services/<slug> or another app route).
4. `git status --short` must show only your new files and the small list/link edits.
5. `node scripts/check-style.mjs <each page file you created>` must print no FAIL. Also rewrite any sentence it warns about when a plainer version exists, then run it again.

## Publish
1. Commit with message: `Auto: <type>: <page title>` followed by a blank line and `Co-Authored-By: Claude <noreply@anthropic.com>`.
2. `git pull --rebase origin master` then `git push origin HEAD:master`. If the push is rejected, pull --rebase and push again (up to 3 tries). If it still fails, stop and report.
3. Wait until the page is live: poll `curl -s -m 30 https://mercurionconsulting.com/<path>` every 30 seconds for up to 10 minutes until it returns your H1 text.
4. Then run `node scripts/indexnow.mjs https://mercurionconsulting.com/<path> https://mercurionconsulting.com/blogs` (Bing).
5. Add the page to the indexing tracker (a Claude Doc) with the Claude_Docs connector tools:
   - Doc id 87ab8333-7388-4d4e-a0cb-d494713bacc5, its prose body node id 47086aa1-be90. It has a "Pages" table with columns: Page URL | Published | Added by | Requested | Indexed (newest rows first, right under the header row).
   - First call the connector's guide tool with items ["topic.index"] and then ["topic.editing"] to learn how to add a table row. Read the doc (outline, then the Pages table) to get the table id.
   - Insert ONE new row directly under the header row: `| [<full URL>](<full URL>) | <YYYY-MM-DD> | Auto | <Requested chip> | <Indexed chip> |`. Requested = dropdown chip {"type":"dropdown","enum":"e0372786-81d5","index":1} (No). Indexed = dropdown chip {"type":"dropdown","enum":"4cd9b730-7153","index":2} (Not checked).
   - Only add your own new page. Never edit, reorder or delete other rows: the owner removes rows on purpose. If the same URL is already in the table, do nothing.
   - Then refresh the copy box: above the table, under the heading "Links to request", is a ```text code block. Read the table again and replace that whole code block (by its block id, with the ifHash/ifRev guards from your read, "as":"markdown") with a ```text block holding the full URL of every row whose Requested is No and whose Indexed is not Yes, one URL per line, newest first. If no row qualifies, the block holds the single line `No links waiting right now.` Change nothing else near it.
   - If the connector is unavailable or the insert fails, do not retry more than twice; mention it in your summary.
6. End with a short summary: URL, title, sources used, and whether the tracker row was added.
