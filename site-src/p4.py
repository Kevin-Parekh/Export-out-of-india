from base import *
import json,os
def photo(slot,alt,cls='',cap=''):
    for ext in ('jpg','jpeg','webp','png'):
        f='img/%s.%s'%(slot,ext)
        if os.path.exists(os.path.join(OUT,f)):
            c='<figcaption>%s</figcaption>'%cap if cap else ''
            return '<figure class="photo %s"><img src="%s" alt="%s" loading="lazy" decoding="async">%s</figure>'%(cls,f,alt,c)
    return ''


BRANDS=[('amazon','Amazon',None),('walmart','Walmart',None),('etsy','Etsy','etsy'),('shopify','Shopify','shopify'),('lazada','Lazada',None),('zoho','Zoho Commerce','zoho')]
def brandrow(cls=''):
    out=[]
    for slug,name,ic in BRANDS:
        f=None
        for ext in ('svg','png','webp'):
            if os.path.exists(os.path.join(OUT,'img/brands/%s.%s'%(slug,ext))): f='img/brands/%s.%s'%(slug,ext);break
        if f and slug in ('etsy','shopify','zoho'):
            inner='<img src="%s" alt="" width="26" height="26" loading="lazy"><b>%s</b>'%(f,name)
        elif f:
            inner='<img src="%s" alt="%s" height="26" loading="lazy">'%(f,name)
        else:
            inner='<b class="wm wm-%s">%s</b>'%(slug,name.lower() if slug in ('amazon','lazada') else name)
        out.append('<li class="brand">%s</li>'%inner)
    return '<ul class="brands %s" aria-label="Marketplaces and stores where our brand sells">%s</ul>'%(cls,''.join(out))

ORG={"@context":"https://schema.org","@type":["Organization","ProfessionalService"],"@id":SITE+"/#org","name":"Export Out of India","alternateName":"EOOI","url":SITE+"/","logo":SITE+"/favicon.svg","description":"Export advisory for D2C brands and small exporters in India, from a team that runs its own global D2C export brand. Registrations, remittances, couriers, FTAs and first shipment support.","areaServed":"IN","knowsAbout":["Export from India","IEC registration","AD code","Courier exports","EDPMS","FIRC","Free trade agreements","D2C exports","Amazon Global Selling"],"sameAs":[]}
WEB={"@context":"https://schema.org","@type":"WebSite","@id":SITE+"/#site","url":SITE+"/","name":"Export Out of India","publisher":{"@id":SITE+"/#org"},"inLanguage":"en-IN"}

