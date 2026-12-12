# Shortcuts for checking and shipping the site. The host deploys whatever is
# on main; work happens on dev.

.PHONY: audit fix lines installed deploy on-dev

# audit runs every check: file length, Biome (format, lint, complexity), the
# build, html-validate on the built HTML, the tests, and Lighthouse on the
# built site (lighthouserc.json sets the scores it must reach). The git hook
# in .githooks/ runs it before each commit, and deploy runs it before
# pushing. It never edits files; fix applies Biome's safe fixes.
audit: installed lines
	node_modules/.bin/biome check
	npm run build --silent
	node_modules/.bin/html-validate dist
	npm test --silent
	node_modules/.bin/lhci collect
	node_modules/.bin/lhci assert

# Lighthouse needs Chrome. On Linux without Chrome that is Playwright's
# Chromium; elsewhere Lighthouse finds the installed Chrome.
CHROME_PATH ?= $(firstword $(wildcard $(HOME)/.cache/ms-playwright/chromium-*/chrome-linux*/chrome))
export CHROME_PATH

fix: installed
	node_modules/.bin/biome check --write

# installed stops with a clear message if npm install has not been run, so
# the checks never fall back to other versions of the tools than package.json's.
installed:
	@test -x node_modules/.bin/biome -a -x node_modules/.bin/html-validate -a -x node_modules/.bin/lhci || { echo "Run npm install first."; exit 1; }

# lines fails on any source file longer than MAX_LINES. Split such a file
# into smaller ones that each do one thing.
MAX_LINES = 300
SOURCES = '*.astro' '*.css' '*.html' '*.js' '*.mjs' '*.cjs' '*.ts' '*.jsx' '*.tsx' '*.vue' '*.svelte'
lines:
	@git ls-files --cached --others --exclude-standard -- $(SOURCES) | xargs -r wc -l | \
		awk -v max=$(MAX_LINES) '$$2 != "total" && $$1 > max { print $$2 ": " $$1 " lines, over " max; bad = 1 } END { exit bad }'

# deploy ships dev to the live site. It first merges in main, which may hold
# content edited on github.com, audits the result, then moves main up to dev
# and pushes both. Only commits ship.
deploy: on-dev
	git fetch origin
	git merge --no-edit origin/main
	$(MAKE) audit
	git fetch . dev:main
	git push origin main dev

on-dev:
	@test "$$(git branch --show-current)" = dev || { echo "Switch to dev first: git checkout dev"; exit 1; }
