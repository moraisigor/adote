// TODO: need review
// lowercase letters and digits in words split by single hyphens: "abrigo-luz"
export const KEY_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

// app paths, so a key never shadows one if it becomes a public address
export const KEY_RESERVE = [
  'account',
  'admin',
  'administrator',
  'api',
  'app',
  'contact',
  'help',
  'new',
  'o',
  'organization',
  'pet',
  'post',
  'privacy',
  'review',
  'sign',
  'site',
  'terms',
  'user',
  'verify',
  'welcome',
  'www'
]