# ------------------------------------------------------------ HOME
HOME_FAQ=[
("How do I start exporting from India?","Register the business, get an Importer Exporter Code (IEC) from DGFT, open a current account with an authorised dealer (AD) bank and link your AD code at the port, choose a courier or freight route, and file shipping documents for each consignment. After shipping you must realise the payment and close the shipment in EDPMS. Our Start Exporting guide walks through all eight steps."),
("What does an export advisor do for a D2C brand?","An export advisor sets up your registrations and bank accounts in the right order, picks the courier and customs route for your parcel size, explains destination rules and duties, and supports your first shipment and your remittance reconciliation."),
("Which agreements help Indian exporters right now?","As reviewed on 16 December 2026, India has agreements in force with EFTA (1 October 2025), Oman (1 June 2026), the United Kingdom (15 July 2026) and New Zealand (20 October 2026), alongside earlier agreements with the UAE, Australia, Japan, South Korea, ASEAN and Mauritius. The EU agreement is concluded and awaiting signature and entry into force."),
("Can a small business export without a big team?","Yes. Courier exports through the e-commerce route let small sellers ship parcels directly to buyers. You still need an IEC, an AD code linked bank account and proper filing, which is where most small exporters get stuck."),
("How much does your advisory cost?","We offer two plans, a one hour Export Basics session and a monthly Full Service retainer. Pricing is shown after you create a free account."),
("What is EDPMS and why does it matter?","EDPMS is the RBI system that tracks export payments against shipping bills. Each shipping bill must be matched with an inward remittance and closed. Open entries cause bank queries and can block future transactions, so reconciliation needs regular attention."),
]
def index():
    ph=''.join([photo('guide-1','Labelling export cartons','',''),photo('guide-2','Parcels on a courier dispatch shelf','',''),photo('guide-3','Reviewing invoices and a packing list','','')])
    strip='<section class="alt tight"><div class="container"><div class="photos rv">%s</div></div></section>'%ph if ph else ''
    body=f'''
<section class="hero2"><div class="container">
<div><span class="eyebrow">For D2C brands exporting for the first time</span>
<h1>Selling abroad for the first time? Start in the right order.</h1>
<p class="lead">Exporting is not domestic shipping at a bigger scale. It is a chain of registrations, bank approvals, customs filings and payment reconciliation, each depending on the last. We are working exporters who guide first timers through it.</p>
<div class="btn-row"><a class="btn btn-primary" href="signin.html#create">Create a free account</a><a class="btn btn-ghost-light" href="start-exporting.html">Read the Start Exporting guide</a></div>
<div class="trust"><span>Run by working exporters</span><span>Amazon, Etsy, Walmart, Shopify</span><span>FTA aware</span></div></div>
<aside aria-label="Before your first parcel">{photo('hero','Packing an export parcel for an overseas customer','hero-ph')}
<div class="firstlist"><h3>Before your first parcel</h3><ol><li>IEC from DGFT, GST and LUT</li><li>Current account and AD code linked at the port</li><li>Courier or freight route, and customs filing</li><li>Destination duty, labelling and product rules</li><li>Payment realised and shipment closed in EDPMS</li></ol></div></aside></div></section>

<section class="alt"><div class="container">
<p class="statement rv">India exports <em>$441.78 billion</em> of goods, yet cross border e-commerce is still a sliver of it. The gap is not demand. It is <em>know how.</em></p>
</div></section>

<section class="tight bandx"><div class="container"><p class="bandlab rv">Our own brand sells on</p>{brandrow("rv")}</div></section>
<section><div class="container"><div class="stats rv">
<div class="stat"><b>$441.78B</b><span>Merchandise exports, FY2025-26</span><small>Source: Amazon India export guide, July 2026</small></div>
<div class="stat"><b>$200B</b><span>E-commerce export target by 2030</span><small>Source: Amazon India export guide, July 2026</small></div>
<div class="stat"><b>0.9 to 1.1%</b><span>Share of e-commerce in merchandise exports, FY23</span><small>Source: EY and ASSOCHAM</small></div>
<div class="stat"><b>9 months</b><span>Window to realise export proceeds</span><small>Source: Amazon India export guide</small></div>
</div></div></section>

<section><div class="container">
<div class="sec-head rv"><span class="eyebrow">The real complexity</span><h2>Exporting is a chain, and every link has its own regulator.</h2><p>Six parties touch your first shipment: DGFT, your GST office, your bank, customs, the RBI payment system and the destination country. A mistake at any link shows up later, usually at the payment stage.</p></div>
<div class="table-wrap rv"><table class="cmap"><thead><tr><th>Stage</th><th>Who decides</th><th>What makes it hard</th></tr></thead><tbody>
<tr><td>Register</td><td>DGFT, GST office</td><td>IEC, GST and LUT must line up with your bank and your invoices, or refunds and filings fail later.</td></tr>
<tr><td>Bank</td><td>AD bank, RBI</td><td>The AD code has to be linked at the port. Small and new exporters report banks delaying or declining it.</td></tr>
<tr><td>Ship</td><td>Customs, courier</td><td>Parcels follow the courier export route, cartons follow shipping bill rules. Wrong route, wrong paperwork.</td></tr>
<tr><td>Get paid</td><td>RBI, your bank</td><td>Proceeds are due within 9 months. Marketplace and intermediary payouts rarely match a single shipping bill.</td></tr>
<tr><td>Close</td><td>RBI EDPMS</td><td>Every shipping bill must be matched to a remittance and closed. Open entries bring bank queries.</td></tr>
<tr><td>Destination</td><td>Foreign customs</td><td>Duty, labelling and product rules abroad often cost more than the tariff. Foreign warehouse stock has a 15 month window.</td></tr>
<tr><td>Keep records</td><td>Regulators</td><td>Export records are kept for 7 years. Returns and refunds need their own paperwork.</td></tr>
</tbody></table></div>
<p class="warnline rv">The rules are manageable. Doing them in the wrong order is what costs first time exporters months.</p>
</div></section>
{strip}

<section class="alt"><div class="container">
<div class="sec-head rv"><span class="eyebrow">Who we work with</span><h2>Built for two kinds of exporter.</h2></div>
<div class="grid g2">
<div class="panel dark rv"><span class="tag">D2C brands</span><h3>You own the product and the customer.</h3><p>You sell on Amazon, Etsy, Walmart, Shopify or your own store and ship parcels to consumers abroad.</p>
<ul class="ticks"><li>Courier export set up with the right customs route</li><li>Marketplace and foreign warehouse rules explained</li><li>Returns, duties and landed cost modelled before you scale</li><li>Remittance and reconciliation that your bank accepts</li></ul></div>
<div class="panel rv"><span class="tag">Small exporters</span><h3>You ship to buyers, in cartons not containers.</h3><p>Traders, manufacturers and craft businesses with first orders, or a few regular buyers.</p>
<ul class="ticks"><li>IEC, AD code and port registrations in the right order</li><li>Finding and verifying overseas buyers safely</li><li>Documents, payment terms and shipment closure</li><li>FTA and origin claims where they actually pay off</li></ul></div>
</div></div></section>

<section><div class="container">
<div class="sec-head rv"><span class="eyebrow">The journey</span><h2>From registration to a closed shipment.</h2><p>Five stages. Most exporters stumble in stages two and five.</p></div>
<div class="journey rv">
<div class="jstep"><i>1</i><h4>Register</h4><p>Be legally ready to export.</p><ul><li>Business entity</li><li>IEC from DGFT</li><li>GST and LUT</li></ul></div>
<div class="jstep"><i>2</i><h4>Bank</h4><p>Receive money the way regulators expect.</p><ul><li>Current account</li><li>AD code at port</li><li>Remittance route</li></ul></div>
<div class="jstep"><i>3</i><h4>Sell</h4><p>Find and win overseas buyers.</p><ul><li>Marketplaces</li><li>Own store</li><li>Buyer checks</li></ul></div>
<div class="jstep"><i>4</i><h4>Ship</h4><p>Move goods through customs.</p><ul><li>Courier partner</li><li>Invoice and packing list</li><li>Shipping bill</li></ul></div>
<div class="jstep"><i>5</i><h4>Close</h4><p>Realise and reconcile.</p><ul><li>FIRC and e-FIRC</li><li>EDPMS closure</li><li>Record keeping</li></ul></div>
</div></div></section>

<section class="band-dark"><div class="container">
<div class="sec-head rv"><span class="eyebrow">Where exporters get stuck</span><h2>The six problems we hear most.</h2><p style="color:#9FB1C9">Drawn from exporter questions and from our own experience running a global brand.</p></div>
<div class="stuck">
<div class="card rv"><h4>The bank will not link the AD code</h4><p>Small and new exporters report banks declining AD code linkage or asking for turnover proofs.</p><div class="fix"><b>How we help</b>We prepare the file your bank needs and guide you to banks used to small exporters.</div></div>
<div class="card rv"><h4>Shipping bill never closes</h4><p>Payments arrive late, short, or through a marketplace, and EDPMS entries stay open.</p><div class="fix"><b>How we help</b>We set up reconciliation by shipment and use the RBI small value relaxations where eligible.</div></div>
<div class="card rv"><h4>Returns and GST refunds</h4><p>Returned parcels and refund claims need documents that most sellers never keep.</p><div class="fix"><b>How we help</b>We design the return and refund paperwork flow before your first sale.</div></div>
<div class="card rv"><h4>Destination rules</h4><p>Duties, labelling and product regulation abroad often cost more than the tariff itself.</p><div class="fix"><b>How we help</b>We check destination requirements for your product before you list.</div></div>
<div class="card rv"><h4>Marketplace and warehouse rules</h4><p>Foreign warehouse stock has its own realisation timeline and reporting.</p><div class="fix"><b>How we help</b>We map your fulfilment model to the RBI rules, including the 15 month realisation window for warehouse exports.</div></div>
<div class="card rv"><h4>Origin and FTA claims</h4><p>Duty benefits need origin proof and the right tariff line.</p><div class="fix"><b>How we help</b>We check whether a claim is worth the effort for your product.</div></div>
</div></div></section>

<section><div class="container">
<div class="sec-head rv"><span class="eyebrow">Landed cost calculator</span><h2>What does one parcel really earn?</h2><p>An illustrative model. Change the numbers to your own. It is not a quote.</p></div>
<div class="calc rv" id="calc">
<div class="fields">
<div><label for="c_price">Selling price per unit</label><input id="c_price" type="number" value="3000"></div>
<div><label for="c_cogs">Product and packing cost</label><input id="c_cogs" type="number" value="900"></div>
<div><label for="c_ship">Courier cost to buyer</label><input id="c_ship" type="number" value="750"></div>
<div><label for="c_duty">Destination duty paid by you, %</label><input id="c_duty" type="number" value="0"></div>
<div><label for="c_fee">Marketplace fee, %</label><input id="c_fee" type="number" value="15"></div>
<div><label for="c_fx">Payment and FX cost, %</label><input id="c_fx" type="number" value="2"></div>
<div><label for="c_ret">Return rate, %</label><input id="c_ret" type="number" value="5"></div>
<div><label for="c_ads">Ad cost per order</label><input id="c_ads" type="number" value="250"></div>
</div>
<div class="result" aria-live="polite"><h3>Profit per unit</h3><div class="big" id="r_profit">0</div><div id="r_pct" style="color:#9FB1C9">0%</div>
<div class="line"><span>Product and packing</span><b id="r_cogs"></b></div><div class="line"><span>Courier</span><b id="r_ship"></b></div><div class="line"><span>Duty</span><b id="r_duty"></b></div><div class="line"><span>Marketplace fee</span><b id="r_fee"></b></div><div class="line"><span>Payment and FX</span><b id="r_fx"></b></div><div class="line"><span>Returns allowance</span><b id="r_ret"></b></div><div class="line"><span>Ads</span><b id="r_ads"></b></div></div>
</div></div></section>

<section class="alt"><div class="container">
<div class="sec-head rv"><span class="eyebrow">Advisory plans</span><h2>Two ways to work with us.</h2><p>Create a free account to see pricing and request a plan.</p></div>
<div class="plans">
<div class="plan rv"><h3>Export Basics Session</h3><p class="sub">One hour, face to face. How exports work, the compliances you need and answers to your questions.</p><div class="locked"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>Pricing available after you sign in</div><a class="btn btn-dark" href="signin.html#create">Sign up to view</a></div>
<div class="plan feat rv"><span class="flag">Hands on</span><h3>Full Service Retainer</h3><p class="sub">Monthly support and advice to set up licences, bank accounts, remittances, courier partners and your first shipment.</p><div class="locked"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>Pricing available after you sign in</div><a class="btn btn-primary" href="signin.html#create">Sign up to view</a></div>
</div></div></section>

<section><div class="container">
<div class="sec-head rv"><span class="eyebrow">Frequently asked</span><h2>Straight answers.</h2></div>
<div class="faq-wrap rv">{faq_html(HOME_FAQ)}</div>
<p class="rv" style="margin-top:2rem"><a href="start-exporting.html" style="color:var(--brass-d);font-weight:600">Read the full Start Exporting from India guide</a></p>
</div></section>
{cta('Ready to export properly?','Create a free account to see our plans, or tell us about your product and we will point you to the right first step.')}
'''
    write('index.html','EOOI, Export Out of India: Export Advisory for D2C Brands and Small Exporters','Export advisory for D2C brands and small exporters in India, by a team that runs its own global D2C brand. IEC, AD code, courier exports, EDPMS, remittances and FTAs.',body,ld=[ORG,WEB,faq_ld(HOME_FAQ)])

