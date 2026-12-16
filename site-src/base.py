import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public')
SITE='https://exportoutofindia.com'
REVIEWED='16 December 2026'
NAV=[('Start Exporting','start-exporting.html'),('Services','services.html'),('FTA Tracker','fta-tracker.html'),('Markets','markets.html'),('Resources','resources.html'),('About','about.html')]
LOGO='''<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#14161A"/><circle cx="26" cy="38" r="5" fill="#C9B88F"/><path d="M26 38 C30 18 44 14 54 16" fill="none" stroke="#C9B88F" stroke-width="3.5" stroke-linecap="round"/><path d="M47 9l8 7-9 5" fill="none" stroke="#C9B88F" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'''

def head(title,desc,fname,extra=''):
    url=SITE+('/' if fname=='index.html' else '/'+fname[:-5])
    full=title if fname=='index.html' else title+' | EOOI'
    return f'''<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{full}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Export Out of India">
<meta property="og:title" content="{full}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta name="theme-color" content="#14161A">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<script src="assets/gtag.js"></script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-2BWSJ50JSH"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,500;8..60,600;8..60,700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/style.css">
{extra}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
'''

def header(active):
    cur=' aria-current="page"'
    items=''.join('<li><a href="%s"%s>%s</a></li>'%(h,cur if h==active else '',n) for n,h in NAV)
    return f'''<header class="site"><div class="container nav">
<a class="brand" href="index.html" aria-label="EOOI, Export Out of India, home">{LOGO}<span class="w"><b>EOOI</b><i>Export Out of India</i></span></a>
<button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
<ul class="menu">{items}<li class="guest"><a class="signin" href="signin.html">Sign in</a></li><li class="acct"><a href="account.html">My account</a></li><li class="guest"><a class="btn btn-primary" href="signin.html#create">Get started</a></li></ul>
</div></header>
<main id="main">
'''

def footer():
    return '''</main>
<footer class="site"><div class="container">
<div class="fgrid">
<div class="fbrand"><b>EOOI</b><p>Export Out of India. Export advisory for D2C brands and small exporters.</p></div>
<div><h4>Advisory</h4><ul><li><a href="start-exporting.html">Start Exporting</a></li><li><a href="services.html">Services</a></li><li><a href="fta-tracker.html">FTA Tracker</a></li><li><a href="markets.html">Markets</a></li><li><a href="resources.html">Resources</a></li></ul></div>
<div><h4>Company</h4><ul><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li><li><a href="legal.html">Privacy and disclaimer</a></li></ul></div>
<div><h4>Official sources</h4><ul><li><a href="https://www.dgft.gov.in" rel="noopener" target="_blank">DGFT</a></li><li><a href="https://commerce.gov.in" rel="noopener" target="_blank">Department of Commerce</a></li><li><a href="https://www.indiantradeportal.in" rel="noopener" target="_blank">Indian Trade Portal</a></li></ul></div>
</div>
<div class="fbottom"><span>&copy; <span id="yr">2026</span> EOOI (Export Out of India). All rights reserved.</span><span>Information on this site is general guidance, not legal or tax advice.</span></div>
</div></footer>
<script src="assets/main.js" defer></script>
<script src="assets/auth.js" defer></script>
</body>
</html>
'''

def cta(title='Not sure where to start?',text='Create a free account to see our advisory plans, or send us your product and target markets and we will tell you what to do first.'):
    return f'''<section><div class="container"><div class="cta rv"><div><h2>{title}</h2><p>{text}</p></div><a class="btn btn-primary" href="contact.html">Book a diagnostic</a></div></div></section>'''

def write(fname,title,desc,body,extra='',ld=None,noindex=False):
    import json
    if noindex: extra+='<meta name="robots" content="noindex,nofollow">'
    if ld: extra+=''.join('<script type="application/ld+json">'+json.dumps(x,ensure_ascii=False)+'</script>' for x in ld)
    html=head(title,desc,fname,extra)+header(fname)+body+footer()
    with open(os.path.join(OUT,fname),'w',encoding='utf-8') as f: f.write(html)
    print('wrote',fname,len(html))

def hero_page(eyebrow,h1,p):
    return f'<div class="page-hero"><div class="container"><span class="eyebrow">{eyebrow}</span><h1>{h1}</h1><p>{p}</p></div></div>'

def faq_ld(items):
    return {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in items]}
def faq_html(items):
    return ''.join(f'<details><summary>{q}</summary><div><p>{a}</p></div></details>' for q,a in items)
def crumb(name,fname):
    return {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":SITE+"/"},{"@type":"ListItem","position":2,"name":name,"item":SITE+"/"+fname[:-5]}]}
