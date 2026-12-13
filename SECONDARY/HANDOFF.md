# From A Fairy Tale: handoff

## Requirements

- One-page site for a princess and character party business in Orange County, CA.
- Visitors see services, packages with prices, photos, and send a booking inquiry.
- Professional and calm, never templated; keep the brand: pink, teal, plum, gold, script lettering.

## Facts

Every business fact (name, email, prices, packages, services, social links, form key) lives in
`src/data/site.json`. The page, the footer, the form's package list, and the structured data all read it.
Change a price there and every place updates.

Phone: (657) 373-2479, a Google Voice number (client, December 13, 2026), shown in Contact and given to
search engines as `telephone`. Not yet known, so left out: opening hours, how long the business has run.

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
- Live site is on Cloudflare Pages (see Moving to Cloudflare).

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
  form. Sections alternate starting from the pink hero (client, December 13,
  2026): About, Gallery, and Contact on white; Services and Packages on the blush tint. Two pinks side by side
  read as a smudge, not a break. The form panel is pink on the white Contact; the Storybook card is a deeper
  pink (`#f7c6d8` to `#fad8e5`) so it stands off the blush.
  Anchors match the links: `#about`, `#services`, `#gallery`, `#packages`, `#bookings` (the Contact
  section; the footer link reads "Bookings", and the Google Business Profile's Book link points here).
- Castle: a line-drawn castle behind the hero photo was tried and dropped for now (December 12, 2026). It is in
  commit `d9cb589` (`src/components/Castle.astro` and the `.scene` wrapper in `Hero.astro`) if wanted again.
- Header: frosted glass, 80% white with a 12px backdrop blur, as on the original site.
- Footer: Instagram and Facebook use the site's line icons; Yelp and Google use their real marks (Simple Icons,
  CC0) in `src/assets/icons/`, one color. Content sits evenly between the footer's top and bottom.
- Phones: the services share one card divided by hairlines, About reads heading then photo then story, and
  the packages are a swipeable row with the next card peeking in.
- The page background is the header's color (`--white`), so pulling past the top shows no seam.
- Headings and leads are `width: fit-content`, so selecting one highlights only the words.
- Section links leave no #anchor in the address (`clearHash` in `Base.astro`, from www.unibarandgrill.com),
  and scroll restoration is off (`history.scrollRestoration = 'manual'`), so a refresh starts at the top
  (client, December 13, 2026).
- The landing view always fits the window. The arched frame is sized from the height left after the header
  (desktop) or after the text (phones); on short phones the lede line is hidden. The photo is cut 20:21, nearly
  square, so the arch is as large as the height allows.
- Content stops widening at 75rem; the root size steps up at 1800px and 2300px wide so large displays scale.
- Tab title is the original "From A Fairy Tale | Character Party Entertainment" (client asked).
- No fake bold on Great Vibes: it is a single-weight font, and synthesized bold muddies the joins.
- Web3Forms stays: replacing it needs a backend that sends mail, which costs money on Cloudflare.

## Moving to Cloudflare

State on December 12, 2026. Done, in the account that also holds www.unibarandgrill.com:

- Zone `fromafairytale.com` (Free plan), pending until the nameservers change. Records: the iCloud mail set,
  DNS only (MX `mx01`/`mx02.mail.icloud.com` priority 0, TXT `apple-domain=rmGEHyA4ruTeEH78`, TXT
  `v=spf1 include:icloud.com ~all`, CNAME `sig1._domainkey` to
  `sig1.dkim.fromafairytale.com.at.icloudmailadmin.com`), plus proxied CNAMEs for `@` and `www` to
  `fromafairytale.pages.dev`. SSL mode Full, as on unibarandgrill.
- Pages project `fromafairytale`, Git-connected to this repo: build `npm run build`, output `dist`, Node from
  `.node-version`. `main` deploys production (https://fromafairytale.pages.dev); other branches deploy previews
  (`dev` at https://dev.fromafairytale.pages.dev). Custom domains `www.fromafairytale.com` and
  `fromafairytale.com` attached.
- Redirect rule (Single Redirect): host `fromafairytale.com` to `https://www.fromafairytale.com` plus the path,
  301, query kept. `www` is canonical (`url` in `site.json`).
- During the switch, GitHub Pages served a frozen branch of the old site so no visitor hit a dead page.
- The registry has no DS record, so changing nameservers cannot break DNSSEC.

Switched December 12, 2026, about 15:30: the owner changed the nameservers at Squarespace, the zone went
Active, and both custom domains verified (`www` took about 30 minutes; it was first attached while the zone
was pending). `www` serves the Astro site from Cloudflare; the bare domain 301s to it. Pages custom domains
added through the API do not create their DNS record (the dashboard does), so the proxied CNAMEs were made by
hand. DNSSEC is on in Cloudflare (key tag 2371, algorithm 13, digest type 2).

Finished the same evening: the owner added the DS record at Squarespace (Google DNS validates, `ad` flag),
GitHub Pages was turned off, and the temporary `github-pages` branch was deleted.

Search Console: domain property on the developer's Google account, verified by TXT
`google-site-verification=6R4u...` in the zone (keep it). Then the home page indexing request and `sitemap.xml` submitted from there.

## Email

- Mail is iCloud+ Custom Email Domain: MX, `apple-domain` TXT, and the `sig1._domainkey` DKIM CNAME, all DNS only.
- Locked down December 13, 2026: SPF `v=spf1 include:icloud.com -all`, and one DMARC record at `_dmarc`:
  `v=DMARC1; p=reject; adkim=s; aspf=s; rua=mailto:923a6faf9f684bbe8c6dd21afbb9ee2d@dmarc-reports.cloudflare.net`.
  Reports go to Cloudflare's DMARC Management (Email, DMARC Management in the dashboard).
  Tested the same day: mail from `hello@` to Gmail shows SPF, DKIM, and DMARC all PASS.
- Turning on DMARC Management adds its own `p=none` DMARC record. A domain must have exactly one DMARC
  record (two count as none), so that one was deleted. Check after any change in that screen.
- Any new service that sends mail as `@fromafairytale.com` (a newsletter, a booking tool) must be set up with
  its "authenticate your domain" steps first: its DKIM records, and its SPF include merged into the one SPF
  record. Otherwise receivers reject its mail.
- The contact form is unaffected: the visitor's browser posts to Web3Forms, which emails `hello@`.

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
