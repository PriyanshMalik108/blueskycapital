const HERO_POSTER="assets/img/hero-poster.webp";
const IMG={"consumer": "assets/img/industries/consumer.webp", "energy-climate": "assets/img/industries/energy-climate.webp", "financial-services": "assets/img/industries/financial-services.webp", "healthcare": "assets/img/industries/healthcare.webp", "industrials": "assets/img/industries/industrials.webp", "real-estate": "assets/img/industries/real-estate.webp", "technology": "assets/img/industries/technology.webp", "team-shakeel": "assets/img/team/shakeel.webp", "team-adv-zaidi": "assets/img/team/adv-zaidi.webp", "team-adv-parvindra": "assets/img/team/adv-parvindra.webp", "team-adv-sheetal": "assets/img/team/adv-sheetal.webp", "team-adishesh": "assets/img/team/adishesh.webp", "team-adv-shaily": "assets/img/team/adv-shaily.webp", "team-adv-siddharth": "assets/img/team/adv-siddharth.webp", "team-adv-satchin": "assets/img/team/adv-satchin.webp", "team-adv-manish": "assets/img/team/adv-manish.webp", "team-adv-abhijeet": "assets/img/team/adv-abhijeet.webp", "team-adv-rahul": "assets/img/team/adv-rahul.webp", "team-adv-rohini": "assets/img/team/adv-rohini.webp", "team-piyush": "assets/img/team/piyush.webp", "team-priyansh": "assets/img/team/priyansh.webp", "team-afsar": "assets/img/team/afsar.webp", "team-istakhar": "assets/img/team/istakhar.webp", "band-skyline": "assets/img/brand/band-skyline.webp"};
/* =========================================================
   CONFIGURATION: edit these as details are confirmed
   ========================================================= */
const SITE = {
  name: "Bluesky Capital ACS",
  tagline: "Think Beyond Capital. Build Beyond Business.",
  philosophy: "We don’t just help build businesses. We help build empires.",
  location: "India"
};
const CONTACT = {
  email: "info@blueskycapitalacs.com",
  phones: ["+91 728-999-1110","+91 706-555-4441"],
  phone: "",
  address: ""
};
const OFFICES = [
  {label:"Registered Office", city:"Mumbai", lines:["Office No. 306, Crescent Tower Premises","Co-Op Hsg Soc Ltd, Off New Link Road,","Near Morya House, Veera Desai Industrial Estate,","Andheri West, Mumbai - 400053, Maharashtra"]},
  {label:"Corporate Office", city:"New Delhi", lines:["Smile Chamber, 8/19 F/F, Karol Bagh,","Market Lane West, Extn Area, Karol Bagh,","Opp. Freelok Showroom, New Delhi 110005"]},
  {label:"Dubai Office", city:"Dubai", lines:["Office No. 2610, 26th Floor, The Burlington Tower,","Marasi Drive, Business Bay,","Dubai, United Arab Emirates"]}
];
/* Form delivery: every website form (Contact, Discuss a Transaction, Channel Partner, Investor,
   Submit an Opportunity, Careers) is emailed to FORM_TO through FormSubmit (formsubmit.co).
   One-time step: the first submission sends an activation email to FORM_TO; click "Activate Form"
   in that email and every later submission arrives in the inbox directly.
   To use another service, set FORM_ENDPOINT to its JSON endpoint. */
const FORM_TO = "info@blueskycapitalacs.com";
const FORM_ENDPOINT = "https://formsubmit.co/ajax/"+FORM_TO;
const FIELD_LABELS={name:"Full name",email:"Email",company:"Company / organisation",country:"Country",txtype:"Transaction type",enq:"Enquiry type",firm:"Firm type",inv:"Investor type",opp:"Opportunity type",area:"Area of interest",size:"Approximate size",timeline:"Expected timeline",method:"Preferred contact method",phone:"Telephone",message:"Message"};

const MEDIA = {
  hero: {
    embedded: "", // not used in the hosted version
    mp4: "assets/video/hero.mp4",   // background video file
    mp4Mobile: "",    // e.g. "assets/video/hero-720.mp4"   (phones / tablets)
    poster: (typeof HERO_POSTER!=="undefined")?HERO_POSTER:"",   // first frame, shown instantly
    places: []        // optional captions synced to the video: [{t:0,name:"Taj Mahal, Agra"}, ...]
  },
  img: n => IMG[n]   // images are embedded in this file as data URIs (IMG, at the top of this script)
};

/* ========================================================= */
const DISCLAIMER = "Bluesky Capital ACS operates as a business advisory consulting and transaction support firm. The firm does not undertake regulated activities requiring registration unless duly authorised. Regulated capital market activities are undertaken by appropriately registered intermediaries, as applicable. Our services are subject to applicable laws and regulatory requirements.";

const LIFECYCLE = [
  ["Understand","The business, its objectives, constraints and the decision in front of the board."],
  ["Strategise","Compare the available routes against dilution, cost, timing and control."],
  ["Structure","Shape the transaction, instrument terms, materials and documentation plan."],
  ["Connect","Coordinate intermediaries, advisers, counterparties and permitted introductions."],
  ["Execute","Support the process through to completion within the agreed scope."],
  ["Elevate","Review the outcome and proactively identify the next step for the business."]
];
const PROCESS = [
  ["Assess","Understand the business, its objectives and the transaction being considered."],
  ["Evaluate","Compare the available routes against dilution, cost, timing and control."],
  ["Structure","Shape the transaction, the instrument terms and the documentation plan."],
  ["Prepare","Readiness work across financials, governance, approvals and materials."],
  ["Coordinate","Align registered intermediaries, counsel, auditors and stakeholders."],
  ["Execute","Support the process through to completion within the agreed scope."]
];

/* ---------- Service lines ---------- */
const SVC = {
"capital-markets":{n:"Capital Markets & Fundraising",nav:"Capital Markets",img:"financial-services",
  short:"IPOs, FPOs, rights issues, preferential issues and private placements, subject to mandate scope and applicable authorisations.",
  head:"Preparing Businesses for Their Next <em>Capital Milestone.</em>",cta:"Discuss a Capital Raise",
  need:"Businesses evaluating a public or private equity raise need a clear view of readiness, route and timing before they commit to a process. The right route depends on the company’s stage, governance, financial track record and the objective behind the raise.",
  scope:["SME IPO advisory and execution support","Main Board IPO advisory and execution support","FPOs and rights issues","Preferential allotments and private placements","Permitted institutional and other capital-raising transactions","Equity fundraising strategy","Capital-structure and financing advisory"],
  types:[["SME and Main Board IPOs","Readiness review, route selection between SME and Main Board platforms, process preparation and coordination with the appointed intermediaries."],["FPOs, rights and preferential issues","Comparing follow-on, rights and preferential routes against dilution, timing, pricing and investor-base considerations."],["Private placements","Positioning a private raise and preparing for permitted introductions to suitable capital providers."],["Fundraising strategy","Sequencing equity raises against the business plan and capital structure."]],
  who:"Promoter-led and growth-stage companies assessing an SME or Main Board listing, a follow-on issue or a private placement.",
  steps:["Review the company’s stage, track record, governance and the objective behind the raise.","Compare listing, follow-on, rights, preferential and private routes against dilution, timing and cost.","Shape the proposed structure, the equity story and the supporting documentation plan.","Coordinate the appointed intermediaries, auditors, legal counsel and other stakeholders.","Support the process through to completion within the scope that has been agreed."],
  limits:"Advisory and coordination only. Underwriting, placement and other activities requiring authorisation are undertaken only by appropriately registered intermediaries. Scope, timing and outcomes depend on the mandate and on market and regulatory conditions.",
  sub:["ipo","fpo","rights-issue","preferential-issue","private-placement"],rel:["debt-capital","mergers-acquisitions","valuation-financial-advisory"]},
"mergers-acquisitions":{n:"Mergers & Acquisitions",nav:"M&A",img:"real-estate",
  short:"Buy-side and sell-side advisory, valuation support, transaction strategy and execution coordination.",
  head:"Navigate Complexity. <em>Achieve Strategic Objectives.</em>",cta:"Discuss an M&A Mandate",
  need:"Owners and boards weighing an acquisition, a sale or a partnership need disciplined preparation and a structured process, from defining objectives through to coordinating diligence and negotiation.",
  scope:["Buy-side and sell-side advisory","Target identification","Business sales and acquisitions","Transaction strategy and structuring","Valuation and transaction support","Due-diligence coordination","Negotiation and execution support","Strategic partnerships and joint ventures","Corporate restructuring, mergers and demergers","Cross-border strategic transactions"],
  types:[["Sell-side mandates","Preparing a business for sale, positioning it for suitable counterparties and coordinating the process."],["Buy-side mandates","Defining acquisition criteria, identifying potential targets and supporting approach and evaluation."],["Partnerships and restructuring","Structuring joint ventures, strategic partnerships, schemes of arrangement and corporate restructurings."],["Cross-border transactions","Coordinating the legal, tax, regulatory and commercial workstreams of transactions across jurisdictions."]],
  who:"Founders, promoters, boards and corporate teams considering buy-side or sell-side transactions or restructuring.",
  steps:["Clarify why the transaction is being considered and what a good outcome looks like.","Compare sale, acquisition, partnership and standalone alternatives.","Define the structure, valuation range, information materials and process timetable.","Coordinate counterparties, advisers, diligence workstreams and negotiation.","Support signing and completion steps within the agreed scope."],
  limits:"Outcomes depend on counterparties, valuation, due diligence and regulatory approvals. Nothing here implies a guaranteed transaction.",
  frame:["Companies Act, 2013: Sections 230–232","SEBI (SAST) Regulations, 2011 (listed targets)","Competition Act, 2002","FEMA and income-tax considerations"],
  rel:["valuation-financial-advisory","private-capital","capital-markets"]},
"private-capital":{n:"Private Capital & Investor Connectivity",nav:"Private Capital",img:"consumer",
  short:"Fundraising preparation, investor mapping and permitted introductions to potential capital providers.",
  head:"Connecting Financing Strategy With <em>Suitable Capital Sources.</em>",cta:"Discuss Private Capital",
  need:"Fundraising works best when materials, positioning and investor fit are prepared before capital providers are approached. A clear plan helps a business decide what to raise, from whom and on what terms.",
  scope:["Investor mapping","Fundraising preparation and positioning","Investment materials","Permitted introductions to potential capital providers","Angel investors and VC funds","PE firms and family offices","Institutional and strategic corporate investors","Debt capital providers","Founder and promoter liquidity opportunities"],
  types:[["Private raises","Preparing the business, the materials and the investor list for a private equity or structured raise."],["Investor introductions","Permitted introductions to potential capital providers whose focus fits the business."],["Liquidity opportunities","Evaluating founder and promoter liquidity routes where they are permitted."]],
  who:"Companies and promoters preparing a private raise or exploring liquidity.",
  steps:["Define the amount, purpose and timing of the raise and the founders’ priorities.","Compare equity, structured and debt routes and the investor types each would reach.","Prepare positioning, financial materials and the investor map.","Make permitted introductions and coordinate responses and follow-up.","Support negotiation and documentation within the agreed scope."],
  limits:"Introductions are permitted introductions only. No investor commitments or fundraising outcomes are implied or guaranteed.",
  rel:["capital-markets","unlisted-securities","debt-capital"]},
"debt-capital":{n:"Debt Capital & Structured Financing",nav:"Debt Capital",img:"industrials",
  short:"Financing strategy and permitted advisory relating to debentures, corporate bonds, preference shares and other instruments.",
  head:"Financing Structures Aligned With <em>Business Objectives.</em>",cta:"Explore Financing Options",
  need:"Choosing between debt and hybrid instruments depends on issuer eligibility, investor type and the wider capital structure. Debt can complement equity, but only when its terms fit the cash-flow profile and plans of the business.",
  scope:["Debentures: secured, unsecured, non-convertible and convertible","Corporate bonds and listed debt securities","Preference shares and other hybrid instruments","Capital-structure advisory","Issuer eligibility and investor-type considerations","Financing strategy alongside equity"],
  types:[["Instrument selection","Comparing debentures, bonds, preference shares and other instruments against issuer eligibility and the intended investor base."],["Capital-structure review","Assessing the balance of debt and equity against cash flows, covenants and growth plans."],["Financing strategy","Sequencing debt and equity raises across the business’s plan."]],
  who:"Companies assessing debentures, bonds, preference shares or other financing alongside equity.",
  steps:["Review cash flows, existing obligations and the purpose of the financing.","Compare instruments and tenors against eligibility, cost and investor appetite.","Define the proposed structure and the information package.","Coordinate with arrangers, trustees, rating agencies, legal counsel and other participants.","Support the process through to completion within the agreed scope."],
  limits:"Advisory is permitted advisory only, subject to issuer eligibility, investor type and relevant regulations.",
  sub:["debentures","bonds","preference-shares"],rel:["capital-markets","private-capital","valuation-financial-advisory"]},
"unlisted-securities":{n:"Unlisted Securities Transactions",nav:"Unlisted Securities",img:"financial-services",
  short:"Permitted transaction advisory and coordination for eligible unlisted-security opportunities.",
  head:"Navigating Private-Market Transactions <em>With Discipline.</em>",cta:"Enquire About a Transaction",
  need:"Private-market transactions need counterparty verification, documentation discipline and a clear understanding of illiquidity. A structured process protects both sides of the transaction.",
  scope:["Permitted purchase and sale advisory for unlisted shares and securities","Transaction sourcing and counterparty introductions","Private-company investment opportunities","Secondary transactions and shareholder liquidity","Documentation and coordination support","Due-diligence considerations and counterparty verification"],
  types:[["Secondary transactions","Coordinating permitted secondary sales and purchases of eligible unlisted securities."],["Shareholder liquidity","Evaluating liquidity solutions for existing shareholders where they are permitted."],["Counterparty verification","Considering identity, title, authority and information checks before a transaction proceeds."]],
  who:"Shareholders and investors considering eligible purchases or sales of unlisted securities.",
  steps:["Establish the securities, the parties and the objective of the transaction.","Assess eligibility, liquidity, valuation and the permitted routes.","Define the proposed terms, documentation and verification steps.","Coordinate counterparties, advisers and the documentation workstream.","Support completion steps within the agreed scope."],
  limits:"Unlisted securities are illiquid and carry risk. A holder may be unable to sell when it wishes, valuations can be uncertain and information may be limited. Advisory and coordination are provided only where permitted; this is not a recommendation to buy or sell.",
  rel:["private-capital","mergers-acquisitions","valuation-financial-advisory"]},
"valuation-financial-advisory":{n:"Financial Advisory & Valuation",nav:"Financial Advisory",img:"technology",
  short:"Valuation, financial modelling and strategic finance support.",
  head:"Clearer Financial Insight for <em>Better Decisions.</em>",cta:"Discuss an Advisory Requirement",
  need:"Decisions on capital, transactions and strategy are stronger when they rest on a clear model, a considered valuation view and supporting analysis that can be explained to boards, investors and counterparties.",
  scope:["Financial modelling","Business valuation support","Strategic financial consulting","Capital-allocation and financing strategy","Industry and company analysis","Financial due-diligence coordination","Valuation and transaction support"],
  types:[["Financial models","Building and reviewing operating, funding and transaction models."],["Valuation analysis","Presenting valuation ranges and the assumptions that drive them, coordinated with registered valuers where a statutory valuation is required."],["Strategic finance","Supporting capital-allocation and financing decisions."]],
  who:"Management teams, boards and investors who need valuation, modelling or financial analysis.",
  steps:["Define the decision the analysis supports and the information available.","Select the valuation and modelling approaches that fit the business.","Build the model, document assumptions and test the sensitivities.","Review the analysis with management, boards or advisers.","Support the use of the analysis in the transaction or decision within the agreed scope."],
  limits:"Analysis supports decision-making and is not an investment recommendation. Statutory valuations are undertaken by registered valuers where required.",
  rel:["mergers-acquisitions","market-research","capital-markets"]},
"market-research":{n:"Market Research",nav:"Market Research",img:"technology",
  short:"Market, industry and company research, including equity research analysis, to support transactions and decision-making. Analysis only, not recommendations.",
  head:"Independent Analysis. <em>Structured Market Insight.</em>",cta:"Explore Research Capabilities",
  need:"Boards, promoters and transaction teams need research that is structured, sourced and clearly separated from recommendations. Good research makes assumptions visible and allows readers to test them.",
  scope:["Market and industry research","Company and competitive analysis","Equity research analysis (non-recommendatory)","Research to support transactions and valuation","Comparable-company and sector benchmarking","Market-sizing, feasibility and market-entry studies"],
  types:[["Market research","Market size, structure, demand drivers and competitive landscape for a sector or opportunity."],["Company and equity analysis","Business, financial and competitive analysis of individual companies, including equity research analysis."],["Research support","Analytical support for transaction, valuation and strategy teams."]],
  who:"Boards, promoters, management teams and transaction teams that need structured market and company analysis.",
  steps:["Define the question, the audience and how the analysis will be used.","Select sources, comparables and methods, and document them.","Prepare the analysis with assumptions and limitations stated.","Review with the accountable author before release.","Share the analysis within the agreed scope and update it when needed."],
  limits:"Research is analysis only and is not investment advice or a recommendation to buy, sell or hold any security. Bluesky Capital ACS does not provide buy-side or sell-side advisory, and publication and distribution of research remain subject to applicable registration and regulatory requirements.",
  rel:["valuation-financial-advisory","mergers-acquisitions","capital-markets"]}
};
const SVC_ORDER=["capital-markets","mergers-acquisitions","private-capital","debt-capital","unlisted-securities","valuation-financial-advisory","market-research"];

/* ---------- Instruments (sub-pages) ---------- */
const INS = {
ipo:{p:"capital-markets",short:"IPO",title:"Initial Public Offering",line:"SME and Main Board listings: readiness, structure and execution support.",
  head:"A Structured Approach to <em>Public-Market Readiness.</em>",cta:"Discuss an IPO",
  intro:"A public listing changes how a company is owned, governed and valued. We help promoters and boards assess readiness, choose between the SME platform and the Main Board, and move through the process in coordination with the registered intermediaries appointed for the issue.",
  scope:["Listing-readiness review: financials, governance and track record","Route selection between SME platform and Main Board","Issue structure: fresh issue, offer for sale, size and use of proceeds","Pre-IPO capital and corporate restructuring","Coordination with merchant bankers, legal counsel, auditors and the RTA","Support for offer-document preparation alongside appointed intermediaries","Post-listing compliance readiness"],
  who:"Promoter-led and growth-stage companies evaluating an SME or Main Board listing.",
  frame:["Companies Act, 2013","SEBI (ICDR) Regulations, 2018","SEBI (LODR) Regulations, 2015","Stock exchange listing norms"],rel:["fpo","preferential-issue","private-placement"]},
fpo:{p:"capital-markets",short:"FPO",title:"Follow-on Public Offer",line:"Additional public capital for listed companies.",
  head:"Evaluating the Right Route for <em>Additional Capital.</em>",cta:"Discuss a Fundraising Requirement",
  intro:"For a listed company, a follow-on offer is one of several routes to new equity. We help management compare it against the alternatives, then support structuring and execution with the intermediaries appointed for the issue.",
  scope:["Comparison of FPO against rights, preferential and other routes","Issue size, timing and pricing considerations","Use-of-proceeds and capital-structure analysis","Investor-communication and positioning materials","Coordination of appointed intermediaries and advisers","Documentation and process-timeline support"],
  who:"Listed companies seeking further equity capital from public investors.",
  frame:["Companies Act, 2013","SEBI (ICDR) Regulations, 2018","SEBI (LODR) Regulations, 2015"],rel:["ipo","rights-issue","preferential-issue"]},
"rights-issue":{p:"capital-markets",short:"Rights",title:"Rights Issue",line:"Capital from existing shareholders, in proportion to their holdings.",
  head:"Raising Capital From the Shareholders Who <em>Already Believe</em> in the Business.",cta:"Discuss a Fundraising Requirement",
  intro:"A rights issue offers new shares to existing shareholders in proportion to their holdings. Getting the ratio, price, timetable and promoter participation right is central to a well-subscribed issue. We support listed and unlisted companies through each stage.",
  scope:["Rights ratio and issue-price considerations","Promoter participation and subscription planning","Renunciation mechanics and timetable design","Board and shareholder approval sequencing","Letter-of-offer preparation support with appointed intermediaries","Allotment and post-issue compliance coordination"],
  who:"Listed and unlisted companies raising equity from their existing shareholder base.",
  frame:["Companies Act, 2013: Section 62(1)(a)","SEBI (ICDR) Regulations, 2018 (listed)","SEBI (LODR) Regulations, 2015"],rel:["preferential-issue","fpo","preference-shares"]},
"preferential-issue":{p:"capital-markets",short:"Preferential",title:"Preferential Issue",line:"Allotment of securities to identified investors or promoters.",
  head:"Bringing In <em>the Right Investors</em>, on the Right Terms.",cta:"Discuss a Fundraising Requirement",
  intro:"A preferential issue allots shares, convertible securities or warrants to identified persons, such as strategic investors, promoters or financial investors. We help structure the allotment, plan approvals and coordinate the process to completion.",
  scope:["Allottee identification and instrument selection","Pricing considerations and valuation coordination","Convertible securities and warrant structures","Board, shareholder and exchange approval sequencing","Lock-in, disclosure and post-allotment compliance","Coordination with valuers, counsel and company secretaries"],
  who:"Listed and unlisted companies allotting securities to strategic, financial or promoter investors.",
  frame:["Companies Act, 2013: Sections 42 & 62(1)(c)","Companies (Share Capital and Debentures) Rules, 2014","SEBI (ICDR) Regulations, 2018: Chapter V (listed)","FEMA, where non-residents are involved"],rel:["rights-issue","private-placement","preference-shares"]},
"private-placement":{p:"capital-markets",short:"Placement",title:"Private Placement",line:"Offers of securities to a select group of identified investors.",
  head:"Raising Capital From <em>Selected Investors.</em>",cta:"Discuss Private Capital",
  intro:"A private placement offers securities to a select group of identified persons rather than the public. Preparation, investor fit and procedural discipline determine how smoothly it runs. We support positioning, structuring and coordination of the process.",
  scope:["Positioning and investment materials","Identification of suitable investor categories","Instrument and term selection","Offer and allotment process sequencing","Coordination with counsel and company secretaries","Post-allotment filings coordination"],
  who:"Companies raising equity, hybrid or debt capital from identified investors.",
  frame:["Companies Act, 2013: Section 42","Companies (Prospectus and Allotment of Securities) Rules, 2014","SEBI (ICDR) Regulations, 2018 (listed)"],rel:["preferential-issue","debentures","ipo"]},
debentures:{p:"debt-capital",short:"Debentures",title:"Issue of Debentures",line:"Secured, unsecured and convertible debentures.",
  head:"Debt Structured Around <em>the Business</em>, Not the Other Way Round.",cta:"Explore Financing Options",
  intro:"Debentures let a company borrow on terms designed around its cash flows, security and growth plans, without diluting ownership unless they convert. We support instrument design, the choice between private placement and public issue, and coordination with every party involved.",
  scope:["Instrument selection: secured, unsecured, non-convertible or convertible","Tenor, coupon, redemption and security structure","Private placement versus public issue assessment","Coordination with debenture trustees and credit rating agencies","Documentation and approvals support","Capital-structure and cash-flow analysis"],
  who:"Companies seeking debt financing that fits their cash-flow profile and capital structure.",
  frame:["Companies Act, 2013: Sections 42 & 71","Companies (Share Capital and Debentures) Rules, 2014","SEBI (NCS) Regulations, 2021 (listed)"],rel:["bonds","preference-shares","private-placement"]},
bonds:{p:"debt-capital",short:"Bonds",title:"Issue of Bonds",line:"Corporate bonds and listed debt securities.",
  head:"Accessing <em>Debt Capital</em> at Scale.",cta:"Explore Financing Options",
  intro:"Corporate bonds open access to a wider base of debt investors. Issuer eligibility, credit rating, investor appetite and the listing route all shape the outcome. We help issuers prepare and coordinate the process with the registered intermediaries involved.",
  scope:["Issuer eligibility and readiness assessment","Instrument terms: tenor, coupon and repayment profile","Credit-rating process coordination","Listing route and investor-base considerations","Coordination with arrangers, trustees and counsel","Ongoing disclosure and servicing readiness"],
  who:"Established companies seeking to raise debt capital from institutional and other investors.",
  frame:["Companies Act, 2013","SEBI (NCS) Regulations, 2021","SEBI (LODR) Regulations, 2015"],rel:["debentures","preference-shares","fpo"]},
"preference-shares":{p:"debt-capital",short:"Preference",title:"Issue of Preference Shares",line:"Hybrid capital between equity and debt.",
  head:"Hybrid Capital, <em>Precisely Designed.</em>",cta:"Explore Financing Options",
  intro:"Preference shares sit between equity and debt. They carry priority on dividends and capital repayment, with terms that can be shaped around both investor and promoter objectives. We support term design, approvals and execution.",
  scope:["Term design: dividend, redemption and conversion features","Cumulative, non-cumulative, participating and convertible structures","Balancing investor protections with promoter control","Pricing and valuation coordination","Approvals and allotment process support","Cross-border considerations for non-resident investors"],
  who:"Companies and investors seeking capital with defined priority and flexible terms.",
  frame:["Companies Act, 2013: Sections 42, 55 & 62","Companies (Share Capital and Debentures) Rules, 2014","FEMA (Non-Debt Instruments) Rules, 2019"],rel:["preferential-issue","debentures","rights-issue"]}
};

const SPECTRUM=[
 {k:"ipo",n:"IPO",from:"New public investors, on first listing",own:"Fresh issue dilutes; offer for sale transfers existing shares",claim:"Equity: residual ownership",use:"Growth capital, listing and liquidity"},
 {k:"fpo",n:"FPO",from:"Public investors, after listing",own:"Dilutes existing shareholders",claim:"Equity: residual ownership",use:"Further growth or balance-sheet capital"},
 {k:"rights-issue",n:"Rights Issue",from:"Existing shareholders, pro rata",own:"Dilutes only holders who do not take up their rights",claim:"Equity: residual ownership",use:"Capital from the existing base"},
 {k:"preferential-issue",n:"Preferential Issue",from:"Identified investors or promoters",own:"Dilutes existing shareholders",claim:"Equity or convertible securities",use:"Strategic or promoter capital"},
 {k:"preference-shares",n:"Preference Shares",from:"Investors seeking priority terms",own:"Limited dilution unless convertible",claim:"Priority on dividend and capital over equity",use:"Hybrid, flexible capital"},
 {k:"debentures",n:"Debentures",from:"Lenders and investors, often by private placement",own:"No dilution unless convertible",claim:"Debt: interest and repayment obligations",use:"Financing aligned to cash flows"},
 {k:"bonds",n:"Bonds",from:"Institutional and wider debt investors",own:"No dilution",claim:"Debt: interest and repayment obligations",use:"Debt capital at scale"}
];

/* ---------- Industries ---------- */
const IND = {
technology:{n:"Technology & Enterprise Software",nav:"Technology",img:"technology",
  short:"Financing growth across enterprise software, semiconductors and chips, strategic partnerships and business-model transitions.",
  ov:"Technology and enterprise-software businesses tend to scale quickly, and their financing and ownership questions change just as quickly. The sector now spans software, cloud and data platforms as well as a fast-growing hardware layer: semiconductors, chip design, electronics manufacturing and the supply chains behind them. Founders and boards weigh funding rounds, strategic partnerships and liquidity alongside the operating plan.",
  focus:["Enterprise software & SaaS","Semiconductors & chip design","Electronics manufacturing (EMS)","Assembly, testing & packaging (OSAT)","Cloud, data & AI platforms","IT & digital services"],
  spot:{t:"Semiconductors <em>&amp; Chips</em>",p:"India&rsquo;s semiconductor and electronics ecosystem is attracting growing attention, from chip design and embedded systems to assembly, testing and packaging, and component manufacturing. These businesses are capital-intensive, technology-led and closely linked to global supply chains and government incentive schemes, which makes financing structure, partner selection and valuation especially important.",
    l:["Chip design, fabless and embedded-systems companies","Assembly, testing, marking and packaging (ATMP / OSAT)","Electronics manufacturing services and components","Equipment, materials and specialty suppliers to the chip supply chain"]},
  needs:[["Growth financing","Equity or structured capital to support expansion, product investment and market entry."],["Strategic partnerships","Evaluating distribution, technology and ownership partnerships against long-term objectives."],["Business-model transitions","Preparing financials and positioning when a business moves between product, subscription or platform models."],["Shareholder liquidity","Considering secondary transactions for founders and early investors, where permitted."],["Semiconductor &amp; hardware capex","Funding chip-design teams, assembly, testing and electronics-manufacturing capacity, often alongside incentive-linked project timelines."],["Joint ventures &amp; technology tie-ups","Structuring partnerships with domestic and global technology, foundry and supply-chain partners."]],
  cons:["Quality and visibility of recurring revenue","Valuation approaches suited to growth and margin profile","Investor fit, governance and information-rights expectations","Data, intellectual-property and cross-border regulatory considerations","Capital intensity, technology cycles and customer-qualification timelines in hardware","Incentive-scheme eligibility and global supply-chain dependencies"],
  svc:["capital-markets","private-capital","mergers-acquisitions","valuation-financial-advisory"]},
industrials:{n:"Industrials & Manufacturing",nav:"Industrials",img:"industrials",
  focus:["Engineering &amp; capital goods","Auto &amp; auto components","Chemicals &amp; materials","Contract manufacturing","Logistics &amp; warehousing"],
  spot:{t:"Manufacturing <em>&amp; Supply-Chain Growth</em>",p:"Manufacturing businesses are expanding capacity, upgrading technology and integrating into domestic and global supply chains, supported by production-linked incentive schemes and a growing focus on exports and import substitution. These moves typically call for phased capital investment, careful working-capital planning and, often, strategic partners.",l:["Capacity expansion and plant modernisation","Automation, digitisation and Industry 4.0 upgrades","Export-oriented and import-substitution manufacturing","Vendor consolidation and supply-chain acquisitions"]},
  short:"Capital investment, expansion strategy and ownership transitions.",
  ov:"Industrial and manufacturing businesses are capital-intensive and often promoter-led. Decisions on capacity, technology and succession carry long lead times and call for carefully considered financing structures.",
  needs:[["Capital investment","Funding capacity expansion, modernisation and working-capital cycles."],["Expansion strategy","Assessing organic growth against acquisition, partnership or joint-venture routes."],["Ownership transitions","Succession planning, promoter liquidity and partial or full exits."],["Capital-structure review","Balancing equity, debt and internal accruals."],["Incentive-linked projects","Structuring financing for capacity linked to production-linked incentive and similar schemes, subject to eligibility."]],
  cons:["Asset intensity and working-capital requirements","Cyclicality and order-book visibility","Promoter succession and governance","Regulatory, environmental and trade considerations","Incentive-scheme eligibility and performance conditions"],
  svc:["capital-markets","debt-capital","mergers-acquisitions","valuation-financial-advisory"]},
healthcare:{n:"Healthcare & Life Sciences",nav:"Healthcare",img:"healthcare",
  focus:["Hospitals &amp; clinics","Pharmaceuticals","Medical devices &amp; diagnostics","Health-tech","Contract research &amp; manufacturing"],
  spot:{t:"Care Delivery, Pharma <em>&amp; Health-Tech</em>",p:"Healthcare spans hospital and diagnostic networks, pharmaceutical and API manufacturing, medical devices and a growing health-tech segment. Expansion often runs through new facilities, regional consolidation and partnerships, each with its own regulatory approvals and capital profile.",l:["Hospital, clinic and diagnostic-chain expansion","Pharmaceutical, API and formulation manufacturing","Medical devices, consumables and diagnostics","Health-tech, tele-health and digital-care platforms"]},
  short:"Financing growth, strategic acquisitions and business development.",
  ov:"Healthcare and life-sciences businesses operate under regulatory, reimbursement and development timelines that shape how and when capital is needed.",
  needs:[["Growth financing","Funding facilities, capacity, research and commercial expansion."],["Strategic acquisitions","Evaluating bolt-on, platform and consolidation opportunities."],["Business development","Partnerships, licensing and distribution arrangements."],["Investor introductions","Preparing materials for permitted conversations with suitable capital providers."],["Facility expansion","Funding new hospitals, laboratories, plants and capacity, often in phases."]],
  cons:["Regulatory approvals and compliance timelines","Reimbursement, pricing and payer dynamics","Capital intensity of development or capacity build-out","Intellectual property and partnership structures","Quality certifications and regulatory inspections"],
  svc:["private-capital","mergers-acquisitions","capital-markets","valuation-financial-advisory"]},
consumer:{n:"Consumer & Business Services",nav:"Consumer & Services",img:"consumer",
  focus:["Consumer brands &amp; D2C","Retail &amp; food services","Education &amp; training","Business &amp; professional services","Hospitality &amp; travel"],
  spot:{t:"Brands, Retail <em>&amp; Services Growth</em>",p:"Consumer brands, direct-to-consumer businesses, retail and food-service chains, and business-services companies grow through new channels, new geographies and acquisitions. Investors look closely at brand strength, repeat customers and unit economics before committing capital.",l:["Direct-to-consumer and omni-channel brands","Retail, quick-service and food-service chains","Education, training and skilling businesses","Business, professional and outsourced services"]},
  short:"Growth financing, consolidation and shareholder liquidity.",
  ov:"Consumer and business-services companies compete on brand, distribution and execution. Financing and ownership decisions often follow expansion, consolidation and changes in the shareholder base.",
  needs:[["Growth financing","Capital for new markets, channels, outlets and capabilities."],["Consolidation","Evaluating acquisitions and roll-ups in fragmented markets."],["Shareholder liquidity","Options for early investors and promoters, where permitted."],["Valuation perspective","Understanding how brand, unit economics and growth are viewed by investors."],["Channel expansion","Capital for new stores, marketplaces, distribution and export channels."]],
  cons:["Brand strength and channel economics","Unit economics and scalability","Fragmentation and consolidation opportunities","Founder and early-investor liquidity expectations","Customer acquisition cost, retention and working capital"],
  svc:["private-capital","mergers-acquisitions","unlisted-securities","capital-markets"]},
"real-estate-infrastructure":{n:"Real Estate & Infrastructure",nav:"Real Estate & Infra",img:"real-estate",
  focus:["Residential &amp; commercial","Industrial parks &amp; warehousing","Roads, ports &amp; transport","Urban infrastructure","Data centres"],
  spot:{t:"Real Assets <em>&amp; Infrastructure Platforms</em>",p:"Residential and commercial developers, warehousing and industrial parks, data centres and transport and urban-infrastructure projects depend on long-dated capital and disciplined project structures. Platform-level capital, joint ventures and asset-backed debt are common routes.",l:["Residential, commercial and mixed-use development","Warehousing, logistics and industrial parks","Data centres and digital infrastructure","Roads, ports, transport and urban infrastructure"]},
  short:"Capital structures, investment analysis and strategic transactions.",
  ov:"Real-estate and infrastructure businesses rely on long-duration assets, project cash flows and carefully layered capital structures.",
  needs:[["Capital structures","Balancing equity, debt and project-level financing."],["Investment analysis","Assessing asset-level returns, leverage and cash-flow profiles."],["Strategic transactions","Platform sales, joint ventures and portfolio transactions."],["Debt instruments","Debentures and bonds structured around project and asset cash flows."],["Platform and JV capital","Bringing in strategic or financial partners at platform or project level."]],
  cons:["Project versus platform financing","Approvals, permitting and execution timelines","Leverage, covenants and refinancing risk","Valuation of long-duration and income-producing assets","Suitability of investment-trust structures (REITs and InvITs), where relevant"],
  svc:["debt-capital","private-capital","mergers-acquisitions","valuation-financial-advisory"]},
"energy-climate":{n:"Energy & Climate",nav:"Energy & Climate",img:"energy-climate",
  short:"Financing strategies for renewable energy, electric mobility, sustainable development and energy-transition infrastructure.",
  ov:"Energy and climate-related businesses combine long-life assets, policy-driven economics and significant upfront capital. The transition spans renewable generation, energy storage, electric mobility and the wider sustainable-development agenda, each with its own capital cycle. Financing structures need to reflect construction, operating and offtake risks.",
  focus:["Solar &amp; wind","Battery &amp; energy storage","Electric vehicles &amp; charging","Green hydrogen &amp; bio-energy","Energy efficiency","Sustainable development &amp; ESG"],
  spot:{t:"Renewable Energy, EV <em>&amp; Sustainable Development</em>",p:"Solar, wind, hybrid and storage projects, electric-vehicle manufacturing and charging networks, and businesses built around sustainability are reshaping how energy is produced and used. They typically need long-tenor capital, credible offtake or demand visibility, and structures that can bring in strategic, institutional and sustainability-focused capital.",
    l:["Solar, wind, hybrid and battery-storage projects","Electric vehicles, components, batteries and charging infrastructure","Green hydrogen, bio-energy and energy-efficiency businesses","Sustainable-development initiatives, including green and sustainability-linked financing"]},
  needs:[["Project and platform financing","Structuring equity and debt across development, construction and operation."],["Growth capital","Funding capacity additions, manufacturing and technology deployment."],["Strategic partnerships","Joint ventures, asset acquisitions and platform transactions."],["Debt instruments","Debentures and bonds aligned with long-duration cash flows."],["EV &amp; clean-mobility capital","Funding vehicle, component, battery and charging-network expansion from development to scale-up."],["Sustainable finance","Positioning businesses for green, sustainability-linked and impact-oriented capital, subject to eligibility."]],
  cons:["Policy, tariff and offtake visibility","Construction and commissioning risk","Long-duration cash flows and refinancing","Technology and counterparty considerations","ESG disclosure, impact measurement and green-financing eligibility","Battery technology, raw-material and supply-chain considerations"],
  svc:["debt-capital","capital-markets","mergers-acquisitions","private-capital"]},
"financial-services":{n:"Financial Services",nav:"Financial Services",img:"financial-services",
  focus:["NBFCs &amp; lending platforms","Fintech &amp; payments","Insurance &amp; broking","Asset &amp; wealth management","Microfinance"],
  spot:{t:"Lending, Fintech <em>&amp; Financial Platforms</em>",p:"NBFCs, fintech and payments companies, insurance and broking businesses, and asset and wealth managers grow within licensing and capital-adequacy frameworks. Capital raising, partnerships and ownership changes need to be planned around regulatory approvals from the outset.",l:["NBFCs, housing-finance and lending platforms","Fintech, payments and digital-lending partnerships","Insurance distribution and broking","Asset, wealth and investment-management businesses"]},
  short:"Corporate finance, strategic growth and transaction-related advisory.",
  ov:"Financial-services businesses operate within capital-adequacy, licensing and governance requirements that shape every financing and ownership decision.",
  needs:[["Capital raising","Equity, hybrid and debt capital to support growth and regulatory capital requirements."],["Strategic growth","Evaluating acquisitions, partnerships and new business lines."],["Ownership changes","Stake sales, investor entry and restructuring, subject to applicable approvals."],["Valuation support","Valuation perspectives that reflect regulatory and balance-sheet considerations."],["Co-lending and distribution partnerships","Evaluating partnerships with banks and other institutions, subject to regulatory requirements."]],
  cons:["Regulatory capital and licensing requirements","Change-of-control approvals","Asset quality and balance-sheet composition","Governance and fit-and-proper expectations","Technology, data-protection and outsourcing requirements"],
  svc:["capital-markets","debt-capital","mergers-acquisitions","valuation-financial-advisory"]}
};
const IND_ORDER=["technology","industrials","healthcare","consumer","real-estate-infrastructure","energy-climate","financial-services"];

