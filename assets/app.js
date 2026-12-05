const EN = {
  nav_work: 'Work', nav_more: 'Projects', nav_how: 'Process', nav_contact: 'Contact',
  eyebrow: 'Web developer · Tel Aviv', h1: 'I build websites that <em>load fast</em> and get found',
  lead: 'I rebuild outdated business websites and create new ones: fast on mobile, clear to search engines and AI, with analytics and lead forms. Every result is measured and shown in numbers.',
  cta1: 'See the work', cta2: 'Get in touch',
  f1: 'websites rebuilt, live versions open', f2: 'mobile speed, Lighthouse (Victoria)', f3: 'home page weight (Victoria)', f4: 'accessibility, best practices and SEO on new sites',
  work_h: 'Work', work_s: 'Five business websites. Old and new versions measured with the same tool (Lighthouse, mobile, slow 4G).',
  c1: 'A manufacturer site for retail chains and distributors, Russian and English. The home page weighed 19 MB and took almost 28 seconds on mobile.',
  c2: 'A fitness club: programs, schedule, trainers, club cards. The home page took 42 seconds and weighed 18 MB.',
  c3: 'Catalog, product pages, Russian and English. A site builder replaced with custom code: structured data, sitemap, llms.txt.',
  c4: 'A brand site for a caviar producer in graphite and gold, custom news covers, delivery map. No old version to compare, so only the result is shown.',
  c5: 'An accredited lab in Moscow: 21 pages, accreditation scope, a lead form that records traffic source. Rebuilt from an archived copy of the old site.',
  r_speed: 'mobile speed', r_lcp: 'main screen', r_w: 'weight', r_other: 'accessibility · practices · SEO', r_sp2: 'speed, mobile / desktop', r_other2: 'accessibility, practices, SEO', l_site: 'Site ↗',
  bm: 'Full before / after comparison with numbers ↗',
  more_h: 'Other projects',
  p1: 'A family archive as a phone app: tree, relationships, GEDCOM import, sign-in and data via Supabase.',
  p2: 'Analyzer for Hebrew bank statements: spending by category, monthly history, merchant labels.',
  p3: 'A barbershop website concept in Netanya: a series of variants in different styles for the owners to choose from.',
  how_h: 'How I work',
  s1h: 'Audit and numbers', s1: 'I measure the old site: speed, weight, accessibility, SEO. It becomes clear what is wrong.',
  s2h: 'Redesign and build', s2: 'Mobile first. Custom code instead of a site builder, light images, only the fonts that are needed.',
  s3h: 'Search and AI', s3: 'Structured data, sitemap, canonical, llms.txt, open rules for AI crawlers.',
  s4h: 'Leads and analytics', s4: 'Forms that record traffic source; Yandex Metrika goals are prepared and switched on with one variable.',
  s5h: 'Launch and comparison', s5: 'Deployment to your domain and a before/after report with the same measurements.',
  ct_h: 'Contact', ct_s: 'Tell me about a site you want faster or rebuilt, and I will take a look and tell you what can be improved.',
}
const nodes = [...document.querySelectorAll('[data-i]')]
const RU = Object.fromEntries(nodes.map((n) => [n.dataset.i, n.innerHTML]))
const btn = document.getElementById('lang')
const set = (l) => {
  const d = l === 'en' ? EN : RU
  nodes.forEach((n) => (n.innerHTML = d[n.dataset.i] ?? RU[n.dataset.i]))
  document.documentElement.lang = l
  btn.textContent = l === 'en' ? 'RU' : 'EN'
  try { localStorage.setItem('lang', l) } catch {}
}
btn.onclick = () => set(document.documentElement.lang === 'en' ? 'ru' : 'en')
let saved; try { saved = localStorage.getItem('lang') } catch {}
if (saved === 'en' || (!saved && !/^ru|^uk|^be/.test(navigator.language || ''))) set('en')
