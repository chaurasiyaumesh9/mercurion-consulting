# How we write pages on mercurionconsulting.com

Readers are NetSuite admins, developers, store owners and agency leads in the US. Most arrive
with a problem, often an error message, and want the fix. Write the way a senior consultant
explains something to a colleague: direct, specific and calm.

## Start with the answer
- The first paragraph answers the question or names the fix. No warm-up, no "In this article".
- Each H2 is a question the reader would ask, or a plain label ("Fix 1: add more deployments").
- End when the content ends. No summary that repeats the page, no "Hope this helps".

## Be specific
- Name the exact thing: the field, the menu path (Setup > Company > Enable Features), the API
  (record.submitFields), the error text in quotes, the setting value.
- Give one real example instead of three vague ones. A short code sample beats a paragraph
  about code.
- Say what to check first, second and third when there is an order.
- Use numbers only when a source gives them, and link the source.

## Keep sentences plain
- Most sentences under 25 words. One idea per sentence. Mix short and medium sentences.
- Use common words: "use" not "utilize", "help" not "facilitate", "start" not "embark",
  "many" not "a myriad of", "also" not "additionally".
- Active voice: "NetSuite rejects the request", not "the request is rejected by NetSuite".
- Use full stops, commas and colons. Avoid em dashes.
- No exclamation marks, no hype, no filler adjectives ("robust", "seamless", "cutting-edge",
  "comprehensive", "powerful").

## Patterns to avoid (they make text sound machine-written)
- Openers like "In today's fast-paced world", "When it comes to", "Whether you're a ... or a ...".
- "Not only ... but also ...", "It's important to note that", "It's worth noting".
- Lists of three adjectives or three benefits just for rhythm.
- Ending a section with a one-line moral ("The key is preparation.").
- Calling everything "crucial", "vital" or "key".
- Rhetorical questions that the next sentence answers.
- Bullet lists for things that read better as one or two sentences.

## Honesty
- Only state what a source you opened says, or clearly frame it as our advice. Do not write
  "In our experience" unless the owner supplied that experience; write "We suggest" or "A safe
  approach is" instead.
- Never invent anecdotes, client stories, numbers, quotes or results.
- If something is not confirmed, say so, or leave it out.

## Check before publishing
Run `node scripts/check-style.mjs <page file>`. Fix every FAIL. Look at each WARN and rewrite the
sentence if a plainer version exists. Run it again until there is no FAIL.
