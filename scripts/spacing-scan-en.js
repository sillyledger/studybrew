// Browser-side scan (run with: agent-browser eval "$(cat scripts/spacing-scan.js)").
// Renders each English page and looks at the boundary between neighbouring child
// nodes of text-bearing elements. This catches a translated sentence that is
// assembled from text + <span>/<strong>/<br> without a space, and ignores
// lowercase-uppercase pairs inside a single word such as "PayPal" or "WordNet".
(async () => {
  const sitemap = await (await fetch("/sitemap.xml")).text();
  const doc0 = new DOMParser().parseFromString(sitemap, "application/xml");
  const paths = [...doc0.querySelectorAll("loc")]
    .map((n) => new URL(n.textContent).pathname)
    .filter((p) => p === "/" || (!p.startsWith("/zh") && !p.startsWith("/nl"))).slice(0, 30);
  const bad = [
    ["lowerUpper", /[a-zà-ÿ]$/, /^[A-ZÀ-Ý]/],
    ["punctLetter", /[.,:?]$/, /^[A-Za-zÀ-ÿà-ÿ]/],
  ];
  const hits = [];
  for (const path of paths) {
    const html = await (await fetch(path)).text();
    const doc = new DOMParser().parseFromString(html, "text/html");
    for (const el of doc.querySelectorAll("body *")) {
      if (el.tagName === "SCRIPT" || el.tagName === "STYLE" || el.tagName === "NOSCRIPT" || el.tagName === "SVG") continue;
      const segments = [];
      for (const node of el.childNodes) {
        // A <br> is transparent: the text on either side is what a screen
        // reader or collapsed textContent sees.
        if (node.nodeType === 1 && ["BR", "IMG", "SVG"].includes(node.tagName)) continue;
        const raw = node.textContent || "";
        if (node.nodeType === 1) {
          // Keep an element child's trailing space: it belongs to the join.
          const text = raw.replace(/\s+/g, " ");
          if (text.trim()) segments.push(text);
        } else {
          // Keep leading and trailing whitespace: it is the join we are
          // checking. A trimmed copy would hide a space the browser sees.
          const text = raw.replace(/\s+/g, " ");
          if (text.trim()) segments.push(text);
          else if (/\s/.test(raw)) segments.push(" ");
        }
      }
      // The element itself must carry text; otherwise this is a structural
      // container whose child components are separate UI items.
      const directText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (!directText || segments.length < 2) continue;
      const full = segments.join("").slice(0, 140);
      for (let i = 1; i < segments.length; i++) {
        const left = segments[i - 1].slice(-1);
        const right = segments[i].charAt(0);
        if (!left || !right || left === " " || right === " ") continue;
        for (const [kind, reLeft, reRight] of bad) {
          if (reLeft.test(left) && reRight.test(right)) {
            hits.push({ path, kind, tag: el.tagName.toLowerCase(), text: full, boundary: `${left}${right}` });
          }
        }
      }
    }
  }
  const unique = [...new Map(hits.map((h) => [`${h.path}|${h.text}|${h.boundary}`, h])).values()];
  return JSON.stringify({ pages: paths.length, hits: unique.length, sample: unique });
})()