/* ---------- Forms ---------- */
const TX_TYPES=["IPO (SME or Main Board)","FPO","Rights issue","Preferential issue","Private placement","Mergers and acquisitions","Debentures","Bonds","Preference shares","Private capital","Unlisted securities","Financial advisory and valuation","Other"];
const FORMS={
 discuss:{title:"Discuss a Transaction",submit:"Submit Transaction Enquiry",fields:["name","email","company","country","txtype","size","timeline","message","method","phone"],typeLabel:"Transaction type",types:TX_TYPES,msg:"Brief description"},
 contact:{title:"Contact",submit:"Send Enquiry",fields:["name","email","company","country","enq","message","phone"],typeLabel:"Enquiry type",types:["Capital raising","IPO or other corporate action","Mergers and acquisitions","Debt financing","Unlisted securities","Financial advisory and research","Channel partnership","Careers","General enquiry"],msg:"Message"},
 partner:{title:"Channel Partner Enquiry",submit:"Apply to Become a Channel Partner",fields:["name","email","company","country","firm","message","phone"],typeLabel:"Firm type",types:["Accounting firm","Company-secretarial firm","Legal firm","Corporate finance adviser","Research professional","Other service provider"],msg:"About your firm and how you would like to collaborate",companyLabel:"Firm name"},
 investor:{title:"Investor Enquiry",submit:"Send Investor Enquiry",fields:["name","email","company","country","inv","message"],typeLabel:"Investor type",types:["Angel investor","VC fund","PE firm","Family office","Institutional investor","Strategic corporate investor","Debt capital provider"],msg:"Your enquiry",companyLabel:"Organisation"},
 opportunity:{title:"Submit an Opportunity",submit:"Submit Opportunity",fields:["name","email","company","country","opp","size","timeline","message"],typeLabel:"Opportunity type",types:["Financing requirement","Potential acquisition","Business sale","Strategic transaction"],msg:"Brief description of the opportunity"},
 eoi:{title:"Expression of Interest",submit:"Submit Expression of Interest",fields:["name","email","country","area","message","phone"],typeLabel:"Area of interest",types:["Capital markets","Investment banking / corporate finance","Research and valuation","Investor and partner relations","Technology and data","Operations and compliance"],msg:"Tell us about your background and interests"}
};

/* ---------- Leadership & team ---------- */
const COMPANY_LINKEDIN="https://www.linkedin.com/company/blue-sky-capital-acs/";
const TEAM=[
  /* LinkedIn and email buttons appear on a card automatically once linkedin / email are filled in below. */
  {k:"shakeel",name:"Shakeel Latif Khan",role:"Founder & Managing Partner",group:"lead",linkedin:"https://www.linkedin.com/in/shakeel-latif-khan-63697a443",email:"shakeel@blueskycapitalacs.com"},
  {k:"adishesh",name:"Adishesh Narain",role:"Founder - Finance & M&A Expert",group:"lead"},
  {k:"priyansh",name:"Priyansh Malik",role:"Co-Founder & CEO",group:"lead",linkedin:"https://www.linkedin.com/in/priyanshmalik108",email:"priyansh@blueskycapitalacs.com"},
  {k:"piyush",name:"Piyush Choudhary",role:"Co-Founder & COO",group:"lead",linkedin:"https://www.linkedin.com/in/piyush-choudhary-a01p",email:"piyush@blueskycapitalacs.com"},
  {k:"afsar",name:"Mohammad Afsar",role:"Vice President - M&A",group:"lead",linkedin:"https://www.linkedin.com/in/afsar-mohammad-b12aa6235",email:"afsar@blueskycapitalacs.com"},
];

/* Advisory Board section on the Leadership page is hidden (it now has its own page); set to true to show it again. */
const SHOW_ADVISORY_BOARD=false;
/* Leadership / team page order (keys from TEAM). Members marked hidden:true in TEAM are not shown anywhere. */
const TEAM_ORDER=["shakeel","adishesh","priyansh","piyush","afsar"];
const teamList=()=>TEAM_ORDER.map(k=>TEAM.find(m=>m.k===k)).filter(m=>m&&!m.hidden);
/* Strategic partner section (Istakhar Naseer Siddiqui) on the Leadership/About pages and in the PDFs; set to false to hide it. (Not shown on the home page.) */
const SHOW_PARTNER=false;
/* Advisory Board page - grouped into sub-tabs by "cat" (see AB_GROUPS); order below is the display order.
   {k:"photo-key", cat:"global|financial|legal", name:"", role:"", tag:"", loc:"", sum:"", short:"", hl:[], chips:[], linkedin:""}  (photo goes in IMG as "team-"+k) */
const AB_GROUPS=[
  {id:"capital",nav:"Capital Markets &amp; Securities Law",eb:"Capital Markets &amp; Securities Law Counsel",h:"Capital Markets &amp; Securities Law <em>Counsel</em>",pdf:"Capital Markets & Securities Law <em>Counsel.</em>",p:"Counsel on IPOs and DRHPs, securities and corporate law, regulatory compliance and capital market transactions."},
  {id:"global",nav:"Global &amp; Cross-Border",eb:"Global &amp; Cross-Border Advisory Desk",h:"Global &amp; Cross-Border <em>Advisory Desk</em>",pdf:"Global & Cross-Border <em>Advisory Desk.</em>",p:"Guidance on international business, cross-border markets, real estate, technology, investments and corporate strategy."},
  {id:"secretarial",nav:"Secretarial &amp; Compliance",eb:"Secretarial &amp; Compliance Desk",h:"Secretarial &amp; Compliance <em>Desk</em>",pdf:"Secretarial & Compliance <em>Desk.</em>",p:"Guidance on secretarial audit, company law and SEBI compliance, mergers and NCLT matters, and listing due diligence."},
  {id:"legal",nav:"Legal Advisors",eb:"Legal Advisors",h:"Meet our Legal <em>Advisors</em>",pdf:"Meet our Legal <em>Advisors.</em>",p:"Guidance on entertainment, media and IP law, litigation and commercial disputes."},
  {id:"faveo",nav:"Faveo Advisory Services",eb:"Faveo Advisory Services Pvt. Ltd.",h:"Faveo Advisory <em>Services</em>",pdf:"Faveo Advisory <em>Services.</em>",p:"An IPO advisory and capital markets consultancy guiding companies from IPO readiness to listing on BSE SME, NSE Emerge and the Main Board, across DRHP documentation, SEBI ICDR compliance, valuation and post-listing support."}
];
const ADVISORY_BOARD=[
  {k:"adv-parvindra",cat:"capital",linkedin:"https://www.linkedin.com/in/parvindra-nautiyal-628748181",name:"CS Parvindra Nautiyal",role:"Company Secretary &amp; Advocate &middot; Managing Partner, A Biz Chancellor",tag:"Corporate Law, Capital Markets &amp; IPOs",loc:"",
   sum:"A Company Secretary and Advocate, Parvindra is Managing Partner of A Biz Chancellor, a law and corporate advisory firm specialising in corporate law, capital markets, securities regulation and corporate restructuring. He brings extensive experience across the IPO ecosystem, advising companies on SME and Main Board IPOs, legal and secretarial due diligence, DRHP preparation and review, pre-IPO and post-IPO compliance and regulatory matters. Under his leadership, A Biz Chancellor has been recognised in Bloomberg&rsquo;s Global Legal Advisor League Tables, ranking 17th in India Equity Offerings for FY 2025.",
   short:"Company Secretary &amp; Advocate; Managing Partner, A Biz Chancellor. Advises on SME and Main Board IPOs, DRHPs, securities law, NCLT matters and mergers.",
   hl:["Managing Partner, A Biz Chancellor (corporate law &amp; capital markets advisory)","Ranked 17th in India Equity Offerings, Bloomberg Global Legal Advisor League Tables, FY 2025","SME &amp; Main Board IPOs: DRHP preparation and review, legal &amp; secretarial due diligence, listing","NCLT / NCLAT litigation, fast-track and NCLT-approved mergers, amalgamations and restructuring"],
   chips:["Capital Markets &amp; IPOs","Securities Law","Corporate Litigation","Mergers &amp; Restructuring","Corporate Governance"]},
  {k:"istakhar",cat:"global",name:"Istakhar Naseer Siddiqui",role:"Chief Business Officer &middot; Royal Returns Investments LLC",tag:"Investor Relations &amp; Strategic Development",loc:"",
   sum:"Istakhar Naseer Siddiqui is Chief Business Officer at Royal Returns Investments LLC, covering India &amp; Asia markets, with responsibility for investor relations and strategic development.",
   short:"Chief Business Officer at Royal Returns Investments LLC, covering India &amp; Asia markets, investor relations and strategic development.",
   hl:["Chief Business Officer &amp; Strategic Partner &mdash; India &amp; Asia Markets, Royal Returns Investments LLC","Investor Relations &amp; Strategic Development &mdash; Royal Returns Investments LLC"],
   chips:["Investor Relations","Strategic Development","India &amp; Asia Markets"]},
  {k:"adv-manish",cat:"global",name:"Manish G. Jain",role:"International Business Consultant",tag:"International Trade &amp; Strategic Growth",loc:"Dubai, UAE &middot; India",
   sum:"A seasoned international business strategist with more than 15 years in business administration and marketing, over 12 years in import-export consultancy and more than 7 years in the aviation and airport sector. Manish connects businesses, markets and resources across India, the Middle East, Africa, Malaysia, Hong Kong and Europe, with a track record of opening new markets, building strategic partnerships and driving sustainable revenue growth.",
   short:"International business strategist with 15+ years in business development and 12+ years in import-export consultancy across India, the Middle East, Africa, Asia and Europe.",
   hl:["15+ years in business administration &amp; marketing","12+ years in international import-export consultancy","7+ years in aviation &amp; airports, including commercial development and BOT / PPP proposals","Market exposure across India, the Middle East, Africa, Malaysia, Hong Kong &amp; Europe"],
   chips:["International Trade","Market Expansion","Strategic Partnerships","Sourcing &amp; Procurement","Infrastructure &amp; Aviation"]},
  {k:"adv-abhijeet",cat:"global",name:"Abhijeet Rajendra Chaudhari",role:"Consulting Director, The Cosmos Co-operative Bank Ltd. &middot; Fintech &amp; Financial Restructuring Consultant",tag:"Banking, Fintech &amp; Restructuring",loc:"Pune, India",
   sum:"A former Manager at the Reserve Bank of India, Abhijeet brings more than a decade of experience across banking operations, regulatory compliance, debt and equity structuring and corporate turnaround advisory. As Consulting Director at The Cosmos Co-operative Bank Ltd., he serves as a senior strategic advisor to the Board of Directors and Executive Management, guiding institutional strategy, risk governance and RBI compliance, corporate credit and structured finance, stressed-asset resolution under the IBC, and treasury and institutional partnerships. He founded two fintech advisory firms delivering project funding and restructuring solutions to MSMEs and corporates, and currently leads the financial and technical restructuring of a multi-sector group spanning mining, textiles and infrastructure.",
   short:"Former RBI Manager and founder of two fintech advisory firms; 10+ years in banking, debt &amp; equity structuring and corporate restructuring.",
   hl:["Consulting Director, The Cosmos Co-operative Bank Ltd.: strategic advisor to the Board and Executive Management on strategy, risk governance and RBI compliance","Former Manager, Central Vigilance Cell &amp; Banking Operations, Reserve Bank of India (2016&ndash;2021)","Stressed assets &amp; IBC: NPA resolution, Section 12A settlements, white-knight restructurings and NCLT/DRT matters","Corporate credit &amp; structured finance: large-ticket, syndicated and consortium lending","Founder &amp; Principal Consultant, Vignaharta Fincon Pvt. Ltd. and Karmanya Associates Pvt. Ltd.","Fintech Consultant, Muchalla Group: group-wide financial restructuring (mining, textiles, infrastructure)","Treasury, trade finance and ECB advisory; partnerships with banks, NBFCs and co-lending partners","Executive MBA, Symbiosis Institute of Management Studies, Pune"],
   chips:["Debt &amp; Equity Structuring","Corporate Restructuring","Stressed Assets &amp; IBC","MSME Funding","Banking Compliance","Fintech Advisory"]},
  {k:"adv-siddharth",cat:"global",name:"Siddharth Bhardwaj",role:"Entrepreneur &amp; Angel Investor",tag:"Real Estate, Investments &amp; Wealth Management",loc:"",
   sum:"Siddharth Bhardwaj is an entrepreneur and angel investor with 16 years of real estate experience across Dubai, Europe, the US and the UK. He runs 14 companies &mdash; nine in Dubai, one in Europe and four in India &mdash; along with a manufacturing company in China. He invests in startups, builds and scales businesses, and pursues company exits at higher valuations. He also manages wealth portfolios for select billionaire clients worldwide.",
   short:"Entrepreneur and angel investor with 16 years of real estate experience across Dubai, Europe, the US and the UK; runs companies in Dubai, Europe, India and China.",
   hl:["16 years of real estate experience across Dubai, Europe, the US and the UK","Runs 14 companies: nine in Dubai, one in Europe and four in India, plus a manufacturing company in China","Angel investor: invests in startups, builds and scales businesses, and pursues exits at higher valuations","Manages wealth portfolios for select billionaire clients worldwide"],
   chips:["Real Estate","Angel Investing","Business Building","Exits &amp; Valuations","Wealth Management","Cross-Border Business"]},
  {k:"adv-rahul",cat:"global",name:"Rahul Dubey",role:"Senior Investment Banking &amp; Equity Capital Markets Professional",tag:"Equity Capital Markets &amp; Investment Banking",loc:"Mumbai, India",
   sum:"An investment banking leader with nearly two decades in equity capital markets, corporate advisory and institutional equity placements. Since 2011 Rahul has co-founded and led a Mumbai-based boutique advisory firm executing equity placements with HNIs, PMS funds, family offices and institutional investors, alongside pre-IPO and IPO work and market-making for small and mid-cap companies. He began his career at Motilal Oswal Securities, rising to Associate Vice President in the investment banking division.",
   short:"Nearly two decades in equity capital markets, IPO and pre-IPO advisory and institutional placements; former AVP, Motilal Oswal Securities.",
   hl:["Co-Founder &amp; Managing Partner, boutique financial advisory firm (2011&ndash;present)","Former Associate Vice President, Motilal Oswal Securities Ltd. (2005&ndash;2011)","Deal experience across M&amp;A, joint ventures, reverse mergers, PE and institutional placements","MBA (Finance), Welingkar Institute, Mumbai &middot; Certified Financial Planner"],
   chips:["Equity Capital Markets","Pre-IPO &amp; IPO","Institutional Placements","Market Making","M&amp;A &amp; JVs"]},
  {k:"adv-satchin",cat:"global",name:"Satchin Nair",role:"Founder &amp; CEO, The Consultant",tag:"Banking, Business Development &amp; Partnerships",loc:"Dubai, UAE &middot; India",
   sum:"Satchin Nair is the Founder &amp; CEO of The Consultant, with nearly three decades in business across continents and industries. He began his career in hospitality as Night Manager at Pankaj Group of Hotels, and went on to serve as Centre Director at Usha Infotech, Allahabad, managing cross-functional teams and business development.</p><p class='abm-sum'>In Dubai, he spent eight years with HSBC, progressing through roles in credit cards and multi-products as Senior Sales Manager, followed by Emirates NBD (multi-products), Mashreq Bank (SME banking) and three years at Dubai Insurance as Manager &ndash; Networks. Over the last decade he has worked across Dubai and India as an independent consultant, assisting business houses in their growth.</p><p class='abm-sum'>His strategic partnerships include Pencil Media LLC and Clout Media LLC in Dubai, including drone advertising; Nexgencia in New Jersey for software solutions; Techgencia Pvt Ltd in India as a software development hub; and Nair&rsquo;s Restaurant in Japan. Through The Consultant, he is building a one-stop platform for businesses at every stage &mdash; from strategic planning to operational support &mdash; with a particular focus on helping start-ups grow.",
   short:"Founder &amp; CEO of The Consultant, with nearly three decades across banking, insurance, media and advertising, including eight years with HSBC Dubai.",
   hl:["Founder &amp; CEO, The Consultant: a one-stop platform for businesses at every stage","Eight years with HSBC Dubai as Senior Sales Manager; later Emirates NBD, Mashreq Bank (SME banking) and Dubai Insurance","Independent consultant across Dubai and India for the last decade, assisting business houses in their growth","Partnerships across Dubai, the US, India and Japan in media, advertising, software and hospitality"],
   chips:["Business Development","SME Banking","Strategic Partnerships","Start-up Advisory","Media &amp; Advertising","Dubai &amp; India"]},
  {k:"adv-sheetal",cat:"secretarial",name:"PCS Sheetal Sharma",role:"Fellow Company Secretary (FCS) &middot; Founder, Sheetal &amp; Co., Company Secretaries",tag:"Secretarial Audit, Mergers &amp; NCLT",loc:"New Delhi, India",
   sum:"PCS Sheetal Sharma, a Fellow Company Secretary (FCS), is the Founder of Sheetal &amp; Co., a peer-reviewed Company Secretarial firm with 12 years of secretarial experience across company law, securities laws, legal due diligence, mergers and acquisitions, listings and capital market transactions. She serves as Alternate Chairperson and Scrutinizer at board meetings and annual general meetings of various listed companies, and has expertise in mergers and amalgamations, secretarial audit, NCLT and secretarial consultancy matters. Her firm has completed NCLT mergers and demergers, fast-track mergers of almost 20 companies, and secretarial due diligence for SME and Main Board listings of around 10 companies.",
   short:"Fellow Company Secretary and Founder of Sheetal &amp; Co., a peer-reviewed CS firm with 12 years in company law, securities laws, mergers, NCLT matters and listings.",
   hl:["Founder, Sheetal &amp; Co. &mdash; peer-reviewed Company Secretarial firm, 12 years of secretarial experience","Alternate Chairperson and Scrutinizer at board meetings and AGMs of listed companies","NCLT mergers and demergers, and fast-track mergers of almost 20 companies","Secretarial due diligence for SME and Main Board listings of around 10 companies"],
   chips:["Secretarial Audit","Mergers &amp; Amalgamations","NCLT Matters","SME &amp; Main Board Listings","SEBI Listing Compliance","FEMA &amp; RBI Approvals"]},
  {k:"adv-shaily",cat:"secretarial",name:"PCS Shaily Goel Jain",role:"Company Secretary &middot; Practising Consultant",tag:"Secretarial Compliance, IPO Due Diligence &amp; FEMA",loc:"",
   sum:"PCS Shaily Goel Jain is a Company Secretary and consultant with hands-on experience across corporate secretarial compliance, capital raising, due diligence, debenture issuance, FEMA reporting and Corporate Insolvency Resolution Process (CIRP) advisory. She prepares IPO-related search reports, handles due diligence and takeover queries, and represents companies before regulators including the Registrar of Companies, the Regional Director and the RBI. She qualified as a Company Secretary with The Institute of Company Secretaries of India in 2014, and holds a B.Com from Delhi University and an M.Com from IGNOU.",
   short:"Company Secretary and consultant across secretarial compliance, capital raising, IPO search reports and due diligence, debentures, FEMA reporting and CIRP advisory.",
   hl:["IPO search reports on companies, promoters and directors, and legal &amp; secretarial due diligence for IPO, fund-raising and takeover transactions","Secured and unsecured debenture issuance, rights issues, private placements, preferential allotments and buy-backs","FEMA and RBI reporting: FC-GPR, FC-TRS, Annual Performance Report and FLA returns","Representation before the ROC, Regional Director, RBI, custodians and Registrar &amp; Transfer Agents"],
   chips:["Secretarial Compliance","IPO Due Diligence","Debentures &amp; Share Capital","FEMA &amp; RBI Reporting","Buy-back &amp; ESOPs","CIRP Advisory"]},
  {k:"adv-rohini",cat:"legal",linkedin:"https://www.linkedin.com/in/rohini-vakil-64b1792",name:"Adv. Rohini Vakil",role:"Advocate, Bombay High Court",tag:"Entertainment, Media &amp; IP Law",loc:"Mumbai, India",
   sum:"A senior entertainment lawyer and legal advisor, Rohini has worked closely with leading figures in Indian film, music and media, and is known for navigating the complex legal challenges of the industry with precision and insight. Her clients include prominent production houses, top-tier actors, directors and forward-thinking companies, and through Consulta Legal she has advised on copyright and trademark protection for some of India&rsquo;s best-known production houses. She is also a strong advocate for artists&rsquo; rights and industry innovation.",
   short:"Senior entertainment lawyer at the Bombay High Court, advising leading actors, directors and production houses on contracts, copyright and trademarks.",
   hl:["Advocate, Bombay High Court &middot; Senior Entertainment Lawyer &amp; Legal Advisor","Clients include Pankaj Tripathi, Alia Bhatt, Sanjay Leela Bhansali, Rohit Shetty, Anurag Basu, Vidyut Jamwal, Sunil Gavaskar and Shobhaa De","Advised Mukta Arts (Subhash Ghai), Swastik Productions, Vishesh Films and Viniyard Films","Copyright &amp; trademark work for Sohail Khan Productions, Arbaaz Khan Productions and IMPPA"],
   chips:["Entertainment Law","Copyright &amp; Trademarks","Media Contracts","Artists&rsquo; Rights"]},
  {k:"adv-zaidi",cat:"legal",name:"Adv. S. A. H. Zaidi",role:"Advocate, High Court of Bombay &middot; Independent Legal Counsel",tag:"Litigation &amp; Commercial Law",loc:"Mira Road, Thane &middot; Maharashtra",
   sum:"An independent practising Advocate enrolled with the Bar Council of Maharashtra and Goa, Adv. Zaidi advises and represents companies, partnership firms, business establishments, associations and individuals across litigation, corporate and commercial advisory, contractual documentation and dispute resolution. Having built substantial experience in other industries before entering the legal profession, he brings a practical, commercially oriented perspective, combining rigorous legal analysis with an understanding of business operations, contractual relationships and commercial disputes. His approach emphasises legal diligence, confidentiality, integrity and practical solutions that protect clients&rsquo; legitimate interests.",
   short:"Advocate, High Court of Bombay, in independent practice since 2018, advising on commercial litigation, contracts, recovery, property and dispute resolution.",
   hl:["Advocate, High Court of Bombay &middot; Bar Council of Maharashtra &amp; Goa (MAH/414/2018)","Independent practice since 2018 &middot; LL.B. (2017)","Appears before the High Court of Bombay, District &amp; Sessions, Metropolitan and Magistrate Courts and other forums","Practice across Mumbai, Thane, Palghar and other jurisdictions in Maharashtra"],
   chips:["Commercial Litigation","Contract Drafting &amp; Review","Recovery Proceedings","Property &amp; Real Estate","Arbitration &amp; ADR","Legal Due Diligence"]},
  {k:"adv-faveo",cat:"faveo",nophoto:true,ini:"FA",name:"Faveo Advisory Services Pvt. Ltd.",role:"Advisory Board Partner | IPO &amp; Capital Markets",tag:"Capital Markets &amp; IPO Advisory",loc:"",
   sum:"A specialist IPO advisory and capital markets firm led by Chartered Accountants and merchant banking professionals. The team has worked with SEBI-registered Category-I merchant bankers and stock exchanges on IPOs of equity and debt, rights issues, QIPs, buy-backs, takeover compliances and delistings. It advises companies from IPO readiness through listing on BSE SME, NSE Emerge and the Main Board.",
   short:"Specialist IPO advisory and capital markets firm led by Chartered Accountants and merchant banking professionals, advising from IPO readiness through listing on BSE SME, NSE Emerge and the Main Board.",
   hl:["Strong background in equity capital markets and merchant banking","Experience with SEBI-registered Category-I merchant bankers","Complete IPO lifecycle: eligibility, DRHP/RHP, issue management and post-listing compliance","Clients across manufacturing, metals, consumer, education, infrastructure and energy"],
   chips:["IPO Advisory","Merchant Banking","SEBI &amp; Exchange Regulations","Valuation","Deal Structuring","Post-Listing Compliance"]}
];
const abGroup=id=>ADVISORY_BOARD.filter(m=>m.cat===id);
const abInit=n=>strip(n).replace(/^(PCS|CS|Adv\.)\s+/,"").split(/\s+/).filter(w=>/^[A-Za-z]/.test(w)).map(w=>w[0]).filter((c,i,a)=>i===0||i===a.length-1).join("").toUpperCase();
const ADVISORS=[
  {k:"istakhar",name:"Istakhar Naseer Siddiqui",org:"Royal Returns Investments LLC",
   roles:["Chief Business Officer & Strategic Partner \u2014 India & Asia Markets","Investor Relations & Strategic Development \u2014 Royal Returns Investments LLC"]}
];

/* ---------- Brand: Global Alpha One ---------- */
const ALPHA_ONE={
  name:"Global Alpha One", short:"Alpha One", url:"https://globalalphaone.com/",
  tagline:"Advisory Which Powers Possibilities",
  intro:"We guide companies to bigger platforms, greater visibility, and long-term growth.",
  services:[
    ["Business Advisory","Strategic business advisory for companies growing in India and internationally."],
    ["Growth Planning","Planning the route to bigger platforms, greater visibility and long-term growth."],
    ["Business Restructuring","Restructuring support for businesses preparing their next stage."],
    ["Business Readiness","Preparing businesses for growth, scale and the opportunities ahead."],
    ["Global Expansion Support","International business expansion and India market advisory."]
  ],
  areas:["Business Advisory","Business Growth Advisory","Business Expansion Advisory","Global Business Advisory","Strategic Business Advisory","Business Restructuring","Business Readiness","Business Consulting India","International Business Expansion","India Market Advisory"]
};

/* =====================================================================
   SERVICE HERO ANIMATIONS (canvas) - one motif per service
   ===================================================================== */