# ------------------------------------------------------------ SERVICES
SV_FAQ=[
("What is included in the Export Basics Session?","A one hour face to face session covering how exports work, the compliances required for your product and markets, and your questions. You leave with a clear sequence of next steps."),
("What does the Full Service Retainer cover?","Four hours of support and advice each month. It covers advisory on setting up licences, navigating remittances, bank accounts, IEC and port code registration, choosing a courier partner and support for your first shipment."),
("Are government fees included?","No. Registration fees payable to government agencies or other partners are charged on actuals."),
("Where can I see the pricing?","Pricing is shown after you create a free account and sign in. You can then request a plan from your account page."),
("Are you a CA firm?","No. We are not a CA firm. We have a network of the right teams who can help and guide you where you need them."),
("Can you help ship my first shipment?","In some cases, yes. We can help ship your first shipment through our account. This depends on your product and its compliance, and we confirm it with you during onboarding."),
("Do you take payments on the website?","Not yet. Requesting a plan registers your interest. We then contact you to confirm scope and share payment details."),
]
def services():
    lock='<div class="locked"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>Pricing available after you sign in</div>'
    body=hero_page('Services','Two plans. One clear path to exporting.','Advisory for D2C brands and small exporters, from first registration to a closed shipment.')
    body+=f'''
<section><div class="container"><div class="plans">
<div class="plan rv"><h3>Export Basics Session</h3><p class="sub">One hour, face to face.</p>{lock}
<ul class="ticks"><li>How exports work, end to end</li><li>The compliances required for your product and markets</li><li>Your questions answered</li><li>A written list of next steps</li></ul><p class="fine">Best for founders deciding whether and how to start.</p><a class="btn btn-dark" href="signin.html#create">Sign up to view pricing</a></div>
<div class="plan feat rv"><span class="flag">Most complete</span><h3>Full Service Retainer</h3><p class="sub">Monthly support and advice, on retainer.</p>{lock}
<ul class="ticks"><li>Four hours of support and advice every month</li><li>Advisory on setting up licences and registrations</li><li>IEC and Port Code registration guidance</li><li>Bank accounts and navigating remittances</li><li>Courier partner selection and set up</li><li>Support for your first shipment, and in some cases shipping it through our account</li></ul><p class="fine">Registration fees payable to government agencies or other partners are charged on actuals.</p><a class="btn btn-primary" href="signin.html#create">Sign up to view pricing</a></div>
</div></div></section>
<section class="alt"><div class="container"><div class="sec-head rv"><span class="eyebrow">How it works</span><h2>From sign up to start.</h2></div>
<div class="grid g3"><div class="card rv"><h4>1. Create an account</h4><p>Free. Tell us about your business and what you sell.</p></div><div class="card rv"><h4>2. Choose a plan</h4><p>See pricing, pick a plan and request it from your account.</p></div><div class="card rv"><h4>3. We confirm and begin</h4><p>We contact you to confirm scope, share payment details and schedule your first session.</p></div></div></div></section>
<section class="alt"><div class="container"><div class="sec-head rv"><span class="eyebrow">Good to know</span><h2>Who does what.</h2></div><div class="grid g2"><div class="card rv"><h4>We are not a CA firm</h4><p>We advise on the export journey from our own experience. For accounting, tax and other specialist work, we have a network of the right teams who can help and guide you.</p></div><div class="card rv"><h4>Your first shipment</h4><p>In some cases we can help ship your first shipment through our account. It depends on your product and its compliance, and we confirm it with you during onboarding.</p></div></div></div></section>
<section><div class="container"><div class="sec-head rv"><span class="eyebrow">FAQ</span><h2>About our plans.</h2></div><div class="faq-wrap rv">{faq_html(SV_FAQ)}</div></div></section>
{cta()}
'''
    svc={"@context":"https://schema.org","@type":"Service","name":"Export advisory for D2C brands and small exporters","provider":{"@id":SITE+"/#org"},"areaServed":"IN","serviceType":"Export advisory","hasOfferCatalog":{"@type":"OfferCatalog","name":"Advisory plans","itemListElement":[{"@type":"Offer","itemOffered":{"@type":"Service","name":"Export Basics Session","description":"One hour face to face session on how exports work, compliances required and your questions."}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Full Service Retainer","description":"Monthly four hours of support and advice on licences, remittances, bank accounts, IEC, Port Code registration, courier partner and first shipment."}}]}}
    write('services.html','Export Advisory Services','Export Basics Session and Full Service Retainer for D2C brands and small exporters in India. Create a free account to see pricing.',body,ld=[svc,faq_ld(SV_FAQ),crumb('Services','services.html')])

# ------------------------------------------------------------ START EXPORTING
SE_FAQ=[
("Do I need an IEC to export from India?","Yes. An Importer Exporter Code issued by DGFT is required for most exports. It is a one time registration."),
("What is an AD code?","The Authorised Dealer code is the code of the bank through which you receive export proceeds. It is registered with Customs at the port or courier terminal you ship from."),
("Do I need a LUT?","Exporters who want to export without paying IGST file a Letter of Undertaking under GST. Otherwise IGST is paid and refunded later. Choose based on cash flow."),
("Can I export small parcels by courier?","Yes. Courier exports are processed through the Electronic Cargo Tracking and Clearance System under the Courier Imports and Exports (Electronic Declaration and Processing) Regulations, 2010. CBIC removed the Rs 10 lakh per consignment cap from 1 April 2026."),
("How long do I have to receive payment?","Export proceeds must be realised and repatriated within nine months of shipment, subject to RBI rules. Goods sent to a warehouse abroad must be realised within 15 months."),
("What is EDPMS?","The Export Data Processing and Monitoring System is the RBI system that matches shipping bills to inward remittances. Each shipping bill should be closed after payment is matched."),
("What is an e-FIRC?","An electronic Foreign Inward Remittance Certificate issued through EDPMS as evidence that export proceeds were received."),
("How long should I keep export records?","Keep export records for seven years."),
("How long does customs clearance take?","Clearance is typically under 4 hours at air cargo complexes and around 30 hours at seaports, according to the Amazon India export guide."),
("Does an FTA reduce my duty automatically?","No. You must classify your product correctly and provide origin proof so the importer can claim the preferential rate."),
]
def start():
    toc=[('overview','Overview'),('authorities','Governing authorities'),('steps','Step by step'),('docs','Documents required'),('courier','Courier and e-commerce exports'),('after','After you ship'),('wrong','What goes wrong'),('markets','Top markets'),('faq','FAQ')]
    tl=''.join(f'<a href="#{i}">{n}</a>' for i,n in toc)
    steps=[('Set up the business','Register a proprietorship, partnership, LLP or company. Get a PAN, and a GST registration if you will claim refunds or pay IGST.'),
    ('Get your IEC','Apply for an Importer Exporter Code on the DGFT portal. It is issued online and does not expire, though it must be updated annually.'),
    ('Open a bank account and get an AD code','Open a current account with an authorised dealer bank that handles export remittances. Have the bank issue an AD code letter and register it with Customs for the port or courier terminal you use.'),
    ('Choose your route','For parcels to consumers, use an authorised courier under the courier export regulations. For commercial cartons or pallets, use air or sea freight with a customs broker.'),
    ('Classify the product and check the destination','Find your HS code, then check duties, labelling, product registration and any restrictions in the destination country. See our Markets page for common destinations.'),
    ('Sell and invoice','Agree price, incoterms and payment terms with the buyer, or list on a marketplace. Issue a commercial invoice and packing list.'),
    ('Ship and file','File the shipping documents through your courier or customs broker. Keep the shipping bill or CSB, airway bill and invoice together.'),
    ('Realise payment and close the shipment','Receive proceeds through your bank within the permitted time, obtain the e-FIRC and make sure the shipping bill is matched and closed in EDPMS.')]
    st=''.join(f'<div class="stepbox"><div class="n">{i+1}</div><div><h4>{t}</h4><p>{d}</p></div></div>' for i,(t,d) in enumerate(steps))
    docs=[('IEC','Identifies you as an exporter. Issued by DGFT.'),('AD code letter','Links your bank to the port for export proceeds.'),('LUT','Lets you export without paying IGST, if you choose that route.'),('Commercial invoice','Value, terms and parties of the sale.'),('Packing list','Contents, weights and dimensions.'),('Shipping bill or CSB','Customs declaration for the export.'),('Bill of lading or airway bill','Transport contract and receipt.'),('Certificate of origin','Needed to claim FTA duty benefits.'),('Insurance and inspection certificates','When buyer or product rules require them.')]
    dt=''.join(f'<tr><td><strong>{a}</strong></td><td>{b}</td></tr>' for a,b in docs)
    body=hero_page('Guide','Start exporting from India.','A practical, step by step guide for D2C brands and small exporters. Reviewed '+REVIEWED+'.')
    body+=f'''
<section><div class="container"><div class="article">
<nav class="toc" aria-label="On this page"><b>On this page</b>{tl}</nav>
<div>
<div class="takeaways rv"><h3>Key takeaways</h3><ul>
<li>You need an IEC, a current account with an AD code, and the right customs route for your parcel size or cargo.</li>
<li>Export proceeds must be realised within 9 months, and each shipping bill should be closed in EDPMS.</li>
<li>Courier exports have no Rs 10 lakh per consignment cap from 1 April 2026.</li>
<li>FTAs reduce duty only if you classify correctly and hold origin proof.</li>
<li>Keep records for 7 years.</li></ul></div>
<section id="overview"><h2>Overview</h2><p><strong>Exporting from India means selling goods to buyers abroad and shipping them out through Indian customs, with payment received through an authorised bank.</strong> India exported $441.78 billion of merchandise in FY2025-26 and has set a $200 billion target for e-commerce exports by 2030. Small exporters and D2C brands are a small part of that today, which is the opportunity.</p></section>
<section id="authorities"><h2>Governing authorities</h2>
<div class="grid g2"><div class="card"><h4>DGFT</h4><p>Issues the IEC and runs the Foreign Trade Policy. Nodal agency for the Export Promotion Mission.</p></div><div class="card"><h4>CBIC and ICEGATE</h4><p>Customs and the electronic filing gateway for shipping bills.</p></div><div class="card"><h4>RBI</h4><p>Regulates export payments, realisation timelines and EDPMS.</p></div><div class="card"><h4>FIEO and Export Promotion Councils</h4><p>Industry bodies for registration, market information and support.</p></div><div class="card"><h4>Export Inspection Council</h4><p>Quality certification for products that require it.</p></div></div></section>
<section id="steps"><h2>Step by step</h2>{st}</section>
<section id="docs"><h2>Documents required</h2><div class="table-wrap"><table><thead><tr><th>Document</th><th>Purpose</th></tr></thead><tbody>{dt}</tbody></table></div></section>
<section id="courier"><h2>Courier and e-commerce exports</h2><p><strong>Parcels to consumers go through the courier export route.</strong> Customs processes them through the Electronic Cargo Tracking and Clearance System under the 2010 courier regulations. CBIC removed the Rs 10 lakh per consignment cap on courier exports from 1 April 2026. Clearance usually takes under 4 hours at air cargo complexes and about 30 hours at seaports.</p>
<div class="callout"><b>Marketplace and warehouse stock.</b> If you send goods to a warehouse abroad, RBI requires proceeds to be realised within 15 months. Check your fulfilment model before you ship inventory.</div></section>
<section id="after"><h2>After you ship</h2><p>Proceeds must be repatriated within 9 months. Your bank issues the e-FIRC through EDPMS. In October 2025 RBI simplified reconciliation for small value exports, allowing self declarations and quarterly consolidated declarations for eligible bills, with no penal charges for delays on small value bills. Keep all export records for 7 years.</p></section>
<section id="wrong"><h2>What goes wrong</h2><ul class="ticks"><li>Banks that decline or delay AD code linkage for small exporters</li><li>Payments received through intermediaries that do not match the shipping bill</li><li>Open EDPMS entries that attract bank queries</li><li>Returns and refunds without paperwork</li><li>Assuming a duty benefit applies without origin proof</li></ul><p>This is where a plan with an advisor pays off. <a href="services.html" style="color:var(--brass-d);font-weight:600">See our services</a>.</p></section>
<section id="markets"><h2>Top markets</h2><div class="market-tiles"><a href="markets.html">United States<small>Tariff framework in flux</small></a><a href="markets.html">United Kingdom<small>CETA in force</small></a><a href="markets.html">European Union<small>FTA pending signature</small></a><a href="markets.html">UAE and Oman<small>CEPAs in force</small></a><a href="markets.html">Australia<small>ECTA in force</small></a><a href="markets.html">New Zealand<small>FTA in force</small></a></div><p style="margin-top:1rem"><a href="fta-tracker.html" style="color:var(--brass-d);font-weight:600">Open the FTA tracker</a></p></section>
<section id="faq"><h2>FAQ</h2><div class="faq-wrap">{faq_html(SE_FAQ)}</div></section>
<p class="stuck-note">Sources: Amazon India export guide (July 2026), EY and ASSOCHAM report on e-commerce exports, RBI circulars of 1 October 2025 and the RBI Master Direction on exports. This is general guidance, not legal advice.</p>
</div></div></div></section>
{cta('Want help with these steps?','Create a free account to see our plans, or contact us with your product and target markets.')}
'''
    how={"@context":"https://schema.org","@type":"HowTo","name":"How to start exporting from India","description":"Eight steps from registration to a closed export shipment.","step":[{"@type":"HowToStep","position":i+1,"name":t,"text":d} for i,(t,d) in enumerate(steps)]}
    art={"@context":"https://schema.org","@type":"Article","headline":"Start exporting from India: a step by step guide","dateModified":"2026-12-16","author":{"@id":SITE+"/#org"},"publisher":{"@id":SITE+"/#org"},"mainEntityOfPage":SITE+"/start-exporting"}
    write('start-exporting.html','Start Exporting from India: Step by Step Guide','How to start exporting from India: IEC, AD code, LUT, courier exports, documents, EDPMS and e-FIRC. A practical guide for D2C brands and small exporters.',body,ld=[art,how,faq_ld(SE_FAQ),crumb('Start Exporting','start-exporting.html')])

# ------------------------------------------------------------ ABOUT
AB_FAQ=[
("Who is behind Export Out of India?","Export Out of India (EOOI) is an export advisory brand. It is run by a team that runs its own D2C export brand, which began as a small exporter from a small district in Maharashtra and now sells globally."),
("Where do we sell?","Our brand sells through global marketplaces including Amazon, Etsy, Lazada and Walmart, and on our own Shopify and Zoho Commerce stores."),
("Why do you advise on EDPMS closure?","Because we had to close our own entries. It was one of the hardest parts of our journey, and we built a method for reconciling payments to shipping bills that we now use for clients."),
("Are you a law firm or a CA firm?","No. We are practising exporters who advise on process. For legal or tax opinions we recommend you work with a qualified professional."),
]
def about():
    ph=''.join([photo('about-1','Our team packing orders for export','',''),photo('about-2','Export parcels ready for the courier','',''),photo('about-3','Our products shipped to customers abroad','','')])
    abt='<section><div class="container"><div class="photos rv">%s</div></div></section>'%ph if ph else ''
    body=hero_page('About us','We began where you are.','Export Out of India is built on our own journey: from a small exporter in a small district to a global D2C brand.')
    body+=f'''
<section><div class="container"><div class="split">
<div class="rv"><span class="eyebrow">Our story</span><h2>A small district. A big idea.</h2>
<p><strong>We started as small exporters from a small district in Maharashtra.</strong> There was no export ecosystem around us, no advisor down the road and no playbook. We learned each step the hard way: registrations, bank approvals, courier partners, customs filings and buyer after buyer.</p>
<p>Slowly we expanded our exports across the world. Along the way we stopped being only a supplier and built a global brand of our own D2C products. Today we sell directly to customers through Amazon, Etsy, Lazada, Walmart, Shopify, Zoho Commerce and other marketplaces globally.</p></div>
<div class="card rv"><h3>Where we sell today</h3><p style="color:var(--muted);margin:.2rem 0 1rem">Our own brand sells directly to customers on these marketplaces and stores.</p>{brandrow()}</div>
</div></div></section>
{abt}<section class="alt"><div class="container"><div class="sec-head rv"><span class="eyebrow">The hard part</span><h2>Closing EDPMS, and taking on the rules.</h2></div>
<div class="grid g2">
<div class="card rv"><h4>Closing EDPMS was difficult</h4><p>Matching every shipping bill to an inward remittance sounds simple. In practice payments arrive through marketplaces and intermediaries, in different currencies, in parts and with different references. Open entries brought bank queries. We worked through them shipment by shipment and built a reconciliation routine that keeps entries closing.</p></div>
<div class="card rv"><h4>The rules were complicated</h4><p>Export payment rules were heavy for a business shipping small parcels. We raised the practical difficulties with RBI and worked with them toward simpler processes for small value exports. Those lessons are built into how we advise today.</p></div>
</div>
<p class="stuck-note rv" style="margin-top:1.5rem">RBI circulars of 1 October 2025 simplified reconciliation for small value exports.</p></div></section>
<section><div class="container"><div class="sec-head rv"><span class="eyebrow">What we believe</span><h2>Advice from people who ship.</h2></div>
<div class="grid g3"><div class="card rv"><h4>Practice over theory</h4><p>Everything we recommend, we have done on our own parcels and our own bank statements.</p></div><div class="card rv"><h4>Compliance first</h4><p>Fast growth that breaks the rules does not last. We build the paperwork spine first.</p></div><div class="card rv"><h4>Focus on D2C and small exporters</h4><p>We are not built for large corporates. We are built for people who start small and want to scale.</p></div></div></div></section>
<section class="alt"><div class="container"><div class="sec-head rv"><span class="eyebrow">FAQ</span><h2>About us.</h2></div><div class="faq-wrap rv">{faq_html(AB_FAQ)}</div></div></section>
{cta('Let us help you start.','Create a free account to see our plans.')}
'''
    about_ld={"@context":"https://schema.org","@type":"AboutPage","name":"About Export Out of India","mainEntity":{"@id":SITE+"/#org"}}
    write('about.html','About Us: From Small Exporter to Global D2C Brand','Our story: from a small exporter in Maharashtra to a global D2C brand on Amazon, Etsy, Lazada, Walmart, Shopify and Zoho Commerce. Now advising D2C brands and small exporters.',body,ld=[ORG,about_ld,faq_ld(AB_FAQ),crumb('About','about.html')])

# ------------------------------------------------------------ AUTH PAGES
def signin():
    body='''
<section><div class="container"><div class="auth">
<div class="tabs" role="tablist"><button role="tab" data-tab="login" aria-selected="true">Sign in</button><button role="tab" data-tab="signup" aria-selected="false">Create account</button></div>
<form class="form" id="loginForm" novalidate>
<div><label for="le">Email</label><input id="le" name="email" type="email" required autocomplete="email"></div>
<div><label for="lp">Password</label><input id="lp" name="password" type="password" required autocomplete="current-password"></div>
<button class="btn btn-primary" type="submit" style="justify-content:center">Sign in</button>
<p class="msg" id="loginMsg" hidden role="alert"></p><p style="margin:.2rem 0 0"><a href="#forgot" id="forgotLink">Forgot password?</a></p></form>
<form class="form" id="forgotForm" hidden novalidate>
<h3 style="margin:0">Reset your password</h3><p style="color:var(--muted);margin:0">Enter your account email. Our team will send you a one time reset link.</p>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<div><label for="fe">Email</label><input id="fe" name="email" type="email" required autocomplete="email"></div>
<button class="btn btn-primary" type="submit" style="justify-content:center">Request reset link</button>
<p class="msg" id="forgotMsg" hidden role="status"></p><p style="margin:.2rem 0 0"><a href="#" id="backLogin">Back to sign in</a></p></form>
<form class="form" id="resetForm" hidden novalidate>
<h3 style="margin:0">Choose a new password</h3>
<div><label for="rp">New password (10 characters or more)</label><input id="rp" name="password" type="password" required minlength="10" autocomplete="new-password"></div>
<div><label for="rp2">Confirm new password</label><input id="rp2" name="password2" type="password" required autocomplete="new-password"></div>
<button class="btn btn-primary" type="submit" style="justify-content:center">Set new password</button>
<p class="msg" id="resetMsg" hidden role="alert"></p></form>
<form class="form" id="signupForm" hidden novalidate>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<div><label for="sn">Your name</label><input id="sn" name="name" required autocomplete="name"></div>
<div><label for="se">Email</label><input id="se" name="email" type="email" required autocomplete="email"></div>
<div class="row"><div><label for="sph">Phone</label><input id="sph" name="phone" type="tel" autocomplete="tel"></div><div><label for="sc">Company</label><input id="sc" name="company" autocomplete="organization"></div></div>
<div><label for="sg">I am a</label><select id="sg" name="segment"><option value="d2c">D2C brand</option><option value="small_exporter">Small exporter</option><option value="other">Other</option></select></div>
<div><label for="sp">Password (10 characters or more)</label><input id="sp" name="password" type="password" required minlength="10" autocomplete="new-password"></div>
<div><label for="sp2">Confirm password</label><input id="sp2" name="password2" type="password" required autocomplete="new-password"></div>
<button class="btn btn-primary" type="submit" style="justify-content:center">Create account</button>
<small>Creating an account lets you view plans and pricing. Your details are used only to respond to you.</small>
<p class="msg" id="signupMsg" hidden role="alert"></p></form>
</div></div></section>'''
    write('signin.html','Sign in or create an account','Sign in or create a free Export Out of India account to view advisory plans and pricing.',body,noindex=True)
def account():
    body='''
<section><div class="container" id="account">
<div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:end;margin-bottom:2rem"><div><span class="eyebrow">My account</span><h1 id="hello" style="margin:.2rem 0">Welcome</h1><p id="who" style="color:var(--muted);margin:0"></p></div><div style="display:flex;gap:.6rem"><a class="btn btn-ghost" id="adminLink" href="admin.html" hidden>Admin</a><button class="btn btn-ghost" id="signout" type="button">Sign out</button></div></div>
<h2>Choose a plan</h2>
<div class="form" style="margin-bottom:1.5rem"><label for="planNote">Anything we should know? (optional)</label><textarea id="planNote" rows="3" maxlength="1000" placeholder="Your product, target markets, where you are today"></textarea></div>
<p class="msg" id="planMsg" hidden role="status"></p>
<div class="plans" id="planList" style="margin-top:1rem"><p>Loading plans...</p></div>
<p class="stuck-note" style="margin-top:1rem">Requesting a plan does not charge you. We will contact you to confirm scope and share payment details.</p>
<h2 style="margin-top:3rem">My requests</h2><div id="requests"></div>
</div></section>'''
    write('account.html','My account','Your Export Out of India account.',body,noindex=True)
def admin():
    body='''
<section><div class="container" id="admin"><span class="eyebrow">Admin</span><h1>Requests and enquiries</h1><p id="counts" style="color:var(--muted)"></p>
<h2>Plan requests</h2><div class="table-wrap"><table><thead><tr><th>Date</th><th>Person</th><th>Company</th><th>Plan</th><th>Status</th></tr></thead><tbody id="reqRows"></tbody></table></div>
<h2 style="margin-top:3rem">Password reset requests</h2><div class="table-wrap"><table><thead><tr><th>Date</th><th>Person</th><th>Reset link</th></tr></thead><tbody id="rstRows"></tbody></table></div>
<h2 style="margin-top:3rem">Enquiries</h2><div class="table-wrap"><table><thead><tr><th>Date</th><th>Person</th><th>Company</th><th>Details</th></tr></thead><tbody id="enqRows"></tbody></table></div>
</div></section>'''
    write('admin.html','Admin','Admin.',body,noindex=True)

index();services();start();about();signin();account();admin()

import p3_tail
