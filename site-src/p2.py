from base import *

def fta_card(status,badge,bcls,name,rows,impact,watch):
    dl=''.join(f'<dt>{k}</dt><dd>{v}</dd>' for k,v in rows)
    return f'''<article class="fta rv" data-status="{status}"><header><h3>{name}</h3><span class="badge {bcls}">{badge}</span></header><dl>{dl}</dl><div class="impact"><b>What it means for small exporters</b><p>{impact}</p></div><div class="impact"><b>Watch</b><p>{watch}</p></div></article>'''

def fta():
    cards=''
    cards+=fta_card('force','In force','b-ok','India and United Kingdom: CETA',[('Signed','24 July 2025'),('In force','15 July 2026'),('Type','Comprehensive Economic and Trade Agreement')],'India\'s first comprehensive trade deal with a G7 nation. Preferential duty access and smoother market entry for Indian goods. Strong case for UK as a first or second market for consumer products.','Duty cuts are product specific. Check the tariff line for your HS code, keep origin proof ready, and note that UK product conformity rules apply independently of tariff.')
    cards+=fta_card('force','In force','b-ok','India and New Zealand: FTA',[('Signed','27 April 2026'),('In force','20 October 2026'),('Access','India gets duty free access to 100% of New Zealand tariff lines')],'Zero duty access to a small, high income market with strong appetite for quality products. Useful as a low volume test market with low tariff friction.','Biosecurity and product standards remain strict, especially for food, wood and plant products. Market size is modest.')
    cards+=fta_card('force','In force','b-ok','India and Oman: CEPA',[('Signed','18 December 2025'),('In force','1 June 2026'),('Type','Comprehensive Economic Partnership Agreement')],'Improved terms into the Gulf and a second foothold alongside the UAE agreement. Relevant for food, textiles, engineered goods and consumer products.','Gulf conformity, halal and Arabic labelling requirements can matter more than duty for many products.')
    cards+=fta_card('force','In force','b-ok','India and EFTA: TEPA',[('Partners','Switzerland, Norway, Iceland, Liechtenstein'),('Signed','10 March 2024'),('In force','1 October 2025')],'Preferential access to four high income European markets outside the EU. Worth examining for premium and specialty products.','Rules of origin and Swiss and Norwegian technical standards need early attention.')
    cards+=fta_card('sign','Signing due','b-sign','India and European Union: FTA',[('Concluded','27 January 2026, after almost 20 years of talks'),('Signing','Scheduled for 16 December 2026, reported to be in Brussels'),('Entry into force','Expected in early 2027, after ratification')],'The largest prize for Indian exporters: a market of roughly 450 million consumers with a lower tariff path for many goods. Prepare now so that you are ready on day one.','Not in force yet. Do not price on zero duty. EU conformity rules, importer responsibilities and carbon related rules such as CBAM still apply and need checking for your product.')
    cards+=fta_card('interim','Interim, not an FTA','b-int','India and United States: interim trade agreement',[('Framework','6 February 2026 joint statement'),('Tariff','18% on most Indian goods, down from 50%'),('Status','Interim agreement reported substantially concluded on 15 December 2026')],'Restores competitiveness for labour intensive exports such as textiles and apparel, leather and footwear, plastics and rubber, organic chemicals, home decor and artisanal products, all at the 18% rate under the framework.','This is a tariff arrangement, not a full FTA. The legal and tariff position has been moving, including after a US Supreme Court tariff ruling. Quote with a tariff clause and confirm the live rate with your importer of record.')
    cards+=fta_card('neg','Negotiating','b-neg','India and Canada: CEPA',[('Status','Talks reported in final stages in November 2026'),('In force','No')],'Potentially a meaningful new route for consumer goods, food and services. Early preparation on Health Canada and labelling rules pays off whatever the timing.','Timing is uncertain. Treat as standard duty until an agreement is signed and in force.')
    cards+=fta_card('force','In force','b-ok','Earlier agreements',[('Includes','UAE CEPA, Australia ECTA, Japan CEPA, South Korea CEPA, ASEAN trade in goods, Mauritius CECPA'),('Status','In force')],'Many exporters overlook these. A correct certificate of origin can lower duty for shipments to the UAE, Australia, Japan, Korea and ASEAN members today.','Each agreement has its own product schedule and origin rules. Check the specific tariff line.')
    body=hero_page('FTA Tracker','India is signing trade agreements at pace. Here is what each one means for you.',f'Status as of {REVIEWED}. Written for small exporters who need to know what changes in pricing, market choice and paperwork.')
    body+=f'''
<section><div class="container">
<div class="notice rv"><b>Note.</b> Trade agreements move quickly. Dates and status below were reviewed on {REVIEWED}. Confirm current status and your product's tariff treatment with official notices before you price or ship. Always check the tariff schedule for your own HS code.</div>
</div></section>

<section style="padding-top:1rem"><div class="container">
<div class="sec-head rv"><h2>Agreement by agreement</h2></div>
<div class="chips" role="group" aria-label="Filter agreements">
<button class="chip" data-filter="all" aria-pressed="true">All</button>
<button class="chip" data-filter="force" aria-pressed="false">In force</button>
<button class="chip" data-filter="sign" aria-pressed="false">Signing due</button>
<button class="chip" data-filter="interim" aria-pressed="false">Interim</button>
<button class="chip" data-filter="neg" aria-pressed="false">Negotiating</button>
</div>
<div class="grid g2">{cards}</div>
</div></section>

<section class="alt"><div class="container">
<div class="sec-head rv"><span class="eyebrow">Impact</span><h2>What these agreements change for a small exporter.</h2></div>
<div class="grid g3">
<div class="card rv"><h3>Pricing power</h3><p>Lower duty in the destination lets you cut price, hold price and widen margin, or both. The gain depends on your HS code, not your industry.</p></div>
<div class="card rv"><h3>Market choice</h3><p>With the UK, Oman and New Zealand open on better terms and the EU close, the logical first market is no longer only the United States.</p></div>
<div class="card rv"><h3>Competitive position</h3><p>Duty advantages vary by competitor country. Product by product, they can move Indian goods ahead of or behind rivals in the same market.</p></div>
<div class="card rv"><h3>Paperwork</h3><p>Preferential duty is never automatic. It is claimed through correct classification, origin criteria and a valid origin declaration or certificate.</p></div>
<div class="card rv"><h3>Non tariff barriers</h3><p>Duty is only part of the cost. Standards, labelling, registrations and carbon related rules remain, and are often the harder gate.</p></div>
<div class="card rv"><h3>Supply chain</h3><p>Origin rules reward Indian value addition. Imported inputs can disqualify a product, so sourcing decisions become trade decisions.</p></div>
</div></div></section>

<section><div class="container"><div class="split">
<div class="rv"><span class="eyebrow">How to claim the benefit</span><h2>Six steps from agreement to saving.</h2>
<ol style="padding-left:1.2rem;color:var(--muted)">
<li style="margin-bottom:.7rem"><strong style="color:var(--ink)">Classify.</strong> Confirm the correct HS code for your product.</li>
<li style="margin-bottom:.7rem"><strong style="color:var(--ink)">Find the rate.</strong> Look up the preferential and standard duty in the agreement's schedule.</li>
<li style="margin-bottom:.7rem"><strong style="color:var(--ink)">Test origin.</strong> Check whether your product meets the rules of origin, including limits on imported inputs.</li>
<li style="margin-bottom:.7rem"><strong style="color:var(--ink)">Document.</strong> Keep cost sheets, supplier invoices and production records that prove origin.</li>
<li style="margin-bottom:.7rem"><strong style="color:var(--ink)">Declare.</strong> Obtain the certificate or declaration the agreement requires, and place it on the shipment documents.</li>
<li style="margin-bottom:.7rem"><strong style="color:var(--ink)">Review yearly.</strong> Schedules phase in over time and rules get updated.</li>
</ol></div>
<div class="tool rv"><h3>Which agreement applies to me?</h3><p style="color:#9FB1C9">Pick a destination for a quick view. Then talk to us about your HS code.</p>
<label for="finder">Destination</label>
<select id="finder"><option value="">Select a destination</option><option value="uk">United Kingdom</option><option value="eu">European Union</option><option value="efta">Switzerland, Norway, Iceland, Liechtenstein</option><option value="oman">Oman</option><option value="uae">United Arab Emirates</option><option value="nz">New Zealand</option><option value="au">Australia</option><option value="us">United States</option><option value="ca">Canada</option><option value="other">Other</option></select>
<div class="out" id="finder-out" aria-live="polite"><p>Select a destination to see agreement status and what to do next.</p></div></div>
</div></div></section>

<section class="alt"><div class="container">
<div class="sec-head rv"><span class="eyebrow">Official sources</span><h2>Verify before you act.</h2></div>
<div class="grid g3">
<a class="card rv" href="https://commerce.gov.in" target="_blank" rel="noopener"><h3>Department of Commerce</h3><p>Agreement texts, tariff schedules and press releases.</p><span class="more">commerce.gov.in</span></a>
<a class="card rv" href="https://www.dgft.gov.in" target="_blank" rel="noopener"><h3>DGFT</h3><p>Trade notices, origin certification and export schemes.</p><span class="more">dgft.gov.in</span></a>
<a class="card rv" href="https://www.indiantradeportal.in" target="_blank" rel="noopener"><h3>Indian Trade Portal</h3><p>Market access, tariffs and requirements by country.</p><span class="more">indiantradeportal.in</span></a>
</div></div></section>
'''
    body+=cta('Want this applied to your product?','Send us your product and target markets. We will tell you which agreements help, what you need to claim them, and what else stands in the way.')
    write('fta-tracker.html','India FTA Tracker 2026','Status and impact of India trade agreements for small exporters: UK CETA, EU FTA, EFTA TEPA, Oman CEPA, New Zealand FTA, US interim deal and Canada talks. Reviewed 16 December 2026.',body)