const SVC_ANIM=(()=>{
  const C={sky:"94,168,230",sky2:"147,201,244",gold:"201,164,92",dim:"43,76,120",white:"255,255,255"};
  const rgba=(c,a)=>`rgba(${C[c]},${a})`;
  let raf=null,ctx,cv,W,H,t0,mode,state,io,visible=true;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  function size(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);init()}
  const X0=()=>W*(W>900?0.5:0);   // keep motifs mostly to the right of the copy on desktop
  function grid(step=56,a=.06){ctx.strokeStyle=rgba("sky2",a);ctx.lineWidth=1;ctx.beginPath();for(let x=X0()%step;x<W;x+=step){ctx.moveTo(x,0);ctx.lineTo(x,H)}for(let y=0;y<H;y+=step){ctx.moveTo(X0(),y);ctx.lineTo(W,y)}ctx.stroke()}
  const M={
    /* Global Alpha One: rotating dotted globe with arcs from India to global hubs */
    "alpha-one":{init(){const n=W>900?900:520,pts=[];const g=Math.PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){const y=1-(i/(n-1))*2,r=Math.sqrt(1-y*y),th=g*i;pts.push([Math.cos(th)*r,y,Math.sin(th)*r])}
        const ll=(lat,lon)=>{const a=lat*Math.PI/180,b=lon*Math.PI/180;return [Math.cos(a)*Math.sin(b),Math.sin(a),Math.cos(a)*Math.cos(b)]};
        state={pts,home:ll(20,78),hubs:[ll(25,55),ll(51,0),ll(1,104),ll(40,-74),ll(35,139),ll(-33,151),ll(-26,28)]}},
      draw(t){const R=Math.min(H*.42,(W>900?W*.24:W*.42)),cx=W>900?W*.72:W*.5,cy=H*.52,rot=t/9000-1.2,tilt=.32;
        const pr=([x,y,z])=>{const c=Math.cos(rot),s=Math.sin(rot);let X=x*c+z*s,Z=-x*s+z*c;const ct=Math.cos(tilt),st=Math.sin(tilt);const Y=y*ct-Z*st;Z=y*st+Z*ct;return [cx+X*R,cy-Y*R,Z]};
        const halo=ctx.createRadialGradient(cx,cy,R*.2,cx,cy,R*1.35);halo.addColorStop(0,rgba("sky",.10));halo.addColorStop(1,rgba("sky",0));ctx.fillStyle=halo;ctx.beginPath();ctx.arc(cx,cy,R*1.35,0,7);ctx.fill();
        ctx.strokeStyle=rgba("gold",.35);ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();
        ctx.strokeStyle=rgba("gold",.18);ctx.beginPath();ctx.ellipse(cx,cy,R*1.18,R*.34,-.35,0,7);ctx.stroke();
        const sat=t/2600;ctx.fillStyle=rgba("gold",.95);ctx.beginPath();ctx.arc(cx+Math.cos(sat)*R*1.18*Math.cos(-.35)-Math.sin(sat)*R*.34*Math.sin(-.35),cy+Math.cos(sat)*R*1.18*Math.sin(-.35)+Math.sin(sat)*R*.34*Math.cos(-.35),3,0,7);ctx.fill();
        state.pts.forEach(p=>{const [x,y,z]=pr(p);if(z<0){ctx.fillStyle=rgba("sky2",.08)}else{ctx.fillStyle=rgba("sky2",.25+z*.5)}ctx.fillRect(x,y,1.6,1.6)});
        const H0=pr(state.home);
        state.hubs.forEach((h,i)=>{const P=pr(h);if(P[2]<-.15||H0[2]<-.15)return;const mx=(H0[0]+P[0])/2,my=(H0[1]+P[1])/2,dx=mx-cx,dy=my-cy,d=Math.hypot(dx,dy)||1,lift=R*.35;const qx=mx+dx/d*lift,qy=my+dy/d*lift;
          const ph=((t/2200+i*.37)%1);ctx.strokeStyle=rgba("gold",.45);ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(H0[0],H0[1]);ctx.quadraticCurveTo(qx,qy,P[0],P[1]);ctx.stroke();
          const u=ph,bx=(1-u)*(1-u)*H0[0]+2*(1-u)*u*qx+u*u*P[0],by=(1-u)*(1-u)*H0[1]+2*(1-u)*u*qy+u*u*P[1];ctx.fillStyle=rgba("white",.95);ctx.beginPath();ctx.arc(bx,by,2.2,0,7);ctx.fill();
          ctx.fillStyle=rgba("sky",.9);ctx.beginPath();ctx.arc(P[0],P[1],3,0,7);ctx.fill()});
        if(H0[2]>-.15){const pu=(t/1200)%1;ctx.strokeStyle=rgba("gold",.8*(1-pu));ctx.beginPath();ctx.arc(H0[0],H0[1],4+pu*16,0,7);ctx.stroke();ctx.fillStyle=rgba("gold",1);ctx.beginPath();ctx.arc(H0[0],H0[1],4.5,0,7);ctx.fill()}
        ctx.lineWidth=1}},
    /* rising candlesticks with moving average */
    "capital-markets":{init(){const n=Math.ceil((W-X0())/22)+4;let p=H*.62;state={c:[],off:0};for(let i=0;i<n;i++){const o=p;p+=rnd(-26,20);p=Math.max(H*.2,Math.min(H*.85,p));state.c.push({o,c:p,h:Math.min(o,p)-rnd(4,18),l:Math.max(o,p)+rnd(4,18)})}},
      draw(t){grid();const s=state,w=22;s.off+=.35;if(s.off>=w){s.off-=w;const last=s.c[s.c.length-1].c;let p=last+rnd(-26,20);p=Math.max(H*.2,Math.min(H*.85,p));s.c.shift();s.c.push({o:last,c:p,h:Math.min(last,p)-rnd(4,18),l:Math.max(last,p)+rnd(4,18)})}
        const ma=[];s.c.forEach((k,i)=>{const x=X0()+i*w-s.off;const up=k.c<k.o;ctx.strokeStyle=rgba(up?"sky":"dim",.9);ctx.beginPath();ctx.moveTo(x+w/2,k.h);ctx.lineTo(x+w/2,k.l);ctx.stroke();ctx.fillStyle=rgba(up?"sky":"dim",up?.75:.6);ctx.fillRect(x+5,Math.min(k.o,k.c),w-10,Math.max(2,Math.abs(k.c-k.o)));const sl=s.c.slice(Math.max(0,i-6),i+1);ma.push([x+w/2,sl.reduce((a,b)=>a+b.c,0)/sl.length])});
        ctx.strokeStyle=rgba("gold",.9);ctx.lineWidth=2;ctx.beginPath();ma.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.lineWidth=1}},
    /* two entities orbiting and merging */
    "mergers-acquisitions":{init(){state={p:Array.from({length:140},(_,i)=>({g:i%2,a:rnd(0,6.28),r:rnd(30,90),s:rnd(.004,.012)}))}},
      draw(t){grid(64,.04);const cx=X0()+(W-X0())*.55,cy=H*.5,ph=(Math.sin(t/4200)+1)/2,sep=(W>900?220:120)*ph;
        [[-1,"sky"],[1,"gold"]].forEach(([d,c])=>{ctx.strokeStyle=rgba(c,.35);ctx.beginPath();ctx.arc(cx+d*sep,cy,Math.min(H*.32,150),0,7);ctx.stroke()});
        state.p.forEach(q=>{q.a+=q.s;const ox=cx+(q.g?1:-1)*sep;const x=ox+Math.cos(q.a)*q.r*1.6,y=cy+Math.sin(q.a)*q.r;ctx.fillStyle=rgba(q.g?"gold":"sky2",.75);ctx.beginPath();ctx.arc(x,y,1.8,0,7);ctx.fill()});
        if(ph<.25){ctx.strokeStyle=rgba("white",(.25-ph)*2.4);ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,Math.min(H*.36,170),0,7);ctx.stroke();ctx.lineWidth=1}}},
    /* investor network graph */
    "private-capital":{init(){const n=W>900?46:28;state={n:Array.from({length:n},(_,i)=>({x:rnd(X0(),W),y:rnd(0,H),vx:rnd(-.25,.25),vy:rnd(-.25,.25),k:i<6}))}},
      draw(t){const N=state.n,D=W>900?150:110;N.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<X0()||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1});
        for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=N[i],b=N[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<D){ctx.strokeStyle=rgba(a.k||b.k?"gold":"sky2",(1-d/D)*.45);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
        N.forEach((p,i)=>{const r=p.k?4+Math.sin(t/500+i)*1.2:2.2;ctx.fillStyle=rgba(p.k?"gold":"sky",p.k?.95:.8);ctx.beginPath();ctx.arc(p.x,p.y,r,0,7);ctx.fill();if(p.k){ctx.strokeStyle=rgba("gold",.25);ctx.beginPath();ctx.arc(p.x,p.y,r+8+Math.sin(t/500+i)*3,0,7);ctx.stroke()}})}},
    /* morphing yield curves with coupons travelling along */
    "debt-capital":{init(){state={}},
      draw(t){grid(60,.05);const n=5,x0=X0()+20;for(let k=0;k<n;k++){const lvl=H*(.3+k*.11),amp=30+k*6,ph=t/3000+k*.7;const y=x=>lvl+amp*(1-Math.exp(-(x-x0)/((W-x0)*.35)))*-1+Math.sin(x/140+ph)*6+amp*.8;
          ctx.strokeStyle=rgba(k===2?"gold":"sky2",k===2?.9:.35+k*.05);ctx.lineWidth=k===2?2:1.2;ctx.beginPath();for(let x=x0;x<=W;x+=8)x===x0?ctx.moveTo(x,y(x)):ctx.lineTo(x,y(x));ctx.stroke();
          for(let m=0;m<3;m++){const px=x0+(((t/40+m*220+k*90)%(W-x0)));ctx.fillStyle=rgba(k===2?"gold":"sky",.9);ctx.beginPath();ctx.arc(px,y(px),2.6,0,7);ctx.fill()}}ctx.lineWidth=1}},
    /* certificate tiles with transfers between holders */
    "unlisted-securities":{init(){const s=W>900?46:38,cols=Math.floor((W-X0())/s),rows=Math.floor(H/s);state={s,cols,rows,lit:[],tr:[]}},
      draw(t){const S=state,s=S.s;for(let c=0;c<S.cols;c++)for(let r=0;r<S.rows;r++){ctx.strokeStyle=rgba("sky2",.08);ctx.strokeRect(X0()+c*s+6,r*s+6,s-12,s-12)}
        if(Math.random()<.05)S.lit.push({c:Math.floor(rnd(0,S.cols)),r:Math.floor(rnd(0,S.rows)),life:1});
        if(Math.random()<.02&&S.lit.length>1){const a=S.lit[Math.floor(rnd(0,S.lit.length))],b=S.lit[Math.floor(rnd(0,S.lit.length))];if(a!==b)S.tr.push({a,b,p:0})}
        S.lit=S.lit.filter(l=>(l.life-=.006)>0);S.lit.forEach(l=>{ctx.fillStyle=rgba("sky",.35*l.life);ctx.fillRect(X0()+l.c*s+6,l.r*s+6,s-12,s-12);ctx.strokeStyle=rgba("sky2",.7*l.life);ctx.strokeRect(X0()+l.c*s+6,l.r*s+6,s-12,s-12)});
        S.tr=S.tr.filter(q=>(q.p+=.012)<1);S.tr.forEach(q=>{const ax=X0()+q.a.c*s+s/2,ay=q.a.r*s+s/2,bx=X0()+q.b.c*s+s/2,by=q.b.r*s+s/2;ctx.strokeStyle=rgba("gold",.45*(1-q.p));ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();ctx.fillStyle=rgba("gold",.95);ctx.beginPath();ctx.arc(ax+(bx-ax)*q.p,ay+(by-ay)*q.p,3,0,7);ctx.fill()})}},
    /* valuation dial and bars */
    "valuation-financial-advisory":{init(){state={}},
      draw(t){grid(64,.04);const cx=X0()+(W-X0())*.6,cy=H*.52,R=Math.min(H*.36,190);
        for(let i=0;i<4;i++){ctx.strokeStyle=rgba(i===1?"gold":"sky2",i===1?.7:.25);ctx.lineWidth=i===1?2:1;ctx.beginPath();const a=t/(6000+i*2400)*(i%2?-1:1);ctx.arc(cx,cy,R-i*28,a,a+Math.PI*(1.1+i*.2));ctx.stroke()}
        for(let k=0;k<60;k++){const a=k/60*6.283+t/20000;const r1=R+10,r2=R+(k%5?16:24);ctx.strokeStyle=rgba("sky2",k%5?.25:.6);ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);ctx.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2);ctx.stroke()}
        const v=.5+Math.sin(t/2500)*.35;ctx.strokeStyle=rgba("gold",.95);ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(Math.PI*(.8+v*1.4))*R*.7,cy+Math.sin(Math.PI*(.8+v*1.4))*R*.7);ctx.stroke();ctx.lineWidth=1;
        ctx.fillStyle=rgba("gold",1);ctx.beginPath();ctx.arc(cx,cy,4,0,7);ctx.fill();
        for(let b=0;b<6;b++){const h=(Math.sin(t/1800+b)*.3+.6)*H*.22;ctx.fillStyle=rgba("sky",.25+b*.05);ctx.fillRect(cx-R-10+b*((2*R+20)/6),H*.95-h,(2*R+20)/6-10,h)}}},
    /* research: scrolling data rows, sparklines and scanner */
    "market-research":{init(){state={rows:Array.from({length:Math.ceil(H/34)+1},()=>({v:Array.from({length:24},()=>rnd(0,1)),w:rnd(.3,.9)}))}},
      draw(t){const x0=X0()+10,rh=34,off=(t/40)%rh;state.rows.forEach((r,i)=>{const y=i*rh-off;ctx.fillStyle=rgba("sky2",.08);ctx.fillRect(x0,y+12,(W-x0)*.18*r.w,6);
          ctx.strokeStyle=rgba("sky",.55);ctx.beginPath();r.v.forEach((v,k)=>{const x=x0+(W-x0)*.25+k*((W-x0)*.5/24),yy=y+26-v*18;k?ctx.lineTo(x,yy):ctx.moveTo(x,yy)});ctx.stroke();
          ctx.fillStyle=rgba(r.v[23]>r.v[0]?"sky":"dim",.7);ctx.fillRect(x0+(W-x0)*.8,y+12,(W-x0)*.12*r.w,6)});
        const sx=x0+((t/12)%(W-x0));const g=ctx.createLinearGradient(sx-120,0,sx,0);g.addColorStop(0,rgba("gold",0));g.addColorStop(1,rgba("gold",.22));ctx.fillStyle=g;ctx.fillRect(sx-120,0,120,H);ctx.strokeStyle=rgba("gold",.8);ctx.beginPath();ctx.moveTo(sx,0);ctx.lineTo(sx,H);ctx.stroke()}}
  };
  function init(){(M[mode]||M["capital-markets"]).init()}
  let last=0;
  function frame(ts){raf=requestAnimationFrame(frame);if(!visible||ts-last<33)return;last=ts;ctx.clearRect(0,0,W,H);(M[mode]||M["capital-markets"]).draw(ts-t0)}
  return {start(canvas,m){this.stop();cv=canvas;mode=m;ctx=cv.getContext("2d");t0=performance.now();size();
      if(reduce){(M[mode]||M["capital-markets"]).draw(12000);return}
      raf=requestAnimationFrame(frame);addEventListener("resize",size);
      io=new IntersectionObserver(([e])=>visible=e.isIntersecting);io.observe(cv)},
    still(c,m){const sv=[cv,ctx,W,H,mode,state];cv=c;mode=m;ctx=cv.getContext("2d");size();(M[mode]||M["capital-markets"]).draw(14000);[cv,ctx,W,H,mode,state]=sv},
    stop(){if(raf)cancelAnimationFrame(raf);raf=null;removeEventListener("resize",size);if(io)io.disconnect()}};
})();

/* ---------- helpers ---------- */
const ARROW='<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" stroke-width="1.5"/></svg>';
const CHEV='<svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1 3l4 4 4-4" stroke="currentColor" stroke-width="1.5"/></svg>';
const LOGO_IMG="assets/img/brand/logo.webp";
const LOGO=`<img class="lg" src="${LOGO_IMG}" alt="Bluesky Capital ACS" width="512" height="512" decoding="async">`;
const DL_ICON='<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.5v9M4 7l4 4 4-4M2 14.5h12" stroke="currentColor" stroke-width="1.5"/></svg>';
const dlBtn=(cls="btn-dl")=>`<span class="dl-pair"><a href="#" class="btn ${cls}" data-brochure>${DL_ICON} Download Brochure (PDF)</a><a href="#" class="btn ${cls}" data-fullpdf>${DL_ICON} Download Complete Info</a></span>`;
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const strip=s=>s.replace(/<[^>]+>/g,"");
const pad=n=>String(n).padStart(2,"0");
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const svcUrl=k=>`#/services/${k}`;
const insUrl=k=>`#/services/${INS[k].p}/${k}`;
const indUrl=k=>`#/industries/${k}`;
const pic=(n,alt,cls="",eager=false)=>`<img src="${MEDIA.img(n)}" alt="${esc(alt)}" decoding="async" ${eager?'fetchpriority="high"':""} ${cls?`class="${cls}"`:""}>`;

const crumbs=arr=>`<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>${arr.map(([t,u])=>`<span aria-hidden="true">/</span>${u?`<a href="${u}">${t}</a>`:`<span aria-current="page">${t}</span>`}`).join("")}</nav>`;
const phero=(c,eyebrow,h,lead,extra="",img="")=>`<section class="phero${img?" img":""}${img.startsWith&&img.startsWith("anim:")?" anim":""}">${img?(img.startsWith("anim:")?`<div class="bgimg" aria-hidden="true"><canvas class="svc-anim" data-mode="${img.slice(5)}"></canvas></div>`:`<div class="bgimg" aria-hidden="true">${pic(img,"","",true)}</div>`):""}<div class="wrap">${crumbs(c)}<span class="eyebrow">${eyebrow}</span><h1>${h}</h1>${lead?`<p class="lead">${lead}</p>`:""}${extra}</div></section>`;
const ctaBlock=(h="Have a Strategic Transaction <em>in Mind?</em>",p="Whether you are exploring a capital raise, evaluating a strategic transaction or seeking the right financial partner, begin with an introductory discussion.",two=true)=>`
<section class="sec bg-mist"><div class="wrap cta rv"><h2>${h}</h2><div class="r"><p>${p}</p><div class="hero-cta"><a href="#/discuss-a-transaction" class="btn btn-p">Discuss a Transaction ${ARROW}</a>${two?`<a href="#/contact" class="btn btn-o">Contact Our Team</a>`:""}</div><div class="dl-row">${dlBtn()}</div></div></div></section>`;
const lifecycle=()=>`<div class="steps rv">${LIFECYCLE.map((p,i)=>`<div class="step"><span class="n">${pad(i+1)}</span><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join("")}</div>`;
const roleBlock=()=>`<div class="role">
  <div class="role-c a rv"><span class="lab">Bluesky Capital ACS</span><h3>Advisory &amp; transaction support</h3><ul class="ticks">
   <li>Transaction strategy, evaluation and structuring</li><li>Readiness assessment and preparation</li><li>Documentation and process support</li><li>Coordination of intermediaries, advisers and stakeholders</li><li>Execution support within the agreed scope</li></ul></div>
  <div class="role-c b rv"><span class="lab">Registered intermediaries</span><h3>Regulated capital-market activities</h3><ul class="ticks">
   <li>Undertaken by appropriately registered intermediaries, as applicable</li><li>Such as merchant bankers, registrars, debenture trustees and other SEBI-registered entities</li><li>Appointed for the specific issue or transaction</li><li>We work alongside them and do not act in their place</li><li>All services subject to applicable laws and regulations</li></ul></div></div>`;


/* ---------- Vision, mission & objectives (home page + PDFs) ----------
   Market figures: Bluesky Capital ACS market research, October 2026 (sources as cited).
   Scenario figures are the author's base-case planning scenarios, not forecasts. */
const PURPOSE={
  lead:"India&rsquo;s next decade of growth will be built by companies that are not listed yet. Our purpose is to help them get there, and to go further.",
  vision:"To be India&rsquo;s most trusted capital-markets and strategic advisory partner for growing enterprises, helping ambitious Indian SMEs become listed, well-governed and globally competitive companies.",
  visionPts:["More Indian SMEs listed and investor-ready","SME leaders graduating to the Main Board","Indian businesses expanding and acquiring globally"],
  mission:"To open India&rsquo;s capital markets to the businesses that drive its growth. We prepare SMEs and mid-market companies for listing, connect them with the right equity, private and debt capital, and guide their expansion and acquisitions beyond India&rsquo;s borders, with discipline, transparency and alongside appropriately registered intermediaries.",
  missionPts:["Readiness and listing support, SME and Main Board","Access to private, institutional and debt capital","Cross-border growth, M&amp;A and strategic partnerships"],
  objectives:[
    {t:"Take SMEs to the capital markets",p:"Prepare growing companies for SME and Main Board listings, from readiness and structuring to coordination with the registered intermediaries appointed for the issue.",d:"~2,980 SME IPOs estimated over FY27&ndash;FY36*",ic:'<path pathLength="1" d="M3 17l6-6 4 4 8-8"/><path pathLength="1" d="M15 7h6v6"/>'},
    {t:"Help SMEs graduate to the Main Board",p:"Support listed SMEs on governance, scale and compliance so they can migrate to the Main Board and reach a wider investor base.",d:"365 of 1,496 SME-listed companies have migrated so far (SEBI, Jul 2026)",ic:'<path pathLength="1" d="M4 20h4v-5H4zM10 20h4V10h-4zM16 20h4V4h-4z"/>'},
    {t:"Take Indian businesses global",p:"Advise on international expansion, inbound investment and outbound acquisitions, so Indian companies can compete and grow in global markets.",d:"Outbound deals: 84% of India&rsquo;s M&amp;A value in Q2 2026 (Grant Thornton Bharat)",ic:'<circle pathLength="1" cx="12" cy="12" r="9"/><path pathLength="1" d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>'},
    {t:"Drive growth through M&amp;A",p:"Help promoters and boards acquire, sell, merge or partner, with disciplined valuation, diligence coordination and negotiation support.",d:"US$86.9 bn of India-linked M&amp;A in H1 2026, up 31% (LSEG)",ic:'<path pathLength="1" d="M6 3v5a6 6 0 0 0 6 6 6 6 0 0 1 6 6v1"/><path pathLength="1" d="M18 3v5a6 6 0 0 1-6 6"/><path pathLength="1" d="M3 6l3-3 3 3M15 6l3-3 3 3"/>'},
    {t:"Connect businesses with the right capital",p:"Link companies with private equity, family offices, institutional investors and debt providers through permitted introductions.",d:"&#8377;19.80 lakh cr raised by Indian corporates in CY2025 (Prime Database)",ic:'<path pathLength="1" d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path pathLength="1" d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>'},
    {t:"Raise the bar on governance and research",p:"Bring research-led analysis and institutional-grade governance to every mandate, so clients are ready for investor and regulatory scrutiny.",d:"Research-led, compliance-first in every engagement",ic:'<path pathLength="1" d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path pathLength="1" d="M8.5 12l2.5 2.5 4.5-5"/>'}
  ],
  stats:[
    {to:0.3,dec:1,suf:"%",v:"0.3%",l:"of India&rsquo;s ~21 lakh active companies are listed",src:"MCA data, May 2026"},
    {to:2980,pre:"~",v:"~2,980",l:"SME IPOs estimated over FY27&ndash;FY36",src:"Base case*"},
    {to:1680,pre:"~",v:"~1,680",l:"Main Board IPOs estimated over FY27&ndash;FY36",src:"Base case*"},
    {to:31.9,dec:1,pre:"&#8377;",suf:" lakh cr",v:"&#8377;31.9 lakh cr",l:"Main Board IPO money estimated over FY27&ndash;FY36",src:"Base case*"},
    {to:86.9,dec:1,pre:"US$",suf:" bn",v:"US$86.9 bn",l:"India-linked M&amp;A in H1 2026, up 31%",src:"LSEG"}
  ],
  note:"*Base-case planning scenarios from Bluesky Capital ACS market research (October 2026). Illustrative only; not forecasts, investment research or investment advice. Third-party figures as cited."
};
const ICO_EYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle pathLength="1" cx="12" cy="12" r="3.2"/></svg>';
const ICO_TARGET='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle pathLength="1" cx="11" cy="13" r="8"/><circle pathLength="1" cx="11" cy="13" r="4"/><path pathLength="1" d="M11 13l9-9M16 4h4v4"/></svg>';
const purposeBlock=()=>`
<section class="sec vmo" id="purpose"><div class="vmo-orb o1" aria-hidden="true"></div><div class="vmo-orb o2" aria-hidden="true"></div><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Our Purpose</span><h2>Vision, Mission <em>&amp; Objectives.</em></h2></div><p>${PURPOSE.lead}</p></div>
 <div class="vm-grid">
  <article class="vm-card v rv"><div class="vm-ic">${ICO_EYE}</div><span class="vm-k">Our Vision</span><h3>${PURPOSE.vision}</h3><ul class="vm-pts">${PURPOSE.visionPts.map(x=>`<li>${x}</li>`).join("")}</ul></article>
  <article class="vm-card m rv"><div class="vm-ic">${ICO_TARGET}</div><span class="vm-k">Our Mission</span><h3>${PURPOSE.mission}</h3><ul class="vm-pts">${PURPOSE.missionPts.map(x=>`<li>${x}</li>`).join("")}</ul></article>
 </div>
 <div class="obj-head rv"><span class="eyebrow">Our Objectives</span><h3>Six objectives that <em>guide every mandate.</em></h3></div>
 <div class="obj-grid">${PURPOSE.objectives.map((o,i)=>`<article class="obj rv"><div class="obj-top"><span class="obj-n">${pad(i+1)}</span><span class="obj-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${o.ic}</svg></span></div><h4>${o.t}</h4><p>${o.p}</p><span class="obj-d">${o.d}</span></article>`).join("")}</div>
 <div class="vm-stats rv"><div class="vm-stats-h"><span class="eyebrow">The Opportunity Ahead</span><b>Where India&rsquo;s capital markets are heading</b></div>
  <div class="vm-stats-g">${PURPOSE.stats.map(x=>`<div class="st"><b class="cnt" data-to="${x.to}" data-dec="${x.dec||0}" data-pre="${x.pre||""}" data-suf="${x.suf||""}">${x.v}</b><span>${x.l}</span><small>${x.src}</small></div>`).join("")}</div>
 </div>
 <p class="fine rv vm-note">${PURPOSE.note}</p>
</div></section>`;

/* ---------- HOME ---------- */
function home(){
  const tk=[...Object.values(INS).map(x=>x.title),"Mergers & Acquisitions","Unlisted Securities","Valuation & Research"].map(t=>`<span>${t}</span>`).join("");
  const h=MEDIA.hero, hasMedia=!!(h.mp4||h.poster||h.embedded);
  return `
<section class="hero${hasMedia?" has-media":""}" id="hero">
 <div class="sky" aria-hidden="true">${h.poster?`<img src="${h.poster}" alt="" fetchpriority="high">`:""}${hasMedia?"":'<div class="cloud c1"></div><div class="cloud c2"></div><div class="cloud c3"></div><div class="cloud c4"></div>'}<div class="veil"></div></div>
 ${hasMedia?"":'<div class="sun" aria-hidden="true"></div>'}<div class="grid-ov" aria-hidden="true"></div>
 <button class="vctl" id="vctl" aria-label="Pause background video"><svg viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><rect x="3" y="2" width="3" height="10"/><rect x="8" y="2" width="3" height="10"/></svg></button>
 <div class="wrap">
  <span class="eyebrow ld" style="animation-delay:.05s">Capital Markets | Strategic Advisory</span>
  <h1 class="ld" style="animation-delay:.12s">We don&rsquo;t just help build businesses. <em>We help build empires.</em></h1>
  <p class="lead ld" style="animation-delay:.3s">Connecting businesses, capital and strategic opportunities through disciplined financial advisory and transaction support.</p>
  <div class="hero-cta ld" style="animation-delay:.42s"><a href="#/discuss-a-transaction" class="btn btn-l">Discuss a Transaction ${ARROW}</a><a href="#/services" class="btn btn-g">Explore Our Capabilities</a></div>
  <div class="dl-row ld" style="animation-delay:.52s">${dlBtn("btn-dl dark")}</div>
 </div>
 <div class="place" id="place" aria-hidden="true"></div>
</section>
<div class="ticker" aria-hidden="true"><div class="track">${tk}${tk}</div></div>
${purposeBlock()}

<section class="sec tight"><div class="wrap"><div class="caps rv">
 <div><span>Capital Markets</span><b>IPO, FPO, rights &amp; preferential</b></div>
 <div><span>Strategic Transactions</span><b>Mergers &amp; acquisitions</b></div>
 <div><span>Debt &amp; Hybrid</span><b>Debentures, bonds &amp; preference shares</b></div>
 <div><span>Advisory</span><b>Valuation, modelling &amp; research</b></div>
</div></div></section>

<section class="sec" style="padding-top:clamp(40px,4vw,60px)"><div class="wrap intro">
 <h2 class="rv">Capital, Strategy and Opportunity: <em>Connected.</em></h2>
 <div class="rv">
  <p class="lead">Bluesky Capital ACS brings together capital markets expertise, financial analysis and strategic transaction support to help businesses evaluate financing options, pursue growth and navigate important financial decisions.</p>
  <div class="pillars">
   <div class="pillar"><span class="n">01</span><div><h3>Built around transactions</h3><p>Public issues, private capital, M&amp;A, debt and hybrid instruments: the decisions that change a company&rsquo;s capital and ownership.</p></div></div>
   <div class="pillar"><span class="n">02</span><div><h3>Advisory, clearly defined</h3><p>We are not merchant bankers. We advise and support, and regulated capital-market activities are undertaken by appropriately registered intermediaries.</p></div></div>
   <div class="pillar"><span class="n">03</span><div><h3>Strategy to completion</h3><p>From the first assessment to the final step, we stay engaged across structuring, preparation and stakeholder coordination within the agreed scope.</p></div></div>
  </div>
  <a href="#/about" class="link" style="margin-top:30px">About the firm ${ARROW}</a>
 </div>
</div></section>

<section class="sec bg-mist"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Core Capabilities</span><h2>Built Around Your Next <em>Strategic Move.</em></h2></div><p>From public-market fundraising to private capital and mergers and acquisitions, our capabilities are designed around the financial and strategic needs of businesses at different stages of growth.</p></div>
 <div class="cmods rv">${SVC_ORDER.slice(0,6).map((k,i)=>{const s=SVC[k];const nm=k==="valuation-financial-advisory"?"Financial Advisory &amp; Research":s.n;return `<a class="cmod" href="${svcUrl(k)}"><span class="n">${pad(i+1)}</span><h3>${nm}</h3><p>${s.short}</p><span class="link">Explore ${s.nav} ${ARROW}</span></a>`}).join("")}</div>
</div></section>

<section class="sec"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">The Capital Spectrum</span><h2>From equity to debt, <em>every route compared.</em></h2></div><p>Each instrument raises capital from different sources, with different effects on ownership and obligations. Select one to compare.</p></div>
 <div class="spec rv" id="spec">
  <div class="spec-axis" aria-hidden="true"><span>Equity</span><span>Hybrid</span><span>Debt</span></div>
  <div class="spec-bar" aria-hidden="true"></div>
  <div class="spec-nodes" role="tablist" aria-label="Capital instruments">${SPECTRUM.map((x,i)=>`<button class="node" role="tab" id="nd-${x.k}" aria-controls="spec-panel" aria-selected="${i===0}" tabindex="${i===0?0:-1}"><i></i><b>${x.n}</b></button>`).join("")}</div>
  <div class="spec-groups" aria-hidden="true"><span>Equity issues</span><span>Hybrid</span><span>Debt</span></div>
  <div class="spec-panel" id="spec-panel" role="tabpanel"></div>
 </div>
 <p class="fine rv" style="margin-top:22px">M&amp;A sits across the spectrum: consideration can be paid in cash, in shares, or a combination. Descriptions are general and indicative; the right route depends on each company&rsquo;s circumstances and applicable regulations.</p>
</div></section>

<section class="sec bg-ink"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Transaction Lifecycle</span><h2>A Disciplined Approach to <em>Every Mandate.</em></h2></div><p>Each engagement begins with an understanding of the business, its objectives and the available routes to execution. Scope, timing and outcomes depend on the mandate and on market and regulatory conditions.</p></div>
 ${lifecycle()}
</div></section>

<section class="sec"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Industries</span><h2>Understanding Businesses <em>Beyond the Balance Sheet.</em></h2></div><p>Capital requirements, valuation considerations and transaction strategies differ across sectors. Our industry framework organises advisory around the commercial realities of each business.</p></div>
 <div class="inds">${IND_ORDER.map((k,i)=>{const d=IND[k];return `<a class="ind rv${i<2||i>=5?" w":""}" href="${indUrl(k)}">${pic(d.img,d.n)}<span class="go">${ARROW}</span><span>${pad(i+1)}</span><h3>${d.n}</h3><p>${d.short}</p>${d.focus?`<div class="ftags">${d.focus.slice(0,3).map(f=>`<i>${f}</i>`).join("")}</div>`:""}</a>`}).join("")}</div>
 <p class="fine rv" style="margin-top:22px">Our sector pages describe typical financing and transaction considerations. They will reflect our experience as it develops.</p>
</div></section>

<section class="sec bg-mist"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Our Role</span><h2>Clear About What We Do, <em>and What We Don&rsquo;t.</em></h2></div><p>Strategic transactions involve several regulated parties. Clarity on roles protects the company and the process.</p></div>
 ${roleBlock()}
 <div style="margin-top:34px" class="rv"><a href="#/about/our-approach" class="link">How we approach every mandate ${ARROW}</a></div>
</div></section>

<section class="sec"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Leadership</span><h2>Led by <em>its founders.</em></h2></div><p>Experience across capital markets, corporate advisory and strategic transactions.</p></div>
 ${teamBlock(false)}
 <div class="rv" style="margin-top:34px"><a href="#/about/leadership" class="link">Meet the full team ${ARROW}</a></div>
</div></section>
<section class="sec bg-mist"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Institutional Network</span><h2>A Stronger Network for <em>Strategic Opportunities.</em></h2></div><p>Meaningful transactions require the coordination of businesses, investors and professional advisers, subject to suitability, consent and applicable regulations.</p></div>
 <div class="tiles">
  ${[["Channel Partners","For professional firms and advisers exploring collaboration.","#/network/channel-partners","Become a Channel Partner"],["Investors","For eligible investors wishing to enquire about the firm’s permitted activities.","#/network/investors","Investor Enquiry"],["Submit an Opportunity","For businesses seeking capital, exploring an acquisition or considering a sale.","#/network/submit-opportunity","Submit an Opportunity"],["Professional Network","How businesses, investors and advisers connect through our work.","#/network","Explore Our Network"]].map((t,i)=>`<div class="tile rv"><span class="n">${pad(i+1)}</span><h3>${t[0]}</h3><p>${t[1]}</p><a class="link" href="${t[2]}">${t[3]} ${ARROW}</a></div>`).join("")}
 </div>
</div></section>

<section class="sec ao-band"><div class="wrap ao-teaser rv">
 ${aoLockup()}
 <div><span class="eyebrow">Our Brand</span><h2>Global Alpha One</h2><p>${ALPHA_ONE.intro} Business advisory, growth planning, restructuring, business readiness and global expansion support.</p></div>
 <a href="#/global-alpha-one" class="btn btn-l">Discover Global Alpha One ${ARROW}</a>
</div></section>
<section class="band img-band"><div class="sky" aria-hidden="true">${pic("band-skyline","")}<div class="veil"></div></div>
 <div class="wrap rv"><span class="eyebrow">Our Philosophy</span>
  <blockquote>We don&rsquo;t just help build businesses. <em>We help build empires.</em></blockquote>
  <cite>${SITE.tagline}</cite>
 </div>
</section>
${ctaBlock()}`;
}

/* ---------- SERVICES ---------- */
function servicesPage(){
  return phero([["Services"]],"Services","Financial Expertise Across the <em>Transaction Lifecycle.</em>","Every business faces different capital requirements and strategic decisions. Our service architecture brings together capital markets, private capital, corporate transactions and financial advisory, enabling clients to explore the approaches most relevant to their objectives.")+`
