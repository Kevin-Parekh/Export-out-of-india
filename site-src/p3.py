from base import *

def resources():
    items=[('Business registered and Udyam registration in place','Entity, PAN, GST, bank account'),
    ('Importer Exporter Code obtained','Issued by DGFT, linked to your bank'),
    ('RCMC from the relevant Export Promotion Council','Needed for many scheme benefits'),
    ('Authorised Dealer code registered with customs','Through your bank, for your port or courier route'),
    ('Letter of Undertaking filed','To export without paying integrated tax, where applicable'),
    ('HS code confirmed for every product','Drives duty, rules and scheme eligibility'),
    ('Destination requirements mapped','Labelling, registrations, certifications, importer duties'),
    ('Export price and landed cost modelled','Including duty, freight, fees, returns and forex'),
    ('Payment and forex route set up','How and where you will receive export proceeds'),
    ('Shipping route and courier or forwarder chosen','Including customs brokerage and insurance'),
    ('Certificate of origin process understood','Needed to claim trade agreement duty benefits'),
    ('Document and reconciliation routine defined','Shipping bills, realisation certificates, refunds')]
    ck=''.join(f'<label class="check"><input type="checkbox" id="c{i}"><span><strong>{t}</strong><small>{s}</small></span></label>' for i,(t,s) in enumerate(items))
    gl=[('IEC','Importer Exporter Code issued by DGFT. Required to export.'),('RCMC','Registration cum Membership Certificate from an Export Promotion Council or commodity board.'),('AD Code','Authorised Dealer code registered by your bank with customs for the port or route.'),('LUT','Letter of Undertaking that lets eligible exporters ship without paying integrated tax.'),('Shipping bill','Customs document filed for export cargo. Courier exports use a Courier Shipping Bill.'),('eBRC','Electronic Bank Realisation Certificate. Proof that export proceeds were received.'),('RoDTEP','Scheme that refunds embedded duties and taxes on exported products. Check current validity before relying on it.'),('Duty drawback','Refund of customs duties paid on inputs used in exported goods.'),('Certificate of origin','Document proving where goods were made. Used to claim preferential duty under trade agreements.'),('HS code','International product classification used for tariffs and rules.'),('Incoterms','Standard terms that allocate cost, risk and responsibility between seller and buyer.'),('Importer of record','The party legally responsible for the shipment in the destination country.')]
    g=''.join(f'<details><summary>{a}</summary><div><p>{b}</p></div></details>' for a,b in gl)
    jr=[('Decide product and market','Pick one product and one or two markets. Check duty and compliance load before committing.'),('Register','IEC, bank, Udyam, RCMC and customs identifiers.'),('Classify and price','HS code, Incoterms, landed cost and margin.'),('Comply','Labelling, certifications, importer arrangements, product registrations.'),('Choose a channel','Marketplace, own store, distributor or direct buyer.'),('Set up logistics and payments','Courier or forwarder, insurance, payment route.'),('Ship a pilot','A small first shipment to learn the process.'),('Document and reconcile','Shipping bills, realisation, refunds, tax.'),('Claim benefits','Schemes, trade agreement duty, finance.'),('Scale','Add markets and channels using what the pilot taught you.')]
    j=''.join(f'<details><summary>{i+1}. {a}</summary><div><p>{b}</p></div></details>' for i,(a,b) in enumerate(jr))
    body=hero_page('Resources','Practical tools for first time and growing exporters.','A readiness checklist, the export journey, a plain language glossary and official sources.')
    body+=f'''
<section><div class="container"><div class="split">
<div class="rv"><span class="eyebrow">Readiness checklist</span><h2>How ready are you to export?</h2><p style="color:var(--muted)">Tick what is done. Your progress is saved in this browser only.</p>
<div class="bar"><i id="bar"></i></div><p id="barTxt" style="font-weight:600;color:var(--ink)">0 of 12 complete</p>
<div id="checklist">{ck}</div>
<a class="btn btn-dark" href="contact.html">Get the gaps closed</a></div>
<div class="rv"><span class="eyebrow">The export journey</span><h2>Ten steps, in order.</h2>{j}</div>
</div></div></section>

<section class="alt"><div class="container"><div class="sec-head rv"><span class="eyebrow">Glossary</span><h2>Export terms, in plain language.</h2></div><div style="max-width:52em" class="rv">{g}</div></div></section>

<section><div class="container"><div class="sec-head rv"><span class="eyebrow">Official sources</span><h2>Where the rules actually live.</h2></div>
<div class="grid g3">
<a class="card rv" href="https://www.dgft.gov.in" target="_blank" rel="noopener"><h3>DGFT</h3><p>Importer Exporter Code, trade notices, policy and export schemes.</p><span class="more">dgft.gov.in</span></a>
<a class="card rv" href="https://commerce.gov.in" target="_blank" rel="noopener"><h3>Department of Commerce</h3><p>Trade agreements, tariffs and policy announcements.</p><span class="more">commerce.gov.in</span></a>
<a class="card rv" href="https://www.indiantradeportal.in" target="_blank" rel="noopener"><h3>Indian Trade Portal</h3><p>Country requirements and tariff information for exporters.</p><span class="more">indiantradeportal.in</span></a>
</div></div></section>
'''
    body+=cta()
    write('resources.html','Resources','Export readiness checklist, the ten step export journey, a plain language glossary and official sources for Indian exporters.',body)

