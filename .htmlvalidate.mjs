// html-validate checks the built pages (dist/), so it works the same for
// any site generator. See https://html-validate.org/rules/ for each rule.
export default {
  extends: ['html-validate:recommended', 'html-validate:document'],
  rules: {
    // Opt-in rules: lowercase, kebab-case names and only known elements.
    'attr-pattern': 'error',
    'class-pattern': 'error',
    'id-pattern': 'error',
    'name-pattern': 'error',
    'no-unknown-elements': 'error',
    // Only files from other sites need an integrity hash.
    'require-sri': ['error', { target: 'crossorigin' }],
    // It wants U+2011 hyphens in phone numbers, which break copy and paste.
    'tel-non-breaking': 'off',
  },
};