<section class="sec tight"><div class="wrap"><div class="slist">${SVC_ORDER.map((k,i)=>`<a class="srow rv" href="${svcUrl(k)}"><span class="n">${pad(i+1)}</span><h3>${SVC[k].n}</h3><p>${SVC[k].short}</p>${ARROW}</a>`).join("")}</div></div></section>
<section class="sec bg-mist"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Instruments</span><h2>Transaction-level <em>detail.</em></h2></div><p>Dedicated pages for each type of issue and instrument we support.</p></div>
 <div class="instr">${Object.keys(INS).map(k=>`<a class="rv" href="${insUrl(k)}"><span>${SVC[INS[k].p].nav}</span><b>${INS[k].title}</b><small>${INS[k].line}</small></a>`).join("")}</div>
 <p class="fine rv" style="margin-top:34px">${DISCLAIMER}</p>
</div></section>${ctaBlock()}`;
}
function servicePage(k){
  const s=SVC[k]; if(!s) return notFound();
  const i=SVC_ORDER.indexOf(k);
  return phero([["Services","#/services"],[s.nav]],`${pad(i+1)} &mdash; ${s.n}`,s.head,s.need,`<div class="hero-cta" style="margin-top:30px"><a href="#/discuss-a-transaction?t=${encodeURIComponent(s.n)}" class="btn btn-l">${s.cta} ${ARROW}</a><a href="#/about/our-approach" class="btn btn-g">View Our Approach</a></div>`,"anim:"+k)+`
<section class="sec"><div class="wrap sd"><div>
 <div class="block rv"><span class="eyebrow">Service scope</span><h2>What we <em>support</em></h2><ul class="cap">${s.scope.map((x,j)=>`<li><span>${pad(j+1)}</span>${x}</li>`).join("")}</ul></div>
 ${s.sub?`<div class="block rv"><span class="eyebrow">Instruments</span><h2>Explore by <em>transaction type</em></h2><div class="instr">${s.sub.map(x=>`<a href="${insUrl(x)}"><span>${INS[x].short}</span><b>${INS[x].title}</b><small>${INS[x].line}</small></a>`).join("")}</div></div>`:""}
 <div class="block rv"><span class="eyebrow">Engagement types</span><h2>Typical <em>engagements</em></h2><div class="need">${s.types.map(t=>`<div><b>${t[0]}</b><p>${t[1]}</p></div>`).join("")}</div></div>
 <div class="block rv"><span class="eyebrow">Engagement process</span><h2>How a mandate <em>moves forward</em></h2><ol class="pr">${s.steps.map((p,j)=>`<li><b>${["Assess","Evaluate","Structure","Coordinate","Execute"][j]}</b><p>${p}</p></li>`).join("")}</ol></div>
 <p class="note rv"><strong>Qualifications and limitations.</strong> ${s.limits}</p>
</div>
<aside class="aside">
 <div class="card m rv"><span class="lab">Typical client profile</span><p>${s.who}</p></div>
 ${s.frame?`<div class="card rv"><span class="lab">Relevant framework</span><div class="chips">${s.frame.map(f=>`<span class="chip">${f}</span>`).join("")}</div></div>`:""}
 <div class="card dk rv"><h3>${s.cta}</h3><p>Share a brief outline and we will respond to discuss the requirement.</p><a href="#/discuss-a-transaction?t=${encodeURIComponent(s.n)}" class="btn btn-l">Start a Conversation ${ARROW}</a></div>
</aside></div></section>
<section class="sec tight bg-mist"><div class="wrap"><div class="shead rv"><div><span class="eyebrow">Related capabilities</span><h2>Often considered <em>alongside</em></h2></div></div>
 <div class="rel">${s.rel.map(r=>`<a href="${svcUrl(r)}" class="rv"><span>Service</span><b>${SVC[r].n}</b><small>${SVC[r].short}</small></a>`).join("")}</div></div></section>`;
}
function instrumentPage(p,k){
  const s=INS[k]; if(!s||s.p!==p) return notFound();
  const par=SVC[p];
  return phero([["Services","#/services"],[par.nav,svcUrl(p)],[s.title]],`${par.n}`,s.head,s.intro,`<div class="hero-cta" style="margin-top:30px"><a href="#/discuss-a-transaction?t=${encodeURIComponent(s.title)}" class="btn btn-p">${s.cta} ${ARROW}</a></div>`)+`
<section class="sec"><div class="wrap sd"><div>
 <div class="block rv"><span class="eyebrow">How we support</span><h2>${s.title}: <em>scope of support</em></h2><ul class="cap">${s.scope.map((x,i)=>`<li><span>${pad(i+1)}</span>${x}</li>`).join("")}</ul></div>
 <div class="block rv"><span class="eyebrow">Process</span><h2>How a mandate <em>moves forward</em></h2><ol class="pr">${PROCESS.map(x=>`<li><b>${x[0]}</b><p>${x[1]}</p></li>`).join("")}</ol></div>
 <p class="note rv">Advisory and transaction support only. Regulated capital-market activities are undertaken by appropriately registered intermediaries, as applicable. Scope, timing and outcomes depend on each transaction and on applicable laws and regulatory requirements.</p>
</div>
<aside class="aside">
 <div class="card m rv"><span class="lab">Suited to</span><p>${s.who}</p></div>
 <div class="card rv"><span class="lab">Relevant framework</span><div class="chips">${s.frame.map(f=>`<span class="chip">${f}</span>`).join("")}</div></div>
 <div class="card dk rv"><h3>${s.cta}</h3><p>Share a brief outline and we will respond to discuss the requirement.</p><a href="#/discuss-a-transaction?t=${encodeURIComponent(s.title)}" class="btn btn-l">Start a Conversation ${ARROW}</a></div>
</aside></div></section>
<section class="sec tight bg-mist"><div class="wrap"><div class="shead rv"><div><span class="eyebrow">Related</span><h2>Often considered <em>alongside</em></h2></div></div>
 <div class="rel">${s.rel.map(r=>`<a href="${insUrl(r)}" class="rv"><span>${SVC[INS[r].p].nav}</span><b>${INS[r].title}</b><small>${INS[r].line}</small></a>`).join("")}</div></div></section>`;
}

/* ---------- INDUSTRIES ---------- */
function industriesPage(){
  return phero([["Industries"]],"Industries","Understanding Businesses <em>Beyond the Balance Sheet.</em>","Capital requirements, valuation considerations and transaction strategies differ across sectors. Our industry framework helps organise financial and strategic advisory around the commercial realities of each business.")+`
<section class="sec tight"><div class="wrap"><div class="inds">${IND_ORDER.map((k,i)=>{const d=IND[k];return `<a class="ind rv${i<2||i>=5?" w":""}" href="${indUrl(k)}">${pic(d.img,d.n)}<span class="go">${ARROW}</span><span>${pad(i+1)}</span><h3>${d.n}</h3><p>${d.short}</p>${d.focus?`<div class="ftags">${d.focus.slice(0,3).map(f=>`<i>${f}</i>`).join("")}</div>`:""}</a>`}).join("")}</div>
<p class="fine rv" style="margin-top:28px">These pages describe typical financing and transaction considerations in each sector. They will reflect our experience as it develops, rather than claiming established specialisation in every sector.</p></div></section>
<section class="sec tight bg-mist"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Sectors at a glance</span><h2>Where we <em>focus.</em></h2></div><p>The sub-sectors each industry framework covers, from enterprise software and semiconductors to renewable energy and electric mobility.</p></div>
 <div class="glance">${IND_ORDER.map((k,i)=>{const d=IND[k];return `<a class="gl rv" href="${indUrl(k)}"><span class="n">${pad(i+1)}</span><b>${d.n}</b><div class="chips">${(d.focus||[]).map(f=>`<span class="chip">${f}</span>`).join("")}</div></a>`}).join("")}</div>
</div></section>${ctaBlock()}`;
}
function industryPage(k){
  const d=IND[k]; if(!d) return notFound();
  return phero([["Industries","#/industries"],[d.nav]],"Industry",d.n,d.short,"",d.img)+`
<section class="sec"><div class="wrap sd"><div>
 <div class="block rv"><span class="eyebrow">Sector overview</span><p class="lead">${d.ov}</p></div>
 ${d.spot?`<div class="block rv spot"><span class="eyebrow">Sector spotlight</span><h2>${d.spot.t}</h2><p>${d.spot.p}</p><ul class="ticks">${d.spot.l.map(x=>`<li>${x}</li>`).join("")}</ul></div>`:""}
 <div class="block rv"><span class="eyebrow">Financing &amp; transaction needs</span><h2>Typical <em>requirements</em></h2><div class="need">${d.needs.map(t=>`<div><b>${t[0]}</b><p>${t[1]}</p></div>`).join("")}</div></div>
 <div class="block rv"><span class="eyebrow">Key considerations</span><h2>What shapes <em>the transaction</em></h2><ul class="cap">${d.cons.map((x,i)=>`<li><span>${pad(i+1)}</span>${x}</li>`).join("")}</ul></div>
</div>
<aside class="aside">
 <div class="card rv"><span class="lab">Relevant services</span><div style="display:flex;flex-direction:column;gap:10px">${d.svc.map(s=>`<a class="link" href="${svcUrl(s)}">${SVC[s].n} ${ARROW}</a>`).join("")}</div></div>
 ${d.focus?`<div class="card m rv"><span class="lab">Sub-sectors we follow</span><div class="chips">${d.focus.map(f=>`<span class="chip">${f}</span>`).join("")}</div></div>`:""}
 <div class="card dk rv"><h3>Discuss a ${d.nav.toLowerCase()} transaction</h3><p>Share a brief outline and we will respond to discuss the requirement.</p><a href="#/discuss-a-transaction" class="btn btn-l">Discuss a Transaction ${ARROW}</a></div>
</aside></div></section>
<section class="sec tight bg-mist"><div class="wrap"><div class="shead rv"><div><span class="eyebrow">Other sectors</span><h2>Explore <em>further</em></h2></div></div>
 <div class="rel">${IND_ORDER.filter(x=>x!==k).slice(0,3).map(r=>`<a href="${indUrl(r)}" class="rv"><span>Industry</span><b>${IND[r].n}</b><small>${IND[r].short}</small></a>`).join("")}</div></div></section>`;
}


/* ---------- LEADERSHIP ---------- */
const ICON_LI='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z"/></svg>';
const ICON_MAIL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>';
const personCard=(m,i)=>`<article class="pcard rv" style="--i:${i}">
  <div class="ph">${pic("team-"+m.k,"Portrait of "+m.name+", "+m.role)}</div>
  <div class="meta"><h3>${m.name}</h3><span class="rl">${m.role}</span></div>
  <div class="ft"><span>Bluesky Capital ACS</span><div class="soc">${m.linkedin?`<a class="sbtn" href="${m.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="${esc(m.name)} on LinkedIn (opens in a new tab)" title="LinkedIn">${ICON_LI}</a>`:`<span class="sbtn pend" role="img" aria-label="LinkedIn profile coming soon" title="LinkedIn profile coming soon">${ICON_LI}</span>`}${m.email?`<a class="sbtn" href="mailto:${m.email}" aria-label="Email ${esc(m.name)}" title="${esc(m.email)}">${ICON_MAIL}</a>`:`<span class="sbtn pend" role="img" aria-label="Email coming soon" title="Email coming soon">${ICON_MAIL}</span>`}</div></div>
</article>`;
/* TEMPORARY: home page + PDFs show this leadership line-up (keys from TEAM / ADVISORS). The Leadership page still shows the full TEAM.
   To revert, set HOME_LEADERS to null. */
const HOME_LEADERS=["shakeel","adishesh","priyansh"];
const LEADER_ROLE_OVERRIDE={istakhar:"Co-Founder & Strategic Partner"};
const homeLeaders=()=>HOME_LEADERS?HOME_LEADERS.map(k=>{const m=TEAM.find(x=>x.k===k)||ADVISORS.find(x=>x.k===k);return m?{...m,group:"lead",role:LEADER_ROLE_OVERRIDE[k]||m.role}:null}).filter(Boolean):TEAM.filter(m=>m.group==="lead");
const teamBlock=(full=true)=>full?`<div class="team five">${teamList().map(personCard).join("")}</div>`:`<div class="team duo${homeLeaders().length===3?" trio":""}">${homeLeaders().map(personCard).join("")}</div>`;

const advisorCard=(m,i)=>`<article class="pcard adv rv" style="--i:${i}" aria-label="Strategic Partner: ${esc(m.name)}">
  <div class="ph">${pic("team-"+m.k,"Portrait of "+m.name)}</div>
  <div class="body"><span class="tagp">Strategic Partner</span><span class="org">${m.org}</span><h3>${m.name}</h3><div class="ft roles">${m.roles.map(r=>`<p>${r}</p>`).join("")}</div>${m.phone?`<a class="adv-ph" href="tel:${m.phone.replace(/[^+\d]/g,"")}" aria-label="Call ${esc(m.name)} on ${m.phone}"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span><span><small>Contact</small>${m.phone}</span></a>`:""}</div>
</article>`;
const advisorBlock=()=>`<div class="team adv-row">${ADVISORS.map(advisorCard).join("")}</div>`;
/* ---------- PEOPLE: one continuous page — Team → Strategic Partner → Advisory Board (all desks) ---------- */
const P_CHAPTERS=()=>[["team","Our Team"]].concat(SHOW_PARTNER?[["partner","Strategic Partner"]]:[]).concat([["advisory","Advisory Board"]]).concat(AB_GROUPS.filter(g=>abGroup(g.id).length).map(g=>["g-"+g.id,g.nav]));
function people(anchor){
  const card=(m,i)=>`<article class="abm rv" style="--i:${i}">
  <div class="abm-ph${m.nophoto?" mono":""}">${m.nophoto?`<span aria-hidden="true">${m.ini||abInit(m.name)}</span>`:pic("team-"+m.k,"Portrait of "+strip(m.name))}</div>
  <div class="abm-body">
   <span class="abm-tag">${m.tag}</span>
   <h3>${m.name}</h3>
   <span class="abm-role">${m.role}</span>
   ${m.loc?`<span class="abm-loc">${m.loc}</span>`:""}
   <p class="abm-sum">${m.sum}</p>
   ${m.note?`<p class="abm-note">${m.note}</p>`:""}
   <ul class="abm-hl">${m.hl.map(x=>`<li>${x}</li>`).join("")}</ul>
   <div class="abm-chips">${m.chips.map(c=>`<span>${c}</span>`).join("")}</div>
   ${m.linkedin?`<a class="abm-li" href="${m.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="${esc(strip(m.name))} on LinkedIn (opens in a new tab)">${ICON_LI}<span>View LinkedIn profile</span></a>`:""}
     </div></article>`;
  const pend=(m,i)=>`<article class="abm-pend rv" style="--i:${i}"><div class="abm-mono" aria-hidden="true">${abInit(m.name)}</div><div><h3>${m.name}</h3><span>Profile to follow</span></div></article>`;
  const G=AB_GROUPS.filter(g=>abGroup(g.id).length);
  const nxt=(id,label)=>`<div class="pnext-w rv"><button type="button" class="pnext" onclick="pGo('${id}')"><span>Next</span><b>${label}</b><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v11M3 8.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button></div>`;
  const ch=P_CHAPTERS();const after=id=>{const k=ch.findIndex(c=>c[0]===id);return ch[k+1]};
  const nav=`<nav class="pnav" aria-label="On this page"><div class="wrap"><div class="pnav-in">${ch.map(c=>`<button type="button" data-p="${c[0]}" class="${c[0].startsWith("g-")?"sub":""}" onclick="pGo('${c[0]}')">${c[1]}</button>`).join("")}</div></div></nav>`;
  const groups=G.map((g,gi)=>{const L=abGroup(g.id),full=L.filter(m=>!m.pending),pd=L.filter(m=>m.pending),n=after("g-"+g.id);
    return `<section class="sec pchap ${gi%2?"":"bg-mist"}" id="p-g-${g.id}"><div class="wrap">
  <div class="shead rv"><div><span class="eyebrow">Advisory Board &middot; ${String(gi+1).padStart(2,"0")} / ${String(G.length).padStart(2,"0")}</span><h2>${g.h}</h2></div><p>${g.p}</p></div>
  ${full.length?`<div class="abm-list">${full.map(card).join("")}</div>`:""}
  ${pd.length?`<div class="abm-pend-grid">${pd.map(pend).join("")}</div>`:""}
  ${n?nxt(n[0],n[1]):`<p class="fine rv" style="margin-top:40px">Advisory board members provide independent guidance to the firm. They are not employees of Bluesky Capital ACS, and their association does not imply that any individual or organisation named in their profiles endorses the firm.</p>`}
</div></section>`}).join("");
  const idx=`<div class="ab-index">${G.map((g,gi)=>`<button type="button" class="ab-ix rv" style="--i:${gi}" onclick="pGo('g-${g.id}')"><span class="n">${String(gi+1).padStart(2,"0")}</span><b>${g.eb}</b><small>${g.id==="faveo"?"Advisory firm":abGroup(g.id).length+" "+(abGroup(g.id).length===1?"member":"members")}</small></button>`).join("")}</div>`;
  return phero([["About","#/about"],["Our People"]],"Our People","The People Behind <em>Every Mandate.</em>","Bluesky Capital ACS is led by its founders and guided by an advisory board of specialists across capital markets, finance, cross-border business, compliance and law.",`<div class="hero-cta" style="margin-top:28px">${companyLinkedInBtn("btn-p")}</div>`)+aboutTabs(anchor&&anchor!=="team"&&anchor!=="partner"?"advisory":"leadership")+nav+`
<section class="sec bg-mist pchap" id="p-team"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">People Behind Every Mandate</span><h2>Meet our <em>team</em></h2></div><p>Responsible for the firm&rsquo;s strategy, client relationships and transaction mandates.</p></div>
 ${teamBlock(true)}
 ${nxt(after("team")[0],after("team")[1])}
</div></section>
${SHOW_PARTNER?`<section class="sec pchap" id="p-partner"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Strategic Partner</span><h2>Strategic <em>partnership</em></h2></div><p>Supporting the firm&rsquo;s strategic development and investor relationships across India and Asia.</p></div>
 ${advisorBlock()}
 ${nxt("advisory","Advisory Board")}
</div></section>`:""}
<section class="sec bg-ink pchap ab-hd" id="p-advisory"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Advisory Board</span><h2>Our Advisory <em>Board</em></h2></div><p>Seasoned professionals across capital markets, securities law, banking, cross-border business, technology, secretarial compliance and litigation, guiding the firm&rsquo;s strategy, governance and growth.</p></div>
 ${idx}
</div></section>
${groups}${ctaBlock()}`;
}
const leadership=()=>people("");
const advisoryBoard=tab=>people(AB_GROUPS.some(g=>g.id===tab)?"g-"+tab:"advisory");
function pOff(){const nv=$(".pnav");return (nv?nv.offsetHeight:0)+14}
function pGo(id,instant){const el=document.getElementById("p-"+id);if(!el)return;const y=el.getBoundingClientRect().top+scrollY-pOff()+1;
  const goingUp=y<scrollY;scrollTo({top:Math.max(0,y-(goingUp?(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh"))||78):0)),behavior:instant||matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  const h=id==="team"?"#/about/leadership":id==="advisory"?"#/about/advisory-board":id.startsWith("g-")?"#/about/advisory-board/"+id.slice(2):"#/about/leadership/"+id;
  try{history.replaceState(null,"",h)}catch(e){}}
let pTick=false;
function pSpy(){const nv=$(".pnav");if(!nv)return;const hdr=$("#hdr"),hid=hdr&&hdr.classList.contains("hide");nv.classList.toggle("up",!!hid);
  const lim=pOff()+(hid?0:78)+40;let cur=null;for(const b of nv.querySelectorAll("button[data-p]")){const el=document.getElementById("p-"+b.dataset.p);if(el&&el.getBoundingClientRect().top<=lim)cur=b}
  nv.querySelectorAll("button.on").forEach(b=>b!==cur&&b.classList.remove("on"));
  if(cur&&!cur.classList.contains("on")){cur.classList.add("on");const box=nv.querySelector(".pnav-in");if(box){const l=cur.offsetLeft-box.clientWidth/2+cur.offsetWidth/2;box.scrollTo({left:l,behavior:"smooth"})}}}
addEventListener("scroll",()=>{if(!pTick){pTick=true;requestAnimationFrame(()=>{pTick=false;pSpy()})}},{passive:true});

/* ---------- GLOBAL ALPHA ONE ---------- */
const aoMark=()=>'<svg class="ao-mark" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="aog" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E7CC8F"/><stop offset=".55" stop-color="#C9A45C"/><stop offset="1" stop-color="#9E7A3A"/></linearGradient></defs><path d="M60 8a52 52 0 1 0 47.6 31" fill="none" stroke="url(#aog)" stroke-width="3.2" stroke-linecap="round"/><circle cx="104.5" cy="30.5" r="5" fill="url(#aog)"/><path fill="url(#aog)" d="M66 26 L76 26 L76 94 L66 94 Z"/><path fill="url(#aog)" d="M66 26 L66 34.5 L52 43 L52 34.5 Z"/><path fill="url(#aog)" d="M61 32 L67 32 L44 94 L33 94 Z"/><path fill="url(#aog)" d="M44 74 L70 74 L70 82 L41 82 Z"/><path fill="url(#aog)" d="M60 94 L82 94 L82 98 L60 98 Z"/></svg>';
const aoLockup=(cls="")=>`<div class="ao-lock ${cls}">${aoMark()}<div><small>Global</small><b>ALPHA ONE</b><span>${ALPHA_ONE.tagline}</span></div></div>`;
function alphaOne(){
  return `<section class="phero ao-hero"><div class="ao-bg" aria-hidden="true"><canvas class="svc-anim" data-mode="alpha-one"></canvas></div><div class="wrap">${crumbs([["About","#/about"],["Global Alpha One"]])}
   ${aoLockup("lg")}
   <span class="eyebrow">Our Brand</span>
   <h1>Bigger platforms. Greater visibility. <em>Long-term growth.</em></h1>
   <p class="lead">${ALPHA_ONE.name} is a brand of Bluesky Capital ACS. ${ALPHA_ONE.intro}</p>
   <div class="hero-cta" style="margin-top:30px"><a href="#/contact" class="btn btn-l">Speak With Our Team ${ARROW}</a></div>
  </div></section>