def about():
    body=hero_page('About','An export advisory built by an exporting company.','Export Out of India is a Conzapp Technologies LLP initiative. We advise small and growing Indian enterprises the way we run our own cross border business.')
    body+='''
<section><div class="container"><div class="split">
<div class="rv"><span class="eyebrow">Our story</span><h2>We learned export by doing it.</h2>
<p>Conzapp Technologies LLP operates from Bhavnagar, Gujarat, and runs its own export brand across marketplaces and direct channels into the United States, Canada, Australia, the European Union and the United Kingdom. It also runs a domestic consumer brand, a conference technology business and a training academy.</p>
<p>Running our own exports taught us where small exporters actually lose time and money: not in making the product, but in registrations, destination rules, paperwork and reconciliation. Export Out of India exists to make those things routine.</p></div>
<div class="quote rv">We do not sell export as an opportunity. We sell it as an operation, done properly.</div>
</div></div></section>

<section class="alt"><div class="container">
<div class="sec-head rv"><span class="eyebrow">Principles</span><h2>How we work.</h2></div>
<div class="grid g4">
<div class="card rv"><h3>Operator led</h3><p>Advice comes from people who ship, file and reconcile themselves.</p></div>
<div class="card rv"><h3>Compliance first</h3><p>We close regulatory gaps before spending on channels or marketing.</p></div>
<div class="card rv"><h3>Fixed scope</h3><p>Defined deliverables, written scope and agreed fees.</p></div>
<div class="card rv"><h3>Honest limits</h3><p>We say what we can do, what needs a specialist, and when not to proceed.</p></div>
</div></div></section>

<section><div class="container">
<div class="sec-head rv"><span class="eyebrow">Difference</span><h2>Why a premium advisory.</h2><p>Export errors are expensive, and cheap advice usually stops at paperwork. We stay accountable through the whole chain.</p></div>
<div class="table-wrap rv"><table><thead><tr><th></th><th>Typical consultant</th><th>Export Out of India</th></tr></thead><tbody>
<tr><td><strong>Scope</strong></td><td>Registrations and documents</td><td>Registration, compliance, channel and operations</td></tr>
<tr><td><strong>Experience</strong></td><td>Advisory only</td><td>Operator with live exports</td></tr>
<tr><td><strong>Trade agreements</strong></td><td>Mentioned</td><td>Applied to your HS code and origin</td></tr>
<tr><td><strong>Accountability</strong></td><td>Hours billed</td><td>Defined deliverables</td></tr>
<tr><td><strong>After launch</strong></td><td>Handover</td><td>Operations and reconciliation available</td></tr>
</tbody></table></div></div></section>

<section class="alt"><div class="container"><div class="split">
<div class="rv"><span class="eyebrow">Who we work best with</span><h2>A good fit.</h2>
<ul class="ticks"><li>You have a real product and a commitment to exporting</li><li>You value correct set up over the cheapest set up</li><li>You want a long term export function, not a one off shipment</li></ul></div>
<div class="rv"><span class="eyebrow">Probably not a fit</span><h2>Not for everyone.</h2>
<ul class="ticks"><li>You want guaranteed buyers or order volumes</li><li>You are looking for the lowest fee</li><li>You want shortcuts around regulation</li></ul></div>
</div></div></section>
'''
    body+=cta('Let us look at your export plan.')
    write('about.html','About','Export Out of India is a Conzapp Technologies LLP initiative: premium export advisory by an operator that runs its own cross border exports.',body)

