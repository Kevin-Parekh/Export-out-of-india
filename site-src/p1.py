from base import *

ART='''<svg class="hero-art" viewBox="0 0 560 440" role="img" aria-label="Network of export routes from India to global markets">
<defs><radialGradient id="g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#E2BE7A" stop-opacity=".35"/><stop offset="1" stop-color="#E2BE7A" stop-opacity="0"/></radialGradient></defs>
<circle cx="330" cy="270" r="120" fill="url(#g)"/>
<path class="arc" d="M330 270 C300 150 200 110 110 120"/>
<path class="arc" d="M330 270 C320 170 290 110 250 84"/>
<path class="arc" d="M330 270 C360 190 400 130 470 110"/>
<path class="arc" d="M330 270 C250 330 160 320 90 250"/>
<path class="arc" d="M330 270 C390 330 430 350 490 340"/>
<path class="arc" d="M330 270 C350 300 360 340 380 390"/>
<path class="arc" d="M330 270 C290 250 200 230 150 200"/>
<g class="node"><circle cx="110" cy="120" r="5"/><circle cx="250" cy="84" r="5"/><circle cx="470" cy="110" r="5"/><circle cx="90" cy="250" r="5"/><circle cx="490" cy="340" r="5"/><circle cx="380" cy="390" r="5"/><circle cx="150" cy="200" r="5"/></g>
<circle class="origin" cx="330" cy="270" r="10"/><circle cx="330" cy="270" r="20" fill="none" stroke="#E2BE7A" stroke-opacity=".5"/>
<text x="318" y="304">INDIA</text><text x="84" y="108">USA</text><text x="236" y="70">UK</text><text x="452" y="96">EU</text><text x="52" y="272">CANADA</text><text x="476" y="364">AUSTRALIA</text><text x="364" y="414">NZ</text><text x="124" y="188">GULF</text>
</svg>'''