def markets():
    def m(name,agr,badge,bcls,entry,check):
        li=''.join(f'<li>{x}</li>' for x in check)
        return f'''<div class="card rv"><div style="display:flex;justify-content:space-between;gap:1rem;align-items:flex-start;margin-bottom:.8rem"><h3 style="margin:0">{name}</h3><span class="badge {bcls}">{badge}</span></div><p style="margin-bottom:.8rem"><strong style="color:var(--ink)">Agreement:</strong> {agr}</p><p style="margin-bottom:.8rem"><strong style="color:var(--ink)">Typical routes:</strong> {entry}</p><h4 style="margin-top:1rem">Check first</h4><ul class="ticks" style="color:var(--muted);margin:0">{li}</ul></div>'''
    c=''
    c+=m('United States','Interim framework, 18% on most Indian goods','Interim','b-int','Amazon, Walmart, Etsy, Shopify, distributors, importers.',['Federal agency rules for your category, such as food, cosmetics, drugs or consumer products','Importer of record and customs bond arrangements','Label and claims requirements, and state level rules','Current tariff treatment of your HS code'])
    c+=m('United Kingdom','CETA in force since 15 July 2026','In force','b-ok','Amazon UK, Etsy, Shopify, retailers, distributors.',['UK conformity marking and product safety rules','UK responsible person for regulated categories','UK specific labelling and chemical rules','Preferential duty line and origin evidence'])
    c+=m('European Union','FTA concluded, signing scheduled 16 December 2026','Signing due','b-sign','Amazon EU, Etsy, Shopify, importers, distributors.',['CE marking, REACH, CLP and packaging obligations where relevant','EU authorised representative or responsible person','Carbon border rules for in scope goods','VAT and import handling for B2C shipments'])
    c+=m('Canada','CEPA talks in final stages','Negotiating','b-neg','Amazon Canada, Walmart Canada, Shopify, importers.',['Health Canada and food agency rules for your category','Bilingual English and French labelling','Importer and customs broker set up','Standard duty until an agreement is in force'])
    c+=m('Australia','ECTA in force','In force','b-ok','Amazon Australia, Shopify, importers.',['Therapeutic goods, chemical and consumer product rules for your category','Biosecurity rules for food, wood and plant material','Labelling and consumer law requirements','ECTA duty line and origin proof'])
    c+=m('UAE and Gulf','UAE CEPA in force, Oman CEPA in force since 1 June 2026','In force','b-ok','Amazon.ae, Noon, distributors, importers.',['Gulf conformity and product registration rules','Halal or food import rules where relevant','Arabic or bilingual labelling','Certificate of origin for preferential duty'])
    c+=m('New Zealand','FTA in force since 20 October 2026','In force','b-ok','Shopify, importers, selected marketplaces.',['Biosecurity and product standards','Labelling and consumer rules','Freight and fulfilment economics for a small market','Duty free access for all tariff lines for Indian goods'])
    c+=m('Switzerland and Norway','EFTA TEPA in force since 1 October 2025','In force','b-ok','Specialist importers, premium retailers, Shopify.',['Swiss and Norwegian technical standards','Rules of origin under TEPA','Importer arrangements and language labelling','Premium positioning and price ceilings'])
    body=hero_page('Markets','Choose the market before you build the plan.','A short briefing on the main destinations for small Indian exporters: agreement status, typical routes, and what to check first. Indicative only. Requirements are product specific.')
    body+=f'<section><div class="container"><div class="notice rv"><b>Indicative guidance.</b> Reviewed {REVIEWED}. Rules depend on your product and change over time. We confirm requirements for your specific product when you work with us.</div><div class="grid g2" style="margin-top:2rem">{c}</div></div></section>'
    body+=cta('Not sure which market to start with?','We compare markets for your product on duty, compliance load, channel fit and fulfilment cost, and recommend a sequence.')
    write('markets.html','Markets','Briefings for exporting from India to the US, UK, EU, Canada, Australia, UAE and Gulf, New Zealand, Switzerland and Norway: agreement status and what to check first.',body)

fta();markets()