def contact():
    mk=['United States','United Kingdom','European Union','Canada','Australia','UAE and Gulf','New Zealand','Other']
    mo=''.join(f'<label><input type="checkbox" name="market" value="{m}"> {m}</label>' for m in mk)
    body=hero_page('Contact','Talk to us.','Tell us about your product and where you want to sell. We will reply with the right next step.')
    body+=f'''
<section><div class="container"><div class="split">
<form class="form rv" id="enquiry" novalidate><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="row"><div><label for="name">Your name</label><input id="name" name="name" required autocomplete="name"></div><div><label for="company">Company</label><input id="company" name="company" autocomplete="organization"></div></div>
<div class="row"><div><label for="email">Email</label><input id="email" name="email" type="email" required autocomplete="email"></div><div><label for="phone">Phone</label><input id="phone" name="phone" type="tel" autocomplete="tel"></div></div>
<div><label for="product">What do you make or sell?</label><input id="product" name="product" placeholder="Product category"></div>
<div><label>Target markets</label><div class="opts">{mo}</div></div>
<div><label for="stage">Where are you today?</label><select id="stage" name="stage"><option>Not exporting yet</option><option>Registered, no shipments</option><option>Shipping occasionally</option><option>Exporting regularly, want to scale</option></select></div>
<div><label for="message">Anything else we should know?</label><textarea id="message" name="message" rows="5"></textarea></div>
<button class="btn btn-primary" type="submit" style="justify-self:start">Send enquiry</button>
<p id="sent" hidden class="msg" role="status">Thank you.</p>
<small>We use your details only to respond to your enquiry.</small>
</form>
<div class="rv"><div class="card"><h3>What happens next</h3>
<ol style="padding-left:1.2rem;color:var(--muted);margin:0"><li style="margin-bottom:.7rem">We review your enquiry and reply to confirm fit.</li><li style="margin-bottom:.7rem">A short call to understand product, markets and goals.</li><li>We recommend the Basics session or the Full Service retainer. Pricing is shown after you sign in.</li></ol></div>
<div class="card" style="margin-top:1.2rem"><h3>Reach us</h3><p>Email: hello@exportoutofindia.com</p><p>EOOI, Export Out of India<br>India</p></div></div>
</div></div></section>
'''
    write('contact.html','Contact','Contact Export Out of India, the export advisory for D2C brands and small exporters. Tell us your product and target markets.',body)

def legal():
    body=hero_page('Legal','Privacy and disclaimer.','Short and plain.')
    body+=f'''
<section><div class="container prose">
<h2>Who we are</h2><p>EOOI (Export Out of India) is operated by CZTL, India.</p>
<h2>Who we are not</h2><p>EOOI is not a CA firm. We have a network of the right teams who can help and guide you where specialist work is needed.</p>
<h2>General information only</h2><p>Content on this website, including trade agreement summaries, market briefings and checklists, is general information. It is not legal, tax, customs or regulatory advice. Trade agreements, tariffs and regulations change often. Information was last reviewed on {REVIEWED}. Verify current rules with official sources and qualified professionals before acting.</p>
<h2>No guarantee of outcomes</h2><p>We do not guarantee customs clearance, regulatory approval, duty treatment, scheme eligibility, buyer orders or sales volumes.</p>
<h2>Privacy</h2><p>This website does not use advertising cookies or trackers. The checklist on the Resources page stores your ticks in your own browser storage and does not send them to us. When you contact us we use the details you provide only to respond to your enquiry and to deliver services you request. We do not sell personal data. To ask us to delete your details, write to hello@exportoutofindia.com.</p>
<h2>Third party links and fonts</h2><p>Pages load fonts from Google Fonts and link to official government websites. Those services have their own privacy practices.</p>
<h2>Intellectual property</h2><p>Site content is owned by CZTL unless stated otherwise. Names of government bodies and agreements belong to their owners.</p>
</div></section>
'''
    write('legal.html','Privacy and disclaimer','Privacy notice and disclaimer for EOOI, Export Out of India, operated by CZTL.',body)

def notfound():
    body='<section><div class="container" style="text-align:center;padding:5rem 0"><span class="eyebrow">404</span><h1>That page is not on the route.</h1><p style="color:var(--muted)">The page you are looking for has moved or does not exist.</p><div class="btn-row" style="justify-content:center"><a class="btn btn-primary" href="index.html">Go to home</a><a class="btn btn-dark" href="contact.html">Contact us</a></div></div></section>'
    write('404.html','Page not found','Page not found.',body)

resources();legal();notfound()

