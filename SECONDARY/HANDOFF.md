# From A Fairy Tale: handoff

## Requirements

- One-page site for a princess and character party business in Orange County, CA.
- Visitors see services, packages with prices, photos, and send a booking inquiry.
- Professional and calm, never templated; keep the brand: pink, teal, plum, gold, script lettering.

## Facts

Every business fact (name, email, prices, packages, services, social links, form key) lives in
`src/data/site.json`. The page, the footer, the form's package list, and the structured data all read it.
Change a price there and every place updates.

Not yet known, so left out: phone number (deliberately unpublished), opening hours, how long the business has run.

Location is Laguna Beach (client confirmed). The Google Business Profile link is its knowledge graph search URL
(`kgmid=/g/11zdhm5pbc`); swap in `https://maps.google.com/?cid=<cid>` once the `cid` is known.

## Architecture

- Astro, static output, no client framework. Small scripts: `src/scripts/booking-form.js`, plus short ones in
  `Header.astro` (close menu on link), `Hero.astro` (pause stars off screen, pointer sparkles), `Footer.astro`.
- `src/lib/`: `local-date.js` (today in the business time zone), `stars.js` (seeded star field),
  `structured-data.js` (JSON-LD graph). Tests in `test/`, run with `npm test`.
- Photos: originals in `src/assets/photos/`, cropped and resized to WebP at build by Astro and `sharp`.
- Fonts: self-hosted WOFF2 in `src/assets/fonts/` (Great Vibes, Cormorant Garamond, Montserrat), SIL OFL. Great
  Vibes is edited; see Gotchas.
- `public/sw.js`: pages network first, assets stale-while-revalidate; registered only in production.
- Mobile menu is a native `popover`: works without JavaScript, closes on Escape, returns focus.
- Inquiry form posts to Web3Forms, which emails `hello@`. Free booking tools were reviewed (December 2026):
  Google Calendar appointment schedules, Cal.com, Square Appointments. None is wired in yet. Without JavaScript it still posts; Web3Forms shows
  its own confirmation page.

## Commands

- `npm install` once (also turns on the pre-commit hook).
- `npm run dev`: dev server on port 3000, all interfaces. `npx astro dev stop` stops it.
- `make audit`: every check. `make fix`: Biome's safe fixes. `make deploy`: ship `dev` to `main`.

## State (December 12, 2026)

- Rebuilt in Astro on branch `dev`, not yet committed. `make audit` passes (Lighthouse budget, 9 tests,
  html-validate clean).
- The hero fits the window, measured in WebKit and Chromium at 16 sizes from 320 by 600 to 2560 by 1340.
- Keyboard walk: 37 stops on desktop, 33 on phone, every one with a visible ring.
- Live site is still the old single `index.html` on GitHub Pages.

## Settled decisions

- Design: the first rebuild ("the professional version"): plum and gold, sentence case, serif package names,
  arched hero photo. The client tried blends with the original site and chose this version, then refined it
  (December 12, 2026): a baby-pink hero with short, centered serif text and a bolder title (a text stroke,
  since Great Vibes has one weight), a larger 20:21 arch; sections alternating white and the gallery's blush
  (`.section-tint`); rose small titles, no teal outside the Royal Ball card; serif nav links with a hairline
  that draws out from the middle on hover; one line icon set (`Icon.astro`) for services, contact details,
  and footer social links; white service cards with a plum line that grows from the middle on hover (as on
  the original site); a plum footer in the same serif; playful fairy-tale form placeholders.
- Balance rule (client, December 12, 2026): elements that sit side by side form one group, and the group is
  centered on the page, with equal space left and right of the visible content. No unevenness for its own sake.
  Hero and About use `auto` or capped columns with `justify-content: center` for this.
- Section order (December 12, 2026), mirrored in the header and footer links: Hero, About (who we are),
  Services (what we bring), Gallery (see it), Packages (choose), Contact (book). Pricing sits right before the
  form. About, Gallery, and Contact are on the blush tint; Services and Packages on white.
- Hero: behind the photo, `Castle.astro` draws a fairy-tale castle in thin plum lines at low opacity, with the
  arch as its gate. One system: every tower stands on the ground or rises from behind the arch, has a parapet
  band and a cone roof 1.2 times as tall as wide, and flies a pennant, all in one wind; the ground line fades
  at both ends. The photo keeps its full size, level with the text; the spires may rise behind the frosted
  header and hide on phones. Earlier versions (heart windows, then mismatched turrets) read as unprofessional.
- Header: frosted glass, 80% white with a 12px backdrop blur, as on the original site.
- Footer: Instagram and Facebook use the site's line icons; Yelp and Google use their real marks (Simple Icons,
  CC0) in `src/assets/icons/`, one color. Content sits evenly between the footer's top and bottom.
