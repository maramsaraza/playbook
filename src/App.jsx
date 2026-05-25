import { useState, useEffect } from "react";

const C = {
  bg:"#070706",bg2:"#0D0C09",card:"#111009",card2:"#181610",
  border:"#252215",gold:"#C9A84C",goldL:"#E8C96A",goldD:"#7A6228",
  cream:"#F0E6CC",muted:"#6B6045",dim:"#3A3520",
  green:"#4A9E6E",red:"#C4694A",blue:"#4A7FA8",purple:"#8A6AB8",
  rose:"#B8607A",teal:"#3A8A7E",orange:"#C4844A",pink:"#B87098",
};

const TODAY = new Date().toISOString().split("T")[0];
const DOW = new Date().getDay(); // 0=Sun,1=Mon...
const getDS = (n=0) => { const d=new Date(); d.setDate(d.getDate()+n); return d.toISOString().split("T")[0]; };
const fmtDay = (s) => new Date(s).toLocaleDateString("en-PH",{weekday:"short"});
const fmtDate = (s) => new Date(s).toLocaleDateString("en-PH",{month:"short",day:"numeric"});
const fmtFull = (s) => new Date(s).toLocaleDateString("en-PH",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
const ld = (k,d) => { try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch{return d;} };
const sv = (k,v) => { try{localStorage.setItem(k,JSON.stringify(v));}catch{} };

// ── WEEKLY SCHEDULE (from Google Sheet) ──────────────────────────────────────
const WEEK = {
  1: { // MON
    label:"Monday", emoji:"💰", theme:"Revenue Day",
    fixed:[{t:"5:30AM",label:"Wake + Prayer & Devotion"},{t:"5:30–7AM",label:"Gym or Run"},{t:"8–9AM",label:"Staff Review — Sales & Mktg EA"},{t:"10PM",label:"Lights Out"}],
    blocks:[
      {time:"8–9AM",label:"Review Sales & Mktg EA daily report",cat:"REVIEW",color:C.teal},
      {time:"9–10AM",label:"Email replies + lead follow-up",cat:"REVENUE",color:C.gold},
      {time:"10AM–12PM",label:"🔥 Revenue Deep Work — NJE / Mila's / Watches",cat:"REVENUE",color:C.gold},
      {time:"1–4PM",label:"🔥 Revenue Deep Work — GuestKits / Appliances.ph",cat:"REVENUE",color:C.gold},
      {time:"4–5PM",label:"Staff Review — Growth & Systems EA",cat:"REVIEW",color:C.teal},
      {time:"7–10PM",label:"Wind Down / Family Time",cat:"FAMILY",color:C.rose},
    ],
    tasks:[
      {id:"m1",label:"Prayer + devotion (15 min)",cat:"PRAYER",color:C.purple},
      {id:"m2",label:"Review Sales & Mktg EA report",cat:"REVIEW",color:C.teal},
      {id:"m3",label:"Send or follow up on 3 proposals (NJE/GuestKits/Mila's)",cat:"REVENUE",color:C.gold},
      {id:"m4",label:"Check Mila's email blast responses",cat:"REVENUE",color:C.gold},
      {id:"m5",label:"Reply to GuestKit hotel inquiries",cat:"REVENUE",color:C.blue},
      {id:"m6",label:"Watches — post or DM 1–2 warm leads",cat:"REVENUE",color:C.gold},
      {id:"m7",label:"Appliances.ph dev check-in — June launch on track?",cat:"BUILD",color:C.orange},
      {id:"m8",label:"TREE — push EV approvals / tenant search",cat:"OPS",color:C.teal},
      {id:"m9",label:"Review Growth & Systems EA update",cat:"REVIEW",color:C.teal},
      {id:"m10",label:"Log wins + blockers for the day",cat:"OPS",color:C.muted},
    ]
  },
  2: { // TUE
    label:"Tuesday", emoji:"🎬", theme:"Content Day",
    fixed:[{t:"5:30AM",label:"Wake + Prayer & Devotion"},{t:"5:30–7AM",label:"Gym or Run"},{t:"8–9AM",label:"Staff Review — ProsperU Editor"},{t:"10PM",label:"Lights Out"}],
    blocks:[
      {time:"8–9AM",label:"Staff Review — ProsperU video editor",cat:"REVIEW",color:C.teal},
      {time:"9–11AM",label:"🎬 Content Batch Shoot — Personal Brand",cat:"CONTENT",color:C.orange},
      {time:"11AM–12PM",label:"ProsperU Record / Podcast segment",cat:"CONTENT",color:C.orange},
      {time:"1–4PM",label:"Revenue Deep Work (afternoon)",cat:"REVENUE",color:C.gold},
      {time:"4–5PM",label:"Staff Review — Personal Brand Editor",cat:"REVIEW",color:C.teal},
    ],
    tasks:[
      {id:"t1",label:"Prayer + devotion",cat:"PRAYER",color:C.purple},
      {id:"t2",label:"Review ProsperU video editor outputs",cat:"REVIEW",color:C.teal},
      {id:"t3",label:"Film 2–3 personal branding short videos (batch)",cat:"CONTENT",color:C.orange},
      {id:"t4",label:"Record 1 ProsperU episode or segment",cat:"CONTENT",color:C.orange},
      {id:"t5",label:"Brief personal branding editor on edits",cat:"REVIEW",color:C.teal},
      {id:"t6",label:"Sea to Summit — shoot or schedule 3 posts",cat:"CONTENT",color:C.blue},
      {id:"t7",label:"Approve/schedule social posts (STS/NJE/Watches)",cat:"CONTENT",color:C.orange},
      {id:"t8",label:"Post all Mila's properties everywhere — all platforms",cat:"URGENT",color:C.red},
      {id:"t9",label:"Appliances.ph dev — review build progress",cat:"BUILD",color:C.orange},
    ]
  },
  3: { // WED
    label:"Wednesday", emoji:"⚡", theme:"BNI + SpeedSesh",
    fixed:[
      {t:"6–8:30AM",label:"🤝 BNI Meeting — FIXED"},
      {t:"8:30–9:30AM",label:"BNI Follow-ups (strike while hot)"},
      {t:"5:30–8PM",label:"⚡ SpeedSesh — FIXED"},
    ],
    blocks:[
      {time:"6–8:30AM",label:"BNI Meeting",cat:"FIXED",color:C.gold},
      {time:"8:30–9:30AM",label:"BNI follow-ups — message warm connections",cat:"REVENUE",color:C.gold},
      {time:"9:30–11AM",label:"Staff Review — Podcast Creator",cat:"REVIEW",color:C.teal},
      {time:"1–4PM",label:"Revenue Deep Work",cat:"REVENUE",color:C.gold},
      {time:"5:30–8PM",label:"⚡ SpeedSesh",cat:"FIXED",color:C.red},
    ],
    tasks:[
      {id:"w1",label:"Prepare 60-sec BNI commercial (fresh angle)",cat:"BNI",color:C.gold},
      {id:"w2",label:"Identify 2 people to give referrals to today",cat:"BNI",color:C.gold},
      {id:"w3",label:"Bring GuestKits / Mila's one-pager to BNI",cat:"BNI",color:C.gold},
      {id:"w4",label:"BNI Meeting 6:00–8:30AM ✓",cat:"FIXED",color:C.gold},
      {id:"w5",label:"Follow-up msg to warm BNI connection",cat:"REVENUE",color:C.gold},
      {id:"w6",label:"Log referral or 121 request in tracker",cat:"OPS",color:C.muted},
      {id:"w7",label:"Review Podcast Creator output",cat:"REVIEW",color:C.teal},
      {id:"w8",label:"TREE: EV charging approval update",cat:"OPS",color:C.teal},
      {id:"w9",label:"Crestmont Corp reqs — any docs needed today?",cat:"FAMILY ADMIN",color:C.rose},
      {id:"w10",label:"⚡ SpeedSesh 5:30–8PM ✓",cat:"FIXED",color:C.red},
    ]
  },
  4: { // THU
    label:"Thursday", emoji:"🧱", theme:"Deep Work + TREE + Content",
    fixed:[{t:"5:30AM",label:"Wake + Prayer"},{t:"5:30–7AM",label:"Gym or Run"},{t:"10PM",label:"Lights Out"}],
    blocks:[
      {time:"9–11AM",label:"TREE Global work",cat:"OPS",color:C.teal},
      {time:"1–4PM",label:"Revenue Deep Work — Signages / NJE Govt",cat:"REVENUE",color:C.gold},
      {time:"4–5PM",label:"Social Media Batch — STS / NJE / Watches",cat:"CONTENT",color:C.orange},
    ],
    tasks:[
      {id:"th1",label:"Prayer + devotion",cat:"PRAYER",color:C.purple},
      {id:"th2",label:"Quick check-in with all staff: blockers?",cat:"REVIEW",color:C.teal},
      {id:"th3",label:"TREE: EV charging/vendo — location approvals?",cat:"OPS",color:C.teal},
      {id:"th4",label:"Crestmont bank loan — check application status",cat:"FAMILY ADMIN",color:C.rose},
      {id:"th5",label:"Eastland Heights — new loan reqs follow-up",cat:"FAMILY ADMIN",color:C.rose},
      {id:"th6",label:"SMDC loan reqs — docs/status check",cat:"FAMILY ADMIN",color:C.rose},
      {id:"th7",label:"Revenue deep work: Signages / NJE govt accts",cat:"REVENUE",color:C.gold},
      {id:"th8",label:"Post/brief: Sea to Summit content",cat:"CONTENT",color:C.blue},
      {id:"th9",label:"Post/brief: NJE / Appliances.ph content",cat:"CONTENT",color:C.orange},
      {id:"th10",label:"Appliances.ph — weekly dev milestone review",cat:"BUILD",color:C.orange},
    ]
  },
  5: { // FRI
    label:"Friday", emoji:"📋", theme:"Review + Plan",
    fixed:[{t:"5:30AM",label:"Wake + Prayer"},{t:"4:30–5:30PM",label:"Weekly Planning — set Mon priorities"}],
    blocks:[
      {time:"8–9AM",label:"Staff Review — Sales & Mktg EA weekly",cat:"REVIEW",color:C.teal},
      {time:"9–10AM",label:"Staff Review — Growth & Systems EA",cat:"REVIEW",color:C.teal},
      {time:"10–11AM",label:"Staff Review — Personal Brand Editor",cat:"REVIEW",color:C.teal},
      {time:"11AM–12PM",label:"Staff Review — ProsperU Editor + Podcast",cat:"REVIEW",color:C.teal},
      {time:"1–4PM",label:"Revenue + Lead Follow-ups",cat:"REVENUE",color:C.gold},
      {time:"4:30–5:30PM",label:"Weekly Planning",cat:"REVIEW",color:C.teal},
    ],
    tasks:[
      {id:"f1",label:"Prayer + devotion",cat:"PRAYER",color:C.purple},
      {id:"f2",label:"Staff Review — Sales & Mktg EA weekly output",cat:"REVIEW",color:C.teal},
      {id:"f3",label:"Staff Review — Growth & Systems EA weekly",cat:"REVIEW",color:C.teal},
      {id:"f4",label:"Staff Review — Personal Brand Editor",cat:"REVIEW",color:C.teal},
      {id:"f5",label:"Staff Review — ProsperU Editor + Podcast",cat:"REVIEW",color:C.teal},
      {id:"f6",label:"Salary computation check (if payroll week)",cat:"ADMIN",color:C.muted},
      {id:"f7",label:"Follow up on week's warm leads",cat:"REVENUE",color:C.gold},
      {id:"f8",label:"Brief editors on next week's content",cat:"CONTENT",color:C.orange},
      {id:"f9",label:"NJE, TREE, Personal Expenses — weekly audit",cat:"AUDIT",color:C.purple},
      {id:"f10",label:"Set top 3 revenue priorities for Monday",cat:"REVENUE",color:C.gold},
      {id:"f11",label:"Gratitude journal entry",cat:"PRAYER",color:C.purple},
    ]
  },
  6: { // SAT
    label:"Saturday", emoji:"🚴", theme:"Long Ride + Rest",
    fixed:[{t:"5–8AM",label:"Long Ride / LSD Run"},{t:"9PM",label:"Early Sleep (for Sunday ride)"}],
    blocks:[
      {time:"5–8AM",label:"Long Ride / LSD Run",cat:"MOVEMENT",color:C.green},
      {time:"8–9AM",label:"Recovery + breakfast",cat:"REST",color:C.muted},
      {time:"9–11AM",label:"Lifestyle content shoot (optional — batch)",cat:"CONTENT",color:C.orange},
      {time:"2PM+",label:"FULL REST — no deep work (RULE)",cat:"FIXED",color:C.rose},
    ],
    tasks:[
      {id:"s1",label:"Long Ride / LSD Run 5–8AM",cat:"MOVEMENT",color:C.green},
      {id:"s2",label:"Recovery + breakfast",cat:"REST",color:C.muted},
      {id:"s3",label:"Watches — wrist shot on ride (lifestyle content)",cat:"CONTENT",color:C.blue},
      {id:"s4",label:"Lifestyle content batch if energy allows",cat:"CONTENT",color:C.orange},
      {id:"s5",label:"FULL REST after 2PM — no deep work",cat:"FIXED",color:C.rose},
    ]
  },
  0: { // SUN
    label:"Sunday", emoji:"🙏", theme:"God & Family",
    fixed:[{t:"5–8AM",label:"Long Ride / LSD Run"},{t:"11:30AM",label:"🙏 The Feast — FIXED"},{t:"11:30AM–6PM",label:"Family Day — phones down"}],
    blocks:[
      {time:"5–8AM",label:"Long Ride / LSD Run",cat:"MOVEMENT",color:C.green},
      {time:"8–9AM",label:"Recovery + prep for Feast",cat:"REST",color:C.muted},
      {time:"11:30AM–6PM",label:"🙏 The Feast + Family Day — full presence",cat:"FIXED",color:C.rose},
      {time:"6–8PM",label:"Dinner + Family",cat:"FAMILY",color:C.rose},
      {time:"8–9PM",label:"Weekly Gratitude + Prayer Journal",cat:"PRAYER",color:C.purple},
    ],
    tasks:[
      {id:"su1",label:"Long Ride / LSD Run 5–8AM",cat:"MOVEMENT",color:C.green},
      {id:"su2",label:"The Feast 11:30AM — full presence",cat:"FIXED",color:C.rose},
      {id:"su3",label:"Family Day — phones down during family time",cat:"FAMILY",color:C.rose},
      {id:"su4",label:"Sunday night: pray + set intentions for week",cat:"PRAYER",color:C.purple},
    ]
  },
};

// ── WORKOUTS ─────────────────────────────────────────────────────────────────
const WORKOUTS = [
  {id:"swim",icon:"🏊",label:"Swim",color:C.blue,wt:1},
  {id:"bike",icon:"🚴",label:"Bike",color:C.teal,wt:1},
  {id:"run_speed",icon:"⚡",label:"Speed Run",color:C.red,wt:1},
  {id:"run_lsd",icon:"🏃",label:"LSD 10–15k",color:C.green,wt:1},
  {id:"run_5k",icon:"🎯",label:"5k Best Time",color:C.purple,wt:1},
  {id:"gym",icon:"💪",label:"Gym",color:C.gold,wt:3},
];

// ── DAILY RITUALS ─────────────────────────────────────────────────────────────
const RITUALS = [
  {id:"prayer_am",icon:"🙏",label:"Morning Prayer",color:C.gold},
  {id:"script",icon:"📖",label:"Morning script — read aloud",color:C.gold},
  {id:"prayer_pm",icon:"🙏",label:"Evening Prayer",color:C.purple},
  {id:"faith",icon:"✨",label:"Faith statement — see 2030",color:C.purple},
];

const BIZ = [
  {id:"nje",icon:"📋",label:"1 NJE resort/developer messaged",sub:"Named company",color:C.gold},
  {id:"guestkit",icon:"🏨",label:"1 GuestKit hotel contacted",sub:"₱10/set, 100pc MOQ",color:C.blue},
  {id:"appliances",icon:"🔌",label:"Appliances.ph — 1 build task or outreach",sub:"June launch in stone",color:C.orange},
  {id:"milas",icon:"🏠",label:"1 Mila's property broker/buyer message",sub:"Every day until sold",color:C.rose},
  {id:"bni",icon:"🤝",label:"BNI / 121 action done",sub:"Wed meeting or 121 scheduled",color:C.teal},
];
const ALL_IDS = [...RITUALS,...BIZ].map(i=>i.id);

// ── BREAKTHROUGHS ─────────────────────────────────────────────────────────────
const BREAKTHROUGHS = [
  {id:"bt_halcon",label:"Halcon Property Sold",detail:"Triggers Europe funds + Mama peace",color:C.rose,emoji:"🏡"},
  {id:"bt_milas_prop",label:"Mila's Property Sold",detail:"Peace of mind for Mama",color:C.rose,emoji:"🏠"},
  {id:"bt_milas_brand",label:"Mila's Brand Sold",detail:"Closure + capital",color:C.gold,emoji:"🍖"},
  {id:"bt_bicol",label:"Bicol Resort NTP Released",detail:"₱2–3M profit → MP2 + HYSA",color:C.green,emoji:"🏖️"},
  {id:"bt_appliances",label:"Appliances.ph Launched",detail:"June 2026 — set in stone",color:C.orange,emoji:"🔌"},
  {id:"bt_europe",label:"Europe Flights Booked",detail:"KrisFlyer/AsiaMiles after breakthroughs",color:C.blue,emoji:"✈️"},
  {id:"bt_barcelona",label:"Barcelona Bank Loan Released",detail:"BRRRR #1 complete",color:C.teal,emoji:"🔄"},
];

// ── JUNE BUILD MILESTONES (Appliances.ph) ─────────────────────────────────────
const JUNE_BUILD = [
  {id:"jb1",label:"Product catalog structure finalized",sub:"Categories: AC, Ref, Washer, TV, Kitchen + Bundle sets",color:C.orange},
  {id:"jb2",label:"Homepage + hero section live",sub:"#1 PH appliance destination positioning",color:C.orange},
  {id:"jb3",label:"Bundle builder logic built",sub:"Hotel room bundle / Condo bundle / House starter bundle",color:C.orange},
  {id:"jb4",label:"B2B procurement portal — login + custom pricing",sub:"Hotels, contractors, developers see their rate",color:C.orange},
  {id:"jb5",label:"GCash / Maya / COD payment integrated",sub:"Filipino-first payment options",color:C.orange},
  {id:"jb6",label:"First 5 B2B accounts onboarded for soft launch",sub:"Hotels + contractors you already know",color:C.orange},
  {id:"jb7",label:"1 direct manufacturer LOI signed",sub:"Changes margin from 8% → 20%+",color:C.orange},
  {id:"jb8",label:"Appliances.ph social pages live",sub:"FB + IG + LinkedIn — content ready for launch",color:C.orange},
  {id:"jb9",label:"June launch — soft launch to existing network",sub:"Email blast to GuestKit + BNI contacts",color:C.orange},
  {id:"jb10",label:"OCR expense tracker concept scoped",sub:"Future: CC receipts → auto-assign to Mara/Juan/Company",color:C.purple},
];

// ── PROPERTY FINDER ─────────────────────────────────────────────────────────
const PROP_FINDER = [
  {id:"pf1",label:"FB Marketplace scraper — BRRRR criteria set",sub:"Price range, TCT vs tax dec, location filters",color:C.teal},
  {id:"pf2",label:"Daily alert system — sends list to Mara each AM",sub:"Manus prompt chain built for this",color:C.teal},
  {id:"pf3",label:"Scoring sheet — price vs appraisal potential",sub:"Auto-filters best BRRRR candidates",color:C.teal},
  {id:"pf4",label:"First 3 leads reviewed and contacted",sub:"TREE project — parallel to BRRRR",color:C.teal},
];

// ── PROSPERU TOPICS ──────────────────────────────────────────────────────────
const PU_TOPICS = [
  {id:"pu1",cat:"ProsperU",title:"Nawalan ako ng ₱10M. Ito ang ginawa ko.",type:"Shortcast",dur:"60s",hook:"Yung pinaka-mahal na desisyon? Hindi ang investment na nawala. Yung taon na hindi ka kumilos."},
  {id:"pu2",cat:"ProsperU",title:"Paano bumili ng property gamit ang Pag-IBIG",type:"Full Episode",dur:"30min",hook:"Hindi lang pang-OFW ang Pag-IBIG. Ito ang exact steps."},
  {id:"pu3",cat:"ProsperU",title:"Ang totoo tungkol sa MP2",type:"Shortcast",dur:"60s",hook:"7–8% PA, government-backed, libre mag-open. Bakit hindi mo pa ito alam?"},
  {id:"pu4",cat:"ProsperU",title:"Paano mag-compute ng iyong financial freedom number",type:"Full Episode",dur:"25min",hook:"May exact number ka — at kayang-kaya mong i-compute ngayon."},
  {id:"pu5",cat:"ProsperU",title:"Bakit kailangan ng bawat Filipino ng HYSA ngayon",type:"Shortcast",dur:"60s",hook:"Regular savings: 0.1%. HYSA: 4–6%. Libre mag-open."},
  {id:"pu6",cat:"ProsperU",title:"Ang BRRRR Method — Filipino version",type:"Full Episode",dur:"35min",hook:"Buy. Rehab. Rent. Refinance. Repeat. Ginagawa namin ito sa Pag-IBIG."},
  {id:"pu7",cat:"Personal",title:"I felt nothing shooting content. I did it anyway.",type:"Reel",dur:"60s",hook:"Hindi palaging exciting ang building an empire. Minsan kinukuha mo lang ang camera."},
  {id:"pu8",cat:"Personal",title:"7 years of ₱200–800k/mo — the real version",type:"Reel",dur:"90s",hook:"Hindi glamorous. Hindi perfect. Ito ang totoo."},
  {id:"pu9",cat:"ProsperU",title:"Paano gamitin ang AI para i-automate ang negosyo mo",type:"Full Episode",dur:"35min",hook:"Ginagamit ko si Claude at Manus araw-araw. Ito ang exact ginagawa ko."},
  {id:"pu10",cat:"Personal",title:"Ang babaeng dahilan bakit hindi ako tumitigil",type:"Full Episode",dur:"20min",hook:"Ang pangako sa nanay ko ang dahilan ng lahat."},
];

// ── TIMELINE ─────────────────────────────────────────────────────────────────
const TIMELINE = [
  {id:"now",year:"NOW",label:"May–Jun 2026",color:C.red,urgent:true,items:[
    {icon:"🔌",t:"Appliances.ph — LAUNCH BY JUNE",d:"Set in stone. Bundle system: hotel/condo/house. B2B portal. Direct MFR LOI. OCR expense scope.",tag:"IN STONE",tc:C.orange},
    {icon:"🏗️",t:"Crestmont Renovation Starts",d:"Corp transfer done → June start. ₱1.5M budget. Corp docs + loan reqs this week.",tag:"URGENT",tc:C.red},
    {icon:"🏠",t:"Mila's Properties — Full Push",d:"Post everywhere. Every broker. Every platform. Speed over price.",tag:"URGENT",tc:C.red},
    {icon:"🔍",t:"Property Finder — FB Marketplace Scraper",d:"TREE project. Manus prompt chain. Daily BRRRR leads sent to Mara AM.",tag:"BUILD",tc:C.teal},
    {icon:"🏨",t:"GuestKits: First 10 Hotels",d:"Generic ₱10/set, 100–300pc MOQ. Budget hotel owners = fastest close.",tag:"NOW",tc:C.blue},
    {icon:"🤝",t:"BNI — Maximize Membership",d:"Wed mornings + 2–3 quality 121s/week.",tag:"NOW",tc:C.gold},
  ]},
  {id:"y2026",year:"2026",label:"Jul–Dec 2026",color:C.gold,items:[
    {icon:"✈️",t:"Europe Honeymoon",d:"After breakthroughs. KrisFlyer/AsiaMiles. Just Mara and Juan.",tag:"SACRED",tc:C.rose},
    {icon:"💰",t:"₱1.2M HYSA Buffer",d:"Currently ₱600k. Target 6-month reserve.",tag:"FINANCIAL",tc:C.gold},
    {icon:"🔌",t:"TREE EV: 40 Slots",d:"₱120k/mo = Juan's salary. His resign trigger.",tag:"JUAN",tc:C.purple},
    {icon:"🏨",t:"GuestKits: 100 Hotels",d:"Apollo.io automated database.",tag:"BUSINESS",tc:C.blue},
    {icon:"🏡",t:"Crestmont — Furnished & Leased",d:"Renovation done. Revenue generating Q4.",tag:"PROPERTY",tc:C.teal},
    {icon:"🎙️",t:"ProsperU: 10K Subscribers",d:"Weekly shoot day. Personal + teaching split.",tag:"MISSION",tc:C.orange},
  ]},
  {id:"y2027",year:"2027",label:"Full Year 2027",color:C.green,items:[
    {icon:"💝",t:"Gift to Mama — RV or Antipolo Home",d:"₱3M. The original promise.",tag:"SACRED",tc:C.rose},
    {icon:"🌿",t:"Baby Journey — Actively Trying",d:"PCOS healing. Europe taken. Peace not pressure.",tag:"SACRED",tc:C.rose},
    {icon:"🏘️",t:"Home Lot DP Paid",d:"₱500k DP. Mara & Juan's lot.",tag:"FAMILY",tc:C.rose},
    {icon:"🏨",t:"GuestKits: 500 Hotels",d:"₱5M+ MRR. SEA expansion.",tag:"MILESTONE",tc:C.gold},
    {icon:"🏗️",t:"Batulao Land Acquired",d:"AirBnb TriBNBs. Wedding prep house.",tag:"DREAM",tc:C.purple},
    {icon:"🔌",t:"Appliances.ph: ₱5M/mo Gross",d:"3–5 direct MFR contracts. Bundle with GuestKits.",tag:"MILESTONE",tc:C.gold},
  ]},
  {id:"y2028",year:"2028",label:"Freedom Year",color:C.blue,items:[
    {icon:"💎",t:"₱96M Invested — FREEDOM DAY",d:"₱480k/mo passive. Mara + Juan.",tag:"MILESTONE",tc:C.gold},
    {icon:"👶",t:"Baby — Welcome to the World",d:"Born into a free, provided-for family.",tag:"SACRED",tc:C.rose},
    {icon:"🏠",t:"Mara & Juan's Home Built",d:"₱16M lot + ₱18M house.",tag:"FAMILY",tc:C.rose},
    {icon:"🏨",t:"GuestKits: 1,000 Hotels",d:"₱10M+ MRR. SEA footprint.",tag:"MILESTONE",tc:C.gold},
    {icon:"🚗",t:"Juan Resigns",d:"40 EV slots OR 40 doors. He chooses.",tag:"FAMILY",tc:C.rose},
  ]},
  {id:"legacy",year:"2030+",label:"Empire & Legacy",color:C.purple,items:[
    {icon:"🏗️",t:"TREE Towers — Multiple Countries",d:"SG, Dubai, Spain. Buildings per continent.",tag:"EMPIRE",tc:C.purple},
    {icon:"🌏",t:"GuestKits + Appliances.ph: SEA & Beyond",d:"5,000 hotels. Philippine supply ecosystem exported.",tag:"EMPIRE",tc:C.purple},
    {icon:"🎙️",t:"ProsperU: 1M Filipinos Reached",d:"The blueprint shared. Mission fulfilled.",tag:"MISSION",tc:C.gold},
    {icon:"🌟",t:"Billionaire — God's Plan Confirmed",d:"Thousands to millions of lives lifted.",tag:"LEGACY",tc:C.rose},
  ]},
];

const SCRIPTS = {
  morning:`I am Mara. I am proof it's possible.

Every loss I carried was God's tuition for the billionaire He is building in me.
I carry it as credentials, not shame.

I am not in survival mode. I am in builder mode.

My body is strong and healing. My mind is clear and decided.
My businesses are growing. My properties are compounding.

Mama will have her peaceful life — because I will not stop until she does.
Juan and I are building the home and family we deserve.

Money comes to me easily because I create genuine value.
I know how to earn it and I know how to keep it now.

I am the Filipino proof of concept.
Not someday. Right now. Today.

Thank you God for the losses. Thank you for the growth.
Thank you for what is already mine.

I receive it all.`,
  faith:`It is 2030.

Juan and I sit in our home — the one we chose.
Our child is learning to walk on floors we own.
Mama has her home. Her RV. Her peaceful life.
I kept that promise.

GuestKits supplies 5,000 hotels across Southeast Asia.
Appliances.ph is the #1 distributor in the Philippines.
TREE Towers stand in 3 countries.
ProsperU has taught 1,000,000 Filipinos to build wealth.

I remember the dismissed court cases.
The camera days when I felt nothing.
The title delays and the ₱10M in losses.

And I remember the day I decided to stop waiting to feel ready.

That was the day everything changed.`,
  persist:`I did not survive what I survived to stop here.

The losses made me.
The betrayals sharpened me.
The delays protected me from deals that weren't ready.

God does not waste pain on people He isn't building for greatness.

I keep moving.`,
};

const CAT_COLOR = {PRAYER:C.purple,REVENUE:C.gold,REVIEW:C.teal,CONTENT:C.orange,FIXED:C.red,MOVEMENT:C.green,FAMILY:C.rose,BNI:C.gold,OPS:C.teal,REST:C.muted,BUILD:C.orange,"FAMILY ADMIN":C.rose,AUDIT:C.purple,ADMIN:C.muted,URGENT:C.red,NETWORK:C.blue};

const TABS = [
  {id:"dashboard",icon:"📊",label:"Dashboard"},
  {id:"today",icon:"⚡",label:"Today"},
  {id:"week",icon:"📅",label:"Week"},
  {id:"build",icon:"🔌",label:"Build"},
  {id:"content",icon:"🎙️",label:"ProsperU"},
  {id:"dreams",icon:"✨",label:"Dreams"},
  {id:"urgent",icon:"🔴",label:"Urgent"},
];

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [dc, setDc] = useState(() => ld("dc_"+TODAY,{}));
  const [wl, setWl] = useState(() => ld("wl_v5",{}));
  const [bt, setBt] = useState(() => ld("bt_v5",{}));
  const [urgent, setUrgent] = useState(() => ld("urg_v5",[]));
  const [buildChecks, setBuildChecks] = useState(() => ld("bc_v5",{}));
  const [propChecks, setPropChecks] = useState(() => ld("pc_v5",{}));
  const [scriptReqs, setScriptReqs] = useState(() => ld("sr_v5",[]));
  const [newU, setNewU] = useState(""); const [newUN, setNewUN] = useState("");
  const [newSR, setNewSR] = useState("");
  const [exp, setExp] = useState({});
  const [showScript, setShowScript] = useState(null);
  const [histView, setHistView] = useState("week");
  const [puCat, setPuCat] = useState("All");
  const [activeDay, setActiveDay] = useState(DOW);

  useEffect(()=>sv("dc_"+TODAY,dc),[dc]);
  useEffect(()=>sv("wl_v5",wl),[wl]);
  useEffect(()=>sv("bt_v5",bt),[bt]);
  useEffect(()=>sv("urg_v5",urgent),[urgent]);
  useEffect(()=>sv("bc_v5",buildChecks),[buildChecks]);
  useEffect(()=>sv("pc_v5",propChecks),[propChecks]);
  useEffect(()=>sv("sr_v5",scriptReqs),[scriptReqs]);

  const tog = (id) => setDc(p=>({...p,[id]:!p[id]}));
  const togWo = (id) => { const c=wl[TODAY]||[]; setWl(p=>({...p,[TODAY]:c.includes(id)?c.filter(x=>x!==id):[...c,id]})); };
  const flip = (k) => setExp(p=>({...p,[k]:!p[k]}));
  const togDay = (dayIdx, taskId) => {
    const key = `day_${getDS(dayIdx-DOW)}_${taskId}`;
    setDc(p=>({...p,[key]:!p[key]}));
  };
  const togBuild = (id) => setBuildChecks(p=>({...p,[id]:!p[id]}));
  const togProp = (id) => setPropChecks(p=>({...p,[id]:!p[id]}));

  const todayWo = wl[TODAY]||[];
  const doneCount = ALL_IDS.filter(id=>dc[id]).length;
  const pct = Math.round(doneCount/ALL_IDS.length*100);
  const btDone = BREAKTHROUGHS.filter(b=>bt[b.id]).length;
  const urgOpen = urgent.filter(i=>!i.done).length;
  const buildDone = JUNE_BUILD.filter(i=>buildChecks[i.id]).length;
  const propDone = PROP_FINDER.filter(i=>propChecks[i.id]).length;

  const woWeek = (days=7) => {
    const c={}; WORKOUTS.forEach(w=>c[w.id]=0);
    for(let i=0;i<days;i++){(wl[getDS(-i)]||[]).forEach(w=>c[w]=(c[w]||0)+1);}
    return c;
  };
  const ww = woWeek(7);
  const woScore = WORKOUTS.reduce((a,w)=>a+Math.min(ww[w.id]||0,w.wt),0);
  const woTotal = WORKOUTS.reduce((a,w)=>a+w.wt,0);

  const calcStreak = () => {
    let s=0;
    for(let i=0;i<365;i++){
      const d2=ld("dc_"+getDS(-i),{});
      if(ALL_IDS.filter(id=>d2[id]).length>=Math.floor(ALL_IDS.length*0.6)) s++;
      else break;
    }
    return s;
  };
  const streak = calcStreak();

  const histDays = (n) => Array.from({length:n},(_,i)=>{
    const ds=getDS(-(n-1-i));
    const d=ld("dc_"+ds,{});
    const wo=wl[ds]||[];
    return {ds,done:ALL_IDS.filter(id=>d[id]).length,pct:Math.round(ALL_IDS.filter(id=>d[id]).length/ALL_IDS.length*100),wo,isToday:ds===TODAY};
  });

  const getDS2 = (dayIdx) => getDS(dayIdx-DOW);

  // ── UI ───────────────────────────────────────────────────────────────────
  const Box = ({children,c=C.gold,style={}}) => (
    <div style={{background:C.card,border:`1px solid ${c}28`,borderRadius:10,padding:16,marginBottom:12,...style}}>{children}</div>
  );
  const Lbl = ({t,c=C.gold}) => (
    <div style={{fontSize:9,letterSpacing:3,color:c,textTransform:"uppercase",marginBottom:10}}>{t}</div>
  );
  const Tag = ({label,color}) => (
    <span style={{fontSize:9,fontWeight:700,color,border:`1px solid ${color}`,borderRadius:8,padding:"2px 6px",letterSpacing:1,textTransform:"uppercase",whiteSpace:"nowrap"}}>{label}</span>
  );
  const Chk = ({id,icon,label,sub,color,val,onToggle}) => (
    <div onClick={onToggle} style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:9,cursor:"pointer",userSelect:"none"}}>
      <div style={{width:18,height:18,border:`1.5px solid ${color}`,borderRadius:3,display:"flex",alignItems:"center",justifyContent:"center",background:val?color:"transparent",flexShrink:0,marginTop:2,transition:"all 0.15s"}}>
        {val&&<span style={{color:C.bg,fontSize:9,fontWeight:900}}>✓</span>}
      </div>
      <div style={{flex:1}}>
        <div style={{fontSize:13,color:val?C.muted:C.cream,textDecoration:val?"line-through":"none",lineHeight:1.4}}>
          {icon&&<span style={{marginRight:5}}>{icon}</span>}{label}
        </div>
        {sub&&<div style={{fontSize:11,color:C.muted,marginTop:1,fontStyle:"italic"}}>{sub}</div>}
      </div>
    </div>
  );
  const Ring = ({pct,size=56,color=C.gold,label,sub}) => {
    const r=size/2-5,ci=2*Math.PI*r,off=ci*(1-Math.min(pct,100)/100);
    return (
      <div style={{textAlign:"center"}}>
        <div style={{position:"relative",width:size,height:size,margin:"0 auto"}}>
          <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
            <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={C.border} strokeWidth={4}/>
            <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={4} strokeDasharray={ci} strokeDashoffset={off} strokeLinecap="round" style={{transition:"stroke-dashoffset 0.4s"}}/>
          </svg>
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,color}}>{label}</div>
        </div>
        {sub&&<div style={{fontSize:9,color:C.muted,marginTop:3}}>{sub}</div>}
      </div>
    );
  };

  // ── DASHBOARD ────────────────────────────────────────────────────────────
  function Dashboard() {
    const h7=histDays(7);
    const avg7=Math.round(h7.reduce((a,d)=>a+d.pct,0)/7);
    const todayDay = WEEK[DOW];
    return (
      <div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
          <div>
            <div style={{fontSize:11,color:C.muted}}>{fmtFull(TODAY)}</div>
            <div style={{fontSize:15,color:C.cream,marginTop:2,fontWeight:700}}>{todayDay?.emoji} {todayDay?.theme}</div>
          </div>
          <div style={{textAlign:"right",background:C.card,border:`1px solid ${C.goldD}`,borderRadius:8,padding:"5px 10px"}}>
            <div style={{fontSize:20,fontWeight:700,color:C.gold}}>{streak}</div>
            <div style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:1}}>streak</div>
          </div>
        </div>

        <Box c={C.gold} style={{padding:"14px 10px"}}>
          <Lbl t="Today at a Glance" c={C.gold}/>
          <div style={{display:"flex",justifyContent:"space-around"}}>
            <Ring pct={pct} color={C.gold} label={`${pct}%`} sub="Rituals"/>
            <Ring pct={Math.round(woScore/woTotal*100)} color={C.green} label={`${woScore}/${woTotal}`} sub="Training"/>
            <Ring pct={Math.round(buildDone/JUNE_BUILD.length*100)} color={C.orange} label={`${buildDone}/${JUNE_BUILD.length}`} sub="Build"/>
            <Ring pct={Math.round(btDone/BREAKTHROUGHS.length*100)} color={C.rose} label={`${btDone}/${BREAKTHROUGHS.length}`} sub="Breaks"/>
          </div>
        </Box>

        <Box c={C.blue}>
          <Lbl t="Last 7 Days" c={C.blue}/>
          <div style={{display:"flex",alignItems:"flex-end",gap:5,height:50,marginBottom:6}}>
            {h7.map((d,i)=>(
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
                <div style={{width:"100%",background:d.isToday?C.gold:d.pct>=70?C.green:d.pct>=40?C.goldD:d.pct>0?C.dim:C.border,borderRadius:2,height:`${Math.max(d.pct,3)}%`,minHeight:2}}/>
                <div style={{fontSize:9,color:d.isToday?C.gold:C.muted}}>{fmtDay(d.ds).slice(0,2)}</div>
              </div>
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:10}}>
            <span style={{color:C.muted}}>7-day avg</span>
            <span style={{color:C.blue,fontWeight:700}}>{avg7}%</span>
          </div>
        </Box>

        <Box c={C.orange}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
            <Lbl t="Appliances.ph — June Launch" c={C.orange}/>
            <div style={{fontSize:11,color:C.orange,fontWeight:700}}>{buildDone}/{JUNE_BUILD.length} done</div>
          </div>
          <div style={{height:5,background:C.border,borderRadius:3,overflow:"hidden",marginBottom:8}}>
            <div style={{width:`${Math.round(buildDone/JUNE_BUILD.length*100)}%`,height:"100%",background:C.orange,borderRadius:3}}/>
          </div>
          <div style={{fontSize:11,color:C.muted}}>Set in stone. Launch by June 2026.</div>
        </Box>

        <Box c={C.rose}>
          <Lbl t="Breakthrough Tracker" c={C.rose}/>
          {BREAKTHROUGHS.map(b=>(
            <div key={b.id} onClick={()=>setBt(p=>({...p,[b.id]:!p[b.id]}))} style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8,cursor:"pointer"}}>
              <div style={{width:20,height:20,border:`1.5px solid ${b.color}`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",background:bt[b.id]?b.color:"transparent",flexShrink:0,transition:"all 0.2s"}}>
                {bt[b.id]&&<span style={{color:C.bg,fontSize:10}}>✓</span>}
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,color:bt[b.id]?C.muted:C.cream,textDecoration:bt[b.id]?"line-through":"none"}}>{b.emoji} {b.label}</div>
                {!bt[b.id]&&<div style={{fontSize:11,color:C.muted,marginTop:1,fontStyle:"italic"}}>{b.detail}</div>}
              </div>
            </div>
          ))}
        </Box>

        <Box c={C.green}>
          <Lbl t="This Week's Training" c={C.green}/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
            {WORKOUTS.map(w=>{
              const d=Math.min(ww[w.id]||0,w.wt),full=d>=w.wt;
              return (
                <div key={w.id} style={{background:full?`${w.color}20`:C.card2,border:`1px solid ${full?w.color:C.border}`,borderRadius:7,padding:"8px",textAlign:"center"}}>
                  <div style={{fontSize:18}}>{w.icon}</div>
                  <div style={{fontSize:10,color:full?w.color:C.muted,marginTop:2}}>{w.label}</div>
                  <div style={{fontSize:11,fontWeight:700,color:full?w.color:C.muted}}>{d}/{w.wt}</div>
                </div>
              );
            })}
          </div>
        </Box>

        <Box c={C.goldD}>
          <Lbl t="Freedom Targets" c={C.gold}/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
            {[{l:"Freedom Number",v:"₱96M",s:"Dec 2028",c:C.gold},{l:"Monthly Passive",v:"₱480k",s:"Mara + Juan",c:C.green},{l:"GuestKits 2028",v:"1,000",s:"hotels",c:C.blue},{l:"ProsperU Goal",v:"1M",s:"Filipinos",c:C.orange}].map(f=>(
              <div key={f.l} style={{background:C.card2,borderRadius:8,padding:"10px",textAlign:"center"}}>
                <div style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:1,marginBottom:2}}>{f.l}</div>
                <div style={{fontSize:18,fontWeight:700,color:f.c}}>{f.v}</div>
                <div style={{fontSize:9,color:C.muted}}>{f.s}</div>
              </div>
            ))}
          </div>
        </Box>
      </div>
    );
  }

  // ── TODAY ────────────────────────────────────────────────────────────────
  function Today() {
    const todayDay = WEEK[DOW];
    return (
      <div>
        <Box c={C.gold} style={{padding:"12px 14px",marginBottom:12}}>
          <div style={{fontSize:14,fontWeight:700,color:C.gold}}>{todayDay?.emoji} {todayDay?.label} — {todayDay?.theme}</div>
          <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap"}}>
            {todayDay?.fixed?.map((f,i)=>(
              <div key={i} style={{background:C.card2,border:`1px solid ${C.goldD}`,borderRadius:6,padding:"4px 8px",fontSize:11}}>
                <span style={{color:C.gold}}>{f.t}</span> <span style={{color:C.muted}}>{f.label}</span>
              </div>
            ))}
          </div>
        </Box>

        <Box c={C.green}>
          <Lbl t="Log Today's Training" c={C.green}/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
            {WORKOUTS.map(w=>{
              const on=todayWo.includes(w.id);
              return (
                <div key={w.id} onClick={()=>togWo(w.id)} style={{background:on?`${w.color}25`:C.card2,border:`1px solid ${on?w.color:C.border}`,borderRadius:8,padding:"10px 6px",cursor:"pointer",textAlign:"center",transition:"all 0.2s"}}>
                  <div style={{fontSize:22}}>{w.icon}</div>
                  <div style={{fontSize:11,color:on?w.color:C.muted,marginTop:3,fontWeight:on?700:400}}>{w.label}</div>
                  {on&&<div style={{fontSize:9,color:w.color,marginTop:2}}>✓ Done</div>}
                </div>
              );
            })}
          </div>
        </Box>

        <Box c={C.gold}>
          <Lbl t="Daily Rituals" c={C.gold}/>
          {RITUALS.map(r=><Chk key={r.id} id={r.id} icon={r.icon} label={r.label} color={r.color} val={!!dc[r.id]} onToggle={()=>tog(r.id)}/>)}
          <div style={{borderTop:`1px solid ${C.border}`,paddingTop:8,marginTop:8,display:"flex",gap:8,flexWrap:"wrap"}}>
            {[{id:"morning",label:"📖 Morning Script"},{id:"faith",label:"✨ Faith Statement"},{id:"persist",label:"🔥 Return Statement"}].map(s=>(
              <button key={s.id} onClick={()=>setShowScript(showScript===s.id?null:s.id)} style={{background:C.card2,border:`1px solid ${C.goldD}`,borderRadius:6,padding:"6px 10px",fontSize:11,color:C.gold,cursor:"pointer",fontFamily:"Georgia,serif"}}>{s.label}</button>
            ))}
          </div>
          {showScript&&<pre style={{fontSize:13,color:C.cream,lineHeight:1.9,whiteSpace:"pre-wrap",margin:"10px 0 0",fontFamily:"Georgia,serif",fontStyle:"italic",borderTop:`1px solid ${C.border}`,paddingTop:10}}>{SCRIPTS[showScript]}</pre>}
        </Box>

        <Box c={C.blue}>
          <Lbl t="Business Non-Negotiables" c={C.blue}/>
          {BIZ.map(b=><Chk key={b.id} id={b.id} icon={b.icon} label={b.label} sub={b.sub} color={b.color} val={!!dc[b.id]} onToggle={()=>tog(b.id)}/>)}
        </Box>

        {todayDay?.tasks && (
          <Box c={CAT_COLOR[todayDay.tasks[0]?.cat]||C.gold}>
            <Lbl t={`${todayDay.label} Specific Tasks`} c={CAT_COLOR[todayDay.tasks[0]?.cat]||C.gold}/>
            {todayDay.tasks.map(task=>{
              const key=`day_${TODAY}_${task.id}`;
              return <Chk key={task.id} id={key} label={task.label} color={CAT_COLOR[task.cat]||C.gold} val={!!dc[key]} onToggle={()=>tog(key)}/>;
            })}
          </Box>
        )}

        <Box c={C.muted} style={{textAlign:"center"}}>
          <div style={{fontSize:28,fontWeight:700,color:pct>=80?C.green:pct>=50?C.gold:C.red}}>{pct}%</div>
          <div style={{height:5,background:C.border,borderRadius:3,overflow:"hidden",margin:"8px 0"}}>
            <div style={{width:`${pct}%`,height:"100%",background:`linear-gradient(90deg,${C.goldD},${C.gold})`,borderRadius:3,transition:"width 0.4s"}}/>
          </div>
          <div style={{fontSize:11,color:C.muted}}>{doneCount} of {ALL_IDS.length} core non-negotiables done</div>
        </Box>
      </div>
    );
  }

  // ── WEEK VIEW ────────────────────────────────────────────────────────────
  function WeekView() {
    const days = [0,1,2,3,4,5,6]; // Sun=0 to Sat=6
    const dayOrder = [1,2,3,4,5,6,0]; // Mon first
    return (
      <div>
        <Box c={C.gold} style={{padding:"10px 12px"}}>
          <Lbl t="Weekly Schedule — Fixed Anchors" c={C.gold}/>
          {[
            {day:"Sunday",time:"11:30AM",label:"🙏 The Feast + Family Day",color:C.rose},
            {day:"Wednesday",time:"6:00AM",label:"🤝 BNI Meeting",color:C.gold},
            {day:"Wednesday",time:"5:30PM",label:"⚡ SpeedSesh",color:C.red},
            {day:"Saturday",time:"5:00AM",label:"🚴 Long Ride / LSD Run",color:C.green},
            {day:"Sunday",time:"5:00AM",label:"🚴 Long Ride / LSD Run",color:C.green},
          ].map((a,i)=>(
            <div key={i} style={{display:"flex",gap:10,marginBottom:7,paddingBottom:7,borderBottom:`1px solid ${a.color}22`}}>
              <div style={{minWidth:70,fontSize:11,color:a.color,fontWeight:700}}>{a.day}</div>
              <div style={{minWidth:46,fontSize:11,color:C.muted}}>{a.time}</div>
              <div style={{fontSize:13,color:C.cream}}>{a.label}</div>
            </div>
          ))}
        </Box>

        <Lbl t="Tap a Day to See Its Full Schedule" c={C.gold}/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:7,marginBottom:12}}>
          {dayOrder.map(di=>{
            const d=WEEK[di];
            const isToday=di===DOW;
            const ds=getDS(di-DOW);
            const dayDc=ld("dc_"+ds,{});
            const dayTasks=d?.tasks||[];
            const done=dayTasks.filter(t=>dayDc[`day_${ds}_${t.id}`]).length;
            return (
              <div key={di} onClick={()=>setActiveDay(di)} style={{background:activeDay===di?`${d?.color||C.gold}20`:C.card,border:`1px solid ${activeDay===di?(d?.color||C.gold):isToday?`${C.gold}66`:C.border}`,borderRadius:8,padding:"10px 8px",cursor:"pointer",textAlign:"center",transition:"all 0.2s"}}>
                <div style={{fontSize:18}}>{d?.emoji}</div>
                <div style={{fontSize:10,fontWeight:700,color:isToday?C.gold:C.cream,marginTop:3}}>{d?.label.slice(0,3)}</div>
                {isToday&&<div style={{fontSize:9,color:C.gold,marginTop:2}}>Today</div>}
                {done>0&&<div style={{fontSize:9,color:C.green,marginTop:2}}>{done}/{dayTasks.length}</div>}
              </div>
            );
          })}
          <div onClick={()=>setActiveDay(0)} style={{background:activeDay===0?`${WEEK[0]?.color||C.gold}20`:C.card,border:`1px solid ${activeDay===0?(WEEK[0]?.color||C.gold):DOW===0?`${C.gold}66`:C.border}`,borderRadius:8,padding:"10px 8px",cursor:"pointer",textAlign:"center"}}>
            <div style={{fontSize:18}}>{WEEK[0]?.emoji}</div>
            <div style={{fontSize:10,fontWeight:700,color:DOW===0?C.gold:C.cream,marginTop:3}}>Sun</div>
          </div>
        </div>

        {activeDay !== null && WEEK[activeDay] && (
          <Box c={WEEK[activeDay].color||C.gold}>
            <div style={{fontSize:15,fontWeight:700,color:WEEK[activeDay].color,marginBottom:12}}>
              {WEEK[activeDay].emoji} {WEEK[activeDay].label} — {WEEK[activeDay].theme}
            </div>
            <Lbl t="Time Blocks" c={WEEK[activeDay].color}/>
            {WEEK[activeDay].blocks?.map((b,i)=>(
              <div key={i} style={{display:"flex",gap:10,marginBottom:8,paddingBottom:8,borderBottom:`1px solid ${WEEK[activeDay].color}22`}}>
                <div style={{minWidth:70,fontSize:10,color:CAT_COLOR[b.cat]||C.gold,fontWeight:700}}>{b.time}</div>
                <div>
                  <div style={{fontSize:13,color:C.cream}}>{b.label}</div>
                  <Tag label={b.cat} color={CAT_COLOR[b.cat]||C.gold}/>
                </div>
              </div>
            ))}
            {WEEK[activeDay].tasks?.length > 0 && (
              <>
                <Lbl t="Tasks" c={WEEK[activeDay].color}/>
                {WEEK[activeDay].tasks.map(task=>{
                  const ds=getDS(activeDay-DOW);
                  const key=`day_${ds}_${task.id}`;
                  const val=!!dc[key];
                  return <Chk key={task.id} id={key} label={task.label} color={CAT_COLOR[task.cat]||WEEK[activeDay].color} val={val} onToggle={()=>tog(key)}/>;
                })}
              </>
            )}
          </Box>
        )}
      </div>
    );
  }

  // ── BUILD TAB ────────────────────────────────────────────────────────────
  function Build() {
    const appPct = Math.round(buildDone/JUNE_BUILD.length*100);
    const ppPct = Math.round(propDone/PROP_FINDER.length*100);
    return (
      <div>
        <Box c={C.orange}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <div>
              <div style={{fontSize:9,letterSpacing:3,color:C.orange,textTransform:"uppercase",marginBottom:4}}>Appliances.ph — June 2026</div>
              <div style={{fontSize:16,fontWeight:700,color:C.cream}}>🔌 Launch Set in Stone</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontSize:24,fontWeight:700,color:C.orange}}>{appPct}%</div>
              <div style={{fontSize:9,color:C.muted}}>complete</div>
            </div>
          </div>
          <div style={{height:6,background:C.border,borderRadius:3,overflow:"hidden",marginBottom:14}}>
            <div style={{width:`${appPct}%`,height:"100%",background:C.orange,borderRadius:3,transition:"width 0.4s"}}/>
          </div>
          {JUNE_BUILD.map(item=>(
            <Chk key={item.id} id={item.id} label={item.label} sub={item.sub} color={item.color} val={!!buildChecks[item.id]} onToggle={()=>togBuild(item.id)}/>
          ))}
        </Box>

        <Box c={C.teal}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <div>
              <div style={{fontSize:9,letterSpacing:3,color:C.teal,textTransform:"uppercase",marginBottom:4}}>TREE Project</div>
              <div style={{fontSize:16,fontWeight:700,color:C.cream}}>🔍 Property Finder</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontSize:24,fontWeight:700,color:C.teal}}>{ppPct}%</div>
              <div style={{fontSize:9,color:C.muted}}>setup done</div>
            </div>
          </div>
          <div style={{height:6,background:C.border,borderRadius:3,overflow:"hidden",marginBottom:14}}>
            <div style={{width:`${ppPct}%`,height:"100%",background:C.teal,borderRadius:3}}/>
          </div>
          {PROP_FINDER.map(item=>(
            <Chk key={item.id} id={item.id} label={item.label} sub={item.sub} color={item.color} val={!!propChecks[item.id]} onToggle={()=>togProp(item.id)}/>
          ))}
          <div style={{background:`${C.teal}15`,border:`1px solid ${C.teal}44`,borderRadius:6,padding:"10px 12px",marginTop:8}}>
            <div style={{fontSize:11,color:C.teal,fontWeight:700,marginBottom:4}}>How it works</div>
            <div style={{fontSize:12,color:C.muted,lineHeight:1.6}}>Manus scrapes FB Marketplace daily → filters by your BRRRR criteria (price range, location, TCT preferred) → sends you a shortlist each morning → you review and message sellers. No more manual searching.</div>
          </div>
        </Box>

        <Box c={C.purple}>
          <Lbl t="Future: OCR Expense Tracker" c={C.purple}/>
          <div style={{fontSize:13,color:C.muted,lineHeight:1.6,marginBottom:10}}>
            Phase 1 (future build): Photo a receipt → OCR reads it → auto-assigns to:<br/>
            <span style={{color:C.cream}}>Mara personal / Juan personal / NJE / TREE / GuestKits / Appliances.ph / CC</span><br/><br/>
            Phase 2: Dashboard shows spend by company, by person, by category. Ready for audit every Friday.
          </div>
          <Chk id="ocr1" label="OCR expense concept scoped with dev VA" color={C.purple} val={!!buildChecks["ocr1"]} onToggle={()=>togBuild("ocr1")}/>
          <Chk id="ocr2" label="CC expense tagging rules defined (Mara/Juan/Company)" color={C.purple} val={!!buildChecks["ocr2"]} onToggle={()=>togBuild("ocr2")}/>
          <Chk id="ocr3" label="Friday audit template created in Google Sheets" color={C.purple} val={!!buildChecks["ocr3"]} onToggle={()=>togBuild("ocr3")}/>
        </Box>

        <Box c={C.rose}>
          <Lbl t="Family Admin — Loan & Corp Requirements" c={C.rose}/>
          {[
            {id:"fa1",label:"Crestmont Corp transfer docs — complete all reqs",sub:"Needed before June renovation starts",color:C.red},
            {id:"fa2",label:"Eastland Heights — new loan reqs submitted",sub:"Docs list confirmed with bank",color:C.rose},
            {id:"fa3",label:"SMDC — loan reqs docs/status checked",sub:"Follow up this week",color:C.rose},
            {id:"fa4",label:"Crestmont renovation contractor — 3 quotes secured",sub:"Budget: ₱1.5M max",color:C.orange},
          ].map(item=>(
            <Chk key={item.id} id={item.id} label={item.label} sub={item.sub} color={item.color} val={!!buildChecks[item.id]} onToggle={()=>togBuild(item.id)}/>
          ))}
        </Box>
      </div>
    );
  }

  // ── PROSPERU ─────────────────────────────────────────────────────────────
  function Content() {
    const typeColor = {Shortcast:C.orange,"Full Episode":C.blue,Reel:C.rose};
    const filtered = puCat==="All"?PU_TOPICS:PU_TOPICS.filter(t=>t.cat===puCat);
    return (
      <div>
        <Box c={C.orange}>
          <Lbl t="Weekly Shoot System" c={C.orange}/>
          {[
            {day:"Mon–Tue",task:"Claude writes script → you review & approve",color:C.blue},
            {day:"Wednesday",task:"BNI AM → review approved script",color:C.gold},
            {day:"Tuesday",task:"🎬 Batch Shoot — 2–3 personal brand + 1 ProsperU + 2 STS clips",color:C.orange},
            {day:"Friday",task:"Raw footage → VA edits → schedules → uploads",color:C.teal},
          ].map((r,i)=>(
            <div key={i} style={{display:"flex",gap:10,marginBottom:8,paddingBottom:8,borderBottom:i<3?`1px solid ${C.orange}22`:"none"}}>
              <div style={{minWidth:64,fontSize:11,color:r.color,fontWeight:700}}>{r.day}</div>
              <div style={{fontSize:13,color:C.muted,lineHeight:1.4}}>{r.task}</div>
            </div>
          ))}
          <div style={{fontSize:12,color:C.muted,marginTop:4,borderTop:`1px solid ${C.border}`,paddingTop:8}}>
            <span style={{color:C.orange,fontWeight:700}}>ProsperU</span> = teaches the tool. <span style={{color:C.rose,fontWeight:700}}>Personal Brand</span> = shows the person.<br/>
            <span style={{color:C.gold}}>Same shoot day. Two angles. One woman.</span>
          </div>
        </Box>

        <Box c={C.blue}>
          <Lbl t="Request a Script from Claude" c={C.blue}/>
          <input value={newSR} onChange={e=>setNewSR(e.target.value)} placeholder="Topic or episode idea..." style={{width:"100%",background:C.card2,border:`1px solid ${C.blue}55`,borderRadius:6,padding:"10px 12px",color:C.cream,fontSize:13,fontFamily:"Georgia,serif",boxSizing:"border-box",marginBottom:8,outline:"none"}}/>
          <button onClick={()=>{if(!newSR.trim())return;setScriptReqs(p=>[{id:Date.now(),topic:newSR.trim(),done:false,date:TODAY},...p]);setNewSR("");}} style={{background:C.blue,color:C.bg,border:"none",borderRadius:6,padding:"10px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"Georgia,serif",width:"100%"}}>
            📝 Request This Script
          </button>
          {scriptReqs.length>0&&(
            <div style={{marginTop:10}}>
              {scriptReqs.map(r=>(
                <div key={r.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6,paddingBottom:6,borderBottom:`1px solid ${C.border}`}}>
                  <div style={{fontSize:12,color:r.done?C.muted:C.cream,textDecoration:r.done?"line-through":"none",flex:1}}>📝 {r.topic}</div>
                  <div style={{display:"flex",gap:6}}>
                    <button onClick={()=>setScriptReqs(p=>p.map(i=>i.id===r.id?{...i,done:!i.done}:i))} style={{background:`${C.green}22`,border:`1px solid ${C.green}`,color:C.green,borderRadius:4,padding:"3px 7px",fontSize:10,cursor:"pointer"}}>{r.done?"↩":"✓"}</button>
                    <button onClick={()=>setScriptReqs(p=>p.filter(i=>i.id!==r.id))} style={{background:"transparent",border:"none",color:C.muted,cursor:"pointer",fontSize:11}}>✕</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Box>

        <div style={{display:"flex",gap:7,marginBottom:10,flexWrap:"wrap"}}>
          {["All","ProsperU","Personal"].map(c=>(
            <button key={c} onClick={()=>setPuCat(c)} style={{background:puCat===c?C.orange:C.card,color:puCat===c?C.bg:C.muted,border:`1px solid ${puCat===c?C.orange:C.border}`,borderRadius:16,padding:"5px 12px",fontSize:11,cursor:"pointer",fontFamily:"Georgia,serif"}}>{c}</button>
          ))}
        </div>
        {filtered.map(t=>(
          <div key={t.id} onClick={()=>flip(t.id)} style={{background:C.card,border:`1px solid ${C.orange}20`,borderLeft:`3px solid ${(typeColor[t.type]||C.gold)}55`,borderRadius:8,padding:"11px 13px",marginBottom:8,cursor:"pointer"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8,flexWrap:"wrap",marginBottom:4}}>
              <div style={{fontSize:13,fontWeight:700,color:C.cream,flex:1}}>{t.title}</div>
              <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                <Tag label={t.type} color={typeColor[t.type]||C.gold}/>
                <Tag label={t.dur} color={C.muted}/>
              </div>
            </div>
            {exp[t.id]&&<div style={{fontSize:12,color:C.gold,fontStyle:"italic",lineHeight:1.5,marginTop:6,borderTop:`1px solid ${C.border}`,paddingTop:6}}>Hook: "{t.hook}"</div>}
          </div>
        ))}
      </div>
    );
  }

  // ── DREAMS ───────────────────────────────────────────────────────────────
  function Dreams() {
    return (
      <div>
        <Box c={C.gold} style={{textAlign:"center",padding:"12px 14px"}}>
          <div style={{fontSize:12,color:C.muted,fontStyle:"italic",lineHeight:1.7}}>"Your dreams were placed in your heart for a reason.<br/>They are not wishes. They are God's assignments."</div>
        </Box>
        {TIMELINE.map(era=>(
          <div key={era.id} style={{marginBottom:18}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
              <div style={{width:44,height:44,borderRadius:"50%",background:`${era.color}20`,border:`2px solid ${era.color}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <span style={{fontSize:10,fontWeight:700,color:era.color,textAlign:"center"}}>{era.year}</span>
              </div>
              <div>
                <div style={{fontSize:15,fontWeight:700,color:era.color}}>{era.label}</div>
                {era.urgent&&<div style={{fontSize:10,color:C.red,letterSpacing:1,textTransform:"uppercase"}}>⚡ Active Right Now</div>}
              </div>
            </div>
            <div style={{marginLeft:22,borderLeft:`1px dashed ${era.color}44`,paddingLeft:20}}>
              {era.items.map((item,ii)=>(
                <div key={ii} onClick={()=>flip(`${era.id}-${ii}`)} style={{background:C.card,border:`1px solid ${era.color}20`,borderLeft:`3px solid ${era.color}55`,borderRadius:8,padding:"11px 13px",marginBottom:8,cursor:"pointer"}}>
                  <div style={{display:"flex",alignItems:"flex-start",gap:9}}>
                    <span style={{fontSize:18,flexShrink:0}}>{item.icon}</span>
                    <div style={{flex:1}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:6,flexWrap:"wrap"}}>
                        <div style={{fontSize:13,fontWeight:700,color:C.cream}}>{item.t}</div>
                        <Tag label={item.tag} color={item.tc}/>
                      </div>
                      {exp[`${era.id}-${ii}`]&&<div style={{fontSize:12,color:C.muted,marginTop:6,lineHeight:1.6}}>{item.d}</div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        <Box c={C.rose} style={{textAlign:"center"}}>
          <div style={{fontSize:13,fontStyle:"italic",color:C.cream,lineHeight:1.8}}>"Buildings per continent. 18,000 doors.<br/>1 million Filipinos taught. Mama at peace."</div>
          <div style={{fontSize:10,color:C.muted,marginTop:8}}>This is the same road you are already on.</div>
        </Box>
      </div>
    );
  }

  // ── URGENT ───────────────────────────────────────────────────────────────
  function Urgent() {
    const addU=()=>{
      if(!newU.trim())return;
      setUrgent(p=>[{id:Date.now(),title:newU.trim(),note:newUN.trim(),done:false,date:TODAY},...p]);
      setNewU(""); setNewUN("");
    };
    return (
      <div>
        <Box c={C.red}>
          <Lbl t="Add Urgent Matter" c={C.red}/>
          <input value={newU} onChange={e=>setNewU(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addU()} placeholder="What just came up?" style={{width:"100%",background:C.card2,border:`1px solid ${C.red}55`,borderRadius:6,padding:"10px 12px",color:C.cream,fontSize:13,fontFamily:"Georgia,serif",boxSizing:"border-box",marginBottom:8,outline:"none"}}/>
          <input value={newUN} onChange={e=>setNewUN(e.target.value)} placeholder="Note or context (optional)" style={{width:"100%",background:C.card2,border:`1px solid ${C.border}`,borderRadius:6,padding:"10px 12px",color:C.cream,fontSize:12,fontFamily:"Georgia,serif",boxSizing:"border-box",marginBottom:10,outline:"none"}}/>
          <button onClick={addU} style={{background:C.red,color:C.bg,border:"none",borderRadius:6,padding:"10px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"Georgia,serif",width:"100%"}}>+ Add Urgent</button>
        </Box>
        {urgent.filter(i=>!i.done).length>0&&(
          <Box c={C.red}>
            <Lbl t={`Open — ${urgent.filter(i=>!i.done).length}`} c={C.red}/>
            {urgent.filter(i=>!i.done).map(item=>(
              <div key={item.id} style={{background:C.card2,borderRadius:8,padding:"12px",marginBottom:8,borderLeft:`3px solid ${C.red}`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8}}>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:700,color:C.cream}}>{item.title}</div>
                    {item.note&&<div style={{fontSize:11,color:C.muted,marginTop:3}}>{item.note}</div>}
                    <div style={{fontSize:10,color:C.muted,marginTop:4}}>Added {fmtDate(item.date)}</div>
                  </div>
                  <div style={{display:"flex",gap:6,flexShrink:0}}>
                    <button onClick={()=>setUrgent(p=>p.map(i=>i.id===item.id?{...i,done:true}:i))} style={{background:`${C.green}22`,border:`1px solid ${C.green}`,color:C.green,borderRadius:5,padding:"4px 8px",fontSize:11,cursor:"pointer"}}>Done</button>
                    <button onClick={()=>setUrgent(p=>p.filter(i=>i.id!==item.id))} style={{background:`${C.red}22`,border:`1px solid ${C.red}55`,color:C.red,borderRadius:5,padding:"4px 8px",fontSize:11,cursor:"pointer"}}>✕</button>
                  </div>
                </div>
              </div>
            ))}
          </Box>
        )}
        {urgent.filter(i=>i.done).length>0&&(
          <Box c={C.muted}>
            <Lbl t="Resolved" c={C.muted}/>
            {urgent.filter(i=>i.done).map(item=>(
              <div key={item.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6,paddingBottom:6,borderBottom:`1px solid ${C.border}`}}>
                <div style={{fontSize:12,color:C.muted,textDecoration:"line-through",flex:1}}>✓ {item.title}</div>
                <button onClick={()=>setUrgent(p=>p.filter(i=>i.id!==item.id))} style={{background:"transparent",border:"none",color:C.muted,cursor:"pointer",fontSize:11}}>✕</button>
              </div>
            ))}
          </Box>
        )}
        {urgent.length===0&&<div style={{textAlign:"center",padding:"40px 0",color:C.muted,fontStyle:"italic",fontSize:13}}>No urgent items. Breathe. Keep building. 🌿</div>}
      </div>
    );
  }

  const CONTENT_MAP = {dashboard:<Dashboard/>,today:<Today/>,week:<WeekView/>,build:<Build/>,content:<Content/>,dreams:<Dreams/>,urgent:<Urgent/>};

  return (
    <div style={{background:C.bg,color:C.cream,minHeight:"100vh",fontFamily:"Georgia,serif",maxWidth:480,margin:"0 auto"}}>
      <div style={{background:"linear-gradient(170deg,#141008ee,#07060488)",borderBottom:`1px solid ${C.border}`,padding:"14px 16px 12px",position:"sticky",top:0,zIndex:10,backdropFilter:"blur(12px)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontSize:9,letterSpacing:3,color:C.goldD,textTransform:"uppercase"}}>Mara's Life Playbook</div>
            <div style={{fontSize:16,fontWeight:700,color:C.cream}}>Built to Win. <span style={{color:C.gold,fontStyle:"italic"}}>For Life.</span></div>
          </div>
          <div style={{textAlign:"right",background:C.card,border:`1px solid ${C.goldD}`,borderRadius:8,padding:"5px 10px"}}>
            <div style={{fontSize:18,fontWeight:700,color:C.gold}}>{pct}%</div>
            <div style={{fontSize:9,color:C.muted,textTransform:"uppercase",letterSpacing:1}}>today</div>
          </div>
        </div>
      </div>
      <div style={{padding:"14px 14px 100px"}}>
        {CONTENT_MAP[tab]}
      </div>
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,background:C.bg2,borderTop:`1px solid ${C.border}`,display:"flex",zIndex:20,paddingBottom:"env(safe-area-inset-bottom)"}}>
        {TABS.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,padding:"8px 2px 10px",background:"transparent",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:2,position:"relative"}}>
            <span style={{fontSize:15}}>{t.icon}</span>
            <span style={{fontSize:8,color:tab===t.id?C.gold:C.muted,fontFamily:"Georgia,serif"}}>{t.label}</span>
            {t.id==="urgent"&&urgOpen>0&&<span style={{position:"absolute",top:4,right:"calc(50% - 14px)",fontSize:9,background:C.red,color:"#fff",borderRadius:8,padding:"1px 5px",fontWeight:700,lineHeight:1.4}}>{urgOpen}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
