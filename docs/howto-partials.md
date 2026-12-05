# Shared nav and footer (partials)

The header, mobile menu, page-transition gates and footer are the same on every page. They live once in:

- `partials/nav.html`: skip-safe header, mobile menu, and the gates overlay
- `partials/footer.html`: the site footer

**To change them: edit the partial, then run**

```
node tools/stamp-partials.js
```

The script (Node, no dependencies) copies each partial into every `.html` page at the project root, between these markers:

```html
<!-- partial:nav -->    …    <!-- /partial:nav -->
<!-- partial:footer --> …    <!-- /partial:footer -->
```

A page without the markers is left alone (`404.html`, `styleguide.html` and `type-test.html` have none).

Per page, the script also:
- marks the link to the current page with `aria-current="page"` (nav, mobile menu and footer);
- rewrites homepage anchors on other pages: `#top` becomes `index.html`, and `#forts`/`#vision` become `index.html#forts`/`index.html#vision`, unless that page has the id itself (`leadership.html` keeps its own `#vision`);
- gives inner pages a solid header from the first paint (`data-nav-solid`), because they have no dark hero.

Pages stay plain static HTML. Nothing is injected at runtime, so they work from `file://` and on any host.

**Never edit the stamped copy inside a page:** the next run of the script overwrites it.

Adding a new page: copy an inner page (e.g. `about.html`), keep both marker pairs, then run the script. Add the page to the nav in `partials/nav.html` if it needs a link, and to `sitemap.xml`.
