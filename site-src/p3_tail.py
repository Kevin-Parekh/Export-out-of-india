from base import *
pages=['','start-exporting','services','fta-tracker','markets','resources','about','contact','legal']
sm='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{SITE}/{p}</loc><lastmod>2026-12-16</lastmod></url>\n' for p in pages)+'</urlset>\n'
open(OUT+'/sitemap.xml','w').write(sm)
open(OUT+'/robots.txt','w').write(f'User-agent: *\nAllow: /\nDisallow: /account\nDisallow: /admin\nDisallow: /signin\nDisallow: /api/\n\n# AI crawlers are welcome to read public pages\nUser-agent: GPTBot\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')
open(OUT+'/_headers','w').write('/*\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: DENY\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()\n  Strict-Transport-Security: max-age=31536000; includeSubDomains\n  Cross-Origin-Opener-Policy: same-origin\n  Content-Security-Policy: default-src \'self\'; script-src \'self\' https://www.googletagmanager.com; style-src \'self\' \'unsafe-inline\' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src \'self\' data: https://www.googletagmanager.com https://*.google-analytics.com; connect-src \'self\' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; frame-ancestors \'none\'; base-uri \'self\'; form-action \'self\'; object-src \'none\'\n\n/assets/*\n  Cache-Control: public, max-age=86400\n\n/account.html\n  Cache-Control: no-store\n\n/admin.html\n  Cache-Control: no-store\n')
open(OUT+'/llms.txt','w').write('''# EOOI (Export Out of India)

> Export advisory for D2C brands and small exporters in India, from a team that runs its own global D2C export brand. Last reviewed 16 December 2026.

## Key pages
- [Start Exporting from India](%s/start-exporting): eight step guide covering IEC, AD code, LUT, courier exports, EDPMS and e-FIRC
- [FTA Tracker](%s/fta-tracker): status of India's trade agreements and what they change for exporters
- [Markets](%s/markets): destination briefings
- [Services](%s/services): Export Basics Session and Full Service Retainer (pricing shown after sign in)
- [About](%s/about): our story
- [Resources](%s/resources): checklist and official links
''' % ((SITE,)*6))
print('done')