def index():
    body=f'''
<div class="hero"><div class="container">
<div>
<span class="eyebrow">Export advisory, India</span>
<h1>Take your business <em>beyond India</em>, without the guesswork.</h1>
<p class="lead">A premium advisory for small and growing enterprises. We handle registrations, destination compliance, sales channels and trade agreement advantages, so you can focus on the product.</p>
<div class="btn-row"><a class="btn btn-primary" href="contact.html">Book a diagnostic</a><a class="btn btn-ghost" href="fta-tracker.html">See the FTA tracker</a></div>
</div>
{ART}
</div></div>

<section><div class="container">
<div class="sec-head rv"><span class="eyebrow">The problem</span><h2>Most small exporters do not fail on product. They stall on process.</h2><p>Export is a chain of small, unforgiving steps. A single gap in registration, labelling, paperwork or origin proof can hold cargo, delay refunds or leave duty advantages unclaimed.</p></div>
<div class="grid g3">
<div class="card rv"><span class="num">01</span><h3>Compliance surprises</h3><p>Destination rules for labelling, registration and importer responsibility are learned too late, often at the border.</p></div>
<div class="card rv"><span class="num">02</span><h3>Paper trail gaps</h3><p>Shipping bills, bank realisation, refunds and tax treatment drift out of sync, and fixing them later costs far more.</p></div>
<div class="card rv"><span class="num">03</span><h3>Unclaimed agreement benefits</h3><p>India is signing trade agreements fast. Duty advantages only reach you if product classification and origin proof are right.</p></div>
</div></div></section>

<section class="alt"><div class="container">
<div class="sec-head rv"><span class="eyebrow">What we do</span><h2>Five disciplines, one accountable team.</h2><p>Engage us for a single discipline or run the full export function through us.</p></div>
<div class="grid g3">
<a class="card rv" href="services.html#foundation"><h3>Export Foundation</h3><p>IEC, RCMC, LUT, bank and forex setup, HS classification and export pricing.</p><span class="more">Learn more</span></a>
<a class="card rv" href="services.html#compliance"><h3>Market Entry Compliance</h3><p>Destination specific rules mapped and closed before your first shipment.</p><span class="more">Learn more</span></a>
<a class="card rv" href="services.html#channels"><h3>Channel Launch</h3><p>Marketplaces, your own store and direct buyers, launched with fulfilment sorted.</p><span class="more">Learn more</span></a>
<a class="card rv" href="services.html#operations"><h3>Export Operations</h3><p>Monthly shipment paperwork, realisation, refunds and reconciliation, handled.</p><span class="more">Learn more</span></a>
<a class="card rv" href="services.html#schemes"><h3>Schemes and Trade Finance</h3><p>Government export schemes, credit insurance and finance options, applied for correctly.</p><span class="more">Learn more</span></a>
<a class="card rv" href="fta-tracker.html"><h3>Trade Agreement Strategy</h3><p>Which agreements affect your product and how to claim the advantage.</p><span class="more">Open the tracker</span></a>
</div></div></section>

<section class="band-dark"><div class="container">
<div class="sec-head rv"><span class="eyebrow">Trade agreements</span><h2>India's trade map is being rewritten.</h2><p>Several agreements have taken effect this year, and more are close. Each changes pricing, market choice and paperwork for small exporters.</p></div>
<div class="grid g4">
<div class="dark-card rv"><span class="date">1 Jun 2026</span><h3>Oman CEPA</h3><p>In force. Gulf access on better terms.</p></div>
<div class="dark-card rv"><span class="date">15 Jul 2026</span><h3>UK CETA</h3><p>In force. India's first comprehensive deal with a G7 nation.</p></div>
<div class="dark-card rv"><span class="date">20 Oct 2026</span><h3>New Zealand FTA</h3><p>In force. Duty free access to every New Zealand tariff line.</p></div>
<div class="dark-card rv"><span class="date">16 Dec 2026</span><h3>EU FTA</h3><p>Concluded in January. Signing scheduled, entry into force expected after ratification.</p></div>
</div>
<div class="btn-row"><a class="btn btn-primary" href="fta-tracker.html">Explore all agreements and what they mean</a></div>
</div></section>

<section><div class="container"><div class="split">
<div class="rv"><span class="eyebrow">How we work</span><h2>Operator led, fixed scope, no surprises.</h2>
<p>Export Out of India is built by an exporting company. Conzapp Technologies LLP runs its own cross border brands through marketplaces and direct channels into the US, Canada, Australia, EU and UK. We advise the way we operate: documents first, risks named early, scope agreed in writing.</p>
<ul class="ticks"><li>Fixed scope engagements with defined deliverables</li><li>Compliance before channels, channels before scale</li><li>Honest about what needs a specialist, and we bring one in</li></ul>
<a class="btn btn-dark" href="about.html">About us</a></div>
<div class="steps" style="grid-template-columns:1fr 1fr">
<div class="step rv"><h4>Diagnose</h4><p>Product, markets, paperwork and risk reviewed against your goals.</p></div>
<div class="step rv"><h4>Design</h4><p>A sequenced plan with owners, costs and timelines.</p></div>
<div class="step rv"><h4>Deliver</h4><p>Registrations, compliance and channel launch executed with you.</p></div>
<div class="step rv"><h4>Sustain</h4><p>Ongoing operations, reconciliation and agreement tracking.</p></div>
</div></div></div></section>

<section class="alt"><div class="container">
<div class="sec-head rv"><span class="eyebrow">Who we serve</span><h2>Built for exporters who intend to last.</h2></div>
<div class="grid g4">
<div class="card rv"><h3>Manufacturers</h3><p>MSMEs moving from domestic sales or merchant exports to their own export business.</p></div>
<div class="card rv"><h3>D2C brands</h3><p>Brands taking a proven Indian product to global customers through marketplaces and web stores.</p></div>
<div class="card rv"><h3>Marketplace sellers</h3><p>Sellers on Amazon, Etsy, Walmart and Shopify who want clean compliance and operations.</p></div>
<div class="card rv"><h3>First time exporters</h3><p>Traders and producers who want the foundation built correctly from day one.</p></div>
</div></div></section>
{cta()}
'''
    org='''<script type="application/ld+json">{"@context":"https://schema.org","@type":"ProfessionalService","name":"Export Out of India","url":"https://exportoutofindia.com","description":"Premium export advisory for small and growing Indian enterprises.","parentOrganization":{"@type":"Organization","name":"Conzapp Technologies LLP"},"areaServed":"IN","address":{"@type":"PostalAddress","addressLocality":"Bhavnagar","addressRegion":"Gujarat","addressCountry":"IN"}}</script>'''
    write('index.html','Export Out of India | Premium export advisory for Indian small enterprises','Premium export advisory for small and growing Indian enterprises: registrations, destination compliance, marketplace launch, operations and trade agreement strategy.',body,org)