- Phones: the services share one card divided by hairlines, About reads heading then photo then story, and
  the packages are a swipeable row with the next card peeking in.
- The page background is the header's color (`--white`), so pulling past the top shows no seam.
- Headings and leads are `width: fit-content`, so selecting one highlights only the words.
- Section links leave no #anchor in the address (`clearHash` in `Base.astro`, from www.unibarandgrill.com),
  so a refresh stays put instead of jumping back to a section.
- The landing view always fits the window. The arched frame is sized from the height left after the header
  (desktop) or after the text (phones); on short phones the lede line is hidden. The photo is cut 20:21, nearly
  square, so the arch is as large as the height allows.
- Content stops widening at 75rem; the root size steps up at 1800px and 2300px wide so large displays scale.
- Tab title is the original "From A Fairy Tale | Character Party Entertainment" (client asked).
- No fake bold on Great Vibes: it is a single-weight font, and synthesized bold muddies the joins.
- Web3Forms stays: replacing it needs a backend that sends mail, which costs money on Cloudflare.

## Moving to Cloudflare

Do these in order. The live site and email keep working throughout.

1. Cloudflare dashboard, Add a site, `fromafairytale.com`, Free plan. Cloudflare copies the current DNS.
   Check these four mail records came across exactly, each set to DNS only (grey cloud):
   - MX `@` to `mx01.mail.icloud.com` and `mx02.mail.icloud.com`
   - TXT `@` `v=spf1 include:icloud.com ~all`
   - TXT `@` `apple-domain=rmGEHyA4ruTeEH78`
   - CNAME `sig1._domainkey` to `sig1.dkim.fromafairytale.com.at.icloudmailadmin.com`
2. Workers and Pages, Create, Pages, Connect to Git, this repo. Production branch `main`, build command
   `npm run build`, output folder `dist`. The build reads the Node version from `.node-version`.
   Pushes to `dev` become `noindex` previews.
3. In the Pages project, Custom domains: add `www.fromafairytale.com`. This replaces the GitHub Pages
   `www` CNAME and the four `185.199.x.153` A records, which can then be deleted.
4. Rules, Redirect Rules, Single Redirect: `fromafairytale.com/*` to `https://www.fromafairytale.com/${1}`,
   301. The bare domain needs a proxied record for the rule to catch it (for example AAAA `@` `100::`).
5. At the registrar (Squarespace, which took over Google Domains), replace the four `googledomains.com`
   nameservers with Cloudflare's two. Then turn on DNSSEC in Cloudflare and add its DS record at the registrar.
6. Once `www.fromafairytale.com` is served by Cloudflare: GitHub repo Settings, Pages, turn it off. Only then
   merge `dev` into the live branch (`make deploy`). If GitHub Pages were still on, it would serve the repo
   root, which no longer has an `index.html`.
7. Search Console: add the domain property, verify with the TXT record it gives, request indexing.

## Email

- Moving hosting does not touch email. Mail is iCloud+ Custom Email Domain, set by the records in step 1.
- The one risk is step 5: if those records are missing when the nameservers change, `hello@` stops working.
- The contact form is unaffected: the visitor's browser posts to Web3Forms, which emails `hello@`.
- Recommended once DKIM shows as verified in iCloud: add TXT `_dmarc` `v=DMARC1; p=reject; adkim=s; aspf=s`,
  and change SPF's `~all` to `-all`, so nobody can send mail as the domain.

## Gotchas

- Great Vibes edit: r, z, and z_z began exactly where the previous letter's exit stroke ends, so the shapes
  only touched and anti-aliasing left a seam (r also had a curl that poked out). One point per glyph moved to
  (55, 162), on curve, so the entry overlaps the previous stroke: r point 55, z point 68, z_z point 135, each
  right after the on-curve point (71, 184). Done with fontTools; the OFL allows it (no Reserved Font Name).
  Re-apply if the font is ever replaced.
- Sharp crop positions take keywords (`top`, `center`), not percentages; a percentage fails the build.
- Astro trims a line break before a link; write `{' '}` where a space must stay.
- In a component's `<style>`, a bare element selector such as `p` also hits shared classes inside it, such as
  `.section-lead`, and wins on specificity. Scope with a class. (This bit twice.)
- `npm audit` lists moderate issues in `svgo` under `astro`; build time only, and the suggested fix is a
  downgrade to Astro 5.
- `SECONDARY/signature.html` is an email signature: it must keep inline styles, so Biome skips it. Its Instagram
  handle is `@fromafairytaleofficial`, same as the site.