<section class="sec"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Focus areas</span><h2>Advisory for companies growing <em>in India and internationally.</em></h2></div><p>Global Alpha One supports businesses as they prepare for growth, restructure for their next stage and expand into new markets.</p></div>
 <div class="tiles ao-tiles">${ALPHA_ONE.services.map((t,i)=>`<div class="tile ao-tile rv"><span class="n">${pad(i+1)}</span><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join("")}</div>
</div></section>
<section class="sec tight"><div class="wrap two">
 <div class="rv"><span class="eyebrow">Business Growth &amp; Global Advisory</span><h2>Built for companies growing in <em>India and international markets.</em></h2></div>
 <div class="rv"><p class="lead">${ALPHA_ONE.name} provides business advisory, growth planning, restructuring, business readiness and global expansion support for companies growing in India and international markets.</p>
  <div class="chips" style="margin-top:22px">${ALPHA_ONE.areas.map(a=>`<span class="chip">${a}</span>`).join("")}</div></div>
</div></section>
<section class="sec bg-mist"><div class="wrap two">
 <div class="rv"><span class="eyebrow">Part of Bluesky Capital ACS</span><h2>One group. <em>Complementary strengths.</em></h2></div>
 <div class="rv"><p class="lead">Global Alpha One focuses on business growth and global advisory, while Bluesky Capital ACS focuses on capital markets and strategic transactions.</p>
 <div class="hero-cta" style="margin-top:24px"><a href="#/services" class="link">Explore Bluesky Capital ACS services ${ARROW}</a></div></div>
</div></section>${ctaBlock()}`;
}

/* ---------- ABOUT ---------- */
const aboutTabs=on=>`<div class="subnav"><div class="wrap">${[["Overview","#/about","about"],["Leadership","#/about/leadership","leadership"],["Advisory Board","#/about/advisory-board","advisory"],["Our Approach","#/about/our-approach","approach"],["Governance","#/about/governance","governance"]].map(t=>`<a href="${t[1]}" class="${t[2]===on?"on":""}" ${t[2]===on?'aria-current="page"':""}>${t[0]}</a>`).join("")}</div></div>`;
function about(){
  return phero([["About"]],"About","Built on Financial Discipline. <em>Driven by Strategic Perspective.</em>","Bluesky Capital ACS is an Indian business advisory consulting and transaction support firm focused on the intersection of business growth, financing and corporate transactions.")+aboutTabs("about")+`
<section class="sec"><div class="wrap two">
 <div class="rv"><span class="eyebrow">Who we are</span><h2>Think beyond capital. <em>Build beyond business.</em></h2></div>
 <div class="rv">
  <p class="lead">Our approach combines financial analysis, transaction preparation and stakeholder coordination to help businesses evaluate opportunities and navigate important financial decisions.</p>
  <p>We work with companies, promoters and boards on IPOs, FPOs, rights and preferential issues, private placements, mergers and acquisitions, private capital, unlisted securities, and the issue of debentures, bonds and preference shares, supported by valuation, modelling and research.</p>
  <p>We are not merchant bankers, and we are clear about that. Regulated capital-market activities are undertaken by appropriately registered intermediaries, as applicable.</p>
 </div>
</div></section>
<section class="sec bg-mist"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Leadership</span><h2>The people behind <em>every mandate.</em></h2></div><p>Our founders lead the firm&rsquo;s strategy, client relationships and transaction mandates, supported by a dedicated team.</p></div>
 ${teamBlock(true)}
 ${SHOW_PARTNER?`<div class="sgh rv" style="margin-top:56px">Strategic Partner</div>${advisorBlock()}`:""}
</div></section>
<section class="sec"><div class="wrap two">
 <div class="visual rv">${pic("real-estate","City skyline with towers under construction")}<span class="cap2">Our philosophy</span></div>
 <div class="rv"><span class="eyebrow">Our philosophy</span><h2>We don&rsquo;t just help build businesses. <em>We help build empires.</em></h2>
  <p class="lead" style="margin-top:22px">Our philosophy is simple. The right transaction, structured well, does more than raise capital. It lays the foundation for what a business can become.</p>
  <a href="#/services" class="link">Explore our services ${ARROW}</a></div>
</div></section>
<section class="sec"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Our principles</span><h2>Integrity. Rigour. <em>Discretion. Accountability.</em></h2></div></div>
 <div class="principles">
  <div class="pc rv"><span class="n">01</span><h3>Integrity</h3><p>Accurate representation of what we do, and of what we do not.</p></div>
  <div class="pc rv"><span class="n">02</span><h3>Rigour</h3><p>Analysis and preparation that stand up to boards, investors and counterparties.</p></div>
  <div class="pc rv"><span class="n">03</span><h3>Discretion</h3><p>Transaction information handled with care at every stage.</p></div>
  <div class="pc rv"><span class="n">04</span><h3>Accountability</h3><p>Clear scope, clear roles and responsibility for our part of the work.</p></div>
 </div>
</div></section>
<section class="sec bg-mist"><div class="wrap"><div class="shead rv"><div><span class="eyebrow">Our role</span><h2>Clear About What We Do, <em>and What We Don&rsquo;t.</em></h2></div></div>${roleBlock()}</div></section>
${ctaBlock()}`;
}
function approach(){
  return phero([["About","#/about"],["Our Approach"]],"Our Approach","A Disciplined Approach to <em>Every Mandate.</em>","Each engagement begins with an understanding of the business, its objectives and the available routes to execution. Our approach is tailored to the transaction, stakeholders and relevant market conditions.")+aboutTabs("approach")+`
<section class="sec"><div class="wrap two">
 <div class="rv"><span class="eyebrow">How we work with clients</span><h2>Five commitments in <em>every engagement</em></h2></div>
 <div class="rv"><ol class="pr">${[["Understand","Understand the business and its objectives."],["Assess","Assess financing and strategic alternatives."],["Develop","Develop an appropriate transaction strategy."],["Coordinate","Coordinate with relevant stakeholders."],["Support","Support execution within the agreed scope."]].map(x=>`<li><b>${x[0]}</b><p>${x[1]}</p></li>`).join("")}</ol></div>
</div></section>
<section class="sec bg-ink"><div class="wrap"><div class="shead rv"><div><span class="eyebrow">Transaction lifecycle</span><h2>From first conversation <em>to the next step.</em></h2></div><p>Scope, timing and outcomes depend on the mandate and on market and regulatory conditions.</p></div>${lifecycle()}</div></section>
<section class="sec"><div class="wrap two">
 <div class="rv"><span class="eyebrow">Transaction discipline</span><h2>Preparation is <em>the advantage.</em></h2></div>
 <div class="rv prose"><p class="lead">Well-run transactions are decided long before execution: in readiness, in structure and in the quality of the information prepared.</p>
 <ul><li>Defined scope and roles from the outset, documented in an engagement letter.</li><li>Regulated activities kept with appropriately registered intermediaries.</li><li>Assumptions, risks and limitations stated rather than implied.</li><li>Information shared only with those who need it, for the purpose it was provided.</li></ul></div>
</div></section>${ctaBlock()}`;
}
function governance(){
  return phero([["About","#/about"],["Governance"]],"Governance","Clear Standards. <em>Responsible Engagement.</em>","How we define our services, manage information and work within applicable laws and regulatory requirements.")+aboutTabs("governance")+`
<section class="sec"><div class="wrap two">
 <div class="rv"><span class="eyebrow">Regulatory positioning</span><h2>Advisory and <em>transaction support.</em></h2></div>
 <div class="rv prose"><p>${DISCLAIMER}</p><p>Bluesky Capital ACS is not a merchant banker, stock broker, investment adviser, portfolio manager or other SEBI-registered intermediary, and does not represent itself as one. Where a transaction requires such an intermediary, it is undertaken by the entity appointed for that purpose.</p></div>
</div></section>
<section class="sec bg-mist"><div class="wrap"><div class="tiles">
 ${[["Engagement terms","Each mandate is governed by written terms setting out scope, responsibilities and limitations."],["Conflicts of interest","Potential conflicts are identified and addressed before a mandate is accepted."],["Confidentiality","Client information is used only for the purpose of the engagement and shared on a need-to-know basis."],["Registered office","Office No. 306, Crescent Tower Premises Co-Op Hsg Soc Ltd, Off New Link Road, Near Morya House, Veera Desai Industrial Estate, Andheri West, Mumbai - 400053, Maharashtra. Corporate office in New Delhi and an office in Dubai, UAE."]].map((t,i)=>`<div class="tile rv"><span class="n">${pad(i+1)}</span><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join("")}
</div><p class="fine rv" style="margin-top:28px">See also our <a class="link" href="#/disclosures">Disclosures</a> and <a class="link" href="#/privacy">Privacy Notice</a>.</p></div></section>`;
}

/* ---------- TRANSACTIONS & INSIGHTS ---------- */
function transactions(){
  return phero([["Transactions"]],"Transactions","Our Transaction <em>Approach.</em>","Transaction credentials will be published here only where disclosure is authorised. Each published case study will explain the commercial context, the scope of our involvement and the outcome where available.",`<div style="margin-top:26px"><span class="status">Credentials: publication pending approval</span></div>`)+`
<section class="sec"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">How we approach transactions</span><h2>Selected areas of <em>transaction focus</em></h2></div><p>The types of mandate our practice is built around.</p></div>
 <div class="instr">${Object.keys(INS).map(k=>`<a class="rv" href="${insUrl(k)}"><span>${SVC[INS[k].p].nav}</span><b>${INS[k].title}</b><small>${INS[k].line}</small></a>`).join("")}<a class="rv" href="${svcUrl("mergers-acquisitions")}"><span>Strategic</span><b>Mergers &amp; Acquisitions</b><small>${SVC["mergers-acquisitions"].short}</small></a><a class="rv" href="${svcUrl("unlisted-securities")}"><span>Private markets</span><b>Unlisted Securities</b><small>${SVC["unlisted-securities"].short}</small></a></div>
</div></section>
<section class="sec bg-ink"><div class="wrap"><div class="shead rv"><div><span class="eyebrow">Lifecycle</span><h2>How each mandate <em>moves forward</em></h2></div></div>${lifecycle()}</div></section>
<section class="sec"><div class="wrap two">
 <div class="rv"><span class="eyebrow">Publication standards</span><h2>Presented with <em>precision.</em></h2></div>
 <div class="rv prose"><p>When credentials are published, each entry may include the transaction type, sector, client description where disclosure is approved, scope of our work, completion status, date and value information where permitted.</p><p>We do not publish confidential client information, and we will not present transactions in which our role was limited as if we had led them.</p></div>
</div></section>${ctaBlock()}`;
}
function insights(){
  return phero([["Insights"]],"Insights","Perspectives on Capital, Markets and <em>Corporate Strategy.</em>","Research and commentary on capital markets, corporate finance, valuation and strategic transactions.",`<div style="margin-top:26px"><span class="status">First publications in preparation</span></div>`)+`
<section class="sec"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Categories</span><h2>What we will <em>write about</em></h2></div><p>Each article will carry a publication date, an accountable author, source references where appropriate and a review before release.</p></div>
 <div class="cats rv">${["Capital Markets & IPOs","Fundraising & Private Capital","Mergers & Acquisitions","Valuation & Financial Analysis","Industry Perspectives","Debt & Hybrid Instruments"].map((c,i)=>`<div><span>${pad(i+1)}</span><b>${c}</b></div>`).join("")}</div>
 <p class="fine rv" style="margin-top:28px">Insights are general commentary and are not investment advice or a recommendation to buy or sell any security.</p>
</div></section>${ctaBlock("The Next Chapter Starts <em>With a Conversation.</em>","Tell us about your capital requirement, acquisition strategy or strategic objective. Our team can assess the nature of the opportunity and the appropriate next steps.")}`;
}

/* ---------- NETWORK ---------- */
const netTabs=on=>`<div class="subnav"><div class="wrap">${[["Overview","#/network","network"],["Channel Partners","#/network/channel-partners","channel-partners"],["Investors","#/network/investors","investors"],["Submit an Opportunity","#/network/submit-opportunity","submit-opportunity"]].map(t=>`<a href="${t[1]}" class="${t[2]===on?"on":""}" ${t[2]===on?'aria-current="page"':""}>${t[0]}</a>`).join("")}</div></div>`;
function network(){
  return phero([["Network"]],"Network","A Stronger Network for <em>Strategic Opportunities.</em>","Meaningful transactions require the coordination of businesses, investors and professional advisers. Our network is designed to facilitate relevant connections and explore potential collaboration, subject to suitability, consent and applicable regulations.")+netTabs("network")+`
<section class="sec"><div class="wrap"><div class="tiles">
 ${[["Channel Partners","For professional firms and advisers exploring collaboration.","#/network/channel-partners","Apply to Become a Channel Partner"],["Investors","For eligible investors wishing to enquire about the firm’s permitted activities.","#/network/investors","Investor Enquiry"],["Submit an Opportunity","For businesses seeking capital, exploring an acquisition or considering a sale.","#/network/submit-opportunity","Submit an Opportunity"],["Careers","For professionals who want to build their careers in strategic transactions.","#/careers","Explore Careers"]].map((t,i)=>`<div class="tile rv"><span class="n">${pad(i+1)}</span><h3>${t[0]}</h3><p>${t[1]}</p><a class="link" href="${t[2]}">${t[3]} ${ARROW}</a></div>`).join("")}
</div><p class="fine rv" style="margin-top:28px">A formal membership programme is not currently offered. Introductions are made only where permitted and with the consent of the parties.</p></div></section>`;
}
function netForm(kind,crumb,eyebrow,h,lead,body){
  return phero([["Network","#/network"],[crumb]],eyebrow,h,lead)+netTabs(kind)+`<section class="sec"><div class="wrap ct"><div>${formHTML(FORM_KEY[kind])}</div><aside class="aside">${body}</aside></div></section>`;
}
const FORM_KEY={"channel-partners":"partner",investors:"investor","submit-opportunity":"opportunity"};
const partnerAside=`<div class="card m"><span class="lab">Who we work with</span><p>Accounting and legal firms, company-secretarial practices, corporate finance advisers, research professionals and other relevant service providers.</p></div><div class="card"><span class="lab">Please note</span><p class="fine">Any commercial arrangement is agreed separately and reviewed for compliance with applicable law. Submitting an enquiry does not create a partnership.</p></div>`;
const investorAside=`<div class="card m"><span class="lab">Investor enquiries</span><p>For eligible investors wishing to understand the firm&rsquo;s permitted activities.</p></div><div class="card"><span class="lab">Please note</span><p class="fine">Nothing on this website is an offer or solicitation to invest. We do not publish or share investor information.</p></div>`;
const oppAside=`<div class="card m"><span class="lab">What to include</span><p>A brief, non-confidential description: sector, the nature of the requirement and the indicative timeline.</p></div><div class="card"><span class="lab">Please note</span><p class="fine">Do not submit confidential deal files or price-sensitive information. Submission does not guarantee acceptance of a mandate.</p></div>`;

/* ---------- CAREERS ---------- */
function careers(){
  return phero([["Careers"]],"Careers","Build With Purpose. <em>Work With Precision.</em>","We seek professionals who value financial discipline, analytical thinking, commercial judgement and the highest standards of professional conduct.")+`
<section class="sec"><div class="wrap">
 <div class="shead rv"><div><span class="eyebrow">Career areas</span><h2>Where you could <em>contribute</em></h2></div><p>There are no open vacancies listed at present. We welcome expressions of interest in the areas below.</p></div>
 <div class="cats rv">${FORMS.eoi.types.map((c,i)=>`<div><span>${pad(i+1)}</span><b>${c}</b></div>`).join("")}</div>
</div></section>
<section class="sec bg-mist"><div class="wrap ct"><div><span class="eyebrow">Expression of interest</span><h2 style="margin-bottom:34px">Introduce <em>yourself.</em></h2>${formHTML("eoi")}</div>
<aside class="aside"><div class="card"><span class="lab">Our standards</span><p>Financial discipline, analytical thinking, commercial judgement and professional conduct.</p></div><div class="card m"><span class="lab">CVs</span><p class="fine">Please do not attach documents here. If there is a fit, we will contact you to request a CV through an appropriate channel.</p></div></aside></div></section>`;
}

/* ---------- CONTACT ---------- */
const contactTabs=on=>`<div class="ftabs" role="navigation" aria-label="Enquiry type"><a href="#/discuss-a-transaction" class="${on==="discuss"?"on":""}">Discuss a Transaction</a><a href="#/contact" class="${on==="contact"?"on":""}">General Enquiry</a></div>`;
const telHref=n=>"tel:"+n.replace(/[^+\d]/g,"");
const officeBlock=(cls="")=>`<div class="offices ${cls}">${OFFICES.map(o=>`<div class="off"><span class="lab">${o.label}</span><b>${o.city}</b>${o.lines.length?`<p>${o.lines.join("<br>")}</p>`:""}</div>`).join("")}</div>`;
const companyLinkedInBtn=(cls="btn-o")=>`<a class="btn ${cls} li-btn" href="${COMPANY_LINKEDIN}" target="_blank" rel="noopener noreferrer" aria-label="Bluesky Capital ACS on LinkedIn (opens in a new tab)">${ICON_LI} Follow on LinkedIn</a>`;
const contactAside=()=>`<div class="card"><span class="lab">Direct</span>
   <p><a class="link" href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>
   ${CONTACT.phones.map(n=>`<p style="margin-top:12px"><a class="link" href="${telHref(n)}">${n}</a></p>`).join("")}
   <div style="margin-top:20px;display:flex;flex-direction:column;align-items:flex-start;gap:12px">${companyLinkedInBtn()}${dlBtn()}</div></div>
 <div class="card m"><span class="lab">Offices</span>${officeBlock("stack")}</div>
 <div class="card"><span class="lab">Please note</span><p class="fine">Every strategic conversation begins with understanding the opportunity. Please do not include confidential or price-sensitive information in this form.</p></div>`;
function contact(){
  return phero([["Contact"]],"Contact","Start a Strategic <em>Conversation.</em>","Tell us about your business, financing requirement or potential transaction. Provide a brief overview and the appropriate team can review the enquiry and determine the next steps.")+`
<section class="sec"><div class="wrap ct"><div>${contactTabs("contact")}${formHTML("contact")}</div><aside class="aside">${contactAside()}</aside></div></section>`;
}
function discuss(q){
  const pre=new URLSearchParams(q||"").get("t")||"";
  return phero([["Discuss a Transaction"]],"Transaction Enquiry","Discuss a <em>Transaction.</em>","Share a brief outline of the transaction you are considering. Please do not include confidential or price-sensitive information at this stage.")+`
<section class="sec"><div class="wrap ct"><div>${contactTabs("discuss")}${formHTML("discuss",pre)}</div><aside class="aside">${contactAside()}</aside></div></section>`;
}

/* ---------- FORMS ---------- */
function formHTML(key,pre=""){
  const f=FORMS[key];const has=x=>f.fields.includes(x);
  const inp=(id,label,type,req,ac,max,val="")=>`<div class="fld"><label for="${key}-${id}">${label}${req?"":" <i>(optional)</i>"}</label><input id="${key}-${id}" name="${id}" type="${type}" ${ac?`autocomplete="${ac}"`:""} maxlength="${max}" ${req?"required":""} value="${val}"><span class="err">${type==="email"?"Please enter a valid email address.":"Please complete this field."}</span></div>`;
  const pm=pre.toLowerCase();
  const sel=(id,label,opts,req=true)=>`<div class="fld"><label for="${key}-${id}">${label}${req?"":" <i>(optional)</i>"}</label><select id="${key}-${id}" name="${id}" ${req?"required":""}><option value="">Select</option>${opts.map(o=>{const ol=o.toLowerCase();const m=pm&&(ol===pm||pm.includes(ol.split(" ")[0])&&ol.split(" ")[0].length>2);return `<option ${m?"selected":""}>${o}</option>`}).join("")}</select><span class="err">Please make a selection.</span></div>`;
  const typeId=f.fields.find(x=>["txtype","enq","firm","inv","opp","area"].includes(x));
  const cells=[inp("name","Full name","text",true,"name",120),inp("email",key==="eoi"?"Email":"Business email","email",true,"email",160)];
  if(has("company")) cells.push(inp("company",f.companyLabel||"Company","text",true,"organization",160));
  cells.push(inp("country","Country","text",true,"country-name",80,"India"));
  cells.push(sel(typeId,f.typeLabel,f.types));
  if(has("size")) cells.push(sel("size","Approximate size range",["Below \u20b910 crore","\u20b910\u201350 crore","\u20b950\u2013250 crore","Above \u20b9250 crore","Prefer not to say"],false));
  if(has("timeline")) cells.push(sel("timeline","Expected timeline",["Within 3 months","3 to 6 months","6 to 12 months","Exploratory"],false));
  if(has("method")) cells.push(sel("method","Preferred contact method",["Email","Telephone"],false));
  if(has("phone")) cells.push(inp("phone","Telephone","tel",false,"tel",30));
  return `<form class="enq" data-form="${key}" novalidate>
  <div class="row">${cells.join("")}</div>
  <div class="fld"><label for="${key}-message">${f.msg}</label><textarea id="${key}-message" name="message" required maxlength="3000"></textarea><span class="err">Please add a short description.</span></div>
  <div class="hp" aria-hidden="true"><label>Leave this field empty<input name="website" tabindex="-1" autocomplete="off"></label></div>
  <label class="chk"><input type="checkbox" name="consent" required><span>I have read the <a href="#/privacy">Privacy Notice</a> and understand that submitting this form does not create an advisory relationship or guarantee acceptance of any mandate.</span></label>
  <button class="btn btn-p" type="submit">${f.submit} ${ARROW}</button>
  <div class="fst" role="status" aria-live="polite"></div>
 </form>`;
}
function initForms(){
  $$("form.enq").forEach(f=>{
    if(f.dataset.bound) return; f.dataset.bound=1;
    f.addEventListener("submit",async e=>{
      e.preventDefault();
      const st=$(".fst",f); st.className="fst"; let ok=true,first=null;
      $$("[required]",f).forEach(el=>{
        if(el.type==="checkbox"){const bad=!el.checked;el.parentElement.style.color=bad?"#B3261E":"";if(bad){ok=false;first=first||el}return}
        const bad=!el.value.trim()||(el.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()));
        el.closest(".fld").classList.toggle("bad",bad); el.setAttribute("aria-invalid",bad); if(bad){ok=false;first=first||el}
      });
      if(!ok){first.focus();return}
      const d=Object.fromEntries(new FormData(f)); if(d.website) return; delete d.website;
      d.form=FORMS[f.dataset.form].title; d.page=location.hash;
      const btn=$("button[type=submit]",f); const show=(cls,b,p)=>{st.className="fst show "+cls;st.innerHTML=`<b>${b}</b><p>${p}</p>`};
      if(FORM_ENDPOINT){
        btn.disabled=true; btn.style.opacity=.6;
        try{
          const payload={_subject:`Website enquiry: ${d.form} | ${d.company||d.name}`,_template:"table",_captcha:"false",_replyto:d.email,"Form":d.form};
          Object.entries(d).forEach(([k,v])=>{if(!["form","page","consent"].includes(k)&&String(v).trim())payload[FIELD_LABELS[k]||k]=v});
          payload["Consent to privacy notice"]=d.consent?"Yes":"No";payload["Submitted from page"]=location.href;payload["Submitted at"]=new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"})+" IST";
          const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),20000);
          const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(payload),signal:ctl.signal});clearTimeout(tm);
          if(!r.ok) throw new Error(r.status);
          let j={};try{j=await r.json()}catch(x){}
          if(j&&(j.success===false||j.success==="false")) throw new Error(j.message||"rejected");
          f.innerHTML=`<div class="ok" tabindex="-1"><span class="eyebrow">Received</span><h3>Thank you. Your enquiry has been received.</h3><p>The appropriate team will review it and respond to discuss the next steps.</p><a href="#/" class="link">Return home ${ARROW}</a></div>`; $(".ok",f).focus();
        }catch(err){ show("err","We could not submit your enquiry. Please try again.",CONTACT.email?`If the problem continues, email us at <a class="link" href="mailto:${CONTACT.email}">${CONTACT.email}</a>.`:"If the problem continues, please try again later."); btn.disabled=false; btn.style.opacity=""; }
        return;
      }
      if(CONTACT.email){
        const body=Object.entries(d).filter(([k])=>!["consent","page"].includes(k)).map(([k,v])=>`${k[0].toUpperCase()+k.slice(1)}: ${v}`).join("\n");
        location.href=`mailto:${CONTACT.email}?subject=${encodeURIComponent(d.form+" | "+(d.company||d.name))}&body=${encodeURIComponent(body)}`;
        show("info","Your email app should now open.","Your enquiry has been prepared as an email. Please press send in your email app to complete the submission.");
        return;
      }
      show("info","Online submission is not yet active.","This form has not been connected yet, so your enquiry has not been sent. Please try again soon.");
    });
  });
}

/* ---------- LEGAL ---------- */
const LEGAL_UPDATED="5 November 2026";
const LEGAL={
 disclosures:["Disclosures","Regulatory positioning, risk statements and other important information about Bluesky Capital ACS.",[
  ["About Bluesky Capital ACS","Bluesky Capital ACS (&ldquo;the firm&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is an Indian business advisory, consulting and transaction-support firm with its registered office at Office No. 306, Crescent Tower Premises Co-Op Hsg Soc Ltd, Off New Link Road, Near Morya House, Veera Desai Industrial Estate, Andheri West, Mumbai - 400053, Maharashtra, a corporate office in New Delhi and an office in Dubai, UAE. Global Alpha One is a brand of Bluesky Capital ACS."],
  ["Nature of services",DISCLAIMER],
  ["Regulatory status","Bluesky Capital ACS is not registered with the Securities and Exchange Board of India (SEBI) as a merchant banker, stock broker, investment adviser, research analyst, portfolio manager, registrar to an issue or any other intermediary, and does not represent itself as one. Where a transaction requires a SEBI-registered or otherwise authorised intermediary, that activity is undertaken by the intermediary appointed for the purpose. We work alongside such intermediaries and do not act in their place."],
  ["Market research","Market and company research prepared by the firm is analysis only. It is not investment research, a research report or a recommendation within the meaning of the SEBI (Research Analysts) Regulations, 2014, and it is not a recommendation to buy, sell or hold any security."],
  ["No offer or solicitation","Nothing on this website or in any material downloaded from it is an offer, invitation, inducement or solicitation to subscribe for, buy or sell any securities or financial product, nor is it investment, legal, tax or accounting advice. Any securities offering is made only through offer documents issued in accordance with applicable law."],
  ["Estimates and forward-looking statements","Market figures, estimates and scenarios on this website are drawn from public sources, cited where used, or from the firm&rsquo;s own illustrative planning scenarios. They are not forecasts or guarantees, may be revised by their sources and are current only as of the dates stated. Past performance is not a reliable indicator of future results."],
  ["Unlisted securities","Unlisted securities are illiquid and carry risk. A holder may be unable to sell when it wishes, valuations can be uncertain and the information available may be limited. Any transaction should be undertaken only after independent professional advice."],
  ["No guarantee of outcomes","Transaction outcomes depend on market conditions, counterparties, due diligence, valuations and regulatory approvals. Nothing on this website implies that any capital raise, listing, acquisition, sale or other transaction will be completed or will achieve a particular result."],
  ["Conflicts of interest","The firm may advise, or seek to advise, businesses that operate in the sectors referred to on this website. Potential conflicts are identified and addressed before a mandate is accepted, and each engagement is governed by written terms."],
  ["Advisory board and strategic partners","Members of the advisory board and strategic partners provide independent guidance to the firm. They are not employees of the firm, and the mention of any individual, client or organisation in their profiles does not imply that person&rsquo;s or organisation&rsquo;s endorsement of Bluesky Capital ACS."],
  ["Third-party names and trademarks","Names, logos and trademarks of exchanges, regulators, data providers and other third parties belong to their respective owners and are used for identification and reference only. Their mention does not imply affiliation or endorsement."],
  ["Questions","Questions about these disclosures may be sent to info@blueskycapitalacs.com."]]],
 privacy:["Privacy Policy","How Bluesky Capital ACS collects, uses, shares and protects personal data received through this website.",[
  ["Who we are","This website is operated by Bluesky Capital ACS, with its registered office at Office No. 306, Crescent Tower Premises Co-Op Hsg Soc Ltd, Off New Link Road, Near Morya House, Veera Desai Industrial Estate, Andheri West, Mumbai - 400053, Maharashtra. For the purposes of the Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;), we are the Data Fiduciary for personal data submitted through this website. Contact: info@blueskycapitalacs.com."],
  ["Scope","This policy applies to personal data collected through this website, including its enquiry forms and downloads. Information shared in the course of a client engagement is governed by the terms of that engagement and applicable law."],
  ["Information we collect","When you complete a form we collect the details you provide: your name, email address, company or organisation, country, the type of enquiry, any size or timeline you select, your message and, optionally, a telephone number. Our hosting provider may also record limited technical data, such as IP address, browser type and the pages requested, in standard server logs used for security and reliability."],
  ["Information we do not request","We do not ask for identity documents, government identification numbers, bank or card details, passwords, or confidential or price-sensitive deal information through this website. Please do not submit such information."],
  ["Purpose and basis of use","We use your details only to respond to your enquiry, assess whether and how we can assist, communicate with you about it and maintain a record of the correspondence. We process this data on the basis of the consent you give when submitting a form and, where applicable, for legitimate uses permitted by law. We do not sell personal data or use it for unrelated marketing."],
  ["How your information is shared","Form submissions are delivered to our inbox through FormSubmit, a third-party form-delivery service, and are stored in our email system. Your details may be shared with our advisers, registered intermediaries or other professionals only where needed to respond to your enquiry and, where appropriate, with your consent. We may also disclose information where required by law, regulation or a lawful order of a court or authority."],
  ["Transfers outside India","Our form-delivery, email and hosting service providers may process data on servers located outside India. Where this happens, we rely on providers that maintain appropriate safeguards and transfers are made in accordance with applicable law."],
  ["Retention","We keep enquiry details only for as long as needed to respond to the enquiry, manage any resulting engagement and meet legal, regulatory or record-keeping obligations, after which they are deleted."],
  ["Security","Access to submissions is limited to authorised personnel. We use reputable service providers and reasonable technical and organisational measures to protect personal data. No method of transmission over the internet is completely secure, so please share only the information needed for your enquiry."],
  ["Your rights","Subject to applicable law, including the DPDP Act, you may request access to a summary of the personal data we hold about you, ask us to correct, complete, update or erase it, withdraw consent at any time (without affecting processing already carried out), and nominate another person to exercise your rights in the event of death or incapacity. To make a request, email info@blueskycapitalacs.com."],
  ["Grievance redressal","Concerns about the handling of your personal data may be sent to our Grievance Officer at info@blueskycapitalacs.com with the subject line &ldquo;Data Protection Grievance&rdquo;. We will acknowledge and respond within the timelines required by applicable law. If you are not satisfied with our response, you may approach the Data Protection Board of India."],
  ["Children","This website is intended for businesses and professionals and is not directed at individuals under 18. We do not knowingly collect personal data from children."],
  ["Changes to this policy","We may update this policy from time to time. The latest version will always be available on this page with its date of last update."]]],
 cookies:["Cookie Policy","How this website uses cookies and similar technologies.",[
  ["What cookies are","Cookies are small text files placed on your device by a website. Similar technologies, such as local storage, store information in your browser."],
  ["Our use of cookies","This website does not set advertising, profiling or analytics cookies, and it does not use third-party tracking tools. Fonts, images and the background video are served from our own hosting, so loading the website does not send your data to font, video or advertising providers."],
  ["Strictly necessary technologies","Our hosting provider may use strictly necessary cookies or similar technologies for security, load balancing and protection against misuse. These are required for the website to function and do not identify you for marketing purposes."],
  ["Forms and downloads","When you submit an enquiry form, the details you enter are sent to our form-delivery provider so that they can be emailed to us. Brochure and information PDFs are generated in your own browser and are not tracked."],
  ["Third-party websites","Links to external websites, such as LinkedIn, are provided for convenience. When you follow them, those websites may set their own cookies under their own policies, which we do not control."],
  ["Managing cookies","You can block or delete cookies through your browser settings. Blocking strictly necessary cookies may affect how the website works."],
  ["Changes","If we introduce analytics or other non-essential cookies in future, we will update this policy and, where required, ask for your consent before they are used."]]],
 terms:["Terms of Use","The terms on which this website is made available.",[
  ["Acceptance","By accessing or using this website you agree to these Terms of Use and to our Privacy Policy, Cookie Policy and Disclosures. If you do not agree, please do not use the website."],
  ["About the website","This website is operated by Bluesky Capital ACS, Office No. 306, Crescent Tower Premises Co-Op Hsg Soc Ltd, Off New Link Road, Near Morya House, Veera Desai Industrial Estate, Andheri West, Mumbai - 400053, Maharashtra. It provides general information about the firm and its services."],
  ["Information only","Content on this website, including downloadable brochures and information documents, is general information. It is not investment, legal, tax, accounting or other professional advice and should not be relied on as such. Please obtain independent professional advice before making any decision."],
  ["No advisory relationship","Using this website, downloading material or submitting an enquiry does not create an advisory, client or fiduciary relationship and does not guarantee acceptance of any mandate. Any engagement is subject to the firm&rsquo;s acceptance and to written engagement terms."],
  ["Regulatory position","Our services are advisory and transaction-support services. Regulated capital-market activities are undertaken only by appropriately registered intermediaries. Please read our Disclosures."],
  ["Accuracy of information","We take reasonable care to keep the website accurate and up to date, but we do not warrant that the content is complete, current or error-free, and we may change it at any time without notice."],
  ["Intellectual property","The content, design, text, graphics, logos and the names Bluesky Capital ACS and Global Alpha One are the property of Bluesky Capital ACS or are used with permission. You may view and print content for personal, non-commercial reference. You may not copy, reproduce, modify, distribute or commercially use any part of the website without our prior written consent. Third-party names and marks belong to their respective owners."],
  ["Acceptable use","You must not use the website unlawfully, attempt to gain unauthorised access to it or its systems, introduce malicious code, submit false, misleading or third-party information through its forms, or use automated means to extract its content."],
  ["Enquiries and submissions","Please do not send confidential or price-sensitive information through the website. Information you submit is handled in accordance with our Privacy Policy."],
  ["Third-party links","Links to external websites are provided for convenience only. We are not responsible for their content, availability or privacy practices."],
  ["Limitation of liability","To the fullest extent permitted by law, Bluesky Capital ACS and its partners, directors, employees and advisers are not liable for any direct, indirect or consequential loss arising from the use of, or reliance on, this website or its content, or from any interruption or unavailability of the website."],
  ["Governing law and jurisdiction","These terms are governed by the laws of India. The courts at Mumbai, Maharashtra, shall have exclusive jurisdiction over any dispute arising from them or from the use of this website."],
  ["Changes and contact","We may revise these terms at any time by updating this page. Questions about these terms may be sent to info@blueskycapitalacs.com."]]],
 accessibility:["Accessibility Statement","Our commitment to making this website usable by as many people as possible.",[
  ["Our commitment","We aim for this website to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA and to be usable on desktop, tablet and mobile devices."],
  ["Measures we take","Keyboard-accessible navigation with visible focus indicators; a &ldquo;skip to content&rdquo; link; semantic headings and landmarks; descriptive text for images; form fields with labels and clear error messages; sufficient colour contrast; and layouts that adapt to screen size and browser zoom."],
  ["Motion and media","The home page background video is decorative, plays without sound and can be paused. Visitors who choose reduced motion in their device settings see a still image, and non-essential animation is switched off."],
  ["Downloadable documents","The brochure and complete-information PDFs are generated as text-based documents so that they can be read by assistive technology and searched."],
  ["Known limitations","Some decorative visual effects and third-party pages linked from this website may not fully meet these standards. We review the website regularly and work to improve accessibility."],
  ["Feedback","If you experience any difficulty using this website, or need information in a different format, please email info@blueskycapitalacs.com and we will do our best to help."]]]
};
function legal(k){
  const [t,sub,items]=LEGAL[k];
  return phero([[t]],"Legal",t,sub)+`<section class="sec tight"><div class="wrap legal">${items.map(([h,p])=>`<h2>${h}</h2><p>${p}</p>`).join("")}<p class="fine" style="margin-top:40px">Last updated: ${LEGAL_UPDATED}. Questions: <a class="link" href="mailto:${CONTACT.email}">${CONTACT.email}</a></p></div></section>`;
}
function notFound(){return `<section class="phero"><div class="wrap"><span class="eyebrow">404</span><h1>The page you are looking for could not be found.</h1><div class="hero-cta" style="margin-top:28px"><a href="#/" class="btn btn-p">Return home ${ARROW}</a><a href="#/services" class="btn btn-o">View Services</a></div></div></section>`}

/* ---------- NAV ---------- */
/* Pages hidden from the live site (code kept for future use). Set to false to restore. */
const HIDDEN_PAGES={transactions:true,insights:true};
const NAVDEF=[
 {k:"home",t:"Home",href:"#/"},
 {k:"about",t:"About",dd:[["Overview","#/about","Who we are and our philosophy"],["Leadership","#/about/leadership","Founders and team"],["Advisory Board","#/about/advisory-board","Global business, financial and legal advisors"],["Global Alpha One","#/global-alpha-one","Our advisory brand"],["Our Approach","#/about/our-approach","How we work on every mandate"],["Governance","#/about/governance","Standards and regulatory positioning"]]},
 {k:"services",t:"Services",mega:"svc"},
 {k:"industries",t:"Industries",mega:"ind"},
 {k:"ti",t:"Transactions & Insights",hidden:HIDDEN_PAGES.transactions&&HIDDEN_PAGES.insights,dd:[["Transactions","#/transactions","Our transaction approach"],["Insights","#/insights","Perspectives on capital and strategy"]]},
 {k:"network",t:"Network",dd:[["Overview","#/network","Our professional network"],["Channel Partners","#/network/channel-partners","For professional firms"],["Investors","#/network/investors","Investor enquiries"],["Submit an Opportunity","#/network/submit-opportunity","Capital, acquisition or sale"]]},
 {k:"careers",t:"Careers",href:"#/careers"},
 {k:"contact",t:"Contact",href:"#/contact"}
];
function megaSvc(){return `<div><div class="col-h">Services</div>${SVC_ORDER.map(k=>`<a href="${svcUrl(k)}">${SVC[k].n}${SVC[k].sub?`</a><div class="sub">${SVC[k].sub.map(x=>`<a href="${insUrl(x)}">${INS[x].short==="Placement"?"Private Placement":INS[x].short==="Preference"?"Preference Shares":INS[x].short==="Rights"?"Rights Issue":INS[x].short==="Preferential"?"Preferential Issue":INS[x].short}</a>`).join("")}</div>`:"</a>"}`).join("")}</div>
 <div class="feat"><div><div class="col-h" style="padding:0 0 12px;color:var(--sky2)">All services</div><b>Financial Expertise Across the Transaction Lifecycle.</b><p>Capital markets, private capital, M&amp;A, debt and hybrid instruments, unlisted securities, valuation and research.</p></div><a href="#/services">View all services ${ARROW}</a></div>`}
function megaInd(){return `<div>${IND_ORDER.slice(0,4).map(k=>`<a href="${indUrl(k)}">${IND[k].n}</a>`).join("")}</div><div>${IND_ORDER.slice(4).map(k=>`<a href="${indUrl(k)}">${IND[k].n}</a>`).join("")}<a href="#/industries" style="color:var(--azure)">All industries &rarr;</a></div>`}
function chrome(){
  $$("[data-logo]").forEach(e=>e.innerHTML=LOGO);
  $("#nav").innerHTML=NAVDEF.map((n,i)=>n.hidden?"":n.href?`<div class="ni"><a class="tb" href="${n.href}" data-k="${n.k}">${n.t}</a></div>`:
   `<div class="ni"><button class="tb" data-k="${n.k}" aria-expanded="false" aria-controls="dd-${i}">${n.t} ${CHEV}</button><div class="dd${n.mega?" mega"+(n.mega==="ind"?" mi":""):""}" id="dd-${i}">${n.mega==="svc"?megaSvc():n.mega==="ind"?megaInd():n.dd.map(d=>`<a href="${d[1]}">${d[0]}<small>${d[2]}</small></a>`).join("")}</div></div>`).join("")+`<a href="#/discuss-a-transaction" class="btn btn-p cta-b">Discuss a Transaction</a>`;
  const groups={about:NAVDEF[1].dd.map(d=>[d[0],d[1]]),services:[["All services","#/services"],...SVC_ORDER.map(k=>[SVC[k].n,svcUrl(k)])],industries:[["All industries","#/industries"],...IND_ORDER.map(k=>[IND[k].n,indUrl(k)])],ti:NAVDEF[4].dd.map(d=>[d[0],d[1]]),network:NAVDEF[5].dd.map(d=>[d[0],d[1]])};
  $("#mnav").innerHTML=NAVDEF.map((n,i)=>n.hidden?"":n.href?`<a href="${n.href}">${n.t}</a>`:`<div class="acc"><button aria-expanded="false" aria-controls="mp-${i}">${n.t}<i aria-hidden="true">+</i></button><div class="pn" id="mp-${i}">${groups[n.k].map(g=>`<a href="${g[1]}">${g[0]}</a>`).join("")}</div></div>`).join("");
  $$("#mnav .acc>button").forEach(b=>b.addEventListener("click",()=>{const o=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",!o);$("#"+b.getAttribute("aria-controls")).classList.toggle("open",!o)}));
  // desktop dropdowns
  const closeAll=ex=>$$("#nav .tb[aria-expanded]").forEach(b=>{if(b!==ex){b.setAttribute("aria-expanded","false");b.nextElementSibling.classList.remove("open")}});
  $$("#nav .ni").forEach(ni=>{
    const b=$("button.tb",ni); if(!b) return; const dd=b.nextElementSibling; let t;
    const open=()=>{clearTimeout(t);closeAll(b);b.setAttribute("aria-expanded","true");dd.classList.add("open")};
    const close=()=>{b.setAttribute("aria-expanded","false");dd.classList.remove("open")};
    b.addEventListener("click",()=>b.getAttribute("aria-expanded")==="true"?close():open());
    if(matchMedia("(hover:hover)").matches){ni.addEventListener("mouseenter",open);ni.addEventListener("mouseleave",()=>{t=setTimeout(close,140)})}
    ni.addEventListener("keydown",e=>{if(e.key==="Escape"){close();b.focus()}});
    ni.addEventListener("focusout",e=>{if(!ni.contains(e.relatedTarget))close()});
    dd.addEventListener("click",e=>{if(e.target.closest("a"))close()});
  });
  document.addEventListener("click",e=>{if(!e.target.closest("#nav"))closeAll()});
  // footer
  $("#ftr").innerHTML=`<div class="wrap">
  <div class="ftop">
   <div><a href="#/" class="brand" aria-label="Bluesky Capital ACS, home">${LOGO}</a><p class="tagline">${SITE.tagline}</p><p style="margin-top:18px;font-size:.92rem;max-width:40ch">An Indian business advisory and transaction support firm focused on capital markets and strategic transactions.</p></div>
   <div><h4>Services</h4><ul>${SVC_ORDER.map(k=>`<li><a href="${svcUrl(k)}">${SVC[k].nav}</a></li>`).join("")}</ul></div>
   <div><h4>Firm</h4><ul><li><a href="#/about">About</a></li><li><a href="#/industries">Industries</a></li>${HIDDEN_PAGES.transactions?"":`<li><a href="#/transactions">Transactions</a></li>`}${HIDDEN_PAGES.insights?"":`<li><a href="#/insights">Insights</a></li>`}<li><a href="#/network">Network</a></li><li><a href="#/careers">Careers</a></li></ul></div>
   <div><h4>Contact</h4><ul><li><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></li>${CONTACT.phones.map(n=>`<li><a href="${telHref(n)}">${n}</a></li>`).join("")}<li><a href="#/discuss-a-transaction">Discuss a Transaction</a></li><li><a href="#/network/channel-partners">Become a Channel Partner</a></li><li><a href="#/global-alpha-one">Global Alpha One</a></li><li><a href="#" data-brochure>Download Brochure (PDF)</a></li><li><a href="#" data-fullpdf>Download Complete Info (PDF)</a></li></ul>
   <a class="fli" href="${COMPANY_LINKEDIN}" target="_blank" rel="noopener noreferrer" aria-label="Bluesky Capital ACS on LinkedIn (opens in a new tab)">${ICON_LI}<span>Follow us on LinkedIn</span></a></div>
  </div>
  <div class="foffices">${officeBlock("dark")}</div>
  <div class="disc"><b>Disclaimer</b><p>${DISCLAIMER}</p></div>
  <div class="fbot"><span>&copy; ${new Date().getFullYear()} Bluesky Capital ACS. All rights reserved.</span><nav aria-label="Legal"><a href="#/disclosures">Disclosures</a><a href="#/privacy">Privacy Policy</a><a href="#/cookies">Cookie Policy</a><a href="#/terms">Terms of Use</a><a href="#/accessibility">Accessibility</a></nav></div>
 </div>`;
}

/* ---------- ROUTER ---------- */
function route(hh){
  const h=(hh!==undefined?"#/"+hh:location.hash).replace(/^#\/?/,""); const [path,q]=h.split("?"); const p=path.split("/").filter(Boolean);
  const [a,b,c]=p;
  if(!a) return {html:home(),key:"home",title:""};
  if(a==="services"){
    if(!b) return {html:servicesPage(),key:"services",title:"Services"};
    if(c) return {html:instrumentPage(b,c),key:"services",title:INS[c]?.title};
    if(INS[b]) { location.replace(insUrl(b)); return null; }
    return {html:servicePage(b),key:"services",title:SVC[b]?.n};
  }
  if(a==="industries") return b?{html:industryPage(b),key:"industries",title:IND[b]?.n}:{html:industriesPage(),key:"industries",title:"Industries"};
  if(a==="about"){ if(b==="our-approach") return {html:approach(),key:"about",title:"Our Approach"}; if(b==="governance") return {html:governance(),key:"about",title:"Governance"}; if(b==="leadership") return {html:people(c==="partner"?"partner":""),key:"about",title:"Our People",anchor:c==="partner"?"partner":""}; if(b==="advisory-board"){const an=AB_GROUPS.some(g=>g.id===c)?"g-"+c:"advisory";return {html:people(an),key:"about",title:"Advisory Board",anchor:an};} if(!b) return {html:about(),key:"about",title:"About"}; }
  if((a==="transactions"||a==="insights")&&HIDDEN_PAGES[a]) return {html:notFound(),key:"",title:"Page not found"};
  if(a==="transactions"&&!b) return {html:transactions(),key:"ti",title:"Transactions"};
  if(a==="insights"&&!b) return {html:insights(),key:"ti",title:"Insights"};
  if(a==="network"){
    if(!b) return {html:network(),key:"network",title:"Network"};
    if(b==="channel-partners") return {html:netForm(b,"Channel Partners","Channel Partners","Collaboration Built Around <em>Complementary Expertise.</em>","We welcome enquiries from eligible professional firms whose expertise complements our work across corporate finance, capital markets, transactions and business advisory.",partnerAside),key:"network",title:"Channel Partners"};
    if(b==="investors") return {html:netForm(b,"Investors","Investors","Investor <em>Enquiries.</em>","For eligible investors wishing to enquire about the firm’s permitted activities.",investorAside),key:"network",title:"Investors"};
    if(b==="submit-opportunity") return {html:netForm(b,"Submit an Opportunity","Submit an Opportunity","Share a <em>Strategic Opportunity.</em>","For businesses seeking capital, exploring an acquisition or considering a sale.",oppAside),key:"network",title:"Submit an Opportunity"};
  }
  if(a==="global-alpha-one"&&!b) return {html:alphaOne(),key:"about",title:"Global Alpha One"};
  if(a==="careers"&&!b) return {html:careers(),key:"careers",title:"Careers"};
  if(a==="contact"&&!b) return {html:contact(),key:"contact",title:"Contact"};
  if(a==="discuss-a-transaction") return {html:discuss(q),key:"contact",title:"Discuss a Transaction"};
  if(LEGAL[a]&&!b) return {html:legal(a),key:"",title:LEGAL[a][0]};
  return {html:notFound(),key:"",title:"Page not found"};
}
let firstRender=true,navT=null;
function render(){
  if(!firstRender&&!reduce){const m=$("#main");m.classList.add("leaving");clearTimeout(navT);navT=setTimeout(()=>{doRender();m.classList.remove("leaving")},230);return}
  firstRender=false;doRender();
}
function doRender(){
  const r=route(); if(!r) return;
  $("#main").innerHTML=`<div class="pg">${r.html}</div>`;
  document.title=(r.title?strip(r.title)+" | ":"")+"Bluesky Capital ACS"+(r.title?"":" | "+SITE.tagline);
  $$("#nav .tb[data-k]").forEach(x=>x.classList.toggle("on",x.dataset.k===r.key));
  $("#hdr").classList.toggle("light",r.key!=="home"&&!$("#main .phero.img")&&!$("#main .ao-hero"));
  closeMenu(); window.scrollTo(0,0);
  if(r.key==="home"){initSpectrum();initHeroVideo();counters()}
  initForms(); stagger(); reveal(); onScroll();
  if(r.anchor){requestAnimationFrame(()=>{pGo(r.anchor,true);pSpy()})} else pSpy();
  const sa=$("#main canvas.svc-anim"); if(sa) SVC_ANIM.start(sa,sa.dataset.mode); else SVC_ANIM.stop();
  const h1=$("#main h1"); if(h1&&r.key!=="home"&&document.activeElement&&document.activeElement!==document.body){ $("#main").focus({preventScroll:true}) }
}

/* ---------- INTERACTIONS ---------- */
function initSpectrum(){
  const nodes=$$(".node"),panel=$("#spec-panel"); if(!panel) return;
  const show=i=>{
    const x=SPECTRUM[i],s=INS[x.k];
    nodes.forEach((n,j)=>{n.setAttribute("aria-selected",j===i);n.tabIndex=j===i?0:-1});
    panel.setAttribute("aria-labelledby","nd-"+x.k);
    panel.innerHTML=`<div class="fade"><span class="lab">${SVC[s.p].n}</span><h3>${s.title}</h3><p style="color:var(--mut)">${s.line}</p><a class="link" href="${insUrl(x.k)}">View details ${ARROW}</a></div>
    <dl class="facts fade"><div><dt>Capital from</dt><dd>${x.from}</dd></div><div><dt>Ownership effect</dt><dd>${x.own}</dd></div><div><dt>Investor claim</dt><dd>${x.claim}</dd></div><div><dt>Typical purpose</dt><dd>${x.use}</dd></div></dl>`;
  };
  nodes.forEach((n,i)=>{
    n.addEventListener("click",()=>show(i));
    n.addEventListener("keydown",e=>{let j=null;
      if(e.key==="ArrowRight"||e.key==="ArrowDown")j=(i+1)%nodes.length;
      if(e.key==="ArrowLeft"||e.key==="ArrowUp")j=(i-1+nodes.length)%nodes.length;
      if(e.key==="Home")j=0; if(e.key==="End")j=nodes.length-1;
      if(j!==null){e.preventDefault();show(j);nodes[j].focus()}});
  });
  show(0);
}
let HERO_URL=null;
function heroSource(){
  const h=MEDIA.hero;
  if(HERO_URL) return Promise.resolve(HERO_URL);
  if(h.embedded){
    const ready=document.readyState==="loading"?new Promise(r=>document.addEventListener("DOMContentLoaded",r,{once:true})):Promise.resolve();
    return ready.then(()=>{const el=document.getElementById(h.embedded);if(!el)throw new Error("no video");
      return fetch("data:"+(el.dataset.type||"video/mp4")+";base64,"+el.textContent.trim())}).then(r=>r.blob()).then(b=>{HERO_URL=URL.createObjectURL(b);const el=document.getElementById(h.embedded);if(el)el.textContent="";return HERO_URL});
  }
  if(h.mp4){const small=matchMedia("(max-width:900px)").matches;HERO_URL=(small&&h.mp4Mobile)?h.mp4Mobile:h.mp4;return Promise.resolve(HERO_URL)}
  return Promise.reject();
}
function initHeroVideo(){
  const h=MEDIA.hero; if(!h.mp4&&!h.embedded) return;
  const c=navigator.connection||{}; if(reduce||c.saveData) return;   // poster image only
  const hero=$("#hero"); if(!hero) return;
  const v=document.createElement("video");
  v.muted=true;v.loop=true;v.playsInline=true;v.autoplay=true;v.preload="auto";
  v.setAttribute("muted","");v.setAttribute("playsinline","");v.setAttribute("aria-hidden","true");
  if(h.poster) v.poster=h.poster;
  const sky=$(".sky",hero); sky.insertBefore(v,$(".veil",sky));
  heroSource().then(u=>{ if(!document.body.contains(v)) return; v.src=u; v.play().catch(()=>{}); }).catch(()=>{});
  v.addEventListener("playing",()=>v.classList.add("ready"),{once:true});
  const btn=$("#vctl");
  const setBtn=()=>{btn.setAttribute("aria-label",v.paused?"Play background video":"Pause background video");btn.innerHTML=v.paused?'<svg viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M3 2l9 5-9 5z"/></svg>':'<svg viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><rect x="3" y="2" width="3" height="10"/><rect x="8" y="2" width="3" height="10"/></svg>'};
  btn.addEventListener("click",()=>{if(v.paused){v.dataset.user="";v.play()}else{v.dataset.user="1";v.pause()}setTimeout(setBtn,50)});
  if("IntersectionObserver" in window){new IntersectionObserver(([e])=>{if(v.dataset.user==="1"||!v.src)return;e.isIntersecting?v.play().catch(()=>{}):v.pause()}).observe(hero)}
}
let io;
let cio=null;
function counters(){if(cio)cio.disconnect();const els=$$(".cnt[data-to]");if(!els.length)return;
  const fmt=(el,v)=>{const dec=+el.dataset.dec||0;el.innerHTML=el.dataset.pre+(dec?v.toFixed(dec):Math.round(v).toLocaleString("en-IN"))+el.dataset.suf};
  if(reduce||!("IntersectionObserver" in window))return;
  els.forEach(el=>fmt(el,0));
  cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,to=+el.dataset.to,t0=performance.now(),D=1700;
    const stp=t=>{const k=Math.min(1,(t-t0)/D),ez=1-Math.pow(1-k,3);fmt(el,to*ez);if(k<1)requestAnimationFrame(stp)};requestAnimationFrame(stp)}),{threshold:.4});
  els.forEach(el=>cio.observe(el))}
function reveal(){
  if(io) io.disconnect();
  const els=$$(".rv");
  if(reduce||!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in","done"));return}
  const fin=e=>{const i=+getComputedStyle(e).getPropertyValue("--i")||0;setTimeout(()=>e.classList.add("done"),i*75+1100)};
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");fin(e.target);io.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px",threshold:.06});
  els.forEach(e=>io.observe(e));
}
let lastY=0;
function onScroll(){
  const y=scrollY,h=$("#hdr");
  h.classList.toggle("solid",y>40);
  const openDD=$("#nav .dd.open");
  h.classList.toggle("hide",y>500&&y>lastY+4&&!$("#mm").classList.contains("open")&&!openDD);
  if(y<lastY-4||y<500) h.classList.remove("hide");
  lastY=y;
}
let lastFocus=null;
function openMenu(){lastFocus=document.activeElement;$("#mm").classList.add("open");$("#mtog").setAttribute("aria-expanded","true");document.documentElement.style.overflow="hidden";$("#main").setAttribute("inert","");$("#mclose").focus()}
function closeMenu(){if(!$("#mm").classList.contains("open"))return;$("#mm").classList.remove("open");$("#mtog").setAttribute("aria-expanded","false");document.documentElement.style.overflow="";$("#main").removeAttribute("inert")}
$("#mtog").addEventListener("click",openMenu);
$("#mclose").addEventListener("click",()=>{closeMenu();$("#mtog").focus()});
$("#mm").addEventListener("keydown",e=>{
  if(e.key==="Escape"){closeMenu();$("#mtog").focus()}
  if(e.key==="Tab"){const f=$$("#mm a,#mm button").filter(x=>x.offsetParent!==null);const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
});
$("#mm").addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});
let scq=false;addEventListener("scroll",()=>{if(!scq){scq=true;requestAnimationFrame(()=>{scq=false;onScroll()})}},{passive:true});
addEventListener("hashchange",render);
chrome(); render();

/* ===== Brochure (generated live from site data) ===== */
const BRO_CSS=`
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:400 9.6pt/1.6 Manrope,sans-serif;color:#2B3B52;background:#fff}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;padding:22mm 20mm 26mm;background:#fff}
.pg.mist{background:#F2F8FD}
.pg.dark{background:#071E3D;color:#C9D8EA}
h1,h2,h3{font-family:Newsreader,serif;font-weight:300;color:#0A2A52;letter-spacing:-.02em;line-height:1.05}
h1 em,h2 em,h3 em{font-style:italic}
.dark h1,.dark h2,.dark h3{color:#fff}
h2{font-size:30pt;margin-bottom:6mm}
h3{font-size:14pt;font-weight:400;margin-bottom:2mm}
p{margin-bottom:3mm}
.lead{font-size:11.5pt;line-height:1.55;color:#2B3B52}
.dark .lead{color:#C9D8EA}
.eb{font:700 8.6pt/1.2 Manrope,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#1F72C9;display:flex;align-items:center;gap:3mm;margin-bottom:5mm}
.eb:before{content:"";width:9mm;height:.3mm;background:#C39F5A}
.dark .eb{color:#D9BC7E}
.pf{position:absolute;left:20mm;right:20mm;bottom:10mm;display:flex;justify-content:space-between;align-items:center;font:500 6.5pt/1 'IBM Plex Mono',monospace;letter-spacing:.16em;text-transform:uppercase;color:#8293A8;border-top:.2mm solid #D9E5F1;padding-top:3.5mm}
.dark .pf{border-color:rgba(255,255,255,.14);color:#6F86A6}
.pf-l{display:flex;align-items:center;gap:2.5mm}.pf-l b{font:700 7pt 'Libre Baskerville',serif;letter-spacing:.08em;color:#0A2A52}
.dark .pf-l b{color:#fff}
.pfm{height:5mm;width:auto}
.pg:not(.dark) .pfm path:first-child{fill:#051D42}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:6mm}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}
.card{border:.25mm solid #D9E5F1;border-radius:3.5mm;padding:5mm;background:#fff;break-inside:avoid}
.dark .card{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12)}
.n{font:500 7pt 'IBM Plex Mono',monospace;color:#C39F5A;letter-spacing:.12em;display:block;margin-bottom:2mm}
ul.l{list-style:none}ul.l li{position:relative;padding:1.4mm 0 1.4mm 5mm;border-top:.2mm solid #E3ECF5;font-size:8.8pt}
ul.l li:before{content:"";position:absolute;left:0;top:3.4mm;width:2.4mm;height:.3mm;background:#C39F5A}
.dark ul.l li{border-color:rgba(255,255,255,.1)}
.chip{display:inline-block;font:500 6.8pt/1.3 Manrope;background:#E7F1FA;color:#123A6B;border-radius:1.5mm;padding:1mm 2mm;margin:0 1mm 1mm 0}
.note{border-left:.6mm solid #5EA8E6;padding:1mm 0 1mm 3.5mm;font-size:8pt;color:#5A6B82;margin-top:3mm}
.small{font-size:8pt;color:#5A6B82}
/* cover */
.cover{padding:0;color:#fff}
.cover .bg{position:absolute;inset:0;background-size:cover;background-position:50% 60%}
.cover .ov{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,24,50,.88) 0%,rgba(5,24,50,.55) 40%,rgba(5,24,50,.95) 100%)}
.cover .in{position:absolute;inset:0;padding:24mm 20mm;display:flex;flex-direction:column}
.lock{display:flex;align-items:center;gap:5mm}.lock svg{height:20mm;width:auto}
.lock b{display:block;font:700 17pt/1 'Libre Baskerville',serif;letter-spacing:.04em}
.lock small{display:block;margin-top:2.4mm;font:600 6.6pt/1 Manrope;letter-spacing:.3em;text-transform:uppercase;opacity:.85}
.cover h1{font-size:44pt;color:#fff;margin-top:auto;max-width:150mm}
.cover h1 em{color:#CFE6F8}
.cover .tag{font:500 8pt 'IBM Plex Mono',monospace;letter-spacing:.24em;text-transform:uppercase;color:#D9BC7E;margin-top:8mm}
.cover .meta{display:flex;justify-content:space-between;border-top:.25mm solid rgba(255,255,255,.3);margin-top:12mm;padding-top:4mm;font:500 7pt 'IBM Plex Mono',monospace;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.75)}
/* people */
.pcard{border-radius:3.5mm;overflow:hidden;background:#071E3D;break-inside:avoid}
.pcard img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block}
.pcard .m{padding:3.5mm 4mm 4mm}.pcard h4{font:400 12pt/1.15 Newsreader;color:#fff}
.pcard span{display:block;margin-top:1.5mm;font:500 6.2pt/1.45 'IBM Plex Mono';letter-spacing:.12em;text-transform:uppercase;color:#93C9F4}
.partner{display:grid;grid-template-columns:52mm 1fr;border-radius:3.5mm;overflow:hidden;background:#071E3D;margin-top:6mm}
.partner img{width:100%;height:100%;object-fit:cover}
.partner .m{padding:7mm}.partner h4{font:400 17pt Newsreader;color:#fff;margin:1mm 0 4mm}
.tagp{display:inline-block;font:600 6pt 'IBM Plex Mono';letter-spacing:.18em;text-transform:uppercase;background:#D9BC7E;color:#071E3D;border-radius:5mm;padding:1.2mm 2.6mm;margin-bottom:3mm}
.org{font:500 6.5pt 'IBM Plex Mono';letter-spacing:.18em;text-transform:uppercase;color:#D9BC7E}
/* industries */
.ind{border-radius:3mm;overflow:hidden;position:relative;height:52mm;break-inside:avoid}
.ind img{width:100%;height:100%;object-fit:cover}
.ind:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,30,61,0) 30%,rgba(7,30,61,.92))}
.ind .t{position:absolute;left:4mm;right:4mm;bottom:3.5mm;z-index:1;color:#fff}
.ind .t b{display:block;font:400 11.5pt Newsreader}.ind .t small{display:block;font-size:7.2pt;color:rgba(255,255,255,.85);line-height:1.4;margin-top:1mm}
/* tables */
table{width:100%;border-collapse:collapse;font-size:8pt}
th{font:500 6.5pt 'IBM Plex Mono';letter-spacing:.14em;text-transform:uppercase;color:#1F72C9;text-align:left;padding:2mm 2mm 2mm 0;border-bottom:.3mm solid #0A2A52}
td{padding:2.2mm 2mm 2.2mm 0;border-bottom:.2mm solid #D9E5F1;vertical-align:top}
td b{font:400 10pt Newsreader;color:#0A2A52}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}
.step{border-top:.4mm solid #D9BC7E;padding-top:3mm}
.step b{display:block;font:400 13pt Newsreader;color:#fff;margin:1mm 0}
.offices{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm}
.off .lab{font:500 6.5pt 'IBM Plex Mono';letter-spacing:.16em;text-transform:uppercase;color:#D9BC7E;display:block;margin-bottom:1.5mm}
.off b{display:block;font:400 13pt Newsreader;color:#fff;margin-bottom:1.5mm}
.off p{font-size:8pt;color:#A9BDD6}
.aolock{display:flex;align-items:center;gap:5mm;margin-bottom:8mm}.aolock svg{height:24mm;width:auto}
.aolock small{display:block;font:600 6.5pt 'IBM Plex Mono';letter-spacing:.42em;color:#D9BC7E;text-transform:uppercase}
.aolock b{display:block;font:400 22pt 'Libre Baskerville';letter-spacing:.14em;color:#fff;margin:1.5mm 0}
.aolock i{font:italic 400 10pt Newsreader;color:#D9BC7E}
.toc li{display:flex;justify-content:space-between;border-bottom:.2mm solid #D9E5F1;padding:2.6mm 0;font:400 12pt Newsreader;color:#0A2A52;list-style:none}
.toc li span{font:500 7pt 'IBM Plex Mono';color:#C39F5A;letter-spacing:.14em}
.lg-n{fill:#fff}.lg-g{fill:#C39F5A}.pg:not(.dark):not(.cover) .pfm .lg-n{fill:#051D42}
.cover .bg{background-position:55% 50%}
`;
function brochurePages(){
const BMARK=LOGO.replace('class="lg"','class="bm"');
const pad=n=>String(n).padStart(2,'0');
const strip=s=>s.replace(/<\/?em>/g,'');
let pageNo=0;
const page=(body,cls='',foot=true)=>{pageNo++;return `<section class="pg ${cls}">${body}${foot?`<div class="pf"><span class="pf-l">${BMARK.replace('<svg ','<svg class="pfm" ')}<b>Bluesky Capital ACS</b></span><span>${SITE.tagline}</span><span>${pad(pageNo)}</span></div>`:''}</section>`};
const eyebrow=t=>`<div class="eb">${t}</div>`;

const pages=[];
// 1 cover
pages.push(page(`<div class="bg" style="background-image:url('${(typeof HERO_POSTER!=='undefined'&&HERO_POSTER?HERO_POSTER:IMG['band-skyline'])}')"></div><div class="ov"></div>
<div class="in"><div class="lock">${BMARK}<div><b>BLUESKY CAPITAL ACS</b><small>Capital Markets &bull; Strategic Advisory</small></div></div>
<h1>We don&rsquo;t just help build businesses. <em>We help build empires.</em></h1>
<div class="tag">Think Beyond Capital. Build Beyond Business.</div>
<div class="meta"><span>Corporate Brochure</span><span>Mumbai &middot; New Delhi &middot; Dubai</span></div></div>`,'cover',false));
// 2 contents + who we are
pages.push(page(`${eyebrow('About the firm')}<h2>Capital, Strategy and Opportunity: <em>Connected.</em></h2>
<p class="lead">Bluesky Capital ACS brings together capital markets expertise, financial analysis and strategic transaction support to help businesses evaluate financing options, pursue growth and navigate important financial decisions.</p>
<p>We work with companies, promoters and boards on IPOs, FPOs, rights and preferential issues, private placements, mergers and acquisitions, private capital, unlisted securities, and the issue of debentures, bonds and preference shares, supported by valuation, modelling and research.</p>
<div class="grid2" style="margin-top:8mm">
 <div class="card"><span class="n">BLUESKY CAPITAL ACS</span><h3>Advisory &amp; transaction support</h3><ul class="l"><li>Transaction strategy, evaluation and structuring</li><li>Readiness assessment and preparation</li><li>Documentation and process support</li><li>Coordination of intermediaries, advisers and stakeholders</li><li>Execution support within the agreed scope</li></ul></div>
 <div class="card"><span class="n">REGISTERED INTERMEDIARIES</span><h3>Regulated capital-market activities</h3><ul class="l"><li>Undertaken by appropriately registered intermediaries, as applicable</li><li>Such as merchant bankers, registrars, debenture trustees and other SEBI-registered entities</li><li>Appointed for the specific issue or transaction</li><li>We work alongside them and do not act in their place</li></ul></div>
</div>
<div style="margin-top:9mm">${eyebrow('Contents')}<ul class="toc"><li>Leadership &amp; Strategic Partner<span>03</span></li><li>Services<span>04</span></li><li>Instruments &amp; Capital Spectrum<span>09</span></li><li>Industries<span>10</span></li><li>Our Approach<span>11</span></li><li>Global Alpha One<span>12</span></li><li>Offices &amp; Contact<span>13</span></li></ul></div>`));
// 3 leadership
const pc=m=>`<div class="pcard"><img src="${IMG['team-'+m.k]}"><div class="m"><h4>${m.name}</h4><span>${m.role}</span></div></div>`;
const adv=ADVISORS[0];
pages.push(page(`${eyebrow('Leadership')}<h2>The People Behind <em>Every Mandate.</em></h2>
<div class="grid3">${TEAM.filter(m=>m.group==='lead').map(pc).join('')}</div>
<div class="eb" style="margin-top:7mm">Executive Office</div>
<div class="grid3">${TEAM.filter(m=>m.group==='office').map(pc).join('')}</div>
<div class="partner"><img src="${IMG['team-'+adv.k]}"><div class="m"><span class="tagp">Strategic Partner</span><div class="org">${adv.org}</div><h4>${adv.name}</h4><ul class="l" style="color:#C9D8EA">${adv.roles.map(r=>`<li style="border-color:rgba(255,255,255,.1)">${r}</li>`).join('')}</ul></div></div>`,'mist'));
// 4 services overview
pages.push(page(`${eyebrow('Services')}<h2>Financial Expertise Across the <em>Transaction Lifecycle.</em></h2>
<p class="lead">Every business faces different capital requirements and strategic decisions. Our service architecture brings together capital markets, private capital, corporate transactions and financial advisory.</p>
<table style="margin-top:6mm"><tr><th style="width:9mm">No.</th><th style="width:62mm">Service</th><th>Scope</th></tr>
${SVC_ORDER.map((k,i)=>`<tr><td><span class="n">${pad(i+1)}</span></td><td><b>${SVC[k].n}</b></td><td>${SVC[k].short}</td></tr>`).join('')}</table>
<p class="note">${DISCLAIMER}</p>`));
// 5-8 service details, two per page
const svcBlock=k=>{const s=SVC[k];return `<div class="card" style="margin-bottom:6mm"><span class="n">${pad(SVC_ORDER.indexOf(k)+1)} &mdash; ${s.n.toUpperCase()}</span><h3 style="font-size:17pt;font-weight:300">${s.head}</h3><p class="small" style="margin:2mm 0 3mm">${s.need}</p>
<div class="grid2"><div><div class="eb" style="margin-bottom:2mm">Service scope</div><ul class="l">${s.scope.map(x=>`<li>${x}</li>`).join('')}</ul></div>
<div><div class="eb" style="margin-bottom:2mm">Typical client</div><p class="small">${s.who}</p>${s.frame?`<div class="eb" style="margin:3mm 0 2mm">Framework</div>${s.frame.map(f=>`<span class="chip">${f}</span>`).join('')}`:''}<p class="note">${s.limits}</p></div></div></div>`};
for(let i=0;i<SVC_ORDER.length;i+=2){pages.push(page(`${eyebrow('Services')}${svcBlock(SVC_ORDER[i])}${SVC_ORDER[i+1]?svcBlock(SVC_ORDER[i+1]):''}`,i%4?'mist':''))}
// instruments + spectrum
pages.push(page(`${eyebrow('Instruments')}<h2>From equity to debt, <em>every route compared.</em></h2>
<table><tr><th style="width:42mm">Instrument</th><th>Capital from</th><th>Ownership effect</th><th>Investor claim</th></tr>
${SPECTRUM.map(x=>`<tr><td><b>${INS[x.k].title}</b></td><td>${x.from}</td><td>${x.own}</td><td>${x.claim}</td></tr>`).join('')}
<tr><td><b>${INS['private-placement'].title}</b></td><td colspan="3">${INS['private-placement'].line}</td></tr></table>
<p class="note">M&amp;A sits across the spectrum: consideration can be paid in cash, in shares, or a combination. Descriptions are general and indicative; the right route depends on each company&rsquo;s circumstances and applicable regulations.</p>`));
// industries
pages.push(page(`${eyebrow('Industries')}<h2>Understanding Businesses <em>Beyond the Balance Sheet.</em></h2>
<div class="grid2" style="gap:4mm">${IND_ORDER.map(k=>{const d=IND[k];return `<div class="ind"><img src="${IMG[d.img]}"><div class="t"><b>${d.n}</b><small>${d.short}</small></div></div>`}).join('')}
<div class="card" style="height:52mm;display:flex;flex-direction:column;justify-content:center"><span class="n">SECTOR FRAMEWORK</span><p class="small">Capital requirements, valuation considerations and transaction strategies differ across sectors. Our industry framework organises advisory around the commercial realities of each business.</p></div></div>`,'mist'));
// approach
pages.push(page(`${eyebrow('Our Approach')}<h2>A Disciplined Approach to <em>Every Mandate.</em></h2>
<p class="lead">Each engagement begins with an understanding of the business, its objectives and the available routes to execution. Scope, timing and outcomes depend on the mandate and on market and regulatory conditions.</p>
<div class="steps" style="margin-top:10mm">${LIFECYCLE.map((s,i)=>`<div class="step"><span class="n">${pad(i+1)}</span><b>${s[0]}</b><p style="font-size:8.6pt;color:#A9BDD6">${s[1]}</p></div>`).join('')}</div>
<div class="card" style="margin-top:12mm"><span class="n">OUR PRINCIPLES</span><h3 style="font-size:20pt;font-weight:300">Integrity. Rigour. <em>Discretion. Accountability.</em></h3></div>`,'dark'));
// Alpha One
pages.push(page(`<div class="aolock">${aoMark()}<div><small>Global</small><b>ALPHA ONE</b><i>${ALPHA_ONE.tagline}</i></div></div>
${eyebrow('Our Brand')}<h2>Bigger platforms. Greater visibility. <em>Long-term growth.</em></h2>
<p class="lead">${ALPHA_ONE.name} is a brand of Bluesky Capital ACS. ${ALPHA_ONE.intro}</p>
<div class="grid2" style="margin-top:8mm">${ALPHA_ONE.services.map((t,i)=>`<div class="card"><span class="n">${pad(i+1)}</span><h3 style="color:#fff">${t[0]}</h3><p class="small" style="color:#A9BDD6">${t[1]}</p></div>`).join('')}</div>`,'dark'));
// back cover: offices & contact
pages.push(page(`<div class="lock" style="margin-bottom:14mm">${BMARK}<div><b style="color:#fff">BLUESKY CAPITAL ACS</b><small style="color:#C9D8EA">Capital Markets &bull; Strategic Advisory</small></div></div>
${eyebrow('Contact')}<h2>Have a Strategic Transaction <em>in Mind?</em></h2>
<p class="lead">Whether you are exploring a capital raise, evaluating a strategic transaction or seeking the right financial partner, begin with an introductory discussion.</p>
<div class="grid3" style="margin:9mm 0 10mm"><div><span class="n">EMAIL</span><p style="color:#fff">${CONTACT.email}</p></div><div><span class="n">TELEPHONE</span><p style="color:#fff">${CONTACT.phones.join('<br>')}</p></div><div><span class="n">LINKEDIN</span><p style="color:#fff">linkedin.com/company/blue-sky-capital-acs</p></div></div>
<div class="offices">${OFFICES.map(o=>`<div class="off"><span class="lab">${o.label}</span><b>${o.city}</b><p>${o.lines.join('<br>')}</p></div>`).join('')}</div>
<div class="card" style="margin-top:12mm"><span class="n">DISCLAIMER</span><p class="small" style="color:#A9BDD6">${DISCLAIMER}</p></div>`,'dark'));


return pages;
}

/* =====================================================================
   LIVE PDF EXPORT
   Both PDFs are generated in the visitor's browser from the website's
   current pages and data, so every change to the site is reflected
   automatically in the next download.
   ===================================================================== */
const PDFX=(()=>{
  /* ---------------------------------------------------------------------
     Native PDF builder (jsPDF vector drawing). No HTML screenshots, so the
     output is identical on iPhone, Android and desktop browsers.
     Landscape 16:9 slide format.
     --------------------------------------------------------------------- */
  let busy=false,ov=null,d=null,PAGES=[];
  const W=297,H=167.06,M=16,BOT=H-15;
  const C={ink:[10,42,82],deep:[7,30,61],navy:[5,29,66],azure:[31,114,201],sky:[94,168,230],sky2:[147,201,244],haze:[207,230,248],mist:[242,248,253],mist2:[231,241,250],
    tx:[43,59,82],mut:[90,107,130],ln:[217,229,241],ln2:[195,214,234],gold:[195,159,90],gold2:[217,188,126],white:[255,255,255],soft:[201,216,234],soft2:[169,189,214],dline:[40,68,108],dcard:[13,40,76]};
  const TH={
    light:{bg:C.white,title:C.ink,em:C.azure,tx:C.tx,mut:C.mut,eb:C.azure,ln:C.ln,card:C.mist,chip:C.mist2,chipTx:C.ink,bold:C.ink,foot:C.mut},
    mist:{bg:C.mist,title:C.ink,em:C.azure,tx:C.tx,mut:C.mut,eb:C.azure,ln:C.ln2,card:C.white,chip:C.white,chipTx:C.ink,bold:C.ink,foot:C.mut},
    dark:{bg:C.deep,title:C.white,em:C.sky2,tx:C.soft,mut:C.soft2,eb:C.gold2,ln:C.dline,card:C.dcard,chip:[20,54,98],chipTx:C.white,bold:C.white,foot:C.soft2}
  };
  let th=TH.light;

  /* ---------- text helpers ---------- */
  const dec=document.createElement("textarea");
  const clean=s=>{dec.innerHTML=String(s==null?"":s).replace(/<br\s*\/?>/gi," ").replace(/<[^>]+>/g,"");
    return dec.value.replace(/[\u2018\u2019\u2032]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/[\u2012\u2013\u2014\u2015]/g,"-").replace(/\u2026/g,"...")
      .replace(/\u20b9/g,"Rs ").replace(/[\u2022\u00b7]/g,"-").replace(/[\u00a0\u2009\u202f]/g," ").replace(/\u2192/g,"->").replace(/[^\x20-\x7E\n]/g,"").replace(/[ \t]+/g," ").trim()};
  const LH=(size,f=1.34)=>size*0.3528*f;
  const font=(fam,style,size)=>{d.setFont(fam,style);d.setFontSize(size)};
  const wrap=(s,w,size,fam="helvetica",style="normal")=>{font(fam,style,size);const t=clean(s);return t?d.splitTextToSize(t,w):[]};
  function T(str,x,y,o={}){const s=clean(str);if(!s)return 0;font(o.fam||"helvetica",o.style||"normal",o.size||9);d.setTextColor(...(o.color||th.tx));
    const cs=o.cs||0,w=d.getTextWidth(s)+cs*Math.max(0,s.length-1);let xx=x;if(o.align==="right")xx=x-w;else if(o.align==="center")xx=x-w/2;
    d.text(s,xx,y,cs?{baseline:"top",charSpace:cs}:{baseline:"top"});return w}
  function lines(arr,x,y,size,color,o={}){font(o.fam||"helvetica",o.style||"normal",size);d.setTextColor(...color);const L=LH(size,o.f);arr.forEach((l,i)=>d.text(l,x,y+i*L,{baseline:"top"}));return arr.length*L}
  /* rich text: supports <em> (italic + accent colour); returns height */
  function rich(html,x,y,w,o){
    const segs=[];let it=false;String(html||"").split(/(<em>|<\/em>)/).forEach(p=>{if(p==="<em>"){it=true;return}if(p==="</em>"){it=false;return}
      const t=clean(p.replace(/^\s+/," ").replace(/\s+$/," "));const raw=p.length&&/^\s/.test(p)?" ":"";const rawE=p.length&&/\s$/.test(p)?" ":"";
      (raw+t+rawE).split(/(\s+)/).forEach(wd=>{if(wd)segs.push({t:/^\s+$/.test(wd)?" ":wd,it})})});
    const st=s=>s.it?(o.itStyle||"italic"):(o.style||"normal");
    const wid=s=>{font(o.fam||"times",st(s),o.size);return d.getTextWidth(s.t)};
    const out=[];let cur=[],cw=0;
    const trim=()=>{while(cur.length&&cur[cur.length-1].t===" "){cw-=cur.pop().w}};
    segs.forEach(s=>{if(s.t===" "){if(!cur.length)return;const sp={...s,w:wid(s)};cur.push(sp);cw+=sp.w;return}
      const sw=wid(s);if(cw+sw>w&&cur.length){trim();out.push(cur);cur=[];cw=0}cur.push({...s,w:sw});cw+=sw});
    trim();if(cur.length)out.push(cur);
    const L=LH(o.size,o.f||1.12);if(o.measure)return out.length*L;
    out.forEach((ln,i)=>{let xx=x;if(o.align==="center"){xx=x+(w-ln.reduce((a,b)=>a+b.w,0))/2}
      let run=null;const flush=()=>{if(!run)return;font(o.fam||"times",st(run),o.size);d.setTextColor(...(run.it?(o.em||th.em):(o.color||th.title)));d.text(run.t,run.x,y+i*L,{baseline:"top"});run=null};
      ln.forEach(s=>{if(run&&run.it===s.it){run.t+=s.t}else{flush();run={t:s.t,it:s.it,x:xx}}xx+=s.w});flush()});
    return out.length*L}

  /* ---------- graphics helpers ---------- */
  const fill=(c,x,y,w,h)=>{d.setFillColor(...c);d.rect(x,y,w,h,"F")};
  const rrect=(c,x,y,w,h,r=2.4,stroke)=>{d.setFillColor(...c);if(stroke){d.setDrawColor(...stroke);d.setLineWidth(.25);d.roundedRect(x,y,w,h,r,r,"FD")}else d.roundedRect(x,y,w,h,r,r,"F")};
  const hline=(c,x1,x2,y,lw=.25)=>{d.setDrawColor(...c);d.setLineWidth(lw);d.line(x1,y,x2,y)};
  function alpha(a,fn){let ok=false;try{d.setGState(new d.GState({opacity:a}));ok=true}catch(e){}fn();if(ok){try{d.setGState(new d.GState({opacity:1}))}catch(e){}}}
  function fade(x,y,w,h,col,from,to,steps=36,vertical=true){for(let i=0;i<steps;i++){const a=from+(to-from)*(i/(steps-1));alpha(Math.max(0,Math.min(1,a)),()=>{d.setFillColor(...col);vertical?d.rect(x,y+h*i/steps,w,h/steps+.05,"F"):d.rect(x+w*i/steps,y,w/steps+.05,h,"F")})}}

  let LOGO_JPG=null;
  async function loadLogo(){if(LOGO_JPG)return;try{const im=await loadImg(LOGO_IMG);if(im){const c=document.createElement("canvas");c.width=c.height=600;const g=c.getContext("2d");g.drawImage(im,0,0,600,600);LOGO_JPG=c.toDataURL("image/jpeg",.92);c.width=c.height=0}}catch(e){}}
  function logo(x,y,h){if(LOGO_JPG){try{d.addImage(LOGO_JPG,"JPEG",x,y,h,h,"bsc_logo","FAST");return h}catch(e){}}d.setFillColor(12,42,87);d.rect(x,y,h,h,"F");return h}
  function aoMark(x,y,sz){const s=sz/120,P=(a,b)=>[x+a*s,y+b*s],g=[201,164,92];d.setDrawColor(...g);d.setLineWidth(3.2*s);d.setLineCap("round");
    const pts=[];for(let i=0;i<=72;i++){const a=(-90+(-293.8)*i/72)*Math.PI/180;pts.push(P(60+52*Math.cos(a),60+52*Math.sin(a)))}
    for(let i=1;i<pts.length;i++)d.line(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1]);d.setLineCap("butt");
    d.setFillColor(...g);const c=P(104.5,30.5);d.circle(c[0],c[1],5*s,"F");
    [[[66,26],[76,26],[76,94],[66,94]],[[66,26],[66,34.5],[52,43],[52,34.5]],[[61,32],[67,32],[44,94],[33,94]],[[44,74],[70,74],[70,82],[41,82]],[[60,94],[82,94],[82,98],[60,98]]].forEach(p=>{
      const dl=[];for(let i=1;i<p.length;i++)dl.push([(p[i][0]-p[i-1][0])*s,(p[i][1]-p[i-1][1])*s]);const o=P(p[0][0],p[0][1]);d.lines(dl,o[0],o[1],[1,1],"F",true)})}

  /* ---------- images: decoded, cover-cropped and re-encoded as JPEG (works on iOS) ---------- */
  const cache={};
  const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
  async function photo(key,src,aspect,maxW=1300,posY=.5,paint=null,tag=""){const id=key+"@"+aspect.toFixed(3)+tag;if(id in cache)return cache[id];let out=null;
    try{if(src){const im=await loadImg(src);if(im&&im.naturalWidth){const iw=im.naturalWidth,ih=im.naturalHeight;let sw=iw,sh=iw/aspect;if(sh>ih){sh=ih;sw=ih*aspect}
      const cw=Math.min(maxW,Math.round(sw)),ch=Math.max(1,Math.round(cw/aspect)),c=document.createElement("canvas");c.width=cw;c.height=ch;const g=c.getContext("2d");
      g.fillStyle="#071E3D";g.fillRect(0,0,cw,ch);g.drawImage(im,(iw-sw)/2,(ih-sh)*posY,sw,sh,0,0,cw,ch);if(paint)paint(g,cw,ch);out={url:c.toDataURL("image/jpeg",.84),alias:id.replace(/\W/g,"_")};c.width=c.height=0}}}catch(e){out=null}
    cache[id]=out;return out}
  const NAVY="7,30,61";
  const vgrad=(from,a)=>(g,w,h)=>{const gr=g.createLinearGradient(0,h*from,0,h);gr.addColorStop(0,`rgba(${NAVY},0)`);gr.addColorStop(.45,`rgba(${NAVY},${a*.62})`);gr.addColorStop(1,`rgba(${NAVY},${a})`);g.fillStyle=gr;g.fillRect(0,h*from,w,h*(1-from)+1)};
  const coverPaint=(g,w,h)=>{g.fillStyle=`rgba(${NAVY},.6)`;g.fillRect(0,0,w,h);let gr=g.createLinearGradient(0,0,w*.75,0);gr.addColorStop(0,`rgba(${NAVY},.6)`);gr.addColorStop(1,`rgba(${NAVY},0)`);g.fillStyle=gr;g.fillRect(0,0,w,h);
    gr=g.createLinearGradient(0,h*.6,0,h);gr.addColorStop(0,`rgba(${NAVY},0)`);gr.addColorStop(1,`rgba(${NAVY},.75)`);g.fillStyle=gr;g.fillRect(0,h*.6,w,h*.4+1)};
  function pic(o,x,y,w,h){if(o){try{d.addImage(o.url,"JPEG",x,y,w,h,o.alias,"FAST");return}catch(e){}}fill(C.ink,x,y,w,h)}

  /* ---------- slides ---------- */
  function slide(theme="light"){if(PAGES.length)d.addPage([W,H],"l");th=TH[theme];PAGES.push(theme);fill(th.bg,0,0,W,H);
    if(theme==="dark"){alpha(.10,()=>{d.setFillColor(...C.sky);d.circle(W-10,-6,80,"F")});alpha(.06,()=>{d.setFillColor(...C.azure);d.circle(10,H+20,70,"F")})}}
  function eyebrow(t,x,y,col){d.setDrawColor(...C.gold);d.setLineWidth(.55);d.line(x,y+1.45,x+8,y+1.45);return T(String(clean(t)).toUpperCase(),x+11,y,{size:7.8,style:"bold",color:col||th.eb,cs:.45})}
  function head(eb,title,o={}){let y=13;eyebrow(eb,M,y);y+=7.4;const h=rich(title,M,y,o.w||W-2*M,{size:o.size||22,f:1.1});return y+h+(o.gap||6.5)}

  /* ---------- flowing layout: auto continuation, column balancing, auto-fit ---------- */
  let MEAS=null,SOFT=null,FS=1,LASTF=null;
  const z=v=>v*FS;
  function Flow(setup){let pg,ci,y,first=true;
    const open=()=>{pg=setup(first);first=false;ci=0;y=pg.cols[0].top};
    const next=()=>{ci++;if(ci>=pg.cols.length)open();else y=pg.cols[ci].top};
    const col=()=>pg.cols[ci];
    const atTop=()=>y<=col().top+.01;
    const softHit=extra=>pg.soft&&ci===0&&pg.cols.length>1&&y+extra>=pg.cols[0].top+pg.soft;
    const need=(h,hard)=>{if(atTop())return;if(y+h>pg.bottom){next();return}if(!hard&&softHit(0))next()};
    /* measure -> reserve space -> re-measure if the column changed (widths can differ between pages) */
    const fit=m=>{const c0=col();let r=m();need(r.h);if(col()!==c0)r=m();return r};
    open();
    const F={
      get y(){return y},next,keep(h){need(h)},
      gap(h){if(!atTop())y+=h},
      label(t){if(!atTop()&&softHit(z(16)))next();need(z(5.6)+z(14));if(!atTop())y+=2.6;eyebrow(t,col().x,y);y+=z(7)},
      para(t,o={}){const size=z(o.size||9.6),L=LH(size,o.f||1.42),fam=o.fam||"helvetica",st=o.style||"normal",ind=o.indent||0;let rest=clean(t);if(!rest)return;
        need(Math.min(2,wrap(rest,col().w-ind,size,fam,st).length)*L);
        while(rest){need(L,true);const ls=wrap(rest,col().w-ind,size,fam,st);const l=ls[0];font(fam,st,size);d.setTextColor(...(o.color||th.tx));d.text(l,col().x+ind,y,{baseline:"top"});y+=L;
          rest=rest.slice(l.length).trim()}y+=o.after==null?z(2.8):o.after},
      lead(t){F.para(t,{size:11.2,color:th.title,f:1.38,after:z(3.8)})},
      bullets(arr,o={}){const size=z(o.size||9.2),L=LH(size,1.38);arr.forEach(it=>{const m=fit(()=>{const ls=wrap(it,col().w-5,size);return {ls,h:ls.length*L+z(1.8)}});
        d.setFillColor(...C.gold);d.rect(col().x+.4,y+size*.13,1.5,1.5,"F");lines(m.ls,col().x+5,y,size,o.color||th.tx);y+=m.h});y+=z(1.8)},
      rows(arr){const ts=z(10),ps=z(9);arr.forEach(([t,p])=>{const m=fit(()=>{const tl=wrap(t,col().w,ts,"helvetica","bold"),pl=wrap(p,col().w,ps);return {tl,pl,h:tl.length*LH(ts,1.3)+pl.length*LH(ps,1.38)+z(5.4)}});
        hline(th.ln,col().x,col().x+col().w,y);let yy=y+z(2.3);yy+=lines(m.tl,col().x,yy,ts,th.bold,{style:"bold",f:1.3})+.6;lines(m.pl,col().x,yy,ps,th.mut,{f:1.38});y+=m.h});
        hline(th.ln,col().x,col().x+col().w,y);y+=z(3.2)},
      steps(arr){const ts=z(10),ps=z(9),R=z(3.3);arr.forEach(([t,p],i)=>{const m=fit(()=>{const pl=wrap(p,col().w-11,ps);return {pl,h:LH(ts,1.3)+pl.length*LH(ps,1.38)+z(3.8)}});
        d.setFillColor(...C.azure);d.circle(col().x+R,y+R*.95,R,"F");T(String(i+1),col().x+R,y+R*.95-z(1.45),{size:z(7.8),style:"bold",color:C.white,align:"center"});
        T(t,col().x+11,y,{size:ts,style:"bold",color:th.bold});lines(m.pl,col().x+11,y+LH(ts,1.3)+.4,ps,th.mut);y+=m.h});y+=z(1.4)},
      chips(arr){const size=z(7.9),ph=z(6.8),gap=2;need(ph+1);let x=col().x;
        arr.forEach(c=>{const t=clean(c);font("helvetica","bold",size);const w=Math.min(d.getTextWidth(t)+z(6),col().w);
          if(x+w>col().x+col().w+.01&&x>col().x){x=col().x;y+=ph+gap}const c0=col();need(ph);if(col()!==c0)x=col().x;
          rrect(th.chip,x,y,w,ph,ph/2,th===TH.light?C.ln:null);T(t,x+z(3),y+(ph-size*.3528)/2,{size,style:"bold",color:th.chipTx});x+=w+gap});y+=ph+z(4.2)},
      note(t,title){const size=z(8.8),ts=z(9.2);const m=fit(()=>{const ls=wrap(t,col().w-9,size),tl=title?LH(ts,1.3)+1:0;return {ls,tl,h:ls.length*LH(size,1.4)+tl+7}});
        rrect(th===TH.dark?th.card:(th===TH.mist?C.white:C.mist),col().x,y,col().w,m.h,2);fill(C.gold,col().x,y,.9,m.h);let yy=y+3.5;
        if(title){T(title,col().x+5,yy,{size:ts,style:"bold",color:th.bold});yy+=m.tl}lines(m.ls,col().x+5,yy,size,th.tx,{f:1.4});y+=m.h+z(3.6)},
      box(o){const tsz=z(14.5),ps=z(9.3),bs=z(9);const m=fit(()=>{const iw=col().w-12,tH=rich(o.t,0,0,iw,{size:tsz,measure:true}),pl=wrap(o.p,iw,ps),bl=(o.l||[]).map(x=>wrap(x,iw-5,bs));
          return {iw,pl,bl,h:6+tH+3+pl.length*LH(ps,1.42)+3+bl.reduce((a,b)=>a+b.length*LH(bs,1.38)+1.6,0)+4}});
        rrect(th===TH.mist?C.white:C.mist,col().x,y,col().w,m.h,2.6);fill(C.gold,col().x,y+2,1,m.h-4);
        let yy=y+6;yy+=rich(o.t,col().x+6,yy,m.iw,{size:tsz})+3;yy+=lines(m.pl,col().x+6,yy,ps,th.tx,{f:1.42})+3;
        m.bl.forEach(ls=>{d.setFillColor(...C.gold);d.rect(col().x+6.4,yy+bs*.13,1.5,1.5,"F");yy+=lines(ls,col().x+11,yy,bs,th.tx)+1.6});y+=m.h+z(4.2)}
    };LASTF=F;return F}
  const twoCol=(eb,title,theme="light",o={})=>first=>{slide(theme);const top=head(first?eb:eb+" - continued",title,{size:o.size});const g=10,w=(W-2*M-g)/2;
    if(MEAS){MEAS.top=top;return {cols:[{x:M,w,top}],bottom:1e7}}
    return {cols:[{x:M,w,top},{x:M+w+g,w,top}],bottom:BOT,soft:first?SOFT:null}};
  /* run a two-column builder: shrink type slightly when that avoids a near-empty extra slide, and balance the two columns */
  function fitted(build){const real=d,rp=PAGES,rth=th,{jsPDF}=window.jspdf;
    const meas=f=>{d=new jsPDF({orientation:"landscape",unit:"mm",format:[W,H]});PAGES=[];FS=f;MEAS={};build();const top=MEAS.top,h=LASTF.y-top;MEAS=null;d=real;PAGES=rp;th=rth;return {h,cap:2*(BOT-top)*.9}};
    let f=1,m=meas(1);if(m.h>m.cap&&m.h<m.cap*1.5){while(m.h>m.cap&&f>.8){f=+(f-.04).toFixed(2);m=meas(f)}if(m.h>m.cap){f=1;m=meas(1)}}
    FS=f;SOFT=m.h<=m.cap?m.h/2:null;build();FS=1;SOFT=null}
  /* ---------- tables ---------- */
  function table(eb,title,cols,rows,theme="light"){const tw=W-2*M,cw=cols.map(c=>c.w*tw);let y;
    const start=first=>{slide(theme);y=head(first?eb:eb+" - continued",title,{size:20});fill(C.ink,M,y,tw,9);let x=M;cols.forEach((c,i)=>{T(c.h.toUpperCase(),x+3,y+3,{size:7.4,style:"bold",color:C.white,cs:.3});x+=cw[i]});y+=9};
    start(true);rows.forEach((r,ri)=>{const cl=r.map((c,i)=>wrap(c,cw[i]-6,cols[i].bold?9.4:8.9,"helvetica",cols[i].bold?"bold":"normal"));
      const h=Math.max(...cl.map(l=>l.length))*LH(9.2,1.36)+5.6;if(y+h>BOT)start(false);if(ri%2)fill(th.card,M,y,tw,h);let x=M;
      cl.forEach((l,i)=>{lines(l,x+3,y+2.8,cols[i].bold?9.4:8.9,cols[i].bold?th.bold:th.tx,{style:cols[i].bold?"bold":"normal",f:1.36});x+=cw[i]});y+=h;hline(th.ln,M,M+tw,y)})}

  /* ---------- reusable content (mirrors the website) ---------- */
  const ROLE_A=["Transaction strategy, evaluation and structuring","Readiness assessment and preparation","Documentation and process support","Coordination of intermediaries, advisers and stakeholders","Execution support within the agreed scope"];
  const ROLE_B=["Undertaken by appropriately registered intermediaries, as applicable","Such as merchant bankers, registrars, debenture trustees and other SEBI-registered entities","Appointed for the specific issue or transaction","We work alongside them and do not act in their place","All services subject to applicable laws and regulations"];
  const PILLARS=[["Built around transactions","Public issues, private capital, M&A, debt and hybrid instruments: the decisions that change a company's capital and ownership."],["Advisory, clearly defined","We are not merchant bankers. We advise and support, and regulated capital-market activities are undertaken by appropriately registered intermediaries."],["Strategy to completion","From the first assessment to the final step, we stay engaged across structuring, preparation and stakeholder coordination within the agreed scope."]];
  const CAPS=[["Capital Markets","IPO, FPO, rights & preferential"],["Strategic Transactions","Mergers & acquisitions"],["Debt & Hybrid","Debentures, bonds & preference shares"],["Advisory","Valuation, modelling & research"]];
  const PRINC=[["Integrity","Accurate representation of what we do, and of what we do not."],["Rigour","Analysis and preparation that stand up to boards, investors and counterparties."],["Discretion","Transaction information handled with care at every stage."],["Accountability","Clear scope, clear roles and responsibility for our part of the work."]];
  const pad=n=>String(n).padStart(2,"0");
  const today=()=>{try{return new Date().toLocaleDateString("en-GB",{month:"long",year:"numeric"})}catch(e){return ""}};

  async function cover(kind){slide("dark");const im=await photo("hero",(typeof HERO_POSTER!=="undefined"&&HERO_POSTER)||IMG["band-skyline"],W/H,1600,.5,coverPaint,"cv");pic(im,0,0,W,H);
    const lw=logo(M,13,26);d.setDrawColor(255,255,255);d.setLineWidth(.2);d.rect(M,13,26,26,"S");T("CAPITAL MARKETS  -  STRATEGIC ADVISORY",M+lw+5,24.6,{size:6.6,style:"bold",color:C.soft,cs:.75});
    let y=58;eyebrow(kind,M,y,C.gold2);y+=8;y+=rich("We don&rsquo;t just help build businesses. <em>We help build empires.</em>",M,y,175,{size:31,f:1.06,color:C.white,em:C.haze})+6;
    T(SITE.tagline,M,y,{fam:"times",style:"italic",size:13,color:C.gold2});hline([90,120,160],M,W-M,H-24,.3);
    T("Mumbai   |   New Delhi   |   Dubai",M,H-19.5,{size:7.6,style:"bold",color:C.white,cs:.3});T(CONTACT.email+"   |   "+CONTACT.phones.join("   |   "),W-M,H-19.5,{size:7.6,color:C.soft,align:"right"});
    T(today(),M,H-13.5,{size:6.8,color:C.soft2})}

  function divider(no,title,desc,items){slide("dark");T(pad(no),M,34,{fam:"times",size:64,color:C.gold2});const y=64;eyebrow("Section "+pad(no),M,y,C.gold2);
    rich(title,M,y+8,150,{size:30,f:1.05,color:C.white,em:C.sky2});const pl=wrap(desc,130,10);lines(pl,M,y+8+LH(30,1.05)*(wrap(title,150,30,"times").length)+6,10,C.soft,{f:1.45});
    const x=W/2+24,step=Math.min(7.4,(BOT-30)/items.length),fs=step<6?8:9.4;let yy=Math.max(22,(H-items.length*step)/2-4);hline(C.dline,x,W-M,yy-step*.45);items.forEach(it=>{T(it,x,yy,{size:fs,color:C.white});yy+=step;hline(C.dline,x,W-M,yy-step*.45)})}

  const about=()=>fitted(about_);
  function about_(){const F=Flow(twoCol("About the firm","Built on Financial Discipline. <em>Driven by Strategic Perspective.</em>","light"));
    F.lead("Bluesky Capital ACS is an Indian business advisory consulting and transaction support firm focused on the intersection of business growth, financing and corporate transactions.");
    F.para("Our approach combines financial analysis, transaction preparation and stakeholder coordination to help businesses evaluate opportunities and navigate important financial decisions.");
    F.para("We work with companies, promoters and boards on IPOs, FPOs, rights and preferential issues, private placements, mergers and acquisitions, private capital, unlisted securities, and the issue of debentures, bonds and preference shares, supported by valuation, modelling and research.");
    F.para("We are not merchant bankers, and we are clear about that. Regulated capital-market activities are undertaken by appropriately registered intermediaries, as applicable.");
    F.label("What defines us");F.rows(PILLARS);F.label("Core capabilities");F.rows(CAPS)}

  function purpose(){slide("light");const top=head("Our purpose","Vision, Mission <em>&amp; Objectives.</em>");const g=8,w=(W-2*M-g)/2,h=67;let sz=11;while(sz>8.6&&[PURPOSE.vision,PURPOSE.mission].some(t=>wrap(t,w-16,sz,"times").length*LH(sz,1.3)>h-45))sz-=.2;
    [[PURPOSE.vision,"Our vision",false,PURPOSE.visionPts],[PURPOSE.mission,"Our mission",true,PURPOSE.missionPts]].forEach(([t,lab,dk,pts],i)=>{const x=M+i*(w+g);rrect(dk?C.ink:C.mist,x,top,w,h,3,dk?null:C.ln);
      fill(C.gold,x+8,top+8.6,9,.6);T(lab.toUpperCase(),x+20,top+7.4,{size:7.6,style:"bold",color:dk?C.gold2:C.azure,cs:.4});
      const ls=wrap(t,w-16,sz,"times");lines(ls,x+8,top+15,sz,dk?C.white:C.ink,{fam:"times",f:1.3});
      let py=top+h-6-pts.length*5.4;hline(dk?C.dline:C.ln2,x+8,x+w-8,py-3);pts.forEach(pt=>{fill(C.gold,x+8,py+1.5,3.2,.5);T(pt,x+14,py,{size:8.4,color:dk?C.soft:C.tx});py+=5.4})});
    let y=top+h+6;const pH=BOT-8-y;rrect(C.deep,M,y,W-2*M,pH,3);eyebrow("The opportunity ahead",M+7,y+5,C.gold2);
    const n=PURPOSE.stats.length,sg=4,sx=M+7,sw=(W-2*M-14-(n-1)*sg)/n,sy=y+12;
    PURPOSE.stats.forEach((st,i)=>{const x=sx+i*(sw+sg);if(i)d.setDrawColor(...C.dline),d.setLineWidth(.25),d.line(x-sg/2,sy,x-sg/2,y+pH-4);
      T(st.v,x+(i?2:0),sy,{fam:"times",size:15,color:C.gold2});lines(wrap(st.l,sw-4,7.2).slice(0,3),x+(i?2:0),sy+8,7.2,C.soft,{f:1.3});T(clean(st.src).toUpperCase(),x+(i?2:0),y+pH-7,{size:5.8,style:"bold",color:C.gold2,cs:.3})});
    lines(wrap(PURPOSE.note,W-2*M,6.4),M,y+pH+1.6,6.4,C.mut,{f:1.3});
    slide("mist");const t2=head("Our objectives","Six Objectives That <em>Guide Every Mandate.</em>");const cg=7,cw=(W-2*M-2*cg)/3,ch=(BOT-t2-cg)/2;
    PURPOSE.objectives.forEach((o,i)=>{const x=M+(i%3)*(cw+cg),yy=t2+Math.floor(i/3)*(ch+cg);rrect(C.white,x,yy,cw,ch,2.6,C.ln);fill(C.gold,x+6,yy,cw-12,.7);
      T(pad(i+1),x+6,yy+5,{fam:"times",size:15,color:C.gold});const tl=wrap(o.t,cw-12,11.4,"times");let k=yy+14;k+=lines(tl,x+6,k,11.4,C.ink,{fam:"times",f:1.15})+2;
      const dl=wrap(o.d,cw-12,7.2,"helvetica","bold");const room=yy+ch-6-dl.length*LH(7.2,1.3)-3-k;let ps=8.8,pl=wrap(o.p,cw-12,ps);while(pl.length*LH(ps,1.4)>room&&ps>7){ps-=.3;pl=wrap(o.p,cw-12,ps)}
      lines(pl,x+6,k,ps,C.tx,{f:1.4});lines(dl,x+6,yy+ch-5-dl.length*LH(7.2,1.3),7.2,C.azure,{style:"bold",f:1.3})})}

  function role(){slide("mist");const top=head("Our role","Clear About What We Do, <em>and What We Don&rsquo;t.</em>");const g=8,w=(W-2*M-g)/2,h=BOT-top;
    [[ROLE_A,"Bluesky Capital ACS","Advisory & transaction support",true],[ROLE_B,"Registered intermediaries","Regulated capital-market activities",false]].forEach(([arr,lab,ti,dk],i)=>{
      const x=M+i*(w+g);rrect(dk?C.ink:C.white,x,top,w,h,3,dk?null:C.ln);T(lab.toUpperCase(),x+8,top+8,{size:7,style:"bold",color:dk?C.sky2:C.azure,cs:.4});
      T(ti,x+8,top+14,{fam:"times",size:17,color:dk?C.white:C.ink});let y=top+27;arr.forEach(t=>{const ls=wrap(t,w-22,10);hline(dk?C.dline:C.ln,x+8,x+w-8,y);
        d.setDrawColor(...(dk?C.sky2:C.azure));d.setLineWidth(.45);d.line(x+8.5,y+3.4,x+10,y+4.8);d.line(x+10,y+4.8,x+12.6,y+2.2);lines(ls,x+15,y+2.4,10,dk?C.soft:C.tx);y+=ls.length*LH(10)+5.2})})}

  function principles(){slide("light");const top=head("Our principles","Integrity. Rigour. <em>Discretion. Accountability.</em>");const g=8,w=(W-2*M-3*g)/4;
    PRINC.forEach(([t,p],i)=>{const x=M+i*(w+g);hline(C.ink,x,x+w,top+4,.6);T(pad(i+1),x,top+8,{size:7.4,style:"bold",color:C.azure});T(t,x,top+20,{fam:"times",size:18,color:C.ink});lines(wrap(p,w,9.8),x,top+31,9.8,C.mut,{f:1.45})});
    const y=top+62;eyebrow("Our philosophy",M,y);rich("We don&rsquo;t just help build businesses. <em>We help build empires.</em>",M,y+7.5,W-2*M,{size:20});
    lines(wrap("Our philosophy is simple. The right transaction, structured well, does more than raise capital. It lays the foundation for what a business can become.",200,10.4),M,y+20,10.4,C.tx,{f:1.45})}

  function lifecycle(){slide("dark");const top=head("Transaction lifecycle","A Disciplined Approach to <em>Every Mandate.</em>");
    lines(wrap("Each engagement begins with an understanding of the business, its objectives and the available routes to execution. Scope, timing and outcomes depend on the mandate and on market and regulatory conditions.",220,10.6),M,top,10.6,C.soft,{f:1.45});
    const y=top+26,g=6,w=(W-2*M-5*g)/6;hline(C.dline,M,W-M,y);LIFECYCLE.forEach(([t,p],i)=>{const x=M+i*(w+g);d.setFillColor(...C.sky2);d.circle(x+1.4,y,1.4,"F");
      T(pad(i+1),x,y+6,{size:7.2,style:"bold",color:C.sky2,cs:.3});T(t,x,y+13,{fam:"times",size:16,color:C.white});lines(wrap(p,w,9.4),x,y+23,9.4,C.soft2,{f:1.45})})}

  const approach=()=>fitted(approach_);
  function approach_(){const F=Flow(twoCol("Our approach","Five Commitments in <em>Every Engagement.</em>","light"));
    F.lead("Each engagement begins with an understanding of the business, its objectives and the available routes to execution. Our approach is tailored to the transaction, stakeholders and relevant market conditions.");
    F.steps([["Understand","Understand the business and its objectives."],["Assess","Assess financing and strategic alternatives."],["Develop","Develop an appropriate transaction strategy."],["Coordinate","Coordinate with relevant stakeholders."],["Support","Support execution within the agreed scope."]]);
    F.label("Transaction discipline");F.para("Well-run transactions are decided long before execution: in readiness, in structure and in the quality of the information prepared.",{size:9.6,color:C.ink});
    F.bullets(["Defined scope and roles from the outset, documented in an engagement letter.","Regulated activities kept with appropriately registered intermediaries.","Assumptions, risks and limitations stated rather than implied.","Information shared only with those who need it, for the purpose it was provided."])}

  const governance=()=>fitted(governance_);
  function governance_(){const F=Flow(twoCol("Governance","Clear Standards. <em>Responsible Engagement.</em>","light"));F.label("Regulatory positioning");F.para(DISCLAIMER);
    F.para("Bluesky Capital ACS is not a merchant banker, stock broker, investment adviser, portfolio manager or other SEBI-registered intermediary, and does not represent itself as one. Where a transaction requires such an intermediary, it is undertaken by the entity appointed for that purpose.");
    F.label("Standards");F.rows([["Engagement terms","Each mandate is governed by written terms setting out scope, responsibilities and limitations."],["Conflicts of interest","Potential conflicts are identified and addressed before a mandate is accepted."],["Confidentiality","Client information is used only for the purpose of the engagement and shared on a need-to-know basis."],["Registered office","Office No. 306, Crescent Tower Premises Co-Op Hsg Soc Ltd, Off New Link Road, Near Morya House, Veera Desai Industrial Estate, Andheri West, Mumbai - 400053, Maharashtra. Corporate office in New Delhi and an office in Dubai, UAE."]])}

  /* draw a centred row of profile cards; returns the card height */
  async function peopleRow(P,top,maxW,tagFn){const n=P.length,g=6,w=Math.min(maxW,(W-2*M-(n-1)*g)/n),x0=M+(W-2*M-(n*w+(n-1)*g))/2,ph=w;
    for(let i=0;i<n;i++){const m=P[i],x=x0+i*(w+g);const im=await photo("team-"+m.k,IMG["team-"+m.k],1,600,.35);rrect(C.white,x,top,w,ph+31,2.4,C.ln);pic(im,x,top,w,ph);
      const tg=tagFn(m);T(tg[0],x+3.5,top+ph+3.2,{size:5.8,style:"bold",color:tg[1],cs:.35});
      const nl=wrap(m.name,w-7,10.4,"times");lines(nl.slice(0,2),x+3.5,top+ph+7.6,10.4,C.ink,{fam:"times",f:1.15});lines(wrap(m.role,w-7,7.2).slice(0,3),x+3.5,top+ph+8+nl.slice(0,2).length*LH(10.4,1.15),7.2,C.mut,{f:1.3});
      let lx=x+3.5;const ly=top+ph+25.6;if(m.linkedin){const tw=T("LinkedIn",lx,ly,{size:6.6,style:"bold",color:C.azure});try{d.link(lx,ly-.6,tw,3.6,{url:m.linkedin})}catch(e){}lx+=tw+4}
      if(m.email){const tw=T("Email",lx,ly,{size:6.6,style:"bold",color:C.azure});try{d.link(lx,ly-.6,tw,3.6,{url:"mailto:"+m.email})}catch(e){}}}
    return ph+31}
  /* PDF leadership: home-page line-up plus Piyush Choudhary in 5th place (after Mohammad Afsar) */
  function pdfLeaders(){return teamList()}
  async function leadership(){slide("mist");const top=head("Leadership","The People Behind <em>Every Mandate.</em>");
    const h=await peopleRow(pdfLeaders(),top,70,m=>m.group==="office"?["OUR TEAM",C.azure]:["LEADERSHIP",C.gold]);
    lines(wrap("Bluesky Capital ACS is led by its founders, supported by a dedicated team. Our founders lead the firm's strategy, client relationships and transaction mandates.",W-2*M,9.4),M,top+h+8,9.4,C.tx,{f:1.45})}
  async function teamMembers(){const L=teamList();const P=TEAM.filter(m=>m.group==="office"&&!m.hidden&&!L.includes(m));if(!P.length)return;slide("light");const top=head("Our team","Team <em>Members.</em>");
    const h=await peopleRow(P,top,62,()=>["TEAM MEMBER",C.azure]);
    lines(wrap("Our executive office supports the leadership team across the firm's day-to-day work.",W-2*M,9.4),M,top+h+8,9.4,C.tx,{f:1.45})}

  async function advisorySlide(){if(!ADVISORY_BOARD.length)return;
    const DISC="Advisory board members provide independent guidance to the firm. They are not employees of Bluesky Capital ACS, and their association does not imply endorsement of the firm by any individual or organisation named in their profiles.";
    const G=AB_GROUPS.map((g,i)=>({g,i,full:abGroup(g.id).filter(m=>!m.pending),pd:abGroup(g.id).filter(m=>m.pending)})).filter(x=>x.full.length||x.pd.length).flatMap(x=>{if(x.full.length<=3)return [x];const out=[];for(let k=0;k<x.full.length;k+=3){const last=k+3>=x.full.length;out.push({g:x.g,i:x.i,cont:k>0,full:x.full.slice(k,k+3),pd:last?x.pd:[]})}return out});
    const FULL=32,PEND=15,GH=7,RG=3.4,GG=5,foot=9,AV=BOT-foot-36.5;
    const need=(x,rh=FULL)=>GH+x.full.length*rh+Math.max(0,x.full.length-1)*RG+(x.pd.length?(x.full.length?RG:0)+PEND:0);
    const pages=[];let cur=[],used=0;for(const x of G){const n=need(x)+(cur.length?GG:0);if(cur.length&&used+n>AV){pages.push(cur);cur=[];used=0}cur.push(x);used+=need(x)+(cur.length>1?GG:0)}if(cur.length)pages.push(cur);
    const mono=(m,x,y,s)=>{fill(C.deep,x,y,s,s);const fz=s*1.05;T(m.ini||abInit(m.name),x+s/2,y+s/2-fz*.3528*.42,{size:fz,fam:"times",color:C.gold,align:"center"})};
    const cw=W-2*M;
    for(const P of pages){slide("light");
      const one=P.length===1;const top=head("Advisory board",one?P[0].g.pdf:"Advisory <em>Desks.</em>");
      const NOTES=[].map(m=>clean(strip(m.note))),nl=NOTES.map(t=>wrap(t,cw,6.4)),nh=nl.reduce((t,l)=>t+l.length*LH(6.4,1.35)+1,0),fp=foot+nh;
      const nf=P.reduce((t,x)=>t+x.full.length,0),tot=P.reduce((t,x,k)=>t+need(x)+(k?GG:0),0),avail=BOT-fp-top;
      const rh=nf?Math.min(46,FULL+(avail-tot)/nf):FULL;let y=top;
      for(const [k,X] of P.entries()){if(k)y+=GG;
        T(String(X.i+1).padStart(2,"0")+"  ·  "+clean(X.g.eb).toUpperCase()+(X.cont?"  (CONTINUED)":""),M,y+3.6,{size:6,style:"bold",color:C.azure,cs:.3});
        d.setDrawColor(...C.ln);d.setLineWidth(.25);d.line(M,y+5.6,M+cw,y+5.6);y+=GH;
        for(const [r,m] of X.full.entries()){if(r)y+=RG;rrect(C.white,M,y,cw,rh,2.4,C.ln);
          if(m.nophoto)mono(m,M,y,rh);else{const im=await photo("team-"+m.k,IMG["team-"+m.k],1,500,.3);pic(im,M,y,rh,rh)}
          const tx=M+rh+6,av=cw-rh-12,lw=av*.47,rx=tx+lw+7,rw=M+cw-6-rx;
          T(clean(m.tag).toUpperCase(),tx,y+4.4,{size:5.4,style:"bold",color:C.gold,cs:.28});
          if(m.linkedin){const tw=T("LinkedIn",M+cw-5,y+4.4,{size:5.8,style:"bold",color:C.azure,align:"right"});try{d.link(M+cw-5-tw,y+3.6,tw,3.4,{url:m.linkedin})}catch(e){}}
          let yy=y+8.6;yy+=lines(wrap(m.name,lw,11.5,"times").slice(0,1),tx,yy,11.5,C.ink,{fam:"times"})+.4;
          yy+=lines(wrap(m.role,lw,6.6,"helvetica","bold").slice(0,2),tx,yy,6.6,C.azure,{style:"bold",f:1.28})+.2;
          if(m.loc)yy+=lines(wrap(m.loc,lw,6.2),tx,yy,6.2,C.mut)+.4;yy+=1;
          let room=y+rh-3-yy,fs=7,ls=wrap(m.short,lw,fs);while(ls.length*LH(fs,1.32)>room&&fs>5.4){fs-=.2;ls=wrap(m.short,lw,fs)}
          if(ls.length*LH(fs,1.32)>room){const cut=clean(m.short).split(/;\s*/)[0].replace(/\.?$/,".");ls=wrap(cut,lw,fs);if(ls.length*LH(fs,1.32)>room)ls=[]}lines(ls,tx,yy,fs,C.tx,{f:1.32});
          d.setDrawColor(...C.ln);d.setLineWidth(.25);d.line(rx-3.5,y+4,rx-3.5,y+rh-4);
          const hl=m.hl.slice(0,4).concat(m.note?[strip(m.note)]:[]);let hs=6.6,nd=()=>hl.reduce((t,x)=>t+wrap(x,rw-4,hs).length*LH(hs,1.3)+1.4,0);
          while(nd()>rh-7&&hs>5)hs-=.2;let hy=y+3.6+Math.max(0,(rh-7-nd())/2);
          for(const x of hl){d.setFillColor(...C.gold);d.rect(rx,hy+LH(hs,1.3)*.42,2.2,.5,"F");hy+=lines(wrap(x,rw-4,hs),rx+4,hy,hs,C.tx,{f:1.3})+1.4}
          y+=rh}
        if(X.pd.length){if(X.full.length)y+=RG;const n=X.pd.length,tg=4,tw=Math.min(88,(cw-(n-1)*tg)/n);
          X.pd.forEach((m,q)=>{const x=M+q*(tw+tg);rrect(C.white,x,y,tw,PEND,2.2,C.ln);mono(m,x,y,PEND);
            T(m.name,x+PEND+5,y+6.6,{size:10,fam:"times",color:C.ink});T("PROFILE TO FOLLOW",x+PEND+5,y+11,{size:5,style:"bold",color:C.mut,cs:.28})});y+=PEND}}
      {let ny=BOT-fp+3.4;for(const l of nl){ny+=lines(l,M,ny,6.4,C.ink,{f:1.35})+1}}
      lines(wrap(DISC,cw,7),M,BOT-foot+4,7,C.mut,{f:1.35})}}
  async function partner(){const a=ADVISORS[0];if(!a)return;slide("dark");const top=head("Strategic partner","Strategic <em>Partnership.</em>");const s=BOT-top;
    const im=await photo("team-"+a.k,IMG["team-"+a.k],1,700,.35);pic(im,M,top,s,s);const x=M+s+12,w=W-M-x;
    rrect(C.gold2,x,top+2,30,6,3);T("STRATEGIC PARTNER",x+15,top+3.6,{size:6.2,style:"bold",color:C.deep,align:"center",cs:0});
    T(a.org.toUpperCase(),x,top+13,{size:7.4,style:"bold",color:C.gold2,cs:.35});T(a.name,x,top+19,{fam:"times",size:22,color:C.white});let y=top+33;
    a.roles.forEach(r=>{const ls=wrap(r,w-8,9.6);hline(C.gold2,x,x+5,y+2.4,.4);y+=lines(ls,x+8,y,9.6,C.soft,{f:1.45})+4});
    y+=lines(wrap("Supporting the firm's strategic development and investor relationships across India and Asia.",w,9),x,y+4,9,C.soft2,{f:1.45})+10;
    if(a.phone){hline(C.dline,x,W-M,y-3);T("CONTACT",x,y,{size:6.8,style:"bold",color:C.gold2,cs:.4});T(a.phone,x,y+5,{size:13,style:"bold",color:C.white});try{d.link(x,y+4,60,7,{url:"tel:"+a.phone.replace(/[^+\d]/g,"")})}catch(e){}}}

  function alphaOne(){slide("dark");aoMark(M,13,26);const lx=M+31;T("GLOBAL",lx,15,{size:6.4,style:"bold",color:C.gold2,cs:1.6});T("ALPHA ONE",lx,20,{fam:"times",size:20,color:C.white,cs:1.2});
    T(ALPHA_ONE.tagline,lx,30,{fam:"times",style:"italic",size:9.6,color:C.gold2});let y=50;eyebrow("Our brand",M,y,C.gold2);y+=7;
    y+=rich("Bigger platforms. Greater visibility. <em>Long-term growth.</em>",M,y,W-2*M,{size:21,color:C.white,em:C.sky2})+5;
    y+=lines(wrap(ALPHA_ONE.name+" is a brand of Bluesky Capital ACS. "+ALPHA_ONE.intro+" It provides business advisory, growth planning, restructuring, business readiness and global expansion support for companies growing in India and international markets.",W-2*M-30,9.8),M,y,9.8,C.soft,{f:1.45})+6;
    const g=5,w=(W-2*M-4*g)/5;const hs=ALPHA_ONE.services.map(([t,p])=>wrap(t,w-8,10,"times").length*LH(10,1.2)+wrap(p,w-8,7.8).length*LH(7.8,1.4));const bh=Math.min(BOT-y-26,Math.max(...hs)+14);
    ALPHA_ONE.services.forEach(([t,p],i)=>{const x=M+i*(w+g);rrect(C.dcard,x,y,w,bh,2.4,C.dline);fill(C.gold,x+4,y,w-8,.6);T(pad(i+1),x+4,y+4,{size:6.8,style:"bold",color:C.gold2});
      const tl=wrap(t,w-8,10,"times");lines(tl,x+4,y+9,10,C.white,{fam:"times",f:1.2});lines(wrap(p,w-8,7.8),x+4,y+10+tl.length*LH(10,1.2),7.8,C.soft2,{f:1.4})});
    if(ALPHA_ONE.areas){let yy=y+bh+8;if(yy+16<BOT){eyebrow("Advisory areas",M,yy,C.gold2);yy+=7;let x=M;const sz=7.8,ph=6.6;
      for(const a of ALPHA_ONE.areas){font("helvetica","bold",sz);const w=d.getTextWidth(a)+6;if(x+w>W-M){x=M;yy+=ph+2;if(yy+ph>BOT)break}rrect([20,54,98],x,yy,w,ph,3.3);T(a,x+3,yy+(ph-sz*.3528)/2,{size:sz,style:"bold",color:C.white});x+=w+2}}}}

  function servicesTable(){table("Services","Financial Expertise Across the <em>Transaction Lifecycle.</em>",[{h:"No.",w:.07,bold:true},{h:"Service",w:.3,bold:true},{h:"Scope",w:.63}],SVC_ORDER.map((k,i)=>[pad(i+1),SVC[k].n,SVC[k].short]),"light")}

  function service(k){const s=SVC[k],i=SVC_ORDER.indexOf(k),th0=i%2?"mist":"light",eb="Services - "+pad(i+1)+" - "+s.n;
    fitted(()=>{const F=Flow(twoCol(eb,s.head,th0));F.lead(s.need);F.label("Service scope");F.bullets(s.scope);F.label("Typical engagements");F.rows(s.types);
      if(s.sub){F.label("Instruments");F.chips(s.sub.map(x=>INS[x].title))}});
    fitted(()=>{const F=Flow(twoCol(eb+" - engagement",s.n.replace(/&/g,"&amp;")+": <em>How a Mandate Moves Forward.</em>",th0));
      F.steps(s.steps.map((p,j)=>[["Assess","Evaluate","Structure","Coordinate","Execute"][j]||"Step",p]));F.label("Typical client profile");F.para(s.who);
      if(s.frame){F.label("Relevant framework");F.chips(s.frame)}F.note(s.limits,"Qualifications and limitations");F.label("Often considered alongside");F.bullets(s.rel.map(x=>SVC[x].n))})}

  function instrument(k){fitted(()=>instrument_(k))}
  function instrument_(k){const s=INS[k],par=SVC[s.p];const F=Flow(twoCol("Instruments - "+s.title,s.head,"light"));
    F.lead(s.intro);F.label("Scope of support");F.bullets(s.scope);F.label("Suited to");F.para(s.who);F.label("Relevant framework");F.chips(s.frame);
    F.note("Advisory and transaction support only. Regulated capital-market activities are undertaken by appropriately registered intermediaries, as applicable. Scope, timing and outcomes depend on each transaction and on applicable laws and regulatory requirements.","Part of "+par.n)}

  function spectrum(){table("Capital spectrum","From Equity to Debt, <em>Every Route Compared.</em>",[{h:"Instrument",w:.17,bold:true},{h:"Capital from",w:.21},{h:"Ownership effect",w:.22},{h:"Investor claim",w:.2},{h:"Typical purpose",w:.2}],
    SPECTRUM.map(x=>[INS[x.k].title,x.from,x.own,x.claim,x.use]),"mist")}

  async function industriesGrid(){slide("light");const top=head("Industries","Understanding Businesses <em>Beyond the Balance Sheet.</em>");const g=5,rh=(BOT-top-g)/2;
    for(let i=0;i<IND_ORDER.length;i++){const k=IND_ORDER[i],dd=IND[k],row=i<4?0:1,n=row?3:4,w=(W-2*M-(n-1)*g)/n,x=M+(row?i-4:i)*(w+g),y=top+row*(rh+g);
      const im=await photo("ind-"+dd.img,IMG[dd.img],w/rh,900,.5,vgrad(.22,.94),"g");pic(im,x,y,w,rh);
      const sl=wrap(dd.short,w-8,6.8).slice(0,3),nl=wrap(dd.n,w-8,11.5,"times");let yy=y+rh-4-sl.length*LH(6.8,1.35);lines(sl,x+4,yy,6.8,C.soft,{f:1.35});
      yy-=nl.length*LH(11.5,1.1)+1.2;lines(nl,x+4,yy,11.5,C.white,{fam:"times",f:1.1});T(pad(i+1),x+4,yy-5,{size:6.4,style:"bold",color:C.sky2})}}

  async function industry(k){const dd=IND[k],i=IND_ORDER.indexOf(k),pw=104;const im=await photo("indp-"+dd.img,IMG[dd.img],pw/(H-12),1000,.5,vgrad(.3,.95),"g");
    const F=Flow(first=>{if(first){slide("light");pic(im,0,0,pw,H-12);
        const sl=wrap(dd.short,pw-2*M,9.4),nl=wrap(dd.n,pw-2*M,22,"times");let yy=H-22-sl.length*LH(9.4,1.42);lines(sl,M,yy,9.4,C.soft,{f:1.42});
        yy-=nl.length*LH(22,1.08)+3;lines(nl,M,yy,22,C.white,{fam:"times",f:1.08});eyebrow("Industry "+pad(i+1),M,yy-8.5,C.gold2);
        return {cols:[{x:pw+12,w:W-pw-12-M,top:14}],bottom:BOT}}
      slide("light");const top=head("Industries - "+dd.n,dd.n.replace(/&/g,"&amp;"));return {cols:[{x:M,w:W-2*M,top}],bottom:BOT}});
    F.label("Sector overview");F.lead(dd.ov);if(dd.spot)F.box(dd.spot);if(dd.focus&&F.y+30<BOT){F.label("Sub-sectors we follow");F.chips(dd.focus)}
    const title=dd.n.replace(/&/g,"&amp;")+": <em>Transactions &amp; Considerations.</em>";
    fitted(()=>{const G=Flow(twoCol("Industries - "+pad(i+1)+" - "+dd.n,title,"mist"));G.label("Financing & transaction needs");G.rows(dd.needs);G.label("Key considerations");G.bullets(dd.cons);
      G.label("Relevant services");G.bullets(dd.svc.map(s=>SVC[s].n))})}

  function network_(){const F=Flow(twoCol("Network","A Stronger Network for <em>Strategic Opportunities.</em>","mist"));
    F.lead("Meaningful transactions require the coordination of businesses, investors and professional advisers. Our network is designed to facilitate relevant connections and explore potential collaboration, subject to suitability, consent and applicable regulations.");
    F.rows([["Channel Partners","For professional firms and advisers exploring collaboration: accounting and legal firms, company-secretarial practices, corporate finance advisers, research professionals and other relevant service providers."],["Investors","For eligible investors wishing to enquire about the firm's permitted activities. Nothing in this document is an offer or solicitation to invest."],["Submit an Opportunity","For businesses seeking capital, exploring an acquisition or considering a sale. Please share a brief, non-confidential description first."]]);
    F.para("A formal membership programme is not currently offered. Introductions are made only where permitted and with the consent of the parties.",{color:th.mut,size:8.2});
    F.next();F.label("Careers");F.lead("Build with purpose. Work with precision.");F.para("We seek professionals who value financial discipline, analytical thinking, commercial judgement and the highest standards of professional conduct. There are no open vacancies listed at present; we welcome expressions of interest in the areas below.");
    F.chips(FORMS.eoi.types)}

  function contact(){slide("dark");const top=head("Contact","Start a Strategic <em>Conversation.</em>");const g=8,w=(W-2*M-2*g)/3;
    [["Email",[CONTACT.email],"mailto:"+CONTACT.email],["Telephone",CONTACT.phones,"tel:"+(CONTACT.phones[0]||"").replace(/[^+\d]/g,"")],["LinkedIn",["linkedin.com/company/blue-sky-capital-acs"],COMPANY_LINKEDIN]].forEach(([l,v,u],i)=>{const x=M+i*(w+g);
      T(l.toUpperCase(),x,top,{size:6.8,style:"bold",color:C.gold2,cs:.4});v.forEach((t,j)=>{T(t,x,top+5+j*5.2,{size:9.4,color:C.white});try{d.link(x,top+5+j*5.2,w,5,{url:u})}catch(e){}})});
    let y=top+22;hline(C.dline,M,W-M,y);y+=6;OFFICES.forEach((o,i)=>{const x=M+i*(w+g);T(o.label.toUpperCase(),x,y,{size:6.8,style:"bold",color:C.gold2,cs:.4});T(o.city,x,y+5,{fam:"times",size:14,color:C.white});
      lines(o.lines.map(clean),x,y+12.5,7.8,C.soft2,{f:1.42})});y+=36;const dl=wrap(DISCLAIMER,W-2*M-12,7.6);const h=dl.length*LH(7.6,1.42)+11;
    rrect(C.dcard,M,y,W-2*M,h,2.4,C.dline);T("DISCLAIMER",M+6,y+4,{size:6.6,style:"bold",color:C.gold2,cs:.4});lines(dl,M+6,y+8.4,7.6,C.soft2,{f:1.42})}

  const legalPages=()=>fitted(legalPages_);
  function legalPages_(){const F=Flow(twoCol("Legal","Disclosures &amp; <em>Important Information.</em>","light"));
    ["disclosures","privacy","terms","cookies","accessibility"].forEach(k=>{const [t,sub,items]=LEGAL[k];F.label(t+" (last updated "+LEGAL_UPDATED+")");items.forEach(([h,p])=>{F.keep(LH(z(8.8),1.42)+Math.min(3,wrap(p,F.w||120,z(8.3)).length)*LH(z(8.3),1.42)+2);F.para(h,{style:"bold",size:8.8,color:C.ink,after:.8});F.para(p,{size:8.3})})});
    }

  function footers(){const N=PAGES.length;for(let p=2;p<=N;p++){d.setPage(p);th=TH[PAGES[p-1]];const dk=PAGES[p-1]==="dark";const y=H-9.2;
    hline(th.ln,M,W-M,y-2.4,.25);const lw=logo(M,y-1.3,5.2);T("BLUESKY CAPITAL ACS",M+lw+2.4,y+.25,{size:6,style:"bold",color:dk?C.white:C.ink,cs:.3});
    T(SITE.tagline,W/2,y+.25,{size:6,color:th.foot,align:"center"});T(pad(p)+" / "+pad(N),W-M,y+.25,{size:6.4,style:"bold",color:th.foot,align:"right"})}}

  function contents(page,toc){d.setPage(page);th=TH.light;const top=head("Contents","Complete <em>Information.</em>");const g=10,w=(W-2*M-2*g)/3;let ci=0,y=top;
    toc.forEach(([no,t,pg,subs])=>{const h=8+subs.length*4.7+5;if(y+h>BOT&&ci<2){ci++;y=top}const x=M+ci*(w+g);
      T(pad(no),x,y,{fam:"times",size:13,color:C.gold});T(wrap(t,w-22,12,"times")[0],x+11,y+.4,{fam:"times",size:12,color:C.ink});T(pad(pg),x+w,y+1,{size:8.4,style:"bold",color:C.azure,align:"right"});try{d.link(x,y,w,7,{pageNumber:pg})}catch(e){}
      y+=7.6;subs.forEach(([s,sp])=>{T(wrap(s,w-20,7.4)[0],x+11,y,{size:7.4,color:C.mut});T(pad(sp),x+w,y,{size:7.2,color:C.mut,align:"right"});try{d.link(x,y-.6,w,4.6,{pageNumber:sp})}catch(e){}y+=4.7});hline(C.ln,x,x+w,y+.6);y+=5})}

  /* ---------- progress overlay & saving ---------- */
  let ovDone=false;
  const onKey=e=>{if(e.key==="Escape")close()};
  function ui(title){if(ov)ov.remove();ovDone=false;try{if(typeof closeMenu==="function")closeMenu()}catch(e){}
    document.documentElement.classList.add("pdf-open");
    ov=document.createElement("div");ov.className="pdfov";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-live","polite");
    ov.innerHTML=`<div class="pdfov-c"><button type="button" class="pdfov-x" aria-label="Close">&times;</button><div class="pdfov-t">${title}</div><div class="pdfov-s">Preparing&hellip;</div><div class="pdfov-b"><i></i></div><div class="pdfov-a"></div><p>Generated from the latest version of this website.</p></div>`;
    document.body.appendChild(ov);
    ov.querySelector(".pdfov-x").addEventListener("click",close);
    ov.addEventListener("click",e=>{if(e.target===ov&&ovDone)close()});document.addEventListener("keydown",onKey);
    requestAnimationFrame(()=>ov&&ov.classList.add("on"))}
  const step=(txt,frac)=>{if(!ov)return;ov.querySelector(".pdfov-s").textContent=txt;ov.querySelector(".pdfov-b i").style.width=Math.round(frac*100)+"%"};
  const close=()=>{document.removeEventListener("keydown",onKey);document.documentElement.classList.remove("pdf-open");if(!ov)return;ov.classList.remove("on");const o=ov;ov=null;setTimeout(()=>o.remove(),350)};
  const tick=()=>new Promise(r=>setTimeout(r,0));
  const isIOS=()=>/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  function deliver(name){const blob=d.output("blob");const file=new Blob([blob],{type:"application/pdf"});const url=URL.createObjectURL(file);
    const ios=isIOS();ovDone=true;
    step(ios?"Your PDF is ready ("+PAGES.length+" pages). Tap Save PDF.":"Downloaded ("+PAGES.length+" pages). Check your Downloads folder.",1);const a=ov&&ov.querySelector(".pdfov-a");
    if(a){a.innerHTML=`<a class="btn btn-p" href="${url}" download="${name}" ${ios?'target="_blank" rel="noopener"':""}>${ios?"Save PDF":"Download again"} ${ARROW}</a><button type="button" class="btn btn-o">Back to website</button>`;
      a.querySelector("button").addEventListener("click",close);a.querySelector("a").addEventListener("click",()=>setTimeout(close,ios?1500:600));a.querySelector("button").focus({preventScroll:true})}
    if(!ios){try{const x=document.createElement("a");x.href=url;x.download=name;x.style.display="none";document.body.appendChild(x);x.click();x.remove()}catch(e){}
      setTimeout(()=>{if(ov&&ovDone)close()},6000)}
    setTimeout(()=>URL.revokeObjectURL(url),10*60*1000)}
  function newDoc(title){const {jsPDF}=window.jspdf;d=new jsPDF({orientation:"landscape",unit:"mm",format:[W,H],compress:true});PAGES=[];
    try{d.setProperties({title,subject:SITE.tagline,author:"Bluesky Capital ACS",creator:"Bluesky Capital ACS"})}catch(e){}}

  async function brochure(){ui("Downloading brochure");await loadLogo();newDoc("Bluesky Capital ACS - Corporate Brochure");
    const S=[["Cover",()=>cover("Corporate Brochure")],["About",about],["Vision & mission",purpose],["Our role",role],["Leadership",leadership],...(TEAM.some(m=>m.group==="office"&&!m.hidden&&!teamList().includes(m))?[["Team members",teamMembers]]:[]),...(SHOW_PARTNER?[["Strategic partner",partner]]:[]),...(ADVISORY_BOARD.length?[["Advisory board",advisorySlide]]:[]),["Services",servicesTable],["Capital spectrum",spectrum],
      ["Industries",industriesGrid],["Approach",lifecycle],["Principles",principles],["Global Alpha One",alphaOne],["Contact",contact]];
    for(let i=0;i<S.length;i++){step(S[i][0],i/S.length);await tick();await S[i][1]()}footers();deliver("Bluesky-Capital-ACS-Brochure.pdf")}

  async function complete(){ui("Downloading complete information");await loadLogo();newDoc("Bluesky Capital ACS - Complete Information");
    const toc=[];let sec=0;const pn=()=>PAGES.length+1;const S=[];
    const sect=(title,desc,list)=>S.push({sect:true,title,desc,list});
    sect("The Firm","Who we are, how we work and the people behind every mandate.",[["About the firm",about],["Vision, mission & objectives",purpose],["Our role",role],["Principles & philosophy",principles],["Our approach",approach],["Transaction lifecycle",lifecycle],["Governance",governance],["Leadership",leadership],...(TEAM.some(m=>m.group==="office"&&!m.hidden&&!teamList().includes(m))?[["Team members",teamMembers]]:[]),...(SHOW_PARTNER?[["Strategic partner",partner]]:[]),...(ADVISORY_BOARD.length?[["Advisory board",advisorySlide]]:[]),["Global Alpha One",alphaOne]]);
    sect("Services &amp; Instruments","Capital markets, private capital, M&amp;A, debt and hybrid instruments, unlisted securities, valuation and market research, with transaction-level detail for each instrument.",[["Services overview",servicesTable],...SVC_ORDER.map(k=>[SVC[k].n,()=>service(k)]),["Capital spectrum",spectrum],...Object.keys(INS).map(k=>[INS[k].title,()=>instrument(k)])]);
    sect("Industries","Financing and transaction considerations across the sectors we follow.",[["Industries overview",industriesGrid],...IND_ORDER.map(k=>[IND[k].n,()=>industry(k)])]);
    sect("Network, Contact &amp; Legal","How businesses, investors and professionals can work with us, our offices, and important legal information.",[["Network & careers",network],["Contact & offices",contact],["Disclosures & policies",legalPages]]);
    const total=S.reduce((a,s)=>a+1+s.list.length,0)+2;let done=0;
    step("Cover",0);await tick();await cover("Complete Information");slide("light");const contentsPage=PAGES.length;
    for(const s of S){sec++;const entry=[sec,clean(s.title),pn(),[]];toc.push(entry);step(clean(s.title),(++done)/total);await tick();
      divider(sec,s.title,s.desc,s.list.map(x=>clean(x[0])));
      for(const [name,fn] of s.list){const p=pn();entry[3].push([clean(name),p]);step(clean(name),(++done)/total);await tick();await fn()}}
    contents(contentsPage,toc);footers();deliver("Bluesky-Capital-ACS-Complete-Information.pdf")}

  const run=fn=>async()=>{if(busy)return;busy=true;try{await fn()}catch(e){console.error(e);ovDone=true;if(ov){step("Sorry, the PDF could not be created. Please try again.",1);setTimeout(close,3000)}else close()}finally{busy=false}};
  return {brochure:run(brochure),complete:run(complete)};
})();
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-brochure]"),c=e.target.closest("[data-fullpdf]");
  if(b){e.preventDefault();PDFX.brochure()} else if(c){e.preventDefault();PDFX.complete()}
});

/* =====================================================================
   MOTION LAYER: cursor, magnetic buttons, spotlight, ripples, progress,
   page transitions, staggered reveals
   ===================================================================== */
(function(){
  const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
  document.body.insertAdjacentHTML("beforeend",'<div id="prog" aria-hidden="true"></div><button id="totop" aria-label="Back to top"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 14V2M3 7l5-5 5 5" stroke="currentColor" stroke-width="1.5"/></svg></button>');
  const prog=$("#prog"),top=$("#totop");
  top.addEventListener("click",()=>window.scrollTo({top:0,behavior:reduce?"auto":"smooth"}));
  let tick=false;
  const onS=()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const h=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${h>0?scrollY/h:0})`;top.classList.toggle("show",scrollY>innerHeight*1.2);tick=false})};
  addEventListener("scroll",onS,{passive:true});addEventListener("resize",onS);

  /* ripple on buttons */
  document.addEventListener("pointerdown",e=>{
    const b=e.target.closest(".btn,.sbtn,.types button,.ftabs a"); if(!b||reduce) return;
    const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement("span");
    s.className="ripple";s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
    if(getComputedStyle(b).position==="static")b.style.position="relative";
    b.style.overflow="hidden";b.appendChild(s);setTimeout(()=>s.remove(),750);
  });

  /* spotlight + magnetic buttons: processed once per animation frame */
  const SPOT=".cmod,.tile,.instr a,.rel a,.group,.card,.role-c,.pcard";
  const MAG=".btn,.sbtn,.vctl,#totop,.mtog,.ind .go";
  const doMag=fine&&!reduce;let pev=null,pq=false,magEl=null;
  const pframe=()=>{pq=false;const e=pev;if(!e||!e.target||!e.target.closest)return;const t=e.target;
    const c=t.closest(SPOT);if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")}
    if(!doMag)return;const m=t.closest(MAG);
    if(magEl&&magEl!==m){magEl.classList.remove("mag-on");magEl.style.translate=""}
    magEl=m;if(m){const r=m.getBoundingClientRect();const dx=(e.clientX-(r.left+r.width/2))/r.width,dy=(e.clientY-(r.top+r.height/2))/r.height;m.classList.add("mag-on");m.style.translate=`${(dx*6).toFixed(1)}px ${(dy*4).toFixed(1)}px`}};
  document.addEventListener("pointermove",e=>{pev=e;if(!pq){pq=true;requestAnimationFrame(pframe)}},{passive:true});
  document.addEventListener("pointerleave",()=>{if(magEl){magEl.classList.remove("mag-on");magEl.style.translate="";magEl=null}});

  if(!fine||reduce) return;

  /* cursor */
  const html=document.documentElement;html.classList.add("has-cur");
  document.body.insertAdjacentHTML("beforeend",'<div class="cur-r" aria-hidden="true"><i class="cur-halo"></i><b></b></div><div class="cur-d" aria-hidden="true"></div>'+Array.from({length:7},(_,i)=>`<div class="cur-t${i%2?" g":""}" aria-hidden="true" style="--k:${i}"></div>`).join(""));
  const ring=$(".cur-r"),dot=$(".cur-d"),lab=$("b",ring),trail=$$(".cur-t"),tp=trail.map(()=>({x:-100,y:-100}));
  let x=-100,y=-100,rx=-100,ry=-100,raf=null;
  const loop=()=>{rx+=(x-rx)*.3;ry+=(y-ry)*.3;ring.style.transform=`translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0)`;
    let px=x,py=y,mv=Math.abs(x-rx)>.15||Math.abs(y-ry)>.15;
    tp.forEach((p,i)=>{p.x+=(px-p.x)*.5;p.y+=(py-p.y)*.5;trail[i].style.transform=`translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0)`;if(Math.abs(px-p.x)>.3||Math.abs(py-p.y)>.3)mv=true;px=p.x;py=p.y});
    raf=mv?requestAnimationFrame(loop):null};
  /* text-based controls (menu items, buttons, links): the cursor shrinks to a fine outline and the control itself highlights, so its label is never covered */
  const MINI='.hdr a,.hdr button,.dd a,.mm a,.mm button,.btn,.link,.ftr a,.subnav a,.ftabs a,.crumbs a,.sbtn,.types button,.fli,.legal a,.privacy-note a,label.chk';
  const INTER='a,button,[role=tab],select,summary,.node';
  const LABEL=[[".ind","View"],[".gl","Explore"],[".pcard .ph","Profile"],[".cmod","Explore"],[".srow","Open"],[".instr a","Open"],[".rel a","Open"],[".group .art","View"]];
  const DARK=".bg-ink,.hero,.phero.img,.ao-hero,.ao-band,.ftr,.band,.card.dk,.role-c.a,.ind,.mm,.hdr:not(.solid):not(.light)";
  let tgt=null,sq=false,state="";
  const sframe=()=>{sq=false;const t=tgt;if(!t||!t.closest)return;
    let mode="",l="";
    if(t.closest('input:not([type=checkbox]):not([type=radio]),textarea'))mode="cur-txt";
    else if(t.closest(MINI))mode="cur-mini";
    else{for(const [sel,v] of LABEL){if(t.closest(sel)){l=v;break}}mode=l?"cur-lab":(t.closest(INTER)?"cur-hov":"")}
    const dk=t.closest(DARK)?"cur-dark":"";const ns=mode+"|"+dk+"|"+l;if(ns===state)return;state=ns;
    ["cur-txt","cur-mini","cur-lab","cur-hov"].forEach(c=>html.classList.toggle(c,c===mode));html.classList.toggle("cur-dark",!!dk);
    if(l&&lab.textContent!==l)lab.textContent=l};
  addEventListener("pointermove",e=>{
    if(e.pointerType!=="mouse")return;
    x=e.clientX;y=e.clientY;dot.style.transform=`translate3d(${x}px,${y}px,0)`;
    if(!html.classList.contains("cur-on")){html.classList.add("cur-on");rx=x;ry=y;tp.forEach(p=>{p.x=x;p.y=y})}
    if(!raf)raf=requestAnimationFrame(loop);
    tgt=e.target;if(!sq){sq=true;requestAnimationFrame(sframe)}
  },{passive:true});
  document.addEventListener("mouseleave",()=>html.classList.remove("cur-on"));
  document.addEventListener("mouseenter",()=>html.classList.add("cur-on"));
  addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;html.classList.add("cur-down");
    const p=document.createElement("div");p.className="cur-ping";p.style.setProperty("--t",`translate3d(${e.clientX}px,${e.clientY}px,0)`);p.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;document.body.appendChild(p);setTimeout(()=>p.remove(),700);
    for(let k=0;k<8;k++){const sp=document.createElement("div");sp.className="cur-sp"+(k%2?" b":"");sp.style.cssText=`--x:${e.clientX}px;--y:${e.clientY}px;--a:${k*45+Math.random()*16}deg`;document.body.appendChild(sp);setTimeout(()=>sp.remove(),650)}});
  addEventListener("pointerup",()=>html.classList.remove("cur-down"));
})();

/* staggered indices for grouped reveals; mark finished reveals so hover transitions take over */
function stagger(){
  const groups=".obj-grid,.vm-grid,.groups,.cmods,.inds,.tiles,.team,.instr,.rel,.principles,.pillars,.cats,.slist,.role,.caps";
  $$(groups).forEach(g=>{let i=0;[...g.children].forEach(c=>{if(c.classList.contains("rv")){c.style.setProperty("--i",i++)}})});
}