def services():
    def svc(id,t,lead,inc,best,out):
        li=''.join(f'<li>{x}</li>' for x in inc)
        return f'''<section id="{id}" style="padding:3.5rem 0"><div class="container"><div class="split"><div class="rv"><h2>{t}</h2><p style="color:var(--muted);font-size:1.1rem">{lead}</p><p><strong>Best for:</strong> {best}</p><p><strong>Outcome:</strong> {out}</p></div><div class="card rv"><h4>What is included</h4><ul class="ticks">{li}</ul></div></div></div></section>'''
    s=''
    s+=svc('foundation','Export Foundation','Everything required to legally and efficiently start exporting, set up once and set up right.',['Importer Exporter Code, RCMC and Udyam alignment','Authorised Dealer code and bank, forex and remittance set up','Letter of Undertaking and tax treatment of exports','HS code classification for your products','Export pricing, Incoterms and landed cost model','Invoicing and accounting set up for export documents'],'New exporters and businesses scaling beyond occasional shipments.','A compliant, audit ready export base and a costed price list.')
    s+=svc('compliance','Market Entry Compliance','Destination rules are the real barrier for most products. We map them market by market and close the gaps before cargo moves.',['Requirement map for your product and destination','Labelling, packaging and documentation review','Registrations, certifications and test needs scoped','Importer of record and responsible person arrangements','Specialist referrals where a regulated filing is needed','Trade agreement duty position and origin documentation'],'Products with regulatory exposure, such as food, cosmetics, chemicals, health and consumer products.','A written compliance file per market and a go or no go recommendation.')
    s+=svc('channels','Channel Launch','Choose the right route to the buyer and launch it properly.',['Channel selection: marketplaces, own store, distributors, B2B','Account set up and listing quality review','Fulfilment, courier and cross border shipping design','Payment collection and settlement set up','Pricing and margin check against fees and duty','Launch plan and first shipment support'],'D2C brands and sellers going live in new countries.','Live channels with fulfilment, payments and compliance aligned.')
    s+=svc('operations','Export Operations','The monthly discipline that keeps an export business clean: documents, realisation and reconciliation.',['Shipment paperwork and shipping bill tracking','Courier and freight document follow up','Bank realisation and export proceeds evidence','Refunds, tax and scheme claims reconciliation','Monthly exception report with actions','Quarterly review of costs, duty and agreement benefits'],'Businesses shipping regularly that want a dependable back office.','A reconciled export book and early warning on problems.')
    s+=svc('schemes','Schemes and Trade Finance','Government support and finance are easier to use when applied for correctly the first time.',['Eligibility review against current export schemes','Export Promotion Mission support applications','Export credit insurance and trade finance options','Interest support and collateral support guidance','Documentation and filing support','Compliance with scheme conditions over time'],'MSME exporters who want to lower the cost of capital and risk.','Schemes and finance in place, with conditions tracked.')
    body=hero_page('Services','Advisory built around the full export chain.','Choose a single discipline or let us run the export function. Every engagement has a written scope, named deliverables and a clear end point.')
    body+=s.replace('<section id="foundation"','<section id="foundation"',1)
    body+='''
<section class="alt"><div class="container">
<div class="sec-head rv"><span class="eyebrow">Engagement models</span><h2>Three ways to work with us.</h2><p>Fees are scoped to your product, markets and complexity. We quote after the diagnostic.</p></div>
<div class="table-wrap rv"><table><thead><tr><th>Model</th><th>Scope</th><th>Duration</th><th>Best for</th></tr></thead><tbody>
<tr><td><strong>Diagnostic</strong></td><td>Review of product, markets, paperwork and risks. Written roadmap.</td><td>Short, fixed</td><td>Deciding what to do first</td></tr>
<tr><td><strong>Launch programme</strong></td><td>Foundation, compliance and channel launch for chosen markets, to first shipment.</td><td>Project based</td><td>Starting exports or entering a new market</td></tr>
<tr><td><strong>Retainer</strong></td><td>Monthly export operations, reconciliation and advisory access.</td><td>Ongoing</td><td>Regular exporters</td></tr>
</tbody></table></div></div></section>

<section><div class="container"><div class="sec-head rv"><span class="eyebrow">Questions</span><h2>What to expect.</h2></div>
<div style="max-width:52em">
<details><summary>Do you guarantee customs or regulator clearance?</summary><div><p>No. Clearance decisions rest with authorities. We reduce risk by closing known gaps early and documenting everything, but we do not promise outcomes.</p></div></details>
<details><summary>Do you replace my CA or lawyer?</summary><div><p>No. We work alongside them. Tax, legal and regulatory filings that require a licensed professional are handled by yours or one we refer to you.</p></div></details>
<details><summary>Which products do you take on?</summary><div><p>Most physical products. For regulated categories we are explicit about what we can do ourselves and what needs a specialist. We decline engagements where we cannot add value.</p></div></details>
<details><summary>Can you find buyers for me?</summary><div><p>Our focus is readiness, compliance, channels and operations. We help you launch on channels where buyers already are. We do not sell on commission or promise lead volumes.</p></div></details>
<details><summary>How are fees set?</summary><div><p>Fixed fees per scope for diagnostics and launch programmes, monthly fees for retainers. Quoted in writing before work begins.</p></div></details>
</div></div></section>
'''
    body+=cta()
    write('services.html','Services','Export Foundation, Market Entry Compliance, Channel Launch, Export Operations and Schemes advisory for small Indian exporters.',body)


