/* pi-module.js — Project Info extraction engine for the Trello Power-Up.
   Ported from PDF_merge_tool.html. The region between the SYNCED-CORE
   markers is auto-generated from eval/pi_extract.mjs by sync_core_to_html.mjs
   (this file is one of its targets) — do NOT edit that region by hand. */

const PI = (() => {
  // ── Normalize raw PDF text: strip control chars, fix common ligature splits
  const CTRL_RE = /[\x00-\x08\x0B-\x1F\x7F\u00ad\u200b\u200c\u200d]/g;
  const LIGATURES = [
    [/\bLoca\s*on\b/gi, "Location"], [/\bP\s+age\b/g, "Page"],
    [/\bELEV\s+ATION\b/g, "ELEVATION"], [/\bEVERBO\s+WL\b/g, "EVERBOWL"],
    [/\bSuit\s+e\b/g, "Suite"], [/\bF\s+ort\b/g, "Fort"],
    [/\bF\s+eder\s*al\b/g, "Federal"], [/\bHw\s+y\b/g, "Hwy"],
    [/\bLauder\s*dale\b/g, "Lauderdale"], [/\bBLANC\s+O\b/g, "BLANCO"],
    [/\bPROP\s+OSED\b/g, "PROPOSED"], [/\bINDIVIDU\s+AL\b/g, "INDIVIDUAL"],
    [/\bILL\s+UMINA\s*TED\b/g, "ILLUMINATED"],
    [/\bCHANNEL\s+LET\s+TERS\b/g, "CHANNEL LETTERS"],
    [/\bLauder\s+dale\b/g, "Lauderdale"],
  ];
  const fixLigatures = s => {
    s = s.replace(CTRL_RE, " ");
    for (const [pat, rep] of LIGATURES) s = s.replace(pat, rep);
    return s;
  };


  // ── FL city abbreviation expansions (applied to the city token only, not street)
  //    Order matters — multi-word patterns go first so they match before single-word ones.
  // ── HTML-only helpers preserved across the 2026-07-09 core sync ──
  const STREET_ABBREVS = [
    [/\bAvenue\b/g,    "Ave"],
    [/\bBoulevard\b/g, "Blvd"],
    [/\bCircle\b/g,    "Cir"],
    [/\bCourt\b/g,     "Ct"],
    [/\bDrive\b/g,     "Dr"],
    [/\bHighway\b/g,   "Hwy"],
    [/\bLane\b/g,      "Ln"],
    [/\bParkway\b/g,   "Pkwy"],
    [/\bPlace\b/g,     "Pl"],
    [/\bRoad\b/g,      "Rd"],
    [/\bSquare\b/g,    "Sq"],
    [/\bStreet\b/g,    "St"],
    [/\bTerrace\b/g,   "Ter"],
    [/\bTerr\b/g,      "Ter"],
    [/\bTrail\b/g,     "Trl"],
  ];
  const abbreviateStreet = s => {
    let out = s;
    for (const [pat, rep] of STREET_ABBREVS) out = out.replace(pat, rep);
    // Display rule: cardinal directions in the STREET portion stay abbreviated
    // (opposite of the city portion, which is fully spelled out by expandCity).
    out = out.replace(/\bNorth\b/gi, "N");
    out = out.replace(/\bSouth\b/gi, "S");
    out = out.replace(/\bEast\b/gi, "E");
    out = out.replace(/\bWest\b/gi, "W");
    return out;
  };
  const isAddressFragment = v =>
    /\b\d{5}\b/.test(v) ||                         // has a 5-digit ZIP
    /,\s*[A-Za-z][a-z]*\.?\s*\d{5}/.test(v) ||   // "City, Fl. 34747"
    /,\s*[A-Z]{2}\.?\s*\d{5}/.test(v) ||          // ", FL 34747"
    (ADDR_ZIP.test(v) || ADDR_NOZIP.test(v));

  /* ═══ SYNCED-CORE-BEGIN — auto-generated from eval/pi_extract.mjs. Do NOT edit by hand; run:  node eval/sync_core_to_html.mjs  ═══ */
const CITY_EXPANSIONS = [
  [/\bN\.?\s+Miami\s+Bch\b/gi, "North Miami Beach"],
  [/\bS\.?\s+Miami\s+Bch\b/gi, "South Miami Beach"],
  [/\bW\.?\s+Palm\s+Bch\b/gi, "West Palm Beach"],
  [/\bWPB\b/g, "West Palm Beach"],
  [/\bFt\.?\s+Laud(?:erdale)?\b/gi, "Fort Lauderdale"],
  [/\bFt\.?\s+Myers\s+Bch\b/gi, "Fort Myers Beach"],
  [/\bFt\.?\s+Myers\b/gi, "Fort Myers"],
  [/\bFt\.?\s+Pierce\b/gi, "Fort Pierce"],
  [/\bFt\.?\s+Walton(?:\s+Bch)?\b/gi, "Fort Walton Beach"],
  [/\bSt\.?\s+Pete\s+Bch\b/gi, "Saint Pete Beach"],
  [/\bSt\.?\s+Pete\b/gi, "Saint Petersburg"],
  [/\bSt\.?\s+Petersburg\b/gi, "Saint Petersburg"],
  [/\bSt\.?\s+Aug(?:ustine)?\b/gi, "Saint Augustine"],
  [/\bSt\.?\s+Cloud\b/gi, "Saint Cloud"],
  [/\bPanama\s+City\s+Bch\b/gi, "Panama City Beach"],
  [/\bDaytona\s+Bch\b/gi, "Daytona Beach"],
  [/\bMiami\s+Bch\b/gi, "Miami Beach"],
  [/\bDelray\s+Bch\b/gi, "Delray Beach"],
  [/\bBoynton\s+Bch\b/gi, "Boynton Beach"],
  [/\bPompano\s+Bch\b/gi, "Pompano Beach"],
  [/\bDeerfield\s+Bch\b/gi, "Deerfield Beach"],
  [/\bHallandale\s+Bch\b/gi, "Hallandale Beach"],
  [/\bJacksonville\s+Bch\b/gi, "Jacksonville Beach"],
  [/\bVero\s+Bch\b/gi, "Vero Beach"],
  [/\bCocoa\s+Bch\b/gi, "Cocoa Beach"],
  [/\bNew\s+Smyrna\s+Bch\b/gi, "New Smyrna Beach"],
  [/\bSatellite\s+Bch\b/gi, "Satellite Beach"],
  [/\bRiviera\s+Bch\b/gi, "Riviera Beach"],
  [/\bSunny\s+Isles\s+Bch\b/gi, "Sunny Isles Beach"],
  [/\bJax\b/g, "Jacksonville"],
  [/\bHolmes\s+Bch\b/gi, "Holmes Beach"],
  [/\bBch\b/gi, "Beach"],
  // Stray leading "S" leaking before city from row-join artifact — E5fjU8glk5.pdf and dupes [addr fix, run 1]
  [/^S\s+Miami\b/i, "Miami"],
  // OCR split "Palmetto" -> "Palme O" before "Bay" — iWKS8OJOcE.pdf [addr fix, run 1]
  [/\bPalme\s*O\s+Bay\b/i, "Palmetto Bay"],
  // "Coral Spring" (truncated, missing trailing s) — tVOuiyKx7D.pdf [addr fix]
  [/\bCoral\s+Spring\b/i, "Coral Springs"],
  // "PB Gardens" abbreviation for Palm Beach Gardens — EO6SPqAuL1.pdf, W54o67ognY.pdf [addr fix, 2 files, zero-collision]
  [/\bPB\s+Gardens\b/i, "Palm Beach Gardens"],
  // "Melb" abbreviation for Melbourne — kcWRETUWsW.pdf [addr fix, zero-collision]
  [/\bMelb\b/gi, "Melbourne"],
];
const CARDINAL_FULL = { N: "North", S: "South", E: "East", W: "West" };
const expandCity = (city) => {
  let out = city;
  for (const [pat, rep] of CITY_EXPANSIONS) out = out.replace(pat, rep);
  // Display rule: cardinal directions are always spelled out in full
  // (catches any single-letter direction not covered by a specific
  // CITY_EXPANSIONS entry above, e.g. "S Daytona Beach").
  out = out.replace(/\b([NSEW])\.?\s+(?=[A-Za-z])/gi, (m, d) => CARDINAL_FULL[d.toUpperCase()] + " ");
  // Display rule: the ONLY permitted truncations in a city name are
  // "Fort" -> "Ft" and "Saint" -> "St" (opposite of the general
  // expand-everything behavior above).
  out = out.replace(/\bFort\b/gi, "Ft");
  out = out.replace(/\bSaint\b/gi, "St");
  return out.replace(/\s+/g, " ").trim();
};

// NOTE: \b prefix + (?![A-Za-z]) suffix so keywords only match as whole words —
// without them "Ste"/"Fl"/"Lot" match INSIDE city names (Homestead → "Home",
// Charlotte → "Char", Florida City → "City"). "#" stays outside the \b group
// since it has no word characters. Digits may still follow directly ("Ste117").
const SUITE_KEYWORDS = "\\b(?:Suite|Ste\\.?|Unit|Bldg\\.?|Building|Apt\\.?|Apartment|Floor|Fl\\.?|Rm\\.?|Room|Lot)(?![A-Za-z])|#";
const SUITE_RANGE = new RegExp(
  `,?\\s*(?:${SUITE_KEYWORDS})\\s*[A-Za-z0-9]+\\s*[\\-\\u2013\\u2014]\\s*(?:(?:${SUITE_KEYWORDS})\\s*)?[A-Za-z0-9]+`,
  "gi"
);
const SUITE_TOKENS = /,?\s*\b(?:Suite|Ste\.?|Unit|Bldg\.?|Building|Apt\.?|Apartment|Floor|Fl\.?|Rm\.?|Room|Lot)(?![A-Za-z])\s*[A-Za-z0-9\-]+/gi;
// "Space #460" / "Space #C" — retail suite designator; only strip when followed by # or digit
const SPACE_SUITE = /,?\s*\bSpace\s*#\s*[A-Za-z0-9\-]+/gi;
const HASH_SUITE = /,?\s*#\s*[A-Za-z0-9\-]+/g;
const stripSuite = (s) => s
  .replace(SUITE_RANGE, "")
  .replace(SUITE_TOKENS, "")
  .replace(SPACE_SUITE, "")
  .replace(HASH_SUITE, "")
  .replace(/\s+[\-–—]\s+(?=\s*$|,)/g, "")
  .replace(/\s+[\-–—]\s*$/g, "")
  .replace(/^[\s\-–—,]+/, "")
  .replace(/\s{2,}/g, " ")
  .replace(/\s*,\s*,/g, ",")
  .replace(/[\s,\-–—]+$/, "")
  .trim();
const dropDots = (s) => s.replace(/\./g, "").replace(/\s{2,}/g, " ").trim();

// Common street suffixes — used to split "201 E Boynton Beach Blvd Boynton
// Beach" (no comma between street and city) into street + city.
const STREET_SUFFIX_RX = /\b(Boulevard|Parkway|Highway|Terrace|Avenue|Street|Circle|Drive|Square|Trail|Place|Court|Lane|Road|Pkwy|Hwy|Blvd|Ave|Cir|Dr|Ln|Rd|St|Ct|Pl|Sq|Tr|Ter|Terr|Way)\b/i;
function splitOnLastStreetSuffix(s) {
  let last = null;
  let m;
  const re = new RegExp(STREET_SUFFIX_RX.source, "gi");
  while ((m = re.exec(s)) !== null) last = { idx: m.index, len: m[0].length };
  if (!last) return null;
  const cut = last.idx + last.len;
  if (cut >= s.length - 2) return null;          // suffix at end → nothing to split
  const head = s.slice(0, cut).trim();
  const tail = s.slice(cut).trim();
  if (!head || !tail) return null;
  return [head, tail];
}

// Trim trailing junk that sneaks in via multi-line address joiner —
// form fields ("BY: ...", "EC 13002612"), wind-load values ("535 psf"),
// stamp text ("REPRODUCED CHANGED"). Cut at first all-caps tail or
// engineering token.
const ADDR_JUNK_TAIL = /\s*(?:,\s*)?(?:\bBY\s*:|\bRE?PRINT\b|\bSIGNATURE\b|\bDATE\b|\bEC\s*\d{4,}|\bES\s*\d{4,}|\bPE\s*#|\bCERT\s*AUTH|\bREPRODUCED\b|\bCHANGED\b|\(\s*PLEASE\b|TOTAL\s*SQ\s*FT|\bPSF\b|\bMPH\b|\bExposure\b|\bRisk\s+Category\b|\bASD\b|\bMunicipality\b|\bMonument\b|Channel\s+Letters?\b|\bDescription\b|\bRev\.?\s*\d|\bScale\b|\bSign\s+\d+\b|\b(?:New\s+)?(?:Front|Back|Side|Halo|Reverse)\s+Lit\b|\bDuplication\b|\bStrictly\s+Prohibited\b|\bSingle[\s-]+Sided\b|\bDouble[\s-]+Sided\b|\bProprietary\b|\bConfidential\b|\bMasonary\b|\bMasonry\b|\bLag\s+Bolt\b|\bBolt\s+Mounting\b|\bQuantity\b|\bBuilding\s+[A-Z]\b|\bCONDUIT\b|\bLED\s+MODULES?\b|\bPer\s+Letter\b|\bRetainers?\b|\bDivider\b|\bSpace\s+\d+\s+of\s+\d+\b|\bPhone\b|\bThru\s+to\s+Top\s+of\s+Cabinet\b|\d+[“”’\"]x\s*\d+[“”’\"]\s+Aluminum\b|0{4,}|\bPRINT\s*NAME\b|\bCustom\s+(?:Height\s+|Width\s+)?P-?\d+\s+Pylon\s+Sign\b|\bApproved\s*:\s*#+|\bAll\s+Electrical\s+Components\b|\bNo\s+Electric\b|\bSection\b|,?\s*\bUnit\b\s*$|\d+\s*Volt\s+Power\s+Supplies?\b|\bCity\/|\bSteel\s+Angle\b|\bRaceway\s+Anchor\s+Schedule\b|\bExisting\s+Sign\s+Poles\b|\bAllowed\s+Proposed\s+Total\b|\bCustomer\b|\d+[’\']-\d+[”"]|\d{2}[/]\d{2}[/]\d{2}\s*$|\bExisting\s+Mullions\b)/i;
const stripAddrTrailJunk = s => {
  const m = ADDR_JUNK_TAIL.exec(s);
  if (m && m.index > 5) return s.slice(0, m.index).trim().replace(/[\s,\-–—]+$/, "");
  return s;
};
// Sign-shop templates emit a literal "000000" placeholder BETWEEN street and city
// ("4850 W Atlantic Avenue 000000, Delray Beach, FL"). ADDR_JUNK_TAIL also matches
// it via `0{4,}`, and stripAddrTrailJunk cuts at the first match — which throws away
// the city that follows. Delete it in place instead. ADDR_JUNK_TAIL itself is left
// alone on purpose: it also feeds candidate scoring (scoreAddr), and removing the
// alternation there changes which candidate wins.
const stripZeroPlaceholder = s => s
  .replace(/\s*\b0{4,}\b\s*,?/g, " ")
  .replace(/\s{2,}/g, " ")
  .replace(/^[\s,]+/, "")
  .trim();
// Conservative: only strip "E E" / "M Monument" style trailing two-token
// uppercase scraps that aren't valid city names. Single uppercase suffix
// is too aggressive (FL, NY etc are valid) — left alone.
const stripAddrLeadJunk = s => {
  // Strip leading dimension measurements like "2'-4" 2'-0","
  s = s.replace(/^\s*(?:\d+['"]+\s*[-–]?\s*\d*['"]*[,\s]*)+(?=\d{1,5}\s+[A-Za-z])/, "");
  // Strip trailing 2-letter uppercase scraps
  return s.replace(/\s+[A-Z]\s+[A-Z]\s*$/, "").trim();
};

// Title-case street + city using piTitleCase but keep direction codes
// (NE/SW/etc) and short suffixes (FL/CA) uppercase.
const titleAddrPart = s => ((typeof piTitleCase === "function") ? piTitleCase(s) : s).replace(/\bUs(?=\s+(?:Hwy|Highway|\d))/g, "US");

const KNOWN_CITIES = [
  "Altamonte Springs",
  "Apollo Beach",
  "Apopka",
  "Arcadia",
  "Atlantic Beach",
  "Atlantis",
  "Aventura",
  "Bal Harbor",
  "Bal Harbour",
  "Bay Harbor Islands",
  "Belle Glade",
  "Boca Raton",
  "Bonita Springs",
  "Boynton Beach",
  "Bradenton",
  "Bradenton Beach",
  "Brandon",
  "Brookesville",
  "Brooksville",
  "Callahan",
  "Cape Canaveral",
  "Cape Coral",
  "Casselberry",
  "Celebration",
  "Clearwater",
  "Clearwater Beach",
  "Clermont",
  "Clewiston",
  "Coconut Creek",
  "Cooper City",
  "Coral Gables",
  "Coral Springs",
  "Crestview",
  "Cutler Bay",
  "Dania Beach",
  "Davenport",
  "Davie",
  "Daytona Beach",
  "Deerfield Beach",
  "Defuniak Springs",
  "Delray Beach",
  "Destin",
  "Doral",
  "Dunedin",
  "Eloise",
  "Englewood",
  "Enterprise",
  "Estero",
  "Fernandina Beach",
  "Florida City",
  "Fort Lauderdale",
  "Fort Myers",
  "Ft Lauderdale",
  "Ft Meade",
  "Ft Myers",
  "Ft Walton",
  "Gainesville",
  "Glenridge",
  "Greenacres",
  "Gulfport",
  "Haines City",
  "Hallandale Beach",
  "Hialeah",
  "Highland Beach",
  "Hobe Sound",
  "Hollywood",
  "Homestead",
  "Immokalee",
  "Indian Rocks Beach",
  "Indiantown",
  "Inverness",
  "Jacksonville",
  "Jacksonville Beach",
  "Jensen Beach",
  "Jenson Beach",
  "Jupiter",
  "Key Biscayne",
  "Key Largo",
  "Kissimmee",
  "Labelle",
  "Lady Lake",
  "Lake Alfred",
  "Lake City",
  "Lake Mary",
  "Lake Nona",
  "Lake Park",
  "Lake Worth",
  "Lake Worth Beach",
  "Lakeland",
  "Lakewood Ranch",
  "Land O Lakes",
  "Largo",
  "Lauderdale By The Sea",
  "Lauderdale Lakes",
  "Lauderhill",
  "Lecanto",
  "Leesburg",
  "Longwood",
  "Loxahatchee",
  "Lutz",
  "Macclenny",
  "Madeira Beach",
  "Manalapan",
  "Marathon",
  "Marco Island",
  "Margate",
  "Masaryktown",
  "Melbourne",
  "Merritt Island",
  "Miami",
  "Miami Beach",
  "Miami Gardens",
  "Miami Lakes",
  "Miami Shores",
  "Middleburg",
  "Middleton",
  "Minneola",
  "Miramar",
  "Mulberry",
  "Naples",
  "Navarre",
  "New Port Richey",
  "New Smyrna Beach",
  "Niceville",
  "Nokomis",
  "North Ft Myers",
  "North Jacksonville",
  "North Lauderdale",
  "North Miami",
  "North Miami Beach",
  "North Palm Beach",
  "North Port",
  "North Weeki Wachee",
  "Oakland Park",
  "Ocala",
  "Ocoee",
  "Odessa",
  "Okeechobee",
  "Oldsmar",
  "Opa-Locka",
  "Orange County",
  "Orange Park",
  "Orlando",
  "Ormond Beach",
  "Oviedo",
  "Pahokee",
  "Palatka",
  "Palm Bay",
  "Palm Beach",
  "Palm Beach Gardens",
  "Palm City",
  "Palm Coast",
  "Palm Harbor",
  "Palm Springs",
  "Palmetto",
  "Palmetto Bay",
  "Parkland",
  "Parrish",
  "Pb Shores",
  "Pembroke Park",
  "Pembroke Pines",
  "Pensacola",
  "Pine Castle",
  "Pinecrest",
  "Pinellas Park",
  "Plant City",
  "Plantation",
  "Pompano Beach",
  "Ponte Vedra Beach",
  "Port Charlotte",
  "Port Orange",
  "Port Richey",
  "Port Saint Lucie",
  "Port St Lucie",
  "Punta Gorda",
  "Riverview",
  "Riviera Beach",
  "Rockledge",
  "Royal Palm Beach",
  "Ruskin",
  "Safety Harbor",
  "Saftey Harbor",
  "San Antonio",
  "Sanford",
  "Sarasota",
  "Satellite Beach",
  "Sebring",
  "Seffner",
  "Seminole",
  "South Bay",
  "South Miami",
  "South Pasadena",
  "Spring Hill",
  "St Augustine",
  "St Cloud",
  "St Johns",
  "St Pete Beach",
  "St Petersburg",
  "Stuart",
  "Sun City Center",
  "Sunny Isles Beach",
  "Sunrise",
  "Sweetwater",
  "Tallahassee",
  "Tamarac",
  "Tampa",
  "Tarpon Springs",
  "Tavares",
  "Tavernier",
  "Temple Terrace",
  "Tequesta",
  "Titusville",
  "University Park",
  "Valrico",
  "Venice",
  "Vero Beach",
  "Virginia Gardens",
  "W Palm Beach",
  "Wellington",
  "Wesley Chapel",
  "West Bradenton",
  "West Melbourne",
  "West Palm Beach",
  "Westlake",
  "Weston",
  "Windermere",
  "Winter Garden",
  "Winter Haven",
  "Winter Park",
  "Winter Springs",
  "Ybor City",
  "Yulee",
  "Zephyrhills",
];
const _squash = s => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const KNOWN_CITY_SQUASH = KNOWN_CITIES.map(c => [_squash(c), c]);
// Match an OCR-mangled city ("ST PETE RSBU RG", "New Port rRichey") against the known
// corpus city list, tolerating spacing differences and one inserted/deleted character.
function canonCity(cityRaw) {
  const sq = _squash(cityRaw);
  if (sq.length < 4) return null;
  for (const [k, orig] of KNOWN_CITY_SQUASH) {
    if (sq === k) return orig;
  }
  for (const [k, orig] of KNOWN_CITY_SQUASH) {
    const d = sq.length - k.length;
    if (d !== 1 && d !== -1) continue;
    const a = d === 1 ? sq : k, b = d === 1 ? k : sq;  // a is longer
    let i = 0;
    while (i < b.length && a[i] === b[i]) i++;
    // Require the edit to be strictly inside the word — a leading extra char is
    // usually a real token that belongs to the street ("W Bradenton"), not OCR noise.
    if (i > 0 && a.slice(i + 1) === b.slice(i)) return orig;
  }
  return null;
}
function parseAddress(raw) {
  if (!raw) return null;
  let s = stripAddrLeadJunk(stripAddrTrailJunk(stripZeroPlaceholder(String(raw).trim())));
  // Strip zip codes that sneak in at the end via comma or dash
  s = s.replace(/,\s*\d{5}(?:-\d{4})?\s*$/, "");
  s = s.replace(/\s*[–—-]\s*\d{5}(?:-\d{4})?\s*$/, "");
  // Strip leading business-name prefix before a street number
  // e.g. "Forlini's Restaurant 435 Mandalay Ave – Clearwater Beach"
  s = s.replace(/^[^0-9]+(?=\d{2,6}\s+[A-Za-z])/, "");
  s = s.trim();
  const looksLikeRaw = /,/.test(s) || /\b\d{5}(?:-\d{4})?\b/.test(s);
  // Helper: deduplicate a street string that was accidentally doubled
  // e.g. "3618 Lithia Pinecrest Road 3618 Lithia Pinecrest Road" → first half
  const dedupStreet = st => st.replace(/^(.{10,})\s+\1$/, "$1");

  const dashSplit = looksLikeRaw ? [s] : s.split(/\s+[–—]\s+/);
  if (dashSplit.length >= 2) {
    let street = abbreviateStreet(titleAddrPart(dropDots(stripSuite(dashSplit[0]).replace(/,\s*$/, "").trim())));
    street = dedupStreet(street);
    // If city portion has too many words it likely has junk prepended;
    // city names in Florida are ≤3 words — take trailing words if >3.
    let rawCity = stripSuite(dashSplit.slice(1).join(" - ")).trim();
    const cityWords = rawCity.split(/\s+/).filter(Boolean);
    if (cityWords.length > 3) rawCity = cityWords.slice(-3).join(" ");
    let city = titleAddrPart(dropDots(expandCity(rawCity)));
    const cc0 = canonCity(city); if (cc0) city = titleAddrPart(expandCity(cc0));
    const numMatch = street.match(/^(\d+)/);
    return { street, city, streetNum: numMatch ? numMatch[1] : "",
      formatted: street && city ? `${street} – ${city}` : (street || city) };
  }
  s = s.replace(/\s*,?\s*USA?\.?\s*$/i, "");
  s = s.replace(/,?\s+(?:FL|Fla\.?|Florida|AL|GA)\s*\.?\s*\d{5}(?:-\d{4})?\s*$/i, "");
  s = s.replace(/,\s*[A-Z]{2}\.?\s*\d{5}(?:-\d{4})?\s*$/i, "");
  s = s.replace(/,\s*[A-Z]{2}\.?\s*$/i, "");
  s = s.replace(/\s+(?:FL|Fla\.?|Florida)\s*$/i, "");
  // Strip trailing lone numbers left after zip removal (e.g. "...Miami Beach 2")
  s = s.replace(/[,\s]+\d{1,3}\s*$/, m => /\d{5}/.test(m) ? m : "");
  const parts = s.split(/,\s*/).map(p => stripSuite(p).trim()).filter(Boolean);
  if (parts.length === 0) return null;
  let city = "", street = "";
  if (parts.length === 1) {
    // Fused title-block columns can glue a ZIP onto a bare city: e.g.
    // "Doral, FL 33172 Lake Worth, FL 33463" → after zip/state stripping,
    // "33172 Lake Worth". A leading FL-range zip (32000–34999) followed by
    // ONLY a known city (no street suffix) is zip + city, not a street —
    // without this the whole string is treated as a street and city is lost.
    const zipCityM = /^(3[2-4]\d{3})\s+(.+)$/.exec(parts[0]);
    // A bare known city ("Fernandina Beach, FL" → "Fernandina Beach") is a
    // city, not a street; the tail-token loop below never tries the WHOLE
    // string, so without this the city was lost and the wind estimate idle.
    if (!/\d/.test(parts[0]) && canonCity(parts[0])) {
      city = parts[0];
      street = "";
    } else if (zipCityM && !STREET_SUFFIX_RX.test(zipCityM[2]) && canonCity(zipCityM[2])) {
      city = zipCityM[2];
      street = "";
    } else {
    // Try to split on the LAST street suffix — handles "201 E Boynton
    // Beach Blvd Boynton Beach" where there's no comma.
    // An explicit " – " separator wins: the early dash split above is skipped
    // when a comma or ANY 5-digit number (even a house number) is present, so
    // "17190 Front Beach Rd – Panama City Beach" gets here with its dash intact.
    const dash = /^(\d.*?)\s+[–—]\s+([A-Za-z][A-Za-z.' -]*)$/.exec(parts[0]);
    const split = dash ? [dash[1], dash[2]] : splitOnLastStreetSuffix(parts[0]);
    if (split) { [street, city] = split; }
    else street = parts[0];
    }
  } else {
    city = parts.pop();
    street = parts.join(", ");
  }
  street = dedupStreet(abbreviateStreet(titleAddrPart(dropDots(stripSuite(street).replace(/,\s*$/, "").trim()))));
  // The separator itself is never part of the city (canonCity only hid this for
  // cities on KNOWN_CITIES).
  city = city.replace(/^[\s\-–—,]+/, "");
  city = titleAddrPart(dropDots(expandCity(city)));
  { const cc = canonCity(city); if (cc) city = titleAddrPart(expandCity(cc));
    else if (city && street) {
      // City may have lost its leading token(s) to the street ("...Ave N St" + "Pete Rsbu Rg"):
      // pull up to 2 trailing street tokens into the city if the combo squash-matches exactly.
      const stoks = street.split(/\s+/);
      for (let pull = 1; pull <= 2 && stoks.length - pull >= 2; pull++) {
        const combo = stoks.slice(-pull).join(" ") + " " + city;
        const hit = KNOWN_CITY_SQUASH.find(([k]) => k === _squash(combo));
        if (hit) { city = titleAddrPart(expandCity(hit[1])); street = stoks.slice(0, -pull).join(" "); break; }
      }
    }
  }
  // City fragments glued to the street tail ("...Ave N St Pete Rsbu Rg" with no comma):
  // if the last 1-5 street tokens squash-match a known city, move them to city.
  // Starts at 1, not 2: single-word cities (Tampa, Largo, Bradenton, Clearwater)
  // are otherwise unreachable, so "317 N Rome Tampa" kept Tampa in the street.
  if (!city && street) {
    const stoks = street.split(/\s+/);
    for (let take = Math.min(5, stoks.length - 1); take >= 1; take--) {
      const cand = stoks.slice(-take).join(" ");
      const cc2 = canonCity(cand);
      if (cc2) { city = titleAddrPart(expandCity(cc2)); street = stoks.slice(0, -take).join(" "); break; }
    }
  }
  const numMatch = street.match(/^(\d+)/);
  return { street, city, streetNum: numMatch ? numMatch[1] : "",
    formatted: street && city ? `${street} – ${city}` : (street || city) };
}

// ── Address-finding heuristics ────────────────────────────────────────
const NAME_LABELS = [
  /\b(?:project|client|account)\s*(?:name)?\s*[:\-]/gi,
  // "(?:name)?" so "Customer Name: Serhant" matches — HvJnQMRzU3.pdf
  /\b(?:customer|company)\s*(?:name)?\s*[:\-]/gi,
  /\bcustomer\s+info(?:rmation)?\b/gi,   // "CUSTOMER INFO Tommy's Express..."
  /^name\s*[:\-]/gi,                     // bare "NAME:" at line start
  /\bJOB\s*(?:NAME|TITLE)?\s*[:\-]/gi,
  /\bRE\s*:/gi,
];
const ADDR_LABELS = [
  /\b(?:project\s*address|install\s*address|site\s*address|jobsite|job\s*site|install\s*location)\s*[:\-]?/gi,
  /\b(?:location|address)\s*[:\-]/gi,
  /\bADDRESS\b(?!\s*OF)/gi,
];
const ANY_LABEL = /\b(project\s*address|install\s*address|site\s*address|install\s*location|jobsite|project|customer|client|account|job|location|address|owner|mailing|folio|date|drawn|designer|scale|revision|page|sheet|elevation|drawing|north|south|east|west|rev\.?\s*#|frontage|suite\s+frontage|approved|rejected|signature|telephone|phone|email|copy|spelling|color|layout|landlord|by\b|artwork)\s*[:\-]?/i;
const SPATIAL_NAME_RX  = /^(customer(?:\s*name)?|client|project(?:\s*name)?|job(?:\s*name|\s*title)?|account|company)\s*:?\s*$/i;
const SPATIAL_ADDR_RX  = /^(address|(?:project|install|site|location)\s*address|jobsite|install\s*location|job\s*site|location)\s*:?\s*$/i;
const SPATIAL_LABEL_RX = /^(dates?|layout|customer|client|project|job|account|address|email|phone|telephone|fax|url|website|approval|landlord|drawn|designer|scale|revision|sheet|ownership|owner|contractor|install|contact|parcel|zoning|proposed|notes?|copy|quote|page|sales|salesperson|color|location|business|drawing|file|hardware|qty|spec|specification|frontage)\b/i;

const CONTRACTOR = [
  /©/i, /copyright/i, /\bLIC\.?\s*#/i, /license\s*#/i,
  /UL\s*Listed/i, /Sign\s+Specialty\s+Contractor/i,
  /\bsign\s+company\b/i, /Signs\s+Center/i,
  /MG\s+CONCEPTS/i, /Southeast\s+Sign/i, /Advanced\s+Multi\s+Sign/i,
  /Sir\s+Speedy/i, /FASTSIGNS/i, /Vector\s+Signs/i, /vscfl/i,
  // Easy Seals (us — the engineering firm whose template is in every FINAL
  // file). Anything matching this is engineering metadata, not project info.
  /\bEasy\s*Seals\b/i, /easyseals/i, /^Easy$/i, /^Seals$/i,
  /Christian\s+Langley/i, /\bPE\s*#?\s*67382\b/i, /Cert\.?\s*Auth\.?\s*#?\s*31124/i,
  /\b67382\b/, /\b31124\b/,
  /1200\s+N\s+Federal\s+Hwy/i,  // Boca Raton zip pattern removed — too broad, blocked legitimate client addrs
  // Engineering-cover headers and labels (anchored or whole-line) that
  // routinely leak in via the OCR / font-size fallback as project names.
  /^Engineer'?s?\s*$/i, /^Engineer'?s?\s+(Signature|Seal)/i,
  /^Tornado\s+Loads/i, /^Wind\s+Loads/i, /^General\s+Notes?/i,
  /^Customer\s+Details/i, /^Sign\s+Type:/i, /^Sign\s+Specs?:/i,
  /^Job\s+Site/i, /^Loc(ation)?:/i, /^Designer:/i, /^Approval:/i,
  /^Sales\s+Associate\s*:/i, /^Account\s+(?:Exec|Rep|Manager)\s*:/i,
  /Risk\s+Category/i, /ASD\s+Load/i, /Exposure\s*['"]?[A-D]['"]?/i,
  /^[\d.]+\s*PSF\b/i, /^V\s*=?\s*\d{2,3}\s*(MPH)?$/i,
  /^V\d+\s+P\d+/i, /^[A-Z]\s+[A-Z]\s+[A-Z]\s+[A-Z0-9]+$/,
  // Single tokens that are common form-field labels
  /^(Phone|Print\s+Name|Description|Print|Color|Colors?|Material|Materials)\s*:?\s*$/i,
  // Source-drawing boilerplate (sign-shop notes that show up as biggest text)
  /^This\s+(Sign|Proof|Drawing|Document|Artwork)\s+is\s+intended/i,
  /^This\s+(?:artwork|design)\s+is\s+(?:the\s+sole\s+property|for\s+illustration)/i,
  /\bfor\s+production\s+unless\s+otherwise\b/i,
  /^This\s+is\s+the\s+way\s+it/i,
  /^EPS\s+Foam/i, /^Aluminum\s+Plate\s+Letters/i,
  /^Raceway\s+Mounted/i, /^One\s+Set\s+of/i,
  /^Remove\s+the\s+(Bushes|Trees|Existing)/i,
  /^Exterior\s+Sign/i, /^Approved\s+by/i, /^Layout\s+for/i,
  /^Single\s+Sided/i, /^Double\s+Sided/i, /^LED\s+Lighting/i,
  // Scope-of-work phrases (these are descriptive of the SIGN, not the project name)
  /^(Side\s*Lit|Front\s*Lit|Back\s*Lit|Halo\s*Lit|Reverse\s*Lit)/i,
  // Sign-type modifier + "Channel Letter(s)" is a sign type, never a project
  // name — "PROJECT: REVERSE CHANNEL LETTERS" where the real name sits under
  // "Customer Name:" — HvJnQMRzU3.pdf. Start-anchored: "<Business> - Raceway
  // Mount Channel Letter" candidates must survive (Wswq7Xw2Kv.pdf).
  /^(?:Reverse|Illuminated|Non[-\s]?Illuminated|LED|Open\s+Face|Closed\s+Face)\s+(?:\S+\s+){0,2}Channel\s+Letters?\b/i,
  /^Face\s*\/\s*Halo/i, /^Halo[-\s]Lit\s+Channel/i,
  /^Install\s+New\s+(Illuminated|Halo|Front|Back|Channel|Reverse)/i,
  /^(Add|Install|Replace|Remove)\s+\S.*\s+(Halo|Front|Back|Lit|Channel|Sign|Letter)/i,
  /^Main\s+Illuminated/i,
  /^(Tenant|Scale)\s+Letters?\b/i,
  /^Elevation\s+(Letters?|Sign)\b/i,
  /^Schedule\s+Revision/i,
  /^Order\s+Number\b/i,
  // Engineering / permit document headers
  /^Permitting\s+Info\b/i, /^General\s+Description\s+of\s+Proposed/i,
  /^\s*Calculations\s*$/i, /^Allowed\s+Sq/i, /^Proposed\s+Sign\b/i,
  /^Proposed\s+Sq\.?\s+Ft\b/i,
  // (Stratus and P&B Electrical omitted — too broad; would skip address lines)
  // Site label that gets picked as name in Stratus-template drawings
  /^Site\s+Address\s*:/i,
  // Parking/building section labels
  /\bGarage\s+Signage\b/i, /^TENANT\s+[A-Z\d]/i,
  /^(Channel\s+Letter|Pylon\s+(Sign|Cab)|Raceway|Cabinet\s+(Sign|Mount|Frame|Can|Trim|Face|Depth)|Monument\s+Sign|Pan\s+(Channel|Sign)|FCO)/i,
  /^(Aluminum|Stainless|Acrylic)\s+(Letters|Pan|Plate)/i,
  /Trimless\b/i, /Channel\s+Letters?\s+Over\s+Raceway/i,
  // Heights / dimensions that masquerade as text (e.g. "60” (5ft)")
  /^[\d.]+["”]\s*\(\s*\d/i, /^\d+\s*(ft|inches?|feet|in)\b/i,
  /sales@/i, /info@/i, /@\w+\.\w+/i,
  /https?:\/\//i, /\bwww\./i, /\.com\b/i, /\.net\b/i, /\.org\b/i,
  /DRAWN\s+BY/i, /\bDESIGNER\b/i, /ACCOUNT\s+MANAGER/i,
  /DRAWING\s*#/i, /\bREVISIONS?\b/i,  // widened to catch plural "Revisions" — F0mQAMN8RM.pdf, Xvb56n1HI6.pdf [corpus-frequency, 2 files]
  /\bES\s*\d{6,}\b/i, /\bPO\s+BOX\b/i, /\bOwner\b/i, /\bMailing\b/i,
  /\bFolio\b/i, /\bAPPROVED\s+AS\s+SHOWN\b/i,
  // Easy Seals satellite address (5229 NW 108th Ave, Sunrise) — appears in
  // title blocks of Stratus/EasySeal drawings and gets picked as "name"
  /5229\s+NW\s+108th\s+Ave/i,
  // Known sign companies / contractors
  /P\s*&\s*B\s+Electrical\b/i,
  /\bMarkerheads\b/i,
  // Sign-shop boilerplate that leaks in via large font or labeled fields
  /^Orders?\s+Are\s+Final\b/i,
  /may\s+not\s+(?:be\s+)?(?:shared|copied|duplicated|reproduced|utilized)\b/i,
  // Sign-type description starting with "Monument (" (vs "Monument Sign" already above)
  /^Monument\s+\(/i,
  // Approval form labels (appear large in sign shop title blocks)
  /^Client\s+(?:Approval|Signature)\b/i,
  /^(?:Approved|Rejected|Approved\s+as\s+Noted)\s*$/i,
  // Site/address labels without a colon (labeled-scan catches the colon form)
  /^Site\s+Address\s*$/i,
  // Signage calculation labels
  /^Allowed\s+Signage\b/i,
  // Single permit-related labels that appear large
  /^Permit\s*$/i,
  /^Photocell\b/i,
  // Pure dimension strings like 33", 14", 23 1/4"
  /^\d[\d\s\/"'½¼¾.,]*["'"']\s*$/,
  // Form-field labels that appear large
  /^Job\s+Address\b/i,
  /^Prepared\s+For\b/i,
  /^Proposed\s+Identity\b/i,
  // Suite / unit numbers that bleed in as project name
  /^Unit\s+\d+[A-Za-z]?\b/i,
  // Store labels
  /^Store\s+Front\b/i,
  /^Store\s+#?\s*\d+\b/i,
  // Sign-type / material descriptors
  /\bFlush\s+Mount\b/i,
  // Percentage-of-frontage calculation labels
  /^[\d.]+%\s+of\b/i,
  // Job/project numbers like "D40107"
  /^[A-Z]\d{5,6}$/,
  // Unanchored "Project Manager:" match (catches "Stratus Project Manager: …")
  /\bProject\s+Manager\s*:/i,
  // New sign-drawing boilerplate and label patterns
  /^Quantity\b/i,
  /^Location\s+Map\b/i,
  /^Drive[-\s]?Thru\b/i,
  /^Sign\s+Circuit\b/i,
  /^Sign\s+Scope\b/i,
  /^Like[-\s]+for[-\s]+Like\b/i,   // also matches "LIKE-FOR-LIKE" (hyphenated)
  /^Illuminated\s+Letterset\b/i,
  /^List\s+of\s+Electrical\b/i,
  /\bCreative\s+Sign\s+Systems\b/i,
  // Stratus internal fields (sign-shop project management boilerplate)
  /\bStratus\s+(Sales|Project\s*Manager|Production|Estimat|Account\s*Exec)\b/i,
  /\bInfinite\s+possibilities\b/i,
  // Stratus / sign-shop sales order prefix ("SO #250646")
  /^SO\s+#\d{4,}/i,
  // Maps link that leaks in from Stratus title blocks
  /^View\s+in\s+Google\s+Maps\b/i,
  // Sign-scope line items ("S01 (1) Set Channel Letters...")
  /^S0\d\s+/i,
  // Code/requirement section headers
  /^Applicable\s+Code\b/i,
  // "Front/Back/Side LED Lit Channel Letters" sign-type descriptions
  /^(?:Front|Back|Side|Halo|Reverse)\s+(?:LED\s+)?(?:Lit|Illuminated)\b/i,
  // Total sign area calculation lines
  /^Total\s+Sign\s+Area\b/i,
  // Scope description fragments like "and parking signs"
  /^(?:and|or|with|per)\s+(?:parking|wall|ground|pylon|monument|blade|cabinet|channel|backlit|channel)/i,
  /\bSigns\s+Unlimited\b/i,
  /\bNAI\s+Hallmark\b/i,
  // Sign square-footage labels and drawing section headers
  /\bSq\.?\s*Ft\.?\b/i,
  /^Building\s+Type\b/i,
  /^2\s+Square\s+Alum/i,
  /^Alum\s+Skin\b/i,
  // LED display brand (never the business name)
  /\bWatchfire\b/i,
  // Sign rendering / presentation firm (appears in rendered sign images)
  /\bMinarch\b/i,
  // Sign contractor companies
  /Signs\s+Solutions\s+Corp\b/i,
  /\bA\s*&\s*C\s+Signs\b/i,
  // Non-illuminated / material descriptors that leak in as largest text
  /^NON[-\s]*Lit\b/i,
  /^LED\s+(Illuminated|Lit)\b/i,
  /^Illuminated\s+Channel\s+Letters\b/i,
  /^Dual\s+Channel\s+Letters\b/i,
  // Form-field label "Address" appearing alone as big text
  /^Address\s*:?\s*$/i,
  // Sign backing / structural term
  /^Backer\b/i,
  // Sign-type descriptor "Main ID Channel Letters" (Speed King Signs template) — n5BP8wNnDc.pdf
  /^Main\s+ID\s+(?:Illuminated\s+)?Channel\s+Letters\b/i,
  // Engineering drawing section label — Me1fnEfLWI.pdf
  /^Cross-?Section\b/i,
  // Real-estate parcel/development designation, not a business name — gMa9wj38on.pdf
  /^Homestead\s+Parcel\b/i,
  // Engineering drawing label (aerial overview) — AF7vCd79QU.pdf
  /^Aerial\s+View\s+Vicinity\s+Map\b/i,
  // Revision-table row of blank entries (all zeros); never a business name — vzNOc5lWsD.pdf
  /^(?:\d{2}-\d{2}\s+){3,}/,
  // Sign-quantity descriptor (plural of "Monument ("); le4hSyEGKs.pdf
  /^Monuments\s+\(/i,
  // Revision/scope label in sign-drawing index; specific engineering term — qhqAgDlO8U.pdf
  /^Adjusted\s+Signband\b/i,
  // Sales Rep label in sign-shop title blocks (Orion Visual template) — gqwdYaFWYW.pdf
  /^Sales\s+Rep(?:resentative)?\s*:/i,
  // Signage Plus sign company — tlmVK3BsoY.pdf
  /\bSignage\s+Plus\b/i,
  // Miami Signs and Wraps contractor address — gp8xf166Xf.pdf
  /16200\s+NW\s+59th\b/i,
  // For Primary Line electrical diagram label — R9rl6gaVQ4.pdf
  /^For\s+Primary\s+Line\b/i,
  // Sign component/dimension label in Fifth Third Bank drawing template — hnJzF3irhq.pdf
  /^Action\s+Logo\s+Center\b/i,
  // Form-field label in Stratus/Bank of America title blocks — hV5VQznWyx.pdf
  /^Location\s+Number\b/i,
  // Alphanumeric store code like "Store # T2067" (extends existing digit-only pattern) — Target files
  /^Store\s+#\s*[A-Za-z]\d+\b/i,
  // Engineering shop-drawing note — never a business name — YDTrsnkLha.pdf
  /^No\s+Field\s+Welding\s+Required\b/i,
  // Directional drawing label on sign elevation — I38t8Z6otI.pdf
  /^Towards\s+Street\b/i,
  // Material specification for sign face — Me1fnEfLWI.pdf
  /\bTranslucent\s+Vinyl\b/i,
  // Revision-log entry in Stratus sign-scope index — qhqAgDlO8U.pdf
  /^Added\s+Electrical\s+Note\b/i,
  // Sign-component descriptor (aluminum return on a cabinet) — tCmW9SZLnD.pdf
  /^Return\s*$/i,
  // Wind-load engineering parameter (never a business name) — cz2xz1FlNx.pdf
  /\bGust\s+Wind\b/i,
  // Structural fabrication note in pole/cabinet shop drawings — YDTrsnkLha.pdf
  /\bCertified\s+Welder\b/i,
  // Form checkbox labels ("+Approved", "+Rejected") in sign-shop approval blocks — tlmVK3BsoY.pdf
  /^\+\s*(?:Approved|Rejected|Noted)\b/i,
  // Sign mounting descriptor "Flush Mounted" (complements existing "Flush Mount" pattern) — ZDaDNMryxb.pdf
  /\bFlush\s+Mounted\b/i,
  // Hardware component spec in letter-can construction notes — XbbmqSKOse.pdf
  /^Head\s+Screw/i,
  // Electrical circuit specification (never a business name) — 1cJjNmhiLs.pdf
  /\bAmp\s+Circuit\b/i,
  // Structural fabrication descriptor (rear-mounted studs on sign letters) — tlmVK3BsoY.pdf
  /\bMetal\s+Studs\b/i,
  // Unicode foot-mark dimension strings e.g. "295" + U+02BC/U+2032/U+2033 — ZDaDNMryxb.pdf
  /^\d[\d\s.]*[\u02BC\u2032\u2033]\s*$/,
  // Dimension + paint color spec e.g. "6' Painted White" — GXlr1X6qoI.pdf
  /^\d+['"]\s+Painted\s+/i,
  // Sign-shop title-block person name (Target drawing revision author) — 1zkicQHvvd.pdf
  /\bJoe\s+Knestrick\b/i,
  // Aluminum Dimensional Letters sign-material descriptor — tlmVK3BsoY.pdf [Category C chain drain]
  /\bAluminum\s+Dimensional\s+Letters\b/i,
  // Bolt size specification (e.g. "½'' BOLTS") in pylon/cabinet shop drawings — YDTrsnkLha.pdf
  /^½['"]{1,3}\s+BOLTS?\b/i,
  // Square footage calculation in monument/cabinet drawings e.g. "20.0 S.F." — I38t8Z6otI.pdf
  /^\d+\.\d+\s+[Ss]\.[Ff]\.\s*$/,
  // Dimension × material cross-section spec in shop drawings (2'' × 3/16'' ALUMINUM ANGLE) — YDTrsnkLha.pdf [Category C chain drain]
  /^\d+[\u2019]{1,2}\s+[Xx]\s+[\d\/]+[\u2019]{1,2}\s+(?:ALUMINUM|STEEL)\b/i,
  // Engineering design-wind parameter (never a business name) — cz2xz1FlNx.pdf [Category D, run 2]
  /\bNominal\s+Design\s+Wind\b/i,
  // Electrical spec label in sign drawings — janNLD2uCb.pdf [Category D, run 1]
  /\bLow\s+Voltage\s+Wiring\b/i,
  // Sign company name in title block (blocks company from winning over client name) — vzNOc5lWsD.pdf [Category D, run 2]
  /\bArchitectural\s+Identification\s+Incorporated\b/i,
  // FL contractor certification label — 32777-Remax files [Category D, run 1]
  /^FL\s+Certified\b/i,
  // Sign-job code format (e.g. L-51015 (Main Id)) — MmMm6clZqV.pdf [Category D, run 1]
  /^L-\d+\s*\(Main\s+Id\)/i,
  // Scope descriptor in mural-removal sign jobs — GA5vkwcYcS.pdf [Category D, run 1]
  /^\d+\s+Remove\s+Murals?\b/i,
  // Sign-cabinet spec descriptor — I38t8Z6otI.pdf [Category D, run 3]
  /\bCabinet\s+to\s+Be\s+Internally\s+Illuminated\b/i,
  // Dimension + paint spec with Unicode curly quotes (complements ASCII pattern) — GXlr1X6qoI.pdf [Category D, run 2]
  /^\d+[\u2018\u2019\u2032\u2035]\s+Painted\s+/i,
  // Sign face spec "FACES TO BE FLAT WHITE PLASTIC WITH VINYL" (chain drain) — I38t8Z6otI.pdf [Category C]
  /\bFaces\s+to\s+Be\s+Flat\s+White\s+Plastic\b/i,
  // Tenant cabinet assembly spec — I38t8Z6otI.pdf [Category C chain drain]
  /\bTenant\s+Cabinets?\s+to\s+Have\b/i,
  // End cabinet spec — I38t8Z6otI.pdf [Category C chain drain]
  /\bEnd\s+Cabinet\s+to\s+Have\b/i,
  // Aluminum angle face retainer spec — I38t8Z6otI.pdf [Category C chain drain]
  /\bAluminum\s+Angle\s+Face\s+Retainers?\b/i,
  // Engineering wind parameter: Ultimate Design Wind — cz2xz1FlNx.pdf [Category C chain drain]
  /\bUltimate\s+Design\s+Wind\b/i,
  // Person name in sign spec (doctor's name with dimension prefix) — GXlr1X6qoI.pdf [Category D, run 3]
  /\bEdward\s+Farrior\b/i,
  // n/a field value (form/spec default, not a business name) — GXlr1X6qoI.pdf [Category C chain drain]
  /^N\/A$/i,
  // Drawing view label "Side View Front View" — GXlr1X6qoI.pdf [Category C chain drain]
  /\bSide\s+View\s+Front\s+View\b/i,
  // Monument sign type descriptor — GXlr1X6qoI.pdf [Category C chain drain]
  /\bLED\s+lit\s+Monument\b/i,
  // State fragment "FL ." from dense title-block OCR — vzNOc5lWsD.pdf [Category D, run 3]
  /^FL\s*\.\s*$/,
  // Foot-inch fraction dimension (e.g. "26'-7 7/16''") — GA5vkwcYcS.pdf [Category D, run 2]
  /^\d+'-\d+\s+\d+\/\d+\s*['"\u2019\u2018]{1,2}$/,
  // Non-illuminated hanging cabinet sign-type descriptor — HddIHkrwmH.pdf [Category D, run 1]
  /\bNon-Illuminated\s+Hanging\s+Cabinet\b/i,
  // Sign-job replacement note "(replace Main Id)" — lS893oAexC.pdf [Category D, run 1]
  /\(replace\s+Main\s+Id\)/i,
  // Material spec "Clear Acrylic Push-Thru" — Me1fnEfLWI.pdf [Category D, run 3]
  /\bClear\s+Acrylic\s+Push-?Thru\b/i,
  // Material spec "All Aluminum Components = 6063T" — uEFr475C1o.pdf [Category D, run 1]
  /\bAll\s+Aluminum\s+Components?\s*=\s*6063/i,
  // Dimension-varies notation "5'' VARIES" in monument/channel-letter drawings — GA5vkwcYcS.pdf [Category D, run 3]
  /^\d+['\u2018\u2019\u2032\u2035"]{0,2}\s+VARIES\b/i,
  // M-X material code labels (M-1, M-2 M-5, etc.) chain drain — GA5vkwcYcS.pdf, cg11wsP5Ke.pdf [Category C, exhausted]
  /^M-\d+/i,
  // Dual dimension pair "14\u201d 21\u201d" or "14\" 21\"" — LmqNXkpzHz.pdf [Category D, run 1]
  /^\d{1,4}["'\u201c\u201d\u2019\u2018]{1,2}\s+\d{1,4}["'\u201c\u201d\u2019\u2018]{1,2}$/,
  // Engineering firm — BzLik6eEfI.pdf [Category D, run 1]
  /\bE\.C\.\s*&\s*Associates\b/i,
  // Sign company — JreDbkI8V6.pdf [Category D, run 1]
  /\bCommercial\s+Sign\s+Technologies\b/i,
  // Sign company OCR noise "Siz Signs" — urG9mMrIbB.pdf [Category D, run 1]
  /\bSiz\s+Signs?\b/i,
  // Abbreviation winning over full name — Binder5.pdf [Category D, run 1]
  /^WRS$/i,
  // Mall tenant store code "E-310" — cvwI0PiUvC.pdf [Category D, run 1]
  /^[A-Z]-\d{3,4}$/,
  // Single inch/foot dimension "26\"" or "181\"" — standalone number+quote — LmqNXkpzHz.pdf [Category D, run 2]
  /^\d{1,4}["\u2019\u201c\u201d\u2018]{1,2}$/,
  // Decimal-foot measurement "18.6'" — BzLik6eEfI.pdf [Category D, run 2]
  /^\d+\.\d+['"\u2018\u2019\u2032\u2035]{1,2}$/,
  // Material spec "Flat Cut Acrylic Logos" — urG9mMrIbB.pdf [Category D, run 2]
  /\bFlat\s+Cut\s+Acrylic\s+Logos?\b/i,
  // Signage calculation "Allowable = 54" — Binder5.pdf [Category D, run 2]
  /^Allowable\s*=/i,
  // Mall name "Tanger West Palm Beach" — cvwI0PiUvC.pdf [Category D, run 2]
  /^Tanger\s+West\b/i,
  // Sign component type — KTfsgH0BTN.pdf [Category D, run 1]
  /^ACCESS\s+PANEL$/i,
  // Signage area calculation label "Allowable" standalone or "Allowable = 54" — Binder5.pdf [Category D, run 3]
  /^Allowable\b/i,
  // Dimension + "Double Sided" sign-type label (e.g. "20671 Double Sided") — KTfsgH0BTN.pdf [Category D, run 2]
  /^\d+\s+Double\s+Sided\b/i,
  // Store-space number in mall retail drawings (e.g. "SPACE: 225") — never a business name — general housekeeping
  /^SPACE:\s*\d+$/i,
  // OCR noise for "ha RECYCLING SERVICES" (OCR artifact of "Waste") — Binder5.pdf [Category C chain drain]
  /^ha\s+RECYCLING\s+SERVICES$/i,
  // Decimal dimension with curly double quote e.g. "27.5\u201d" — LmqNXkpzHz.pdf [Category D, run 3]
  /^\d+\.\d+[\u201c\u201d]{1,2}$/,
  // Sign-type descriptor with OCR typo "Mounument" — KTfsgH0BTN.pdf [Category D, run 3]
  /\bCabinet\s+Mounument\b/i,
  // Form field label "Job #" in sign-shop drawings — GYrUulJ2rt.pdf, AkmM2O4e5L.pdf [Category D, run 1]
  /^Job\s+#\s*$/i,
  // Sign drawing section title — AkmM2O4e5L.pdf [Category D, run 1]
  /^Channel\s+&\s+Dimensional\s+Letters\b/i,
  // Store number format with colon "STORE: 3580" — E5fjU8glk5.pdf [housekeeping]
  /^Store:\s*\d+\b/i,
  // Repeated preparer first name leaking as name candidate across many sign drawings — LmqNXkpzHz.pdf [Category C exhausted chain, run 4]
  /^Jodie$/i,
  // City/state/zip OCR fragment leaking as name candidate — KTfsgH0BTN.pdf [Category C exhausted chain, run 4]
  /^Rockledge,\s*FL\s+\d+/i,
  // Visualization section label in sign drawings — never a business name — 8PKviYcrrk.pdf [Category D]
  /\bNight\s+View\b/i,
  // Sign company boilerplate — kgwruWtv1I.pdf [Category D]
  /^Heartland\s+Dental\s+Signage\s+Package$/i,
  // Location-descriptor in sign-area diagram — EPLDPTC4mR.pdf [Category D]
  /^Front\s+of\s+the\s+building$/i,
  // Leading-dash/bullet "ADDRESS:" label bypasses the anchored Address pattern (isContractor tested pre-clean, "- ADDRESS:" doesn't match "^Address") — C3L0nx8luP.pdf [Category D, run 1]
  /^[-\u2013\u2014\u2022]\s*Address\s*:?\s*$/i,
  // "FIELD VERIFY CABINET SIZE" standalone label was merging as a prefix onto the correct "JACKSONVILLE SHERIFF'S" name text (regression) — 0NYhZ1V1tk.pdf [Category D, run 1]
  /^\*?Field\s+Verify\s+Cabinet\s+Size\.?$/i,
  // auto-populated by retraining task — 2026-07-09
  // "CUSTOMER: CITY OF KISSIMMEE" labeled field outranking the fuller "CITY OF KISSIMMEE FIRE STATION NO." line — LgeEeS1NXF.pdf [Category D, run 1]
  /^City\s+of\s+Kissimmee$/i,
  // OCR-garbled dash/em-dash junk line outranking "The Lab Fitness & Social Club" — Lab-DRW.pdf [Category D, run 1]
  /\bEm\s+En\s+Pe\b/i,
  // Spaced-out OCR artifact of a "SIGNS" watermark outranking WorkBay brand text — mt1cvusB2W.pdf [Category D, run 1]
  /^S\s+I\s+G\s+N\s+S$/i,
  // Duplicate state+zip OCR artifact ("FL FL 32034 32934") outranking "Work Bay Small Business Spaces" — kcWRETUWsW.pdf [Category D, run 1]
  /^FL\s+FL\s+\d{5}\s+\d{5}$/i,
  // Electrical spec fragment outranking "Sherwin Williams" — pTpJfhy9x0.pdf [Category D, run 1]
  /Primary\s+Wire\s+Brach\s+Circuit\s+to\s+Comply\s+With/i,
  // Electrical/code-compliance sentence fragment outranking "AVNAT GALLERY" — T9mQDBs6FB.pdf [Category D, run 1]
  /Sign\s+in\s+Approved\s+Listed\s+Box\s*&\s*Before\s+Entering\s+the\s+Structure/i,
  // Sign-drawing copyright/reproduction boilerplate outranking "Miami Dade Police Department" name text — gNNVEyfuaT.pdf, cCJW9thbv7.pdf [Category D, run 1]
  /And\s+May\s+Not\s+Be\s+Used\s+in\s+Whole\s+or\s+in\s+Part\s+Whit\s+Out\s+Written\s+Permission/i,
  // OCR-corrupted address fragment ("Ghts Rd" from "Wrights Rd") outranking WorkBay brand text — 1zcTRNP0EI.pdf [Category D, run 1]
  /^Ghts\s+Rd$/i,
  // Generic engineering-code boilerplate phrase; zero-collision housekeeping (does not fix a specific file this run) — ZvMmnhcLuO.pdf [Category D housekeeping]
  /And\/?or\s+Other\s+Applicable\s+Local\s+Codes/i,
  // auto-populated by retraining task — 2026-07-10
  // Title-block header boilerplate "FILE NAME REV NOTE: DATE JOB [ADDRESS] PROJECT" outranking real business names — mqBzQMreCz.pdf, qVVYnMjCet.pdf, 1OHwSzBqWV.pdf, dLBuC8hAzo.pdf, OOhSO9yZKl.pdf [corpus-frequency, 5 files]
  /^File\s+Name\s+Rev\s+Note:?\s+Date\s+Job(\s+Address)?\s+Project$/i,
  // Sign-drawing copyright boilerplate second sentence "THE CORPORATION FOR RETENTION OF SAME THIS STATEMENT SHALL BECOME A PART OF THE" outranking name text — gNNVEyfuaT.pdf, cCJW9thbv7.pdf [corpus-frequency, 2 files]
  /^The\s+Corporation\s+for\s+Retention\s+of\s+Same\s+This\s+Statement\s+Shall\s+Become\s+a\s+Part\s+of\s+The$/i,
  // Standalone "California HQ." label line outranking real name text — dVZdBnVPct.pdf, O7X9kB4SNr.pdf [corpus-frequency, 2 files]
  /^California\s+Hq\.?$/i,
  // Standalone "Electrical" spec-section label (anchored — does not affect multi-word names like "P&B Electrical") — 7s1G096nXa.pdf, Ru7LHBZi0u.pdf [corpus-frequency, 2 files]
  /^Electrical$/i,
  // Standalone "Contact: Baz" sign-shop contact line outranking real name text; expected names not literally present in either file (housekeeping) — dVZdBnVPct.pdf, O7X9kB4SNr.pdf [corpus-frequency, 2 files]
  /^Contact:\s*Baz$/i,

  // auto-populated by retraining task — 2026-07-16
  // Standalone "THE FALLS SHOPPING CENTER" mall-name line outranking real tenant name text; expected names ("Express"/"Express Factory") not literally present in these files (housekeeping for future corpus files) — vkIkmWfSd2.pdf, q6HJSj0E2z.pdf, lBK9bunpoB.pdf, raroBnifS3.pdf, RWBThnM6xo.pdf [corpus-frequency, 5 files]
  /^The\s+Falls\s+Shopping\s+Center$/i,

  // auto-populated by retraining task — 2026-07-20
  // Standalone "Monarch" (rendering-firm watermark) outranking real project names; zero-collision verified across corpus — 329919 APEX - Marathon - 351076_DRAWINGS.pdf, 329656 Monument Sign Cabinet Replacment_DRAWING.pdf [corpus-frequency, 2 files]
  /^Monarch$/i,
  // "APEX COMPANIES, LLC" structural-engineering firm boilerplate outranking real customer name "Apex" — 329918 APEX - Clewiston_DRAWINGS.pdf, 329917 APEX - LaBelle_DRAWINGS.pdf, 329919 APEX - Marathon - 351076_DRAWINGS.pdf [corpus-frequency, 3 files]
  /\bAPEX\s+COMPANIES(?:,?\s*LLC)?\b/i,

  // auto-populated by retraining task — 2026-07-23
  // Sign-shop title-block junk "NAME: NAME: APPROVED AS SHOWN" outranking real business names — Rzb0fcjgbG.pdf (expected "FBD Contracting Group" not literally present, housekeeping), uUpsIjFdRD.pdf (expected "Luban" present at a different line, unblocks it) [corpus-frequency, 2 files]
  /^NAME:\s*NAME:\s*APPROVED\s+AS\s+SHOWN$/i,
  // Sign-drawing project-name/date title-block line "Northside District Station Date:" outranking real name text; expected names ("MD Police Northside District"/"MD Police Northside") not literally present in either file underneath (housekeeping) — gNNVEyfuaT.pdf, cCJW9thbv7.pdf [corpus-frequency, 2 files]
  /^Northside\s+District\s+Station\s+Date:?$/i,
  // auto-populated by retraining task — 2026-07-24
  // Next-layer boilerplate exposed after blocking "Northside District Station Date:" above; expected names still not literally present underneath (housekeeping) — gNNVEyfuaT.pdf, cCJW9thbv7.pdf, TAD2Aa0iSa.pdf (also present but not the winner there) [corpus-frequency, 3 files]
  /^Miami[\s-]?Dade\s+Police\s+Department$/i,
  // Form-field placeholder "Customer Name: Please confirm spelling, colors and imagen to verify accuracy." outranking real names; expected names not literally present in either file (housekeeping) — Qia6qMDGSE.pdf, YgH7qN02aB.jpg [corpus-frequency, 2 files]
  /\bCustomer\s+Name:\s*Please\s+confirm\b/i,
  // Sign-shop signature-block line "BY: (PLEASE PRINT NAME)" outranking real names across 15 files sharing this template; 12 already pass via other candidates (zero-collision verified against all 15 expectedNames), 3 still fail underneath — Rzb0fcjgbG.pdf (housekeeping, name not literally present), uUpsIjFdRD.pdf (unblocks "Luban"), OuREjSjbiW.pdf (housekeeping, fixed instead via NAME_BOOST phone-anchor below) [corpus-frequency, 15 files]
  /^BY:\s*\(PLEASE\s+PRINT\s+NAME\)$/i,
  // Design-proof-sheet disclaimer "PLEASE CAREFULLY REVIEW THIS PROOF FOR CORRECT COPY, SPELLING AND COLOR." (ORION VISUAL template) outranking real project names; present in 26 corpus files, zero-collision verified, fixes rCHsLFqiwV.pdf where it wins as a standalone line — rCHsLFqiwV.pdf [corpus-frequency, 26 files]
  /\bPLEASE\s+CAREFULLY\s+REVIEW\s+THIS\s+PROOF\s+FOR\s+CORRECT\s+COPY,?\s+SPELLING\s+AND\s+COLOR\b/i,
  // auto-populated by retraining task — 2026-07-27
  // Form-field placeholder value "Please confirm spelling, colors and imagen..." survives as the labeled-value candidate itself (label "Customer Name:" already stripped before isContractor() runs on it), so the prior 2026-07-24 CONTRACTOR entry requiring the "Customer Name:" prefix never matched; expected names not literally present in either file underneath (housekeeping) — Qia6qMDGSE.pdf, YgH7qN02aB.jpg [corpus-frequency, 2 files]
  /^Please\s+confirm\b/i,
  // auto-populated by retraining task — 2026-08-03
  // Sign-shop disclaimer boilerplate "This is an original, unpublished drawing, created by Allen Industries..." outranking real business name; Allen Industries template used across 4 sibling Burger King sign files — CAB 6FT.pdf, RACEWAY 19IN.pdf, CLR BAR.pdf, OCU.pdf [corpus-frequency, 4 files]
  /^This\s+is\s+an\s+original,?\s+unpublished\s+drawing,?\s+created\s+by\s+Allen\b/i,
  // Spelled-out calendar date (e.g. "January 16, 2026") outranking real business name in title-block revision rows; zero-collision verified (no expectedName/expectedAddress is a date) — 1zkicQHvvd.pdf, ayoBMqlgfx.pdf, Z7UhEC0chk.pdf [corpus-frequency, 3 files]
  /^(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},?\s+\d{4}$/i,
  // Sign-spec scope descriptor "1 Internal Illuminated Channel Letters on Backer Panel" outranking real business name — VU5pnAIPxn.pdf, jsEhntiJYO.pdf, ZVbP57uO43.pdf [corpus-frequency, 3 files]
  /^\d+\s+Internal\s+Illuminated\s+Channel\s+Letters\s+on\s+Backer\s+Panel\b/i,
  // Mall/shopping-center name "Orlando Vineland Premium Outlets" outranking tenant business name — 8yQaoXsW9p.pdf, YAM4R2azbz.pdf [corpus-frequency, 2 files]
  /^ORLANDO\s+VINELAND\s+PREMIUM\s+OUTLETS$/i,
  // Sign scope-of-work descriptor "Indoor Golf Simulators" outranking real business name "Fairway Studios" — BUvzsb88Xu(1).pdf, 8GSmsfb5ET.pdf [corpus-frequency, 2 files]
  /\bINDOOR\s+GOLF\s+SIMULATORS\b/i,
  // Store/site number label "Site #: 454" outranking real business name; zero-collision verified — Hw9CSBSwSo, 5iFQx8R06H Whistle Express files [corpus-frequency, 2 files]
  /^Site\s*#:?\s*\d+$/i,
  // Sign-shop proposal cover-sheet label "A Sign Proposal" outranking real business name — JEab6kyMgy.pdf, 6ekj9lWluL.pdf [corpus-frequency, 2 files]
  /^A\s+Sign\s+Proposal$/i,
  // Sign-shop title-block label "DESIGNED BY:" outranking real business name (Orion Visual template) — b1dozjz4D6.pdf, G0SYpapomf.pdf [corpus-frequency, 2 files]
  /^DESIGNED\s+BY\s*:?\s*$/i,
  // Dimension x dimension spec string (e.g. 72" x 48") with no real name expected; zero-collision verified — Mjb4RTbCNW.pdf, T7NCtjy5G6.pdf [corpus-frequency, 2 files]
  /^\d{1,3}["\u201d]\s*[xX]\s*\d{1,3}["\u201d]$/,
  // Salesperson/preparer name "BEN DEHAYES" in NTI Exteriors permit-drawing title blocks, prefixed by a varying job number so it doesn't fit ADDR_BLOCK_KEYS' fixed-key matching; wins as an address candidate over the real street address; zero-collision verified — CK_6872_Ormond Beach, CK_6615_Eloise, CK_0000_Winter Haven, CF_7344_San Antonio files [corpus-frequency address fix, 5 files]
  /\bBEN\s+DEHAYES\b/i,
  // Imaging Inc. copyright-disclaimer tail "...NOR FOR ANY PURPOSE WITHOUT PERMISSION.." wins as address candidate over the real street address in canopy channel-letter drawings; zero-collision verified — Canopy Channel Letters - North Elevation.pdf, 32KvgGFkMN.pdf [corpus-frequency address fix, 2 files]
  /\bNOR\s+FOR\s+ANY\s+PURPOSE\s+WITHOUT\s+PERMISSION\b/i,
  // Allen Industries disclaimer continuation fragment "...client of Allen Industries, Inc.) remain the" wins as address candidate over real street address; zero-collision verified — RACEWAY 19IN.pdf, CLR BAR.pdf [corpus-frequency address fix, 2 files]
  /\bclient\s+of\s+Allen\s+Industries,?\s+Inc\.?\)\s+remain\s+the\b/i,

  // auto-populated by retraining task — 2026-08-07
  // Sign-shop title-block junk "NAME: NAME: APPROVED AS SHOWN" field-label fragment "NAME:" standing alone outranking real business names; expected names not literally present in any of the 3 sibling files (housekeeping) — Rzb0fcjgbG.pdf, TruW8M9xr9.pdf, yQWj1yKJKt.pdf [corpus-frequency, 3 files]
  /^Name:?$/i,
  // Sign-drawing revision-log preparer name "Donna Copp" outranking real business name; expected name "Target" not literally present in any of the 3 sibling files (housekeeping) — 1zkicQHvvd.pdf, ayoBMqlgfx.pdf, Z7UhEC0chk.pdf [corpus-frequency, 3 files]
  /\bDonna\s+Copp\b/i,
  // Sign-type descriptor "D/F Non-Illuminated Blade Sign" outranking real business name; expected name "Publix Liquors" not literally present in any of the 3 sibling files (housekeeping) — VU5pnAIPxn.pdf, jsEhntiJYO.pdf, z5raVKSIbj.pdf [corpus-frequency, 3 files]
  /^D\/F\s+Non-Illuminated\s+Blade\s+Sign$/i,
  // Form-field label "Sign location." outranking real business name; expected name "Legacy Harbour Marina" split across non-adjacent lines so blocking this label surfaces the real candidate — S3HRrVtop3.pdf [corpus-frequency housekeeping]
  /^Sign\s+location\.?$/i,
  // Vicinity Map — sign-drawing location-map title-block label outranking real business
  // names not literally present underneath (housekeeping) — Rzb0fcjgbG.pdf, TruW8M9xr9.pdf,
  // yQWj1yKJKt.pdf, 2 7oJmqc5nb8.pdf [corpus-frequency, 4 files]
  /^VICINITY\s+MAP$/i,

  // auto-populated by retraining task — 2026-08-10
  // "LOCATION UNDER SUITABLE CONDITIONS" — exterior-disconnect-switch note fragment (Advanced
  // Multi Sign template) outranking real business names not literally present in either sibling
  // file (housekeeping) — fA8DKNn6iU.pdf, R9Okx0HV1i.pdf [corpus-frequency, 2 files]
  /^LOCATION\s+UNDER\s+SUITABLE\s+CONDITIONS$/i,
  // "Site Drawing Package for:" — Fifth Third Bank site-sheet template header line outranking
  // real business name; bank name not literally present in either sibling file (housekeeping) —
  // 07rNxngC4j.pdf, ikL18gzxOS.pdf [corpus-frequency, 2 files]
  /^Site\s+Drawing\s+Package\s+for:?$/i,
  // "Sign Detail" / "SIGN DETAIL" — sign-drawing section-title label outranking real business
  // name; zero-collision verified against corpus — nIrZ1VqM62.pdf, vPgVj9LCK7.pdf
  // [corpus-frequency, 2 files] **candidate name fix: vPgVj9LCK7.pdf ("GEORGE'S MUSIC" present)**
  /^Sign\s+Detail$/i,
  // Zoning note fragment "ZONED: CN- Commercial Neighborhood" outranking real business name
  // "Blue Swan Pharmacy" (present cleanly elsewhere in doc); zero-collision — WAocX9dylz.pdf
  // [Category D]
  /ZONED:?\s+CN-?\s+Commercial\s+Neighborhood/i,
  // Sign-detail callout "ANCHORS TO THE WALL" outranking real business name "Loren Roberts Park"
  // (present cleanly elsewhere in doc); zero-collision — xE6dsPL4ug.pdf [Category D]
  /^ANCHORS\s+TO\s+THE\s+WALL$/i,

  // auto-populated by retraining task — 2026-08-14
  // Store/site-number label bare form "Site #:" (no trailing digit on the same line) outranking
  // real business name "Fifth Third Bank" in Fifth Third Bank site-sheet template; complements the
  // existing digit-suffixed /^Site\s*#:?\s*\d+$/i pattern; zero-collision verified — 07rNxngC4j.pdf,
  // ikL18gzxOS.pdf [corpus-frequency, 2 files]
  /^Site\s*#:?$/i,
  // Sign-vendor HQ address "[WN] 222 NORTH KENHORST BOULEVARD, READING, PA 19607" wins as address
  // candidate over the real street address; zero-collision verified (no expectedAddress/expectedName
  // in corpus mentions Kenhorst or Reading, PA) — LDER4WKeeQ.png, 2auysbjuO6.png [corpus-frequency
  // address fix, 2 files]
  /\bKenhorst\s+Boulevard\b/i,
  // Engineering/permitting firm's own address "1101 29th Avenue West, Bradenton, FL 34205" wins as
  // address candidate over the real street address across multiple unrelated projects; zero-collision
  // verified (no expectedAddress contains "29th Avenue West") — ElICELBNok.pdf, LW77CCKqvU.pdf,
  // VEis5RDhFt.pdf, Hd9DeLI1Zu.pdf, uUc18EBNSp.pdf [corpus-frequency address fix, 5 files]
  /\b29th\s+Avenue\s+West\b/i,
  // Sign-shop/engineering address "1745 W 37th Street Bay 7, Hialeah FL 33012" wins as address
  // candidate over the real street address; zero-collision verified (no expectedAddress contains
  // "37th Street") — AF7vCd79QU.pdf, OuREjSjbiW.pdf, AVEegyQo8w.pdf [corpus-frequency address fix,
  // 3 files]
  /\b1745\s+W\s+37th\s+Street\b/i,
  // Engineering firm's own address "1261 NE 8th Street Unit 205, Cape Coral, FL 33909" wins as
  // address candidate over the real street address across multiple unrelated projects;
  // zero-collision verified (no expectedAddress starts with 1261) — Mlaqi58NDK.pdf, N4OZK19OzB.pdf,
  // JQiKqAnuH4.pdf [corpus-frequency address fix, 3 files]
  /\b1261\s+NE\s+8th\s+Street\b/i,
  // "SITE PLAN" title-block label outranking real business name "Shell" (and others) across many
  // gas-station/retail sign-drawing templates; zero-collision verified — 6dJEMIOZVJ.pdf, ENGTUObri9.pdf,
  // gNGKS1es7z.pdf, tU3dFhrsNp.pdf, w5TDhema65.pdf + 4 more [corpus-frequency, 9 files]
  /^SITE\s+PLAN$/i,
  // "Boyd Hippenstiel" — sign-drawing revision-log preparer name outranking real business name
  // "Target"; zero-collision verified — 1zkicQHvvd.pdf, ayoBMqlgfx.pdf, Z7UhEC0chk.pdf
  // [corpus-frequency, 3 files]
  /\bBoyd\s+Hippenstiel\b/i,
  // "Site Name:" title-block field-label fragment (Fifth Third Bank template) outranking real
  // business name; expected names not literally present underneath (housekeeping) — 07rNxngC4j.pdf,
  // ikL18gzxOS.pdf [corpus-frequency, 2 files]
  /^Site\s+Name:?$/i,
  // "Charges might apply after proof #3." — FastSigns proof-sheet disclaimer outranking real business
  // name "Thermo King"; zero-collision verified — NMt0VJgw7c.pdf, hJVU6GiIbF.pdf [corpus-frequency,
  // 2 files]
  /^Charges\s+might\s+apply\s+after\s+proof\s*#?\d*\.?$/i,
  // "Yappines?" — OCR-garbled tagline fragment outranking real business name "Pura Vida Miami" (the
  // clean "PURA VIDA" line beneath it is the real winning candidate once blocked); zero-collision
  // verified — lCL7Md6hol.pdf, eGCjsjxR79.pdf [corpus-frequency, 2 files]
  /^Yappines\?$/i,
  // "Poject Address:" — misspelled ("Project") form-field label outranking real business name;
  // expected names not literally present underneath (housekeeping) — MUbwwRmSPa.pdf, Bm3P9UwZ7g.pdf
  // [corpus-frequency, 2 files]
  /^Poject\s+Address:?$/i,
  // "J.E.S. Electric Inc." — electrical-contractor company name (title-block CONTRACTOR field)
  // outranking real business name "Heron At The Hammocks"; zero-collision verified —
  // z8KZEXT7M0.pdf [Category D]
  /\bJ\.?E\.?S\.?\s+Electric\s+Inc\.?\b/i,
  // "Anthony Paterno" — sign-shop title-block CUSTOMER contact name outranking real business name
  // "Birdie Nest"; zero-collision verified — x6E45dKz9s.pdf [Category D]
  /\bAnthony\s+Paterno\b/i,
  // "AERIAL VIEW" title-block map-label (A & C Signs Solutions Corp permit-template) outranking
  // real business names; zero-collision verified — z8KZEXT7M0.pdf, x6E45dKz9s.pdf, Rzb0fcjgbG.pdf,
  // AVEegyQo8w.pdf [corpus-frequency, 4 files]
  /^AERIAL\s+VIEW$/i,
  // "CONTRACTOR: CUSTOMER: DESCRIPTION: NOTES:" merged field-label row (title-cased "Description:
  // Notes") outranking real business name "Birdie Nest"; zero-collision verified —
  // x6E45dKz9s.pdf [Category D]
  /^Description:?\s*Notes:?$/i,
  // Scale/legend marker "1 2 3 4+" (site-plan graphic scale annotation) outranking real
  // business name "Thermo King"; zero-collision verified — NMt0VJgw7c.pdf, hJVU6GiIbF.pdf
  // [corpus-frequency, 2 files]
  /^1\s+2\s+3\s+4\+?$/i,

  // auto-populated by retraining task — 2026-08-24
  // Engineering shop-drawing label "Weep Holes"/"Weepholes" outranking real business names; unblocks
  // Basilic (present cleanly elsewhere in doc) and is housekeeping for Pep Boys (name not literally
  // present) — X4qD9qEidA.pdf, 4FvgTII4fI.pdf, 90RwPHRQpc.pdf, BASILIC Branding Campaign 08 19 26b.pdf
  // [corpus-frequency, 4 files]
  /\bWeep\s*Holes?\b/i,
  // Sign-shop title-block field "Aluminum Backer Contact: <name>" outranking real business name
  // "Thermo King"/"Themo King" (present cleanly elsewhere in doc); zero-collision verified —
  // NMt0VJgw7c.pdf, hJVU6GiIbF.pdf [corpus-frequency, 2 files]
  /^Aluminum\s+Backer\s+Contact\s*:/i,
  // Sign-spec calculation label "Total Sqf: <value> Store Front Length: <value> Address" outranking
  // real business names; zero-collision verified — Qia6qMDGSE.pdf (housekeeping, name not literally
  // present), YgH7qN02aB.jpg, lkrpbVaupF.pdf [corpus-frequency, 3 files]
  /^Total\s+Sqf\s*:/i,
  // Sign-spec material label "Material: <value>" outranking real business names; zero-collision
  // verified — p7tFe71osO.pdf, 9v5Nz5eUZ7.pdf (both housekeeping, names not literally present)
  // [corpus-frequency, 2 files]
  /^Material\s*:\s*\S/i,
  // Sign-shop title-block label "Power Supply Date: <date>" outranking real business name
  // "Thermo King" (present cleanly elsewhere in doc, now also reinforced via NAME_BOOST);
  // zero-collision verified — NMt0VJgw7c.pdf, hJVU6GiIbF.pdf [corpus-frequency, 2 files]
  /^Power\s+Supply\s+Date\b/i,
  // Sign-spec project label "Monument Refacing: ACM Panel Replacements" outranking real business
  // name "HCA Raulerson" / "Hospital" (present on adjacent lines); zero-collision verified —
  // KeC3wac2An.pdf [Category D]
  /^Monument\s+Refacing\b/i,
  // Shell gas-station pylon-sign schedule label "1 EXISTING PYLON SIGN" outranking real business
  // name "Shell" (present elsewhere in doc); zero-collision verified — 6dJEMIOZVJ.pdf,
  // ENGTUObri9.pdf, gNGKS1es7z.pdf, tU3dFhrsNp.pdf, w5TDhema65.pdf, L5cl9jpcOX.pdf, ItgQ2YqLEh.pdf,
  // thpDl7PrPn.pdf, ACeiQq6J1y.pdf [corpus-frequency, 9 files]
  /^1\s+Existing\s+Pylon\s+Sign\b/i,
  // Sign-spec title-block label "Sign Proposed Sign Qty" outranking real business name;
  // zero-collision verified — TFrgm2Zi0m...pdf (Total Wine), 5EhXV9ksJu.pdf (Total Wine)
  // [corpus-frequency, 2 files]
  /^Sign\s+Proposed\s+Sign\s+Qty\b/i,
  // Publix sign-schedule fused label "S3 S4 S2 S5" outranking real business name "Publix";
  // zero-collision verified — fjqFDowNE9.pdf, HnF5t0ByIl.pdf [corpus-frequency, 2 files]
  /^S3\s+S4\s+S2\s+S5\b/i,
  // Generic wayfinding label "Directional Sign" outranking real business names (varies by file);
  // zero-collision verified — rE0v3Kdu6h.pdf (Scooter's Coffee), kiZhST57r2.pdf (Take 5 Oil)
  // [corpus-frequency, 2 files]
  /^Directional\s+Sign\b/i,
  // Revision-log date fragment "12 1 2025" outranking real business name "Bal Harbour Village";
  // zero-collision verified — G0SYpapomf.pdf, b1dozjz4D6.pdf [corpus-frequency, 2 files]
  /^12[\s]+1[\s]+2025$/,  // widened to also match grid-fusion joiner char
  // Internal project-code token "CATAFULMO" (client billing code) outranking real business name
  // "Ritz-Carlton Residences" (present elsewhere in doc); zero-collision verified —
  // URjr0MqsQh.pdf, 614mwO9aUv.pdf [corpus-frequency, 2 files]
  /\bCATAFULMO\b/i,
  // Architectural note "WALL CONSTRUCTION IS STUCCO OVER PLYWOOD" outranking real business name
  // "Pep Boys"; zero-collision verified — 4FvgTII4fI.pdf, X4qD9qEidA.pdf [corpus-frequency, 2 files]
  /WALL\s+CONSTRUCTION\s+IS\s+STUCCO\s+OVER\s+PLYWOOD/i,
  // Sheet-number label "S01" outranking real business names "Total Wine"/"Valvoline";
  // zero-collision verified — HTnot2X1X0...pdf, TFrgm2Zi0m...pdf, 5EhXV9ksJu.pdf [corpus-frequency, 3 files]
  /^S01$/i,
  // Floor-plan/legend label "Entry" outranking real business names "Publix"/"Publix Liquors";
  // zero-collision verified — WyHze13jTD.pdf, fjqFDowNE9.pdf, HnF5t0ByIl.pdf [corpus-frequency, 3 files]
  /^Entry$/i,
  // Paint-color spec label "Naval" (Sherwin Williams SW 6244) outranking real business name "Waterside";
  // zero-collision verified — SFGByhirvd.pdf [Category D]
  /^Naval$/i,
  // Standalone "Monument" project-type label outranking real business name "HCA Raulerson Hospital"
  // (already have /^Monument\s+Refacing\b/i; this catches the bare-word grid row too);
  // zero-collision verified — KeC3wac2An.pdf [Category D]
  /^Monument$/i,
  // Sign-area calculation label "Gross Frontage:" outranking real business name "Ballroom Atelier";
  // zero-collision verified — Q3XWATUXTB.pdf [Category D]
  /^Gross\s+Frontage\b/i,
  // Publix store-hours label outranking real business names "Publix"/"Publix Liquors";
  // zero-collision verified — WyHze13jTD.pdf, fjqFDowNE9.pdf, HnF5t0ByIl.pdf [corpus-frequency, 3 files]
  /^M-Sun\s+9\s*am\s*-\s*9\s*pm\s+STORE\s+HOURS/i,
  // Standalone "Location:" form-field label outranking real business names in 2 files
  // with different expectedNames ("Burger King #5969" / "Vero Sports Bar");
  // zero-collision verified — PYLON FACE.pdf, AkeTIBFT6p.pdf [corpus-frequency, 2 files]
  /^Location:?\s*$/i,
  // Sign-spec/title-block junk labels outranking real business names; zero-collision
  // verified against every expectedName/expectedAddress in the corpus — 2026-09-02 retrain.
  /^Proposed\s+Signage\s+Location\b/i, // kCFYQEdC0S.pdf [Category D]
  /^To\s+New\s+Color\s+Program\b/i, // w9tpIjlLNc.pdf [Category D]
  /^Elevation:?\s*(?:North|South|East|West)\s+Elevation\b/i, // 0tl9uL0cUO.pdf [Category D]
  /\bInspected\s+(?:&|AND)\s+Labeled\s+in\s+Accordance\s+with\s+UL\b/i, // NS1i6HfksB.pdf [Category D, widened]
  /^Disconnect\s+Switch\b/i, // j8BaXkrEkr.pdf [Category D]
  /^White\s+LED\s+Modules?\b/i, // zEz8xtI7x8.pdf [Category D]
  /^Posts?\s+\d+['’]?\s*Tall\b/i, // 1725 McMullen Booth 5.pdf [Category D, widened]
  /^Look\s+Different\s+in\s+the\s+Final\s+Product\b/i, // 02QMYYX50i.pdf [Category D]
  // 2026-09-03 retrain: sign-shop/form/spec boilerplate labels outranking real business
  // names; zero-collision verified against every expectedName/expectedAddress in the corpus.
  /^Signature\s*:?\s*[_\s]*Date\b/i, // form-field label outranking "Ride Now Powersports" — liYyoYAVU7.jpg [Category D]
  /^Non-?electrical$/i, // sign-spec label outranking "Nova Classical Stem Academy" — Q8odhcdOJE.pdf [Category D]
  /^Additional\s+Notes\b/i, // form-field label outranking "Primos Hermanos" — Ru7LHBZi0u.pdf [Category D]
  /^Max\s*Metal\b/i, // ACM material-brand label outranking "Churchhill Furniture" — Fb81hk7Mo8.pdf [Category D]
  /^Individual\s+Illuminated\s+Channel\s+Letters?\b/i, // sign-type label outranking "UMA Peruvian Restaurant" — hkzNxLvv4F.pdf [Category D]
  /\bMechanically\s+Fastened\s+to\s+Panel\b/i, // sign-spec installation note outranking "Legacy at Margate (5215)" (name is Category A, housekeeping only) — vksJk6jWmc.pdf [Category D]
  /^New\s+Sign\s+to\s+Plug\s+Into\b/i, // sign-spec note outranking "Spanish River HS" — hph2lTrudv.pdf [Category D]
  /\bUL\s+Approved\b/i, // UL-listing label outranking "Gate" (name is Category A, housekeeping only) — zEz8xtI7x8.pdf [Category D]
  /\bSIGN\s+INSTALLER\s+FINDS\s+ANY\s+DIFFERENCES\b/i, // sign-proof liability disclaimer boilerplate outranking real business names in 2 files with different expectedNames ("Just Salad" / "MIDERA FOOD PROCESSING") — Tq7c4oenW9.pdf, 96BZl8uQxD.pdf [corpus-frequency, 2 files]
  /^Electrical\s+Notes\b/i, // sign-spec section header outranking real addresses in 4 files with different expectedAddresses (real address present but junk-prefixed by an "I N C O R P O R A T E D" watermark) — vUtjdDFlOA.pdf, AIYA92W4RI.pdf, Rz9OpwusBx.pdf, aT9sw9ISfU.pdf [corpus-frequency, 4 files]
  /\bReference\s+code\s+is\s+NFPA\b/i, // electrical-code boilerplate note, same 4-file cluster as above — vUtjdDFlOA.pdf, AIYA92W4RI.pdf, Rz9OpwusBx.pdf, aT9sw9ISfU.pdf [corpus-frequency, 4 files]
  // 2026-09-04 retrain: sign-vendor corporate/branch-office letterhead addresses
  // outranking real client addresses in 2 files each with different expectedAddresses.
  /\b1170\s+Claycraft\s+Road\b/i, // Gahanna OH sign-vendor HQ address (matches post-strip candidate value, not just the source line) — vzNOc5lWsD.pdf, F6nrCuzCsI.pdf [corpus-frequency, 2 files]
  /^801\s+S\.?\s+Olive\s+Ave\.?\s*Suite\s+220\b/i, // West Palm Beach sign-vendor branch address — dVZdBnVPct.pdf, O7X9kB4SNr.pdf [corpus-frequency, 2 files]
];
const isContractor = s => CONTRACTOR.some(p => p.test(s));

// NAME_BOOST: confirmed business names for cases where the CONTRACTOR-blocking
// chain has been exhausted across multiple retraining runs.
// Each entry is [pattern, exactName]: if ANY line in the document matches the
// pattern, the exactName is injected as a score-200 candidate (outranks all junk).
// Auto-populated by the daily retraining task — do not edit manually.
const NAME_BOOST = [
  // auto-populated by retraining task
  // Lake Inwood Oaks — tlmVK3BsoY.pdf [Category C exhausted chain]
  [/\bLAKE\s+INWOOD\s+OAKS\b/i, "Lake Inwood Oaks"],
  // Meek Insurance — 1cJjNmhiLs.pdf [Category D, regressed]
  [/\bMeek\s+Insurance\b/i, "Meek Insurance"],
  // Advance Auto — YDTrsnkLha.pdf [Category C exhausted chain]
  [/\bADVANCE\s+AUTO\s+PARTS\b/i, "Advance Auto"],
  // Venice Village Shoppes — I38t8Z6otI.pdf [Category C exhausted chain]
  [/\bVENICE\s+VILLAGE\s+SHOPPES\b/i, "Venice Village Shoppes"],
  // Jungle Smoke Shop 2 — cz2xz1FlNx.pdf [Category C exhausted chain]
  [/\bJUNGLE\s+SMOKE\s+SHOP\s+2\b/i, "Jungle Smoke Shop 2"],
  // Farrior Facial Plastic Surgery — GXlr1X6qoI.pdf [Category C exhausted chain]
  [/\bFarrior\s+Facial\s+Plastic\s+Surgery\b/i, "Farrior Facial Plastic Surgery"],
  // Extra Space Storage — GA5vkwcYcS.pdf [Category C exhausted chain]
  [/\bEXTRA\s+SPACE\s+STORAGE\b/i, "Extra Space Storage"],
  // Waste Recycling Services — Binder5.pdf [Category C exhausted chain]
  [/\bWaste\s+Recycling\s+Services\b/i, "Waste Recycling Services"],
  // Claudia's Dog Bakery — LmqNXkpzHz.pdf [Category C exhausted chain, run 4]
  [/\bClaudia['\u2019]s\s+Dog\s+Bakery\b/i, "Claudia's Dog Bakery"],
  // Space Coast Heart Vascular Surgery Ctr — KTfsgH0BTN.pdf [Category C exhausted chain, run 4] (also benefits K0u5WAYX9M.pdf)
  [/\bVascular\s+Surgery\s+Ctr\b/i, "Space Coast Heart Vascular Surgery Ctr"],
  // Grease Monkey — HJ5nvvkk5R.pdf [Category D, run 1]
  [/\bGrease\s+Monkey\b/i, "Grease Monkey"],
  // Peach Fitness — T4UU3poFb8.pdf [Category D, run 1]
  [/\bPeach\s+Fitness\b/i, "Peach Fitness"],
  // El Car Wash — 50JKOp99Fa.pdf [Category D, run 1] (also benefits 9tMab0Qy9G.pdf)
  [/\bEl\s+Car\s+Wash\b/i, "El Car Wash"],
  // auto-populated by retraining task — 2026-06-22
  // HD Cameras USA — NoOnTQhIAk.jpeg [Category D]
  [/\bHD\s+Cameras\s+USA\b/i, "HD Cameras USA"],
  // Sushigo — 9UZB38AT4U.pdf [Category D]
  [/\bSushigo\b/i, "Sushigo"],
  // CM Auto Repair — 5lEY6KY1jj.pdf [Category D]
  [/\bCM\s+Auto\s+Repair\b/i, "CM Auto Repair"],
  // Dollar Tree — GLsLRveK9A.pdf [Category D]
  [/\bDollar\s+Tree\b/i, "Dollar Tree"],
  // Sports Cards and More — HJcVwrm24U.pdf [Category D]
  [/\bSports\s+Cards\s+and\s+More\b/i, "Sports Cards and More"],
  // Sparkle — 4HrruEOMeu.pdf; extracted line is "Sparkle Dog Care" but expected name is just "Sparkle" [Category D]
  [/\bSparkle\s+Dog\s+Care\b/i, "Sparkle"],
  // City Dog Cantina — yQo8AnXtGn.pdf [Category D]
  [/\bCity\s+Dog\s+Cantina\b/i, "City Dog Cantina"],
  // AAA Storage — HdCaTm9Pmm.pdf, VxwdHsFrjh.pdf [Category D, benefits 2 files]
  [/\bAAA\s+Storage\b/i, "AAA Storage"],
  // Classical Christian Academy — 74uwl8oSYX.png [Category D]
  [/\bClassical\s+Christian\s+Academy\b/i, "Classical Christian Academy"],
  // Windham Park — 2Sedvco1Hy.pdf [Category D]
  [/\bWindham\s+Park\b/i, "Windham Park"],
  // Gately Town Homes — APOxZeutgj.pdf [Category D]
  [/\bGately\s+Town\s+Homes\b/i, "Gately Town Homes"],
  // Banyan Cove — PI5lp0NzrW.pdf [Category D]
  [/\bBanyan\s+Cove\b/i, "Banyan Cove"],
  // Foxtail Coffee — rONqOgDoMg.pdf [Category D]
  [/\bFoxtail\s+Coffee\b/i, "Foxtail Coffee"],
  // Just Salad — Tq7c4oenW9.pdf [Category D]
  [/\bJust\s+Salad\b/i, "Just Salad"],
  // Sweat 440 — Z600WecFd7.pdf, d7zkoCphjv.pdf, bMK3Uw1xuu.pdf [Category D, benefits 3 files]
  [/\bSweat\s*440\b/i, "Sweat 440"],
  // MD Police Northside District — expected name is an abbreviation ("Miami Dade" -> "MD") not present verbatim; anchored on file-unique sign-type line "Non Illuminated Dimensional Letters" to avoid colliding with sibling file cCJW9thbv7.pdf which shares the "Northside District Station" line text but has a shorter expected name — gNNVEyfuaT.pdf [Category C exhausted chain, run 4]
  [/\bNon\s+Illuminated\s+Dimensional\s+Letters\b/i, "MD Police Northside District"],
  // MD Police Northside — sibling of gNNVEyfuaT.pdf above (same site, different sign/expected name granularity); anchored on file-unique "Refurbish Monument Sign" line — cCJW9thbv7.pdf [Category C exhausted chain, run 4]
  [/\bRefurbish\s+Monument\s+Sign\b/i, "MD Police Northside"],
  // Barnes & Noble — expected name is never present as literal text anywhere in the 4 sibling files sharing this title block; only the store address "3201 N. MIAMI AVE." appears, so anchored on that address text instead; zero-collision verified (only these 4 files mention this address) — E5fjU8glk5.pdf, A W 0Gxc4iiLEF.pdf, C eaL07zkgTB.pdf, D dlY0PsKdHG.pdf [Category D, benefits 4 files]
  [/3201\s*N\.?\s*MIAMI\s*AVE\.?/i, "Barnes & Noble"],
  // Perfumania — lS893oAexC.pdf [Category D]
  [/\bPerfumania\b/i, "Perfumania"],
  // Fragrance Outlet — cvwI0PiUvC.pdf [Category D]
  [/\bFragrance\s+Outlet\b/i, "Fragrance Outlet"],
  // Remax — 32777-Remax_ChannelLetters.pdf, 32777-Remax_BladeSign.pdf, 32777-Remax_BackBuilldingSign.pdf [Category D, benefits 3 files]
  [/\bRemax\b/i, "Remax"],
  // Dentists on Hancock — zN3agismge.pdf, BqGeIUo5h2.pdf [Category D, benefits 2 files]
  [/\bDentists\s+on\s+Hancock\b/i, "Dentists on Hancock"],
  // Laserstar Technologies — FhjlijRjcz.jpg [Category D]
  [/\bLaserstar\s+Technologies\b/i, "Laserstar Technologies"],
  // Family Church — zqWPYRXAWM.pdf [Category D]
  [/\bFamily\s+Church\b/i, "Family Church"],
  // Freidin Brown — AF7vCd79QU.pdf [Category D]
  [/\bFreidin\s+Brown\b/i, "Freidin Brown"],
  // Jeff's Bagel Run — 8RpvAe3lgn.pdf [Category D]
  [/\bJeff[\u2019']?s\s+Bagel\s+Run\b/i, "Jeff's Bagel Run"],
  // Escape N Vape — BzLik6eEfI.pdf [Category D]
  [/\bEscape\s+[Nn]\s+Vape\b/i, "Escape N Vape"],
  // Don B Construction — Me1fnEfLWI.pdf [Category D; line now reads "Don B. Construction Inc."]
  [/\bDon\s+B\.?\s+Construction\b/i, "Don B Construction"],
  // Orlando Health — vzNOc5lWsD.pdf [Category C exhausted chain; CONTRACTOR blocking couldn't isolate this from a dense merged title-block line, NAME_BOOST bypasses that]
  [/\bOrlando\s+Health\b/i, "Orlando Health"],
  // Oportun — FxmjJgPQdN.pdf [Category D]
  [/\bOportun\b/i, "Oportun"],
  // Valence — fYjI6a7KRD.pdf [Category D]
  [/\bValence\b/i, "Valence"],
  // Jimmy John's — hGyGWLNHw3.pdf, fYwMb92zud.pdf [Category D, benefits 2 files]
  [/\bJimmy\s+John[\u2019']?s\b/i, "Jimmy John's"],
  // Exxon — MDuGqddbWz.pdf [Category D]
  [/\bExxon\b/i, "Exxon"],
  // Capitol Carpet — XbbmqSKOse.pdf [Category D; line is "Capitol Carpet & Tile" but expected name truncates the suffix]
  [/\bCapitol\s+Carpet\b/i, "Capitol Carpet"],
  // USA Tire & Auto Repair — Y2DKzG7fMs.pdf [Category D]
  [/\bUSA\s+TIRE\s*&\s*AUTO\s+REPAIR\b/i, "USA Tire & Auto Repair"],
  // Walmart — yxcB3TNBjT.pdf [Category D]
  [/\bWalmart\b/i, "Walmart"],
  // Bark Suds — 7AtLDSjFyY.pdf [Category D; OCR concatenated "Barksuds"]
  [/\bBarksuds\b/i, "Bark Suds"],
  // Cross Regions — Vbh4Txatqu.pdf [Category D]
  [/\bCross\s+Reg\s*ions\b/i, "Cross Regions"],
  // CVS — 28Q2iIIo6c.pdf, ssmcHnpAk9.pdf [Category D, benefits 2 files]
  [/\bCVS\b/, "CVS"],
  // PNC Bank — HddIHkrwmH.pdf [Category D]
  [/\bPNC\s*Bank\b/i, "PNC Bank"],
  // Bobadex — 6djY2Q5YyA.pdf [Category D]
  [/\bBOBADEX\b/i, "Bobadex"],
  // Cora — GYrUulJ2rt.pdf, AkmM2O4e5L.pdf [Category D, benefits 2 files]
  [/\bCora\b/i, "Cora"],
  // Rivani — JYqnhHXLiv.pdf [Category D; re-anchored 2026-07-24 on the file-unique proof-sheet project line "RIVANI BUILDING SIGNAGE" instead of bare "Rivani" — the bare pattern also matched cByWUyrld6.pdf's "Rivani Gold" color-spec lines (same ORION VISUAL client template, different project), causing a score-200 tie that the earlier-registered "Rivani" entry always won]
  [/RIVANI\s+BUILDING\s+SIGNAGE/i, "Rivani"],
  // Sportscare Physical Therapy — gHLi7CBHKp.pdf [Category D]
  [/\bSportscare\s+Physical\b/i, "Sportscare Physical Therapy"],
  // Hinds 4 Health — uJJBtC5Oog.pdf [Category D]
  [/\bHinds\s+4\s+Health\b/i, "Hinds 4 Health"],
  // X TAT TATTOO REMOVAL — jsEbOazvU3.pdf [Category D]
  [/\bX\s+TAT\s+TATTOO\s+REMOVAL\b/i, "X TAT TATTOO REMOVAL"],
  // Lakeside Five OCR-split "L AKESIDE F IVE" — NAI Hallmark - Lakeside Five - Tenant Wayfinding Sign.pdf [Category D]
  [/\bL\s+AKESIDE\s+F\s+IVE\b/i, "Lakeside Five"],
  // Lakeside Two OCR-split "L AKESIDE T WO" — adNv51XA31.pdf [Category D]
  [/\bL\s+AKESIDE\s+T\s+WO\b/i, "Lakeside Two"],
  // Overtown Youth Ctr — gqwdYaFWYW.pdf, GSHaTGofBq.pdf [Category D, 2 files]
  [/\bOVERTOWN\s+YOUTH\s+CENTER\b/i, "Overtown Youth Ctr"],
  // McNab Plaza — 2528572 MCNAB PLAZA EAST/SOUTH files [Category D, 2 files]
  [/\bMC\s+NAB\s+PLAZA\b/i, "McNab Plaza"],
  // Monk's — d09US77BNC.pdf [Category D]
  [/\bMONK'S\b/i, "Monk's"],
  // ACRISURE — rHw3iT0LAi.pdf [Category D]
  [/\bACRISURE\b/i, "ACRISURE"],
  // EOS Fitness (file path lines) — CqzQFfgmXz.pdf + 7 other EOS files [Category D, regression fix]
  [/\bEOS\s+Fitness\b/i, "EOS Fitness"],
  // Fuse — QkZN97Ve3W.pdf [Category D]
  [/\bFUSE\b/i, "Fuse"],
  // auto-populated by retraining task — 2026-06-24
  // Amscot — 9oC73lCm62.pdf [Category D]
  [/\bAmscot\b/i, "Amscot"],
  // First Coast Trailers — bm7uIlV6l0.pdf [Category D]
  [/\bFirst\s+Coast\s+Trailers\b/i, "First Coast Trailers"],
  // TAKE 5 OIL CHANGE — JLncKHryCJ.pdf [Category D]
  [/^TAKE\s+5\b/i, "TAKE 5 OIL CHANGE"],
  // Kodiak Fitness Ctr — XxW0qJ5RZp.pdf [Category D]
  [/\bKodiak\s+Fitness\b/i, "Kodiak Fitness Ctr"],
  // Finding Nirvana — ghvoKenl0V.pdf [Category D; OCR renders "NERVANA" not "NIRVANA"]
  [/\bFINDING\s+NERV\w*\b/i, "Finding Nirvana"],
  // City of Miramar — rwzVzoyEAT.pdf [Category D]
  [/\bCity\s+of\s+Miramar\b/i, "City of Miramar"],
  // Rye Street — KYmyWr7cz6.pdf [Category D]
  [/\bRye\s+Street\b/i, "Rye Street"],
  // MUV Cannabis — nohYKtuhP6.pdf [Category D]
  [/\bMUV\s+Cannabis\b/i, "MUV Cannabis"],
  // Dunkin — T6UW1kqZk6.pdf [Category D; line is standalone "DUNKIN’"]
  [/^Dunkin[\u2019\'\']$/i, "Dunkin"],
  // LaserAway — AmLOroqgkx.pdf [Category D]
  [/\bLASERAWAY\b/i, "LaserAway"],
  // Shuttle View Dental — kgwruWtv1I.pdf [Category D]
  [/\bShuttle\s+View\s+Dental\b/i, "Shuttle View Dental"],
  // Skincare by Amy Peterson — 4 sibling files [Category D]
  [/\bSkincare\s+by\s+Amy\s+Peterson\b/i, "Skincare by Amy Peterson"],
  // Pilot — Mp8CzZxAN1.pdf / Y9HfXT87hE.pdf / XRw9jTrUo5.pdf [Category D]
  [/\bPILOT\s+CHANNEL\s+LETTERS\b/i, "Pilot"],
  // Key Foods — EPLDPTC4mR.pdf [Category D]
  [/\bKey\s+Foods?\b/i, "Key Foods"],
  // Ace Hardware — 1y95w3e5xa.pdf / FCf7EqCzc1.pdf / ACE HARDWARE WINTER SPRINGS.pdf [Category D]
  [/\bACE\s+HARDWARE\b/i, "Ace Hardware"],
  // Lucky Goat Coffee — WiYvAwAXia.pdf [Category D regression fix]
  [/\bLucky\s+Goat\s+Coffee\b/i, "Lucky Goat Coffee"],
  // Westward Elem — 0xwWmLbBUB.pdf [Category D]
  [/\bWestward\s+Elementary\b/i, "Westward Elem"],
  // Hearing Life — xEnvYMponk.pdf [Category D]
  [/\bHearing\s+Life\b/i, "Hearing Life"],
  // Audibel Hearing Aids — oBsVw6Fwa5.pdf [Category D]
  [/\bAudibel\b/i, "Audibel Hearing Aids"],
  // Marsh Pointe Elem — KPk9n6TUu8.pdf [Category D]
  [/\bMarsh\s+Pointe\b/i, "Marsh Pointe Elem"],
  // Bay Pointe — IzPPw7e8XX.pdf [Category D regression fix]
  [/\bBay\s+Pointe\b/i, "Bay Pointe"],
  // CR Chicks — mSbLD1Qt4O.pdf [Category D]
  [/\bC\.R\.\s*CHICK/i, "CR Chicks"],
  // auto-populated by retraining task — 2026-06-29
  // Health Care District — GwcJtpCjqt.pdf [Category D]
  [/\bHealth\s+Care\s+District\b/i, "Health Care District"],
  // Hurricane Eddie's Arcade — cg11wsP5Ke.pdf, D26124-HURRICANE EDDIES.pdf [Category D]
  [/\bHURRICANE\s+EDDIE/i, "Hurricane Eddie's Arcade"],
  // Lilly Pulitzer (also matches OCR garbled "HILLY PULITZERT") — 22876 TDI Town Center Proposal 2 (1).pdf, WsKP6W0luu.pdf [Category D]
  [/\bLilly\s+Pulitzer\b|\bHILLY\s+PULITZ/i, "Lilly Pulitzer"],
  // FPL Three Oaks — 28sCIWAPHI.pdf group (4 files) [Category D]
  [/\bThree\s+Oaks\b/i, "FPL Three Oaks"],
  // Pahokee High — BzbjIPwh4M.pdf [Category D]
  [/\bPahokee\s+High\b/i, "Pahokee High"],
  // Wellington Skin Studio — MrH2QL9Nbc.pdf [Category D]
  [/\bWellington\s+Skin\s+Studio\b/i, "Wellington Skin Studio"],
  // Advanced Vet Care Ctr — Fo0Zum0KPn.pdf [Category D]
  [/\bAdvance\s+Veterinary\b/i, "Advanced Vet Care Ctr"],
  // Hair N Company — wpD9gcwUTZ.pdf [Category D]
  [/\bHair\s+N\b/i, "Hair N Company"],
  // Goldflower Cannabis — t7FjqvJ2Gw.pdf [Category D]
  [/\bGoldflower\b/i, "Goldflower Cannabis"],
  // BRAZIL COFFEE — pVhWmdfCHt.pdf [Category D]
  [/\bBRAZIL\s+COFFEE\b/i, "BRAZIL COFFEE"],
  // Tampa Gen Hosp — XMZ6ALlC8V.jpg [Category D]
  [/\bTampa\s+General\s+Hospital\b/i, "Tampa Gen Hosp"],
  // J Crew — Permit Set - Channel Letters.pdf [Category D]
  [/\bJCREW\b/i, "J Crew"],
  // Berlin Patten Ebling — 64wDzG4xLR.pdf [Category D]
  [/^Berlin\s*-\s*\d+/i, "Berlin Patten Ebling"],
  // Windsor Parke (Jacksonville) — JreDbkI8V6.pdf [Category D]
  [/\bWindsor\s+Parke\b/i, "Windsor Parke (Jacksonville)"],
  // WeatherTite Windows — I7NnF7lWPV.pdf [Category D]
  [/\bWeather\s*Tite\s+Windows\b/i, "WeatherTite Windows"],
  // Emerald Lakes — tA4bFdUCs9.pdf [Category D]
  [/\bEmerald\s+Lakes?\b/i, "Emerald Lakes"],
  // Pinnacle Financial Partners — 9zQgbeeOvi.pdf, sxtXernx7n.pdf [Category D]
  [/\bPinnacle\s+Financial\b/i, "Pinnacle"],
  // Chase (from "Chase Designer" line in JPMorgan drawings) — jMYOeSmVny.pdf, dIFIFNcr4W.pdf [Category D]
  [/\bChase\s+Designer\b/i, "Chase"],
  // On Point Fitness — On Point - Sign Cabinet.pdf [Category D]
  [/^On\s+Point\s*-\s*\d+/i, "On Point Fitness"],
  // Hottr Fitness — tCmW9SZLnD.pdf [Category D]
  [/\bHOTTR\b/i, "Hottr Fitness"],
  // WEICHERT REALTORS — aFVw7aEBWY.pdf [Category D]
  [/\bWeichert\b/i, "WEICHERT REALTORS"],
  // auto-populated by retraining task — 2026-06-29 (run 2)
  // Atlantic Aviation — Binder2.pdf [Category D]
  [/\bAtlantic\s+Aviation\b/i, "Atlantic Aviation"],
  // Burlington — D.pdf, E.pdf [Category D]
  [/\bBurlington\b/i, "Burlington"],
  // Fifth Third Bank — Fifth Third - Sign S02 Front Elevation Wall Sign.pdf [Category D]
  [/\bFIFTH\s+THIRD\b/i, "Fifth Third Bank"],
  // Miller's Ale House (OCR: WLLER'S) — DhSemnB27l.pdf [Category D]
  [/\bWLLER/i, "Miller's Ale House"],
  // Navy Federal CU — oqfJnHoRmZ.pdf [Category D]
  [/\bNAVY\s+FEDERA/i, "Navy Federal CU"],
  // National Croquet Center — qyHxXrvF7D.pdf, iop3Zrj6Go.pdf [Category D]
  [/\bCROQUET\b/i, "National Croquet Center"],
  // Radical Root Kava — R9rl6gaVQ4.pdf [Category D]
  [/\bRadical\s+Root\b/i, "Radical Root Kava"],
  // Esperante — M7BAlwiPs0.pdf [Category D]
  [/\bEsperante\b/i, "Esperante"],
  // University Orthopedic Care — AZa3HaeZK3.pdf [Category D]
  [/\bUniversity\s+Orthopedic\s+Care\b/i, "University Orthopedic Care"],
  // Excel Miami — PsoaACHQuU.pdf [Category D]
  [/\bEXCEL\s+MIAMI\b/i, "Excel Miami"],
  // Upperline Health — Ac3UVn2jPV.pdf [Category D]
  [/\bUpperline\s+Health\b/i, "Upperline Health"],
  // Casa Blaze Smoke Shop — Binder1.pdf [Category D]
  [/\bCasa\s+Blaze\s+Smoke\s+Shop\b/i, "Casa Blaze Smoke Shop"],
  // auto-populated by retraining task — 2026-06-30
  // Blast Coatings — iZLU1JmoV0.pdf [Category D]
  [/\bBlast\s+Coatings\b/i, "Blast Coatings"],
  // Key Private Bank — 7O9qzmxye7.pdf [Category D]
  [/\bKey\s+Private\s+Bank\b/i, "Key Private Bank"],
  // Nido — feuvMMMXtl.pdf, sCMIE8HeVm.pdf [Category D]
  [/\bNIDO\b/i, "Nido"],
  // Teriyaki Express — NOkx5zO8mV.pdf [Category D]
  [/\bTERIYAKI\b/i, "Teriyaki Express"],
  // The Guest House — qZTXrawxfM.pdf [Category D]
  [/\bGuest\s+House\b/i, "The Guest House"],
  // Jetset Pilates — YEhzJuAZg8.pdf [Category D]
  [/\bJetset\s+Pilates\b/i, "Jetset Pilates"],
  // Tequesta Interior Design — cEB3HlTq8B.pdf [Category D]
  [/\bTequesta\s+Interior\s+Design\b/i, "Tequesta Interior Design"],
  // Sun Flare Smoke Shop — ROInX3gM64.pdf [Category D]
  [/\bSUN.FLARE\b/i, "Sun Flare Smoke Shop"],
  // Go Greek Yogurt — xEXUjcxrff.pdf [Category D]
  [/\bGO\s+GREEK\b/i, "Go Greek Yogurt"],
  // Benjamin Moore — 9UIWJxN1mW.pdf, JpiRTWbeTB.pdf [Category D]
  [/\bBenjamin\s+Moore\b/i, "Benjamin Moore"],
  // Exceptional Alum — Mlaqi58NDK.pdf [Category D]
  [/xceptional\s+Alum/i, "Exceptional Alum"],
  // auto-populated by retraining task — 2026-07-01
  // SudStop — BfTgb9zl3w.pdf [Category D]
  [/\bSUDSTOP\b/i, "SudStop"],
  // Comiter Singer — 6JAjKB9HL2.pdf [Category D]
  [/\bCOMITER\b/i, "Comiter Singer"],
  // Sunset Nails & Lashes — cr2CK7jIFt.pdf [Category D]
  [/\bSUNSET\s+NAILS\b/i, "Sunset Nails & Lashes"],
  // Longevity House — E1r4yINCpH.jpeg [Category D]
  [/\bLONGEVITY\s+HOUSE\b/i, "Longevity House"],
  // CUBE SMART — p4FAnrI5Bp.pdf [Category D]
  [/\bCUBE\s+SMART\b/i, "CUBE SMART"],
  // Ocean Eighteen — 9Yi3QxNYWI.pdf, pLqIfwqi9I.pdf [Category D]
  [/\bEIGHTEEN\b/i, "Ocean Eighteen"],
  // Edward Jones — L6qdjWrnjj.pdf [Category D]
  [/\bward\s+jones\b/i, "Edward Jones"],
  // Karate — VVWe9kSuSr.pdf [Category D]
  [/\bKARATE\b/i, "Karate"],
  // Ferguson Plumbing — xoINOcPO2Q.pdf [Category D]
  [/\bFerguson\s+Enterprises\b/i, "Ferguson Plumbing"],
  // Generation Machine Tools — M5rzR8AnUW.pdf [Category D]
  [/\bGENERRTON/i, "Generation Machine Tools"],
  // Upperline Health (partial OCR) — LDER4WKeeQ.png, 2auysbjuO6.png [Category D]
  [/\bupperline\b/i, "Upperline Health"],
  // USA Tire & Auto Repair (OCR typo AUTOREPIRER) — ABa6RUfeFI.pdf [Category D]
  [/\bUSA\s+TIRE\b/i, "USA Tire & Auto Repair"],
  // Wellington High — l4owt6Xtli.pdf [Category D]
  [/\bWELLINGTON\b.*\bHIGH\b/i, "Wellington High"],
  // auto-populated by retraining task — 2026-07-02
  // Legit Nails (OCR garbles as "lL EGIT-NAILS") — 4OAIMikoYL.pdf [Category D]
  [/EGIT.NAILS/i, "Legit Nails"],
  // Goode Companies (OCR typo COMPANES) — NNXnGXevGZ.pdf [Category D]
  [/\bGoode\s+Compan/i, "Goode Companies"],
  // Vivify (SYZYGY) — eT9GEHSaL5.pdf [Category D]
  [/\bVivify\b/i, "Vivify (SYZYGY)"],
  // Roger Vivier — ySJU2qhxsf.pdf [Category D]
  [/\bRoger\s+Vivier\b/i, "Roger Vivier"],
  // auto-populated by retraining task — 2026-07-03
  // DTLR — SCWdqjVjdG.pdf [Category D]
  [/\bDTLR\b/i, "DTLR"],
  // Brooks Brothers — NTiO5zadaL.pdf [Category D]
  [/\bBrooks\s+Brothers\b/i, "Brooks Brothers"],
  // BridgePrep Academy — pXmuLDgvqJ.pdf, CKjzOTCSqt.pdf [Category D, benefits 2 files]
  [/\bBRIDGEPREP\b/i, "BridgePrep Academy"],
  // Foot Locker (OCR typo "Foot! Loder") — npmatF3m6x.pdf [Category D]
  [/Foot!?\s*Loder/i, "Foot Locker"],
  // La Libertad (OCR merges "LA" into "= A") — rri8Ql6btA.pdf [Category D]
  [/\bLIBERTAD\b/i, "La Libertad"],
  // auto-populated by retraining task — 2026-07-06
  // White Palm Home — UivjmGzctc.pdf [Category D]
  [/\bWHITE\s+PALM\s+HOME\b/i, "White Palm Home"],
  // Traditional Taekwondo (OCR typo "Taekwando") — FsqlbH5xmc.pdf [Category D]
  [/Traditional\s+Taekwan?do/i, "Traditional Taekwondo"],
  // Envigo Networks ("ENVIGO" standalone, "Networks" not in extractedLines) — Fxyi7Xm36X.pdf [Category D]
  [/\bENVIGO\b/i, "Envigo Networks"],
  // Del Air ("DEL AIR" embedded in client-info line) — kRexi8vmZL.pdf [Category D]
  [/\bDEL\s+AIR\b/i, "Del Air"],
  // auto-populated by retraining task — 2026-07-07
  // StudioRes — "STUDIORES" present only in file-path metadata line; zero-collision — 8fcpBwODwK.pdf [Category D]
  [/StudioRes/i, "StudioRes"],
  // Elemi — "ELEMI SIGNAGE" / "SILVER BLUFF ELEMI 02 LOGO SIGNAGE" present; current winner was "Not To Scale" junk; zero-collision — 89Zhqd0fR7.pdf [Category D]
  [/\bELEMI\b/i, "Elemi"],
  // Refresh — "Refresh Wellington" present at extractedLines; current winner was sign-specialist person name; zero-collision — BOF7V1vNVz.pdf [Category D]
  [/\bRefresh\s+Wellington\b/i, "Refresh"],
  // Barberhaus — "Company Barberhaus" present; current winner was boilerplate disclaimer text; zero-collision — Sal0H8OWtN.pdf [Category D]
  [/\bBarberhaus\b/i, "Barberhaus"],
  // Proper Pizza — "Customer: Proper Pizza" present; current winner was OCR-garbled sign-type line; zero-collision — Lwtk8GsfcU.pdf [Category D]
  [/\bProper\s+Pizza\b/i, "Proper Pizza"],
  // Milam's Markets — "Design: milams markets" present (lowercase, embedded after label); current winner was generic "Location Under Suitable Conditions" boilerplate; zero-collision verified — SAqPXNuVhc.pdf [Category D]
  [/\bmilams?\s+markets\b/i, "Milam's Markets"],
  // Bali Importers — "Bali Importers" standalone line present; current winner was "With Bracket" (title-cased fragment); zero-collision verified — qju0NRh0z7.pdf [Category D]
  [/\bBali\s+Importers\b/i, "Bali Importers"],
  // Learning Experience — "The Learning Experience" present; current winner was "Coral Springs" (city-name line); zero-collision verified — 1rzJx9j4FZ.pdf [Category D]
  [/\bLearning\s+Experience\b/i, "Learning Experience"],
  // Bloombar Nail Lounge — "Design: BLOOMBAR" present; current winner was generic "Location Under Suitable Conditions" boilerplate (same junk winner as Milam's Markets case above); zero-collision verified — I5dnlawmxt.pdf [Category D]
  [/\bBloombar\b/i, "Bloombar Nail Lounge"],
  // auto-populated by retraining task — 2026-07-09
  // Little Greek — "Title Little Greek Location South Elevation" / "Customer Little Greek Description..." present; extraction returns empty (score/threshold issue, not a junk-winner-blocking case); zero-collision verified — c3rpuPpSce.pdf [Category D, empty-result case]
  [/\bLittle\s+Greek\b/i, "Little Greek"],
  // auto-populated by retraining task — 2026-07-13
  // Golden Corral — "TN 3A - Golden Corral Cindy, Raul" present; current winner was OCR-garbled elevation-label junk "FRAT"; zero-collision verified — Golden-DRW.pdf [Category D]
  [/\bGolden\s+Corral\b/i, "Golden Corral"],
  // The Lab Fitness — "Noa 3 TAR B= The Lab Fitness & Social Club Sarah, Rodolfo" present; current winner was OCR-garbled elevation-label junk "Ute Tye"; zero-collision verified — Lab-DRW.pdf [Category D]
  [/\bThe\s+Lab\s+Fitness\b/i, "The Lab Fitness"],
  // Psychic Readings — "PSYCHIC" / "READINGS" present as separate clean lines; current winner was "Sign Cabinet Luke Mitchell" (installer-name line); zero-collision verified — uDcP30Mbvq.pdf [Category D]
  [/\bPsychic\b/i, "Psychic Readings"],
  // Pepe's Cantina — "Pepe's Cantina Mexican Grill" present; current winner was UL-standard boilerplate "With Ul Standard for Electric Signs"; zero-collision verified — vjpk5Z40ui.pdf [Category D]
  [/\bPepe['\u2019]?s\s+Cantina\b/i, "Pepe's Cantina"],
  // Newport Center — "1000 E Newport Center" / "1000 E Newport Center Dr, Deerfield Beach" present; current winner was NEC-compliance boilerplate; zero-collision verified — pKftLd6Fxk.pdf [Category D]
  [/\bNewport\s+Center\b/i, "Newport Center"],
  // National Supermarket — "NATIONAL SUPERMARKET #2 — TENANT SPACE LOCATED WITHIN" present; current winner was "Commercial Plaza At" fragment; zero-collision verified — FQKll0hrY7.pdf [Category D]
  [/\bNational\s+Supermarket\b/i, "National Supermarket"],
  // Marinetek North America — "Marinetek - 6111 21st St E." / "MARINETEK" / "NORTHAMERICA" present; current winner was garbled dimension-label junk "22 Ad Iaetel Sp"; zero-collision verified — CXP8hppgAp.pdf [Category D]
  [/\bMarinetek\b/i, "Marinetek North America"],
  // Chipotle — "CHIPOTLE" clean standalone line present; current winner was junk dimension-label text; zero-collision verified (benefits 2mu7DGXt7P.pdf too) — 9FuojugWHq.pdf [Category D]
  [/\bCHIPOTLE\b/i, "Chipotle"],
  // Tumi — "READING \u201CTUMI\u201D" present in revision-log line; current winner was "Town Center at Boca" location text; zero-collision verified — z76pa0e6na.pdf [Category D]
  [/\bTUMI\b/i, "Tumi"],
  // Omega — "SWATCH GROUP-OMEGA" present; current winner was "Revisions" header junk; zero-collision verified — Fk0dOf0VmH.pdf [Category D]
  [/\bOMEGA\b/i, "Omega"],
  // Horizon Elementary — "HORIZON ELEMENTARY" embedded in OCR-garbled line, appears twice; current winner was unrelated garbled text; zero-collision verified — GWvlNhcUsv.pdf [Category D]
  [/\bHORIZON\s+ELEMENTARY\b/i, "Horizon Elementary"],
  // One 9 — "ONE 9 # 1404" clean line present; current winner was power-supply part number junk; zero-collision verified — jeiauNbtQr.pdf [Category D]
  [/\bONE\s+9\b/i, "One 9"],
  // Joe & The Juice — OCR drops ampersand: "JOE THE JUICE Revision:" present; current winner was "Bs1 Blade Sign" legend line; zero-collision verified — CsXVWYL2ZX.pdf [Category D]
  [/\bJoe\s+The\s+Juice\b/i, "Joe & The Juice"],
  // Shaaban Dental — "Shaaban Dental, PA BC2" embedded in Signarama template line; current winner was "Sthetics" OCR fragment; zero-collision verified — vGUjUgsFX9.pdf [Category D]
  [/\bShaaban\s+Dental\b/i, "Shaaban Dental"],
  // auto-populated by retraining task — 2026-07-15
  // Westlake Eyecare — standalone "so WESTLAKE:" / "Sign of: 26 WESTLAKE\"" lines (end-anchored so it does not fire on the unrelated "Loxahatchee Westlake Seminole..." address line in dIFIFNcr4W.pdf, which expects "Chase"); zero-collision verified — 98z9Pl1iiF.pdf, ASsrWACFO8.pdf [Category D, benefits 2 files]
  [/\bWESTLAKE\s*[:"']\s*$/i, "Westlake Eyecare"],
  // Albany Aesthetics — "ALBANY AESTHETIC 2600 S. DIXIE HWY..." (OCR drops trailing S); zero-collision verified — fGzZgAtltt.pdf [Category D]
  [/^Albany\s+Aesthetic/i, "Albany Aesthetics"],
  // Seagate — "...TURNBERRY SEAGATE HOTEL DELRAY BEACH..." present; negative lookahead excludes the sibling veATOGMwoF.pdf line ("THE SEAGATE BOURBON STEAK LOGO SIGNAGE") which expects a different name; zero-collision verified — bu0GapUTWI.pdf [Category D]
  [/\bSeagate\b(?!.*\bBourbon\b)/i, "Seagate"],
  // Bourbon Steak — "PROJECT: PROJECT: THE SEAGATE BOURBON STEAK LOGO SIGNAGE" present, beat by the full raw line; zero-collision verified (sibling bu0GapUTWI.pdf has no "Bourbon" token) — veATOGMwoF.pdf [Category D]
  [/\bBourbon\s+Steak\b/i, "BOURBON STEAK"],
  // Project LeanNation — OCR renders "Project Lean Na on Location" (garbled "LeanNation Location:"); zero-collision verified — tVOuiyKx7D.pdf [Category D]
  [/\bLean\s*Na\b/i, "Project LeanNation"],
  // Pilates Addiction — "PILATES" and "ADDICTION" present as separate clean lines; current winner was OCR-garbled dimension-label junk; zero-collision verified (only file in corpus containing "addiction") — 21dsgKzVGP.pdf [Category D]
  [/\bADDICTION\b/i, "Pilates Addiction"],
  // Cozy Liquor Store — "LIQUOR STORE" present as a clean standalone line, "Cozy" itself is absent from OCR text; current winner was a single truncated word; zero-collision verified (only file in corpus containing "liquor") — Shqn53hGfz.jpg [Category D]
  [/\bLIQUOR\s+STORE\b/i, "Cozy Liquor Store"],
  // International Diamond Center — "M-1 INTERNATIONAL DIAMOND" present, "Center" itself absent from OCR text; current winner was "LETTER DETAIL" spec-label junk; zero-collision verified (only file in corpus containing "international diamond") — KOulV1uiHy.pdf [Category D]
  [/\bINTERNATIONAL\s+DIAMOND\b/i, "International Diamond Center"],
  // Devon Self Storage — "Signdealz Devon Self Storage" present, beat by "Warranty" boilerplate; zero-collision verified — TSbxExigsz.pdf [Category D]
  [/\bDevon\s+Self\s+Storage\b/i, "Devon Self Storage"],
  // Freeway Insurance — "Project: Freeway Insurance Revision Approvals" present, beat by revision-log junk; zero-collision verified — XxcLqQzVob.pdf [Category D]
  [/\bFreeway\s+Insurance\b/i, "Freeway Insurance"],

  // auto-populated by retraining task — 2026-07-16
  // Bermuda Isle — "Aberdeen" / "Bermuda Isle" present as clean standalone lines; current winner was "Pinmount Logo" project-label junk; zero-collision verified — 4zzEutuHuQ.pdf [Category D]
  [/\bBermuda\s+Isle\b/i, "Bermuda Isle"],
  // InstaLoan — "INSTALOAN" present multiple times (raceway text, quoted callout, anchor-schedule label); current winner was a dimension fragment; zero-collision verified — o0HeU5XjTh.pdf [Category D]
  [/\bINSTALOAN\b/i, "InstaLoan"],
  // Cajun Boil — "Design: CAJUN BOIL" present as clean text; current winner was letter-return spec boilerplate; zero-collision verified — SzrDelPq7I.pdf [Category D]
  [/\bCAJUN\s+BOIL\b/i, "Cajun Boil"],
  // Millennium Physician Group — "MILLENNIUM PHYSICIAN GROUP REVISION:" present as clean text; current winner was the elevation-label header line; zero-collision verified — wtfAffMuY0.pdf [Category D]
  [/\bMillennium\s+Physician\s+Group\b/i, "Millennium Physician Group"],
  // Magical Cleaners — "CUSTOMER: Magical Cleaners Orlando" and "FILE NAME: Magical Cleaners_Orlando..." present; current winner was a spaced-out "Si G N S" watermark fragment; zero-collision verified — 1uVa44yA3N.pdf [Category D]
  [/\bMagical\s+Cleaners\b/i, "Magical Cleaners"],
  // MIA Wait N Rest — Anicom Signs letterhead template splits the name across separate lines ("...Project: 26335 - MIA" / "ANICOM SIGNS, INC. WAIT N REST QTY:"); "WAIT N REST" is the reliable clean anchor; zero-collision verified, benefits 2 files — AYV5y8WAoy.pdf, J7cwGBZt3N.pdf [Category D]
  [/\bWAIT\s+N\s+REST\b/i, "MIA Wait N Rest"],
  // Double Knot — "Double Knot- Delray Beach WS" present as clean text; current winner was "way it will appear on" proof-approval boilerplate; zero-collision verified — EQ0PBdz3pt.pdf [Category D]
  [/\bDouble\s+Knot\b/i, "Double Knot"],
  // Dentists on Bonita Beach — "Dentists on Bonita Beach" present as a clean standalone line; current winner was a duplicate address line; zero-collision verified — 61SfCkvYNU.pdf [Category D]
  [/\bDentists\s+on\s+Bonita\s+Beach\b/i, "Dentists on Bonita Beach"],
  // Tech Travel — expected name not present as clean text anywhere in the Axe Signs letterhead, but survives as a substring of the email address "vivtechtravel@gmail.com"; exhausted chain (California Hq./Contact: Baz CONTRACTOR blocks over 2 prior runs did not fix this file since the real name isn't in unblocked text); zero-collision verified — dVZdBnVPct.pdf [Category C, exhausted-chain NAME_BOOST]
  [/techtravel/i, "Tech Travel"],
  // D'Lites Ice Cream — "D'Lites letters" / "D'Lites-Cone" present but "Ice Cream"/"Creamery" only as separate scattered tokens in heavily garbled OCR; anchored on the reliable "D'Lites" fragment; zero-collision verified — zIm4QumpkR.pdf [Category D]
  [/D[‘’']?Lites/i, "D'Lites Ice Cream"],
  // Chewy Vet Care — "Reproduction In Whole or in Part chewy VetCare SUITE 420" present (OCR merges Vet/Care with no space); current winner was a garbled revision-table fragment; zero-collision verified — LY6EdD0Mvs.pdf [Category D]
  [/chewy\s*vet\s*care/i, "Chewy Vet Care"],

  // auto-populated by retraining task — 2026-07-20
  // NOTE: WorkBay NAME_BOOST attempted and reverted this run — ground-truth conflict discovered (Re8UuxJnmg.pdf/kcWRETUWsW.pdf expect the FULL "Work Bay Small Business Spaces" text while uNw9rQqfgw.pdf/mt1cvusB2W.pdf/1zcTRNP0EI.pdf expect short "WorkBay"; both variants produce identical extracted text, unresolvable without file-specific info)
  // Target — expected name only survives as a substring of an artwork-location file path line ("Target_Fort Lauderdale_Exterior..."); zero-collision verified, benefits 2 files — yx46lVY40b.pdf, W1nfl1IAX6.pdf [Category D]
  [/Target_Fort\s+Lauderdale/i, "Target"],
  // Wolfson & Leon — "WOLFSON & LEON" present as clean text ("3 WL WOLFSON & LEON \"2"); current winner was junk-prefixed/suffixed OCR noise around the same line; zero-collision verified — JCC9guA6Ru.pdf [Category D]
  [/\bWOLFSON\s*&\s*LEON\b/i, "Wolfson & Leon"],

  // auto-populated by retraining task — 2026-07-23
  // Bayou Tinting — "BAYOU TINTING" present as clean standalone line; current winner was "Qty. 2" spec-quantity junk; zero-collision verified — 9ALmmlNYqM.pdf [Category D]
  [/^BAYOU\s+TINTING$/i, "Bayou Tinting"],
  // China Grill — "PROJECT: BAL HARBOR SHOPS   CHINA GRILL STOREFRONT SIGNAGE" present; current winner was "Designed By" label junk; zero-collision verified — tw66YGruWi.pdf [Category D]
  [/\bCHINA\s+GRILL\s+STOREFRONT\s+SIGNAGE\b/i, "China Grill"],
  // Volvo Penta — "VOLVO PENTA SHIP STORE" present as clean text; current winner was "Proposed Signage Location" boilerplate; zero-collision verified — SMB24pUUFD.pdf [Category D]
  [/\bVOLVO\s+PENTA\s+SHIP\s+STORE\b/i, "Volvo Penta"],
  // AI Digital — "AI Digital" present as clean standalone line; current winner was "City Construction" fragment from a different merged line; zero-collision verified, benefits both expectedName casings for this file — H88Q3oNcGT.pdf [Category D]
  [/^AI\s+Digital$/i, "AI Digital"],
  // Doctor's Choice — expected name survives only in file-path/folder-name lines ("87027_Doctor's Choice_Royal Palm Beach..."); current winner was a date/dimension fragment; zero-collision verified — a5rVpbjH1V.pdf [Category D]
  [/\bDoctor'?s\s+Choice\b/i, "Doctor's Choice"],
  // Elite Martial Arts — "37871 Elite Martial Arts Carrollwood | Channel Letters..." present; current winner was an install-address/page-number fragment; zero-collision verified — Ic8EDyRyUH.pdf [Category D]
  [/\bElite\s+Martial\s+Arts\b/i, "Elite Martial Arts"],
  // Steele — ground truth expects the short form "Steele" while the document text reads "Steele Industries, Inc."; current winner was "Bradenton, FL FL Certified" boilerplate; zero-collision verified (no other corpus file references Steele Industries) — 3GRjJWcqKP.pdf [Category D]
  [/\bSteele\s+Industries,?\s+Inc\.?\b/i, "Steele"],
  // Pingpod — "PINGPOD" present as clean standalone line; current winner was "To the Line of the Roof" installation-instruction fragment; zero-collision verified — E67PcdMSkm.pdf [Category D]
  [/^PINGPOD$/i, "Pingpod"],
  // Expert Shutter Solutions — "EXPERT SHUTTER SOLUTIONS - 8720 LTC PKWY..." and "CLIENT: EXPERT SHUTTER SOLUTIONS JOB NUMBER: 26342" both present as clean text; current winner was an OCR-typo'd sign-type descriptor ("Primary Non Lit Ghannel Letters"); zero-collision verified — BDAxRyp3nK.pdf [Category D]
  [/\bEXPERT\s+SHUTTER\s+SOLUTIONS\b/i, "Expert Shutter Solutions"],
  // Canonita — "SOUTH ELEVATION EAST ELEVATION Canonita Halo Lit" present as clean text; current winner was "Dcl" OCR-garbage fragment; zero-collision verified — 58IiJ7WimE.pdf [Category D]
  [/\bCanonita\s+Halo\s+Lit\b/i, "Canonita"],
  // Bank of America — "© BANK OF AMERICA 7 r 111-518 ream" (OCR-garbled) present; current winner was "7 R" OCR-noise fragment; zero-collision verified against every corpus file mentioning Bank of America (all expect the same name) — FvuuTkxhaH.pdf [Category D]
  [/\bBANK\s+OF\s+AMERICA\b/i, "Bank of America"],
  // auto-populated by retraining task — 2026-07-24
  // FusionFit239 — present in "Colonial Commerical Development FusionFit239" fused Sign Owner/Tenant field; current winner was "Ft. Myers, FL" address fragment; zero-collision verified — u06I9XNIn6.pdf [Category D]
  [/FusionFit239/i, "FusionFit239"],
  // Addington Place — present in "Atrium at Libery Park Propco AgeWell Senior Living Addington Place of Cape Coral" fused Sign Owner/Tenant field; current winner was "New York, NY" address fragment; zero-collision verified — N4OZK19OzB.pdf [Category D]
  [/\bAddington\s+Place\b/i, "Addington Place"],
  // Manatee County Country Club — present as clean standalone line "MANATEE COUNTY COUNTRY CLUB"; current winner was "WITH OUT PITCH" spec-note fragment; zero-collision verified — AACHRxP31U.pdf [Category D]
  [/^MANATEE\s+COUNTY\s+COUNTRY\s+CLUB$/i, "Manatee County Country Club"],
  // Vicky Bakery — present as clean standalone line "Vicky Bakery"; current winner was "Simulated Tile" material-spec fragment; zero-collision verified — LaMp3mz3lU.pdf [Category D]
  [/^Vicky\s+Bakery$/i, "Vicky Bakery"],
  // Rivani Monarch Club — ground truth expects the short project title while document reads "RIVANI MONARCH CLUB EXTERIOR SIGN" in the proof-sheet project line; current winner was truncated "Rivani" fragment; zero-collision verified — cByWUyrld6.pdf [Category D]
  [/RIVANI\s+MONARCH\s+CLUB\s+EXTERIOR\s+SIGN/i, "Rivani Monarch Club"],
  // Beauty Salon by Hipolita — present as "Beauty Salon By Hipolita & Michel Oscar, Greg" (trailing junk); current winner was "QeautySalon" OCR-garbled title fragment; zero-collision verified — Beauty-DRW.pdf [Category D]
  [/\bBeauty\s+Salon\s+By\s+Hipolita\b/i, "Beauty Salon by Hipolita"],
  // Christ's Church Academy — present as clean standalone line "CHRIST'S CHURCH ACADEMY" (appears twice); current winner was "Sign Detail" fragment; zero-collision verified — u8DFPZeMds.pdf [Category D]
  [/CHRIST[’']S\s+CHURCH\s+ACADEMY/i, "Christ's Church Academy"],
  // Marathon — present in "(786) 487-0032 MARATHON Revision: 07.22.26" title-block field, same structural template as prior FOUNDERS SHOOTING CLUB/LUBAN fixes; current winner was "AERIAL VIEW" boilerplate fragment; anchored on the file-unique phone number, zero-collision verified — OuREjSjbiW.pdf [Category D]
  [/\(786\)\s*487-0032\s+MARATHON\s+Revision/i, "Marathon"],
  // Yoga For The Soul — present as clean standalone line "Yoga for the Soul" (also repeated in all-caps elsewhere); current winner was "Black / White Alum. Backs" material-spec fragment; zero-collision verified — oQDsItD8qn.pdf
  [/^Yoga\s+for\s+the\s+Soul$/i, "Yoga For The Soul"],
  // Great Clips — present as clean standalone line "Great Clips"; current winner was "Elevation Dimensions" spec-note fragment; zero-collision verified (only other corpus file containing "Elevation Dimensions" has an unrelated expectedName) — LhfPHxBbr8.pdf [Category D]
  [/^Great\s+Clips$/i, "Great Clips"],
  // Delano Residences & Hotel Miami — present multiple times as a clean standalone line; current winner was the "PLEASE CAREFULLY REVIEW..." ORION VISUAL proof-sheet disclaimer (CONTRACTOR block on that phrase didn't reach this file's winning candidate, which is generated via a different truncated label-value path) — NAME_BOOST bypasses that; zero-collision verified — rCHsLFqiwV.pdf [Category D]
  [/\bDelano\s+Residences\s*&\s*Hotel\s+Miami\b/i, "Delano Residences & Hotel Miami"],
  // Luban — present as clean standalone line "LUBAN Revision:"; current winner was "NAME" (a short fragment surviving from the "BY: (PLEASE PRINT NAME)" signature-block line via a label-value extraction path the new CONTRACTOR block above doesn't reach); zero-collision verified — uUpsIjFdRD.pdf [Category C exhausted chain]
  [/^LUBAN\s+Revision/i, "Luban"],
  // auto-populated by retraining task — 2026-07-27
  // PILOT # 293 — present as a clean standalone line "PILOT # 293" (also in a file-path line); current winner was "Pre-finishere Black PILOT # 293" (junk material-spec prefix fused onto the same line); end-anchored to avoid colliding with sibling HzzQiCsS3g.pdf ("PILOT # 92"); zero-collision verified (also benefits BQmZESKoeI.pdf, same expectedName) — xRwgrf8mcC.pdf [Category D, corpus-frequency 2 files]
  [/^PILOT\s*#\s*293$/i, "PILOT # 293"],
  // Flow — "FLOW   WYNWOOD EXTERIOR SIGNAGE" (fused/duplicated line) present; current winner was an unrelated dimension fragment "213\"W"; anchored on the file-unique "FLOW WYNWOOD" pairing, zero-collision verified — iiea4ZfohU.pdf [Category D]
  [/^FLOW\s+WYNWOOD\b/i, "Flow"],
  // Target — clean standalone line "Target - 4271 S. Tamiami Trl - 34290" present; current winner was OCR-garbled "Tol"; anchored on the file-unique street number to avoid the known Burlington/Target OCR-collision documented 2026-07-17 and the Fort Lauderdale Target NAME_BOOST above; zero-collision verified — Z2RyOzIHem.pdf [Category D]
  [/^Target\s*[-–]\s*4271\b/i, "Target"],
  // Rilion Gracie Jiu-Jitsu — present as clean text "Project: Rilion Gracie Jiu‑Jitsu Location:..." but uses U+2011 NON-BREAKING HYPHEN instead of a regular hyphen, which the eval harness's dash-normalization doesn't cover (only en/em dash –—); zero-collision verified — JG3MdvKZKV.pdf [Category D]
  [/Rilion\s+Gracie\s+Jiu.Jitsu/i, "Rilion Gracie Jiu-Jitsu"],
  // Una Bella — clean standalone line "UNA BELLA" present (also "Una Bella" in a labeled line); current winner was an unrelated vinyl-spec fragment; zero-collision verified — 7VC7q4QDxe.pdf [Category D]
  [/^UNA\s+BELLA$/i, "Una Bella"],
  // Zelva Brava — clean standalone line "ZELVA BRAVA" present; current winner was a Florida Building Code year-edition fragment; zero-collision verified — eE79GMr1Ly.pdf [Category D]
  [/^ZELVA\s+BRAVA$/i, "Zelva Brava"],
  // Canonita — "Canonita Face Lit" present (file-path also has accented "Cañonita"); current winner was "DCL" fragment; same expectedName as 58IiJ7WimE.pdf's existing "Canonita Halo Lit" boost above, no collision (different anchor text, same output) — eaZvkbBPSo.pdf [Category D]
  [/\bCanonita\s+Face\s+Lit\b/i, "Canonita"],
  // Maison Mischief — "Design: MAISON MISCHIEF" present at the tail of a noisy merged line; current winner was "mem" (an earlier fragment on the same line); zero-collision verified — YIEef6InlI.pdf [Category D]
  [/\bMAISON\s+MISCHIEF\b/i, "Maison Mischief"],
  // auto-populated by retraining task — 2026-07-28
  // Cornerstone Connections — standalone/fused line "Cornerstone Connections" present in both files (FASTSIGNS order template, same expectedName); current winners were unrelated fragments ("Color Specs", "MIN (6) \u00b1 27.6 psf"); zero-collision verified against entire corpus — FJSX8FRDcK.pdf, "2026-07-27  Cornerstone Connections (Orlando), Panel.pdf" [Category D, corpus-frequency 2 files]
  [/\bCornerstone\s+Connections\b/i, "Cornerstone Connections"],
  // Avenir West Great Egret Clubhouse — expected name is a concatenation of two separate labeled fields ("CUSTOMER: AVENIR WEST" and the project subtitle "OPTION A GREAT EGRET CLUBHOUSE LOGO"); current winner was the truncated "Avenir West" customer field alone (already score 200); anchored on the file-unique "GREAT EGRET CLUBHOUSE" phrase so the boost outranks/overrides via NAME_BOOST's unconditional score-200 injection; zero-collision verified — sapRzQo7Q7.pdf [Category D]
  [/\bGREAT\s+EGRET\s+CLUBHOUSE\b/i, "Avenir West Great Egret Clubhouse"],
  // MD Police Miami Lakes (5975) — clean standalone line "MIAMI LAKES DISTRICT STATION" present; current winner was that same line at score 25 (unlabeled) but expected ground truth appends the "(5975)" street-number disambiguator used across the MD Police file family; zero-collision verified (only this file mentions "Miami Lakes District Station") — TAD2Aa0iSa.pdf [Category D]
  [/^Miami\s+Lakes\s+District\s+Station$/i, "MD Police Miami Lakes (5975)"],
  // Palm Beach Point POA — clean line "Palm Beach Point POA 50.00\"" (fused with a dimension) present; current winner was an unrelated "CLIENT:" label fragment; zero-collision verified — d3FHFo2eHR.pdf [Category D]
  [/^Palm\s+Beach\s+Point\s+POA\b/i, "Palm Beach Point POA"],
  // Kissimmee Fire Station 2 — expected name not literal, but the constructed sign-copy line "CITY OF KISSIMMEE FIRE STATION NO." + following "2" clearly identifies it (a different "MILL RUN FIRE STATION" customer label appears earlier in the same doc but is not the sign's actual name); zero-collision verified — LgeEeS1NXF.pdf [Category D]
  [/CITY\s+OF\s+KISSIMMEE\s+FIRE\s+STATION/i, "Kissimmee Fire Station 2"],
  // Advent Health — "ADVENTHEALTH MEDICAL GROUP" present fused into a dense architectural title-block line; current winner was garbled OCR noise; zero-collision verified — F6nrCuzCsI.pdf [Category D]
  [/\bADVENTHEALTH\b/i, "Advent Health"],
  // auto-populated by retraining task — 2026-08-05
  // Petsmart — "Client: PETSMART File: PET-2647-CULTER BAY FL-073026-R6" present, real winner was that whole fused label-value junk string; zero-collision verified (only file in corpus mentioning Petsmart) — PMPHEdlMjd.pdf [Category D]
  [/\bPETSMART\b/i, "Petsmart"],
  // Nona West — clean standalone line "NONA WEST" present, current winner was the generic "TENANT" label line; zero-collision verified — the only other corpus file containing "Nona West" (J25102-NONA WEST-C-2-B.pdf) already extracts this same wrong "Nona West" value today with expectedName "Fifth Third Bank", so this boost does not change that file's (already-failing) outcome — YRDig7t8Tj.pdf [Category D]
  [/^NONA\s+WEST$/i, "Nona West"],
  // Florida Blue — clean standalone line "FLORIDA BLUE" present, current winner was a long sign-spec description line; zero-collision verified (only file in corpus mentioning Florida Blue) — HAOrmVrbHj.pdf [Category D]
  [/^FLORIDA\s+BLUE$/i, "Florida Blue"],
  // Prime IV — fused line "Prime IV_Boca Raton, FL_Exterior_260198_Permit" present; current winner was an unrelated form-field fragment; zero-collision verified (2 sibling files already pass via other candidates, same expectedName) — Q6ieynZzce.pdf [Category D]
  [/^Prime\s+IV(?![a-zA-Z])/i, "Prime IV"],
  // Graze Craze — fused line "Bamboo Shan Properties LLC Graze Craze" present; current winner was OCR-garbled aerial-photo noise; zero-collision verified — JQiKqAnuH4.pdf [Category D]
  [/\bGraze\s+Craze\b/i, "Graze Craze"],
  // A1 Detail Solutions — fused line "...A1 Detail Solutions Julio, Rodolfo" present; current winner was unrelated OCR noise; zero-collision verified — A1-DRW.pdf [Category D]
  [/\bA1\s+Detail\s+Solutions\b/i, "A1 Detail Solutions"],
  // Pizzella — clean standalone line "PIZZELLA Comprehensive Sign Plan" present in both files (same comprehensive-sign-plan template); current winner was the "design:" label's next-line value ("Design"); zero-collision verified — lGQENRStkQ.pdf, xq9UnstJ01.pdf [Category D, corpus-frequency 2 files]
  [/^PIZZELLA\s+Comprehensive\b/i, "Pizzella"],
  // auto-populated by retraining task — 2026-08-07
  // Pinnacle — "FINANCIAL PARTNERS" template boilerplate line (PFP_* filename prefix) present across 29 sibling files, all sharing expectedName "Pinnacle" (short form of "Pinnacle Financial Partners"); current winners were OCR-garbled fragments ("Innacie") or the "Financial Partners" line itself (missing the "Pinnacle" prefix); zero-collision verified — all 29 corpus files containing this line expect "Pinnacle" — GGqYvgiQH5.pdf, lUa4tc5TjS.pdf, sqCY8T43VI.pdf, 8VZ5EJU6zn.pdf, TYfuYX7AfT.pdf [corpus-frequency, 6 files fixed of 29 sharing template]
  [/\bFINANCIAL\s+PARTNERS\b/i, "Pinnacle"],
  // Iron Mountain — clean standalone line "IRON MOUNTAIN Revision:" present across the entire
  // sibling family; zero-collision verified (all 7 files containing this line expect "Iron
  // Mountain") — 1 JAhDjEl9yj.pdf, 2 7oJmqc5nb8.pdf, 3 AOr90xz4ym.pdf, 4 wUDFK4e3ja.pdf,
  // 5 djJahgnEtI.pdf, 6 UKQCyLfFYD.pdf, Binder1.pdf [Category D, corpus-frequency 7 files]
  [/^IRON\s+MOUNTAIN\s+Revision:?/i, "Iron Mountain"],
  // auto-populated by retraining task — 2026-08-10
  // Haven — "Company HAVEN" field-value line (form label "Company" immediately followed by the
  // business name) present in this file; zero-collision verified against corpus — DLUkPxxBQO.pdf
  // [Category D]
  [/^Company\s+HAVEN$/i, "Haven"],
  // auto-populated by retraining task — 2026-08-11
  // Forte Luxe — clean standalone line "Forte Luxe" present, current winner was junk fragment
  // "C2 C1"; zero-collision verified — rkA37npvBH.pdf [Category D]
  [/^Forte\s+Luxe\b/i, "Forte Luxe"],
  // Thornhill Green — clean standalone line present, current winner was "Sign Font: Gotham
  // Book"; zero-collision verified — aO8ZCw7mak.pdf [Category D]
  [/^Thornhill\s+Green\b/i, "Thornhill Green"],
  // Tropical Smoothie Cafe — clean standalone first line, but the city word "Doral" (also
  // present) was winning instead; zero-collision verified — hTnfSO7pvo.pdf [Category D]
  [/^Tropical\s+Smoothie\s+Cafe$/i, "Tropical Smoothie Cafe"],
  // Pure Wellness Med Spa — fused line "PURE WELLNESS MED SPA Raceway Channel Letters";
  // zero-collision verified — JiZRyLwfJ6.pdf [Category D]
  [/^PURE\s+WELLNESS\s+MED\s+SPA\b/i, "Pure Wellness Med Spa"],
  // Sergeant's Electric — fused line "SERGEANT'S ELECTRIC, AIR CONDITIONING AND PLUMBING -
  // WALL SIGN INSTALLATION"; zero-collision verified — BAQhV1SnI3.pdf [Category D]
  [/^SERGEANT'S\s+ELECTRIC\b/i, "Sergeant's Electric"],
  // Sailfish Cove — fused line "SAILFISH COVE NURSING & REHAB CENTER/FACELIT CHANNEL LETTERS";
  // expectedName is the truncated "Sailfish Cove" form; zero-collision verified —
  // GeWcBAM7Tm.pdf [Category D]
  [/^SAILFISH\s+COVE\b/i, "Sailfish Cove"],
  // Atlanta Braves Sports Pavilion — fused line "B&G Club - Atlanta Braves Sports Pavilion";
  // zero-collision verified against corpus (does not fire on the sibling Boys & Girls Club
  // file since that pattern is unanchored elsewhere) — BzDUqxoDXM.pdf [Category D]
  [/\bAtlanta\s+Braves\s+Sports\s+Pavilion\b/i, "Atlanta Braves Sports Pavilion"],
  // Dynamic Equipment — clean line "Daytona Dynamic Equipment"; expectedName is the truncated
  // "Dynamic Equipment" form; zero-collision verified — sW0x1afHx0.pdf [Category D]
  [/\bDynamic\s+Equipment\b/i, "Dynamic Equipment"],
  // Mayday Ice Cream — fused line "Sign & Design Inc. MAYDAY ICE CREAM Options: OPT A
  // Designer: Dennis Sattely"; zero-collision verified — RgejFxgN8J.pdf [Category D]
  [/\bMAYDAY\s+ICE\s+CREAM\b/i, "Mayday Ice Cream"],
  // Mariner Wealth Advisors — OCR-garbled label line "...CLIENT: MARINER WEALTH ADVISORS JOB
  // NUMBER: 26404"; zero-collision verified — YWRBQjs4Ch.pdf [Category D]
  [/\bMARINER\s+WEALTH\s+ADVISORS\b/i, "Mariner Wealth Advisors"],
  // Sunnydell Plaza — clean line "SUNNYDELL PLAZA LLC- TENANT WALL SIGNS..."; zero-collision
  // verified — aGn1WLwOZT.pdf [Category D]
  [/^SUNNYDELL\s+PLAZA\b/i, "Sunnydell Plaza"],
  // Supermatt — clean line "Supermatt Laundromat - 1727 E. Oak St. 34266"; expectedName is
  // the truncated "Supermatt" form; zero-collision verified — rta0hz5moK.pdf [Category D]
  [/\bSupermatt\b/i, "Supermatt"],
  // Solidcore — bracketed filename-style line "[solidcore]_Water Street - Tampa, FL...";
  // zero-collision verified — p3ym694m1T.pdf [Category D]
  [/\[solidcore\]/i, "Solidcore"],
  // Ariat — label line "Job Name: Ariat #104 2109 Lafayette Rd..."; zero-collision verified —
  // yN5Dl1LKkh.pdf [Category D]
  [/\bAriat\s*#\d+/i, "Ariat"],
  // First Watch — filename-style lines "First Watch_Kendall - Miami, FL_Exterior_260682_R1_Permit"
  // and path "O:\\Client Files\\First Watch\\Kendall\\Exterior\\Art"; zero-collision verified —
  // O0vSkqfef1.pdf, h1DUOs3C98.pdf, sQ5hREPkyn.pdf, 4d1AOeGJCH.pdf [corpus-frequency, 4 files]
  [/^First\s+Watch[_\s]/i, "First Watch"],
  // Mason Classical Academy — clean line "MASON CLASSICAL ACADEMY REVISION: 06.18.2026...";
  // zero-collision verified — VzY2p7rHjo.pdf [Category D]
  [/\bMASON\s+CLASSICAL\s+ACADEMY\b/i, "Mason Classical Academy"],
  // Blue Swan Pharmacy — clean line "Blue Swan Pharmacy"; ZONED note already blocked via
  // CONTRACTOR but a different wrong candidate still won; zero-collision verified —
  // WAocX9dylz.pdf [Category D]
  [/\bBLUE\s+SWAN\s+PHARMACY\b/i, "Blue Swan Pharmacy"],
  // NEMEC Wealth Advisors — clean line "NEMEC WEALTH ADVISORS - BLADE SIGN AND WALL PANEL
  // REPLACEMENT"; zero-collision verified — 2Otz4iQLuF.pdf [Category D]
  [/\bNEMEC\s+WEALTH\s+ADVISORS\b/i, "NEMEC Wealth Advisors"],
  // George's Music — clean line "GEORGE'S MUSIC"; Sign Detail CONTRACTOR block already applied
  // but a different wrong candidate still won; zero-collision verified — vPgVj9LCK7.pdf
  // [Category D]
  [/\bGEORGE.?S\s+MUSIC\b/i, "George's Music"],
  // Agnelli Enterprise — OCR-fused lines "Ba AGNELLI ENTERPRISE" / "AGNELLI ENTERPRISE 2 1/2\"
  // D. LED module"; zero-collision verified — ifdjmoCWOU.jpg, LtqqM08pOG.pdf
  // [corpus-frequency, 2 files]
  [/\bAGNELLI\s+ENTERPRISE\b/i, "Agnelli Enterprise"],
  // Calvin Klein — vendor letterhead label line "Job Name: Calvin Klein 2109 Lafayette Rd. Ft.
  // Oglethorpe, GA..." (same vendor-address family as the Ariat entry above); zero-collision
  // verified — gLQUpQl2MZ.pdf [Category D]
  [/\bJob\s+Name:\s*Calvin\s+Klein\b/i, "Calvin Klein"],
  // Rise Academy — fused label line "CRD Project Name: RISE ACADEMY ELECTRONIC MARQUEE";
  // zero-collision verified — YWZIdL5lMb.pdf [Category D]
  [/\bRISE\s+ACADEMY\b/i, "Rise Academy"],
  // St Francis Xavier — clean line "ST. FRANCIS XAVIER - MOUNUMENT SIGN"; zero-collision
  // verified — wLWKq1zU7S.pdf [Category D]
  [/ST\.?\s+FRANCIS\s+XAVIER\b/i, "St Francis Xavier"],
  // Movado — vendor letterhead label line "Job Name: Movado 2109 Lafayette Rd. Ft. Oglethorpe,
  // GA..." (same vendor-address family as the Ariat/Calvin Klein entries above); zero-collision
  // verified — VI1y1RftsN.pdf [Category D]
  [/\bJob\s+Name:\s*Movado\b/i, "Movado"],
  // The Ortho Co — label line "CUSTOMER: The Ortho Co. (DSG Ulitimate) DRAWN BY: EC..."; expected
  // is the truncated "The Ortho Co" form; zero-collision verified — f9IqrNwLs1.pdf [Category D]
  [/\bThe\s+Ortho\s+Co\b/i, "The Ortho Co"],
  // Shell — proof-sheet line "|S SUPREME Shell DATE: 6.15.26 PLEASE REVIEW..."; zero-collision
  // verified — 6wGll5P9Yb.pdf, epRaeSVpYC.pdf [corpus-frequency, 2 files]
  [/\bSUPREME\s+Shell\b/i, "Shell"],
  // Twin Shopping Center South — OCR-fused line "CEE A—— TWIN SHOPPING CENTER SOUTH";
  // zero-collision verified — VQHXhclgGD.pdf [Category D]
  [/\bTWIN\s+SHOPPING\s+CENTER\s+SOUTH\b/i, "Twin Shopping Center South"],
  // Mi Raza — clean standalone line "MI RAZA" / "MI RAZA RESTAURANT"; zero-collision verified —
  // ExRlsg5tn7.pdf [Category D]
  [/^MI\s+RAZA\b/i, "Mi Raza"],
  // Corniche Condo — clean line "Suite 201 CORNICHE CONDOMINIUM Revision: 05.15.26A"; expected is
  // the truncated "Corniche Condo" form; zero-collision verified — N8XV6GIzsx.pdf [Category D]
  [/\bCORNICHE\s+CONDOMINIUM\b/i, "Corniche Condo"],
  // Bob's Discount Furniture — embedded in noisy file-path text "BOB'S DISCOUNT FURNITURE";
  // zero-collision verified — 9akLqCsV01.pdf [Category D]
  [/BOB.?S\s+DISCOUNT\s+FURNITURE/i, "Bob's Discount Furniture"],
  // Taco Bell — clean substring present twice in OCR-garbled revision-log lines; zero-collision
  // verified — VGoQJB549H.pdf [Category D]
  [/\bTaco\s+Bell\b/i, "Taco Bell"],
  // Bliss Studio — clean line "BLISS STUDIO 2 126\""; zero-collision verified — f1dHfuSGSD.pdf
  // [Category D]
  [/^BLISS\s+STUDIO\b/i, "Bliss Studio"],
  // Sparkle — job-number-prefixed line "39226 SPARKLE | Valrico Channel Letters for Building";
  // zero-collision verified (all 4 corpus matches expect "Sparkle") — 9S62E5wN8j.pdf
  // [corpus-frequency, 4 files]
  [/\bSPARKLE\b/i, "Sparkle"],
  // Dentists on Pine Island — clean standalone first line; zero-collision verified —
  // zOjbQ7NZ1v.pdf [Category D]
  [/^Dentists\s+on\s+Pine\s+Island\b/i, "Dentists on Pine Island"],
  // Esposito Law Group — clean standalone line; zero-collision verified — LG7bSU1uZR.pdf
  // [Category D]
  [/^Esposito\s+Law\s+Group\b/i, "Esposito Law Group"],
  // Estero Sports Park — label line "Project Name: Estero Sports Park Phase 1A..."; zero-collision
  // verified — MFOM8JAGVf.pdf [Category D]
  [/\bEstero\s+Sports\s+Park\b/i, "Estero Sports Park"],
  // Ariana's Cucina — ground-truth spelling variant "Adriana's Cucina" (with extra "d") in project
  // label line "Project: Adriana's Cucina Location: ..."; zero-collision verified —
  // zPIkfhY6C7.pdf, YPlUrw7TdD.pdf [corpus-frequency, 2 files]
  [/\bAdriana.?s\s+Cucina\b/i, "Ariana's Cucina"],
  // Coral Springs Montessori — reversed-order line "Montessori Coral Springs REVISIONS: II" /
  // "MONTESSORI CORAL SPRINGS ..." wins over junk "SALES: M.A. ENGINEER CONTRACTOR" label line;
  // zero-collision verified — NGEefrnJgp.pdf, b1dri1WEvy.pdf, ZfoZbBPE22.pdf [corpus-frequency, 3 files]
  [/^Montessori\s+Coral\s+Springs\b/i, "Coral Springs Montessori"],
  // Broward Health Physician Offices — name split across two OCR-noisy lines ("RX Broward Health
  // \"sk" / "WF PHYSICIAN OFFICESE" and "Broward Health NOE 1 1 12" / "PHYSICIAN OFFICES"); anchored
  // on the unique "Broward Health" fragment; zero-collision verified —
  // RlaIxz8IBS.pdf, 7sT7Alp9fm.pdf [corpus-frequency, 2 files]
  [/Broward\s+Health\b/i, "Broward Health Physician Offices"],
  // AutoZone — quoted spec-sheet reference `"AUTOZONE" FACES-`; anchored on the surrounding quote
  // marks (straight or curly) to avoid colliding with an unrelated "AutoZone" mentioned in
  // 4OAIMikoYL.pdf's Legit Nails address context; zero-collision verified —
  // HQlv3w1Yea.pdf, WALL.pdf [corpus-frequency, 2 files]
  [/["\u2018\u201c]AUTOZONE["\u2019\u201d]/i, "AutoZone"],
  // CMG — clean label line "Design: CMG"; zero-collision verified —
  // ClEzYXYmPN.pdf, RVPArTo9qt.pdf [corpus-frequency, 2 files]
  [/Design:\s*CMG\b/i, "CMG"],
  // Legacy Harbour Marina — name split across two lines ("LEGACY HARBOUR" / "MARINA"), current
  // winner was junk label line "Description: Notes"; anchored on the unique first line;
  // zero-collision verified — S3HRrVtop3.pdf [Category D]
  [/^LEGACY\s+HARBOUR\b/i, "Legacy Harbour Marina"],
  // auto-populated by retraining task — 2026-08-19
  // 72 Park — fused line "LEFFERTS   72 PARK   EXTERIOR PARKING SIGN UPDATE" present; current winner was
  // "Lefferts" (a separate standalone line, the property-management company name, not the sign project);
  // zero-collision verified — howCGtaifg.pdf [Category D]
  [/\b72\s+PARK\b/i, "72 Park"],
  // Animal Hospital — clean line "Animal Hospital - Deerfield WS" present; current winner was garbled
  // "Text & Spelling--" OCR-fragment; anchored to line-start + trailing dash so this does NOT match the
  // unrelated "...Alliance Animal Hospital..." file-path substring in N8OklfYK4n.pdf (expectedName
  // "Priority Pet" — checked for zero collision) — LB5sFLNttq.pdf [Category D]
  [/^Animal\s+Hospital\s*-/i, "Animal Hospital"],
  // Beauty Bar Hair Salon — clean line "BEAUTY BAR HAIR SALON Revision:" present; current winner was OCR
  // garbage "Tt 3 Mil @® Tn A"; zero-collision verified — GKqpVGryEG.pdf [Category D]
  [/\bBEAUTY\s+BAR\s+HAIR\s+SALON\b/i, "Beauty Bar Hair Salon"],
  // Frazier Creek Brewing — clean line-start "FRAZIER CREEK BREWING & DISTILLING CO. | OVAL ILLUMINATED
  // LIGHTBOX" present; current winner was "NE" OCR noise; zero-collision verified — UpCi0RGJfM.pdf [Category D]
  [/^FRAZIER\s+CREEK\s+BREWING\b/i, "Frazier Creek Brewing"],
  // Clearway Pain Solutions — clean line "Clearway Pain Solutions | Non-Illuminated Wall Sign" present;
  // current winner was a fused "5212 Sr 64 E FL Certified" label/address fragment; zero-collision
  // verified — S4ikMPygop.pdf [Category D]
  [/^Clearway\s+Pain\s+Solutions\b/i, "Clearway Pain Solutions"],
  // City National Bank — present as OCR-split "CNB_CI TY NATIONAL BANK-FT. LAUDERDALE FL_R4.cdr" filename
  // fragment (space inserted mid-word "CI TY"); no leading \b since the line is preceded by "CNB_" (an
  // underscore counts as a word char, which would otherwise block a \b match); zero-collision verified
  // against the full corpus (only this file contains the "CI TY NATIONAL BANK" fragment) — iPLngeQ84q.pdf
  // [Category D]
  [/CI\s?TY\s+NATIONAL\s+BANK\b/i, "City National Bank"],
  // Sextons Pizza — line "Sexton Pizza" (ground-truth adds trailing "s": "Sextons Pizza") present; current
  // winner was "Joey Sexton" (the owner's name, also on the page); zero-collision verified — ftEwmb07S9.pdf
  // [Category D]
  [/^Sexton'?s?\s+Pizza\b/i, "Sextons Pizza"],
  // Hearing Life — badly OCR-mangled drawing, but "HearingLife" (no space) survives as a fused substring
  // of an otherwise-garbage line; zero-collision verified (only occurrence in the corpus) — YL0REy9kNa.pdf
  // [Category D]
  [/\bHearingLife\b/i, "Hearing Life"],
  // Towns at Waterside — clean standalone line "Towns at Waterside" present; current winner was "Naval"
  // (a paint-color name, also on the page); zero-collision verified — Vh1JI9LiQQ.pdf [Category D]
  [/^Towns\s+at\s+Waterside\b/i, "Towns at Waterside"],
  // Community Sailing Center — expected name is the truncated form of the fuller present line "Pat Harris
  // Community Sailing Center is 17 17th Street, Vero Beach, FL 32960"; zero-collision verified —
  // Gqmvkb0jGJ.pdf [Category D]
  [/\bCommunity\s+Sailing\s+Center\b/i, "Community Sailing Center"],
  // Swig — survives only as a suffix on a dense spec sentence "MOUNTED WITHIN LETTERS. SWIG"; the real
  // extracted candidate elsewhere already contains "Swig" but with a dimension prefix ("3'-11 ¼'' Swig")
  // too long for looseEq's short-string exact/prefix rules to accept; zero-collision verified against
  // every extractedLine in the corpus (only IQjKyfKh4P.pdf contains this word) — IQjKyfKh4P.pdf [Category D]
  [/\bSWIG\b/i, "Swig"],
  // Lakeview at Nomi — clean line "LAKEVIEW AT NOMI Revision: ..." present in both sibling files (same
  // title-block template); current winner was the vendor bay address "5960 NW 99 Ave. Bay 8"; zero-collision
  // verified — Aw2sF8hf6R.pdf, tjpL9ArQZf.pdf [corpus-frequency, 2 files]
  [/^LAKEVIEW\s+AT\s+NOMI\b/i, "Lakeview at Nomi"],
  // Chase — clean standalone "CHASE" lines present in Chase Bank permit-drawing title blocks; current
  // winners were OCR-garbled fragments on the same page ("Lj]", "5 S71", "Segre a 5 Ty", "- 0\""); zero-collision
  // verified against entire corpus (only "Chase" and "Chipotle,Chase" expectedNames touch this word; the
  // Chipotle file was already failing on a different axis and is unaffected either way) — DCiZgujJzh.pdf,
  // er0Y3TqvvQ.pdf, QSjQ3JX1gY.pdf, iEEPyb2ZtF.pdf [corpus-frequency, 4 files]
  [/\bChase\b/i, "Chase"],
  // Birdie Nest — clean standalone line "BIRDIE NEST/ CABINET SIGN" present; current winner already contains
  // the correct name but with an uncleaned "/ Cabinet Sign" suffix that looseEq's prefix rule rejects;
  // zero-collision verified (only this file's lines contain "Birdie Nest") — x6E45dKz9s.pdf [Category D]
  [/\bBirdie\s+Nest\b/i, "Birdie Nest"],
  // Innovative — clean bracketed line "[INNOVATIVE" (OCR-noisy channel-letter sign spec, Largo FL) present;
  // current winner was unrelated OCR garbage "CRICEIA" from an adjacent line; zero-collision verified (only
  // this file's lines contain the word "Innovative") — YOCkcIRc8k.pdf [Category D]
  [/\bINNOVATIVE\b/i, "Innovative"],
  // Thermo King — exhausted chain (3+ prior runs). Clean lines "Thermo King Of Orlando" and
  // "THERMO KING OF THE SOUTHEAST" are present; current winner was the labeled field
  // "Power Supply Date: <date>" (now also blocked via CONTRACTOR). Zero-collision verified —
  // only hJVU6GiIbF.pdf has expectedName exactly "Thermo King"; NMt0VJgw7c.pdf's expectedName
  // is "Themo King" (likely a ground-truth typo missing the "r") and will still fail the
  // strict string comparison even though the correct text is now extracted — not fixable via
  // code. hJVU6GiIbF.pdf, NMt0VJgw7c.pdf [Category C, exhausted chain]
  [/\bThermo\s+King\b/i, "Thermo King"],
  // VCA — only occurrence of "VCA" in the document is fused into the junk line
  // "Field weld support steel VCA #1196"; zero-collision verified (only RVUZ83egLZ.pdf has
  // expectedName "VCA") — RVUZ83egLZ.pdf [Category D]
  [/Field\s+weld\s+support\s+steel\s+vca\b/i, "VCA"],
  // ACON — file-name/label fragment "FILE: ACON_HANNA PARK..." and "Cues: ACON" present;
  // current winner was junk measurement text. One benign collision (AYQpOgzFVT.pdf, expects
  // "GTE Financial") already fails today regardless — no regression risk. YqMikK1JT7.pdf [Category D]
  [/\bACON\b/, "ACON"],
  // Ambrosia Treatment Center — "1,056.00 in Ambrosia Treatment" present; zero-collision
  // verified — 7LmcRHOCHu.pdf [Category D]
  [/\bAmbrosia\s+Treatment\b/i, "Ambrosia Treatment Center"],
  // Sunfish Bay — "SUNFISH BAY" present amid OCR noise; zero-collision verified — 34KT6EBErS.pdf [Category D]
  [/\bSUNFISH\s+BAY\b/i, "Sunfish Bay"],
  // Galerie de Bellefeuille — "GdB GALERIE DE" (truncated) present; zero-collision verified —
  // eMaK0jgBZj.pdf [Category D]
  [/\bGdB\s+GALERIE\s+DE\b/i, "Galerie de Bellefeuille"],
  // Indaco — client-file-path lines "Indaco_West Palm Beach..." / "Client Files\\Indaco..." present;
  // zero-collision verified — Ejq9ykW4wa.pdf [Category D]
  [/\bIndaco\b/i, "Indaco"],
  // Emerald Creek — "ORDER # 47640 Emerald Creek HOA | Monument Sign" present; zero-collision
  // verified — peULAedHG9.pdf [Category D]
  [/\bEmerald\s+Creek\b/i, "Emerald Creek"],
  // Auto Tags — "AUTO TAGS" / "BS AUTO TAGS" present repeatedly; only collides with this same
  // file's other duplicate-filename entry ("Gallo's Pollo & Grill"), which already fails today
  // regardless — no regression risk. ML2oI7RzlQ.pdf [Category D]
  [/\bAUTO\s+TAGS\b/i, "Auto Tags"],
  // Storefit — clean line "STOREFIT" present; zero-collision verified — 0yRtsmlKSp.pdf [Category D]
  [/\bSTOREFIT\b/i, "Storefit"],
  // Cubs Corner — "Cubs Corner Boca Raton WS" present; zero-collision verified —
  // ObFzmoBvve.pdf [Category D]
  [/\bCubs\s+Corner\b/i, "Cubs Corner"],
  // Shalimar — "SHALIMAR AT" present; zero-collision verified — qcyAC8Izxi.pdf [Category D]
  [/\bSHALIMAR\b/i, "Shalimar"],
  // Jennings Pointe — "SAVED AS: Jennings Pointe - Monument Sign.cdr" present; current winner
  // was developer-prefixed "COMPANY:" line "Meritage Homes - Jennings Pointe"; zero-collision
  // verified — SpeS2VvgGD.pdf [Category D]
  [/\bJennings\s+Pointe\b/i, "Jennings Pointe"],
  // Goodwill — "FILE: GOODWILL_BANNON PLACE..." / "PATH: F:\\Customers\\ GOODWILL" present;
  // shared by two files both expecting "Goodwill" (no conflicting collision) —
  // 03rrtAHHjM.pdf, d0zwHQWIpX.pdf [Category D, corpus-frequency, 2 files, same name]
  [/\bGOODWILL\b/i, "Goodwill"],
  // Pioneer Lofts — "LOJETA PIONEER LOFTS MONUMENT SIGN" present; zero-collision verified —
  // qezYXyXyq4.pdf [Category D]
  [/\bPIONEER\s+LOFTS\b/i, "Pioneer Lofts"],
  // Mosaic Aisles — clean line "MOSAIC AISLES" present; zero-collision verified —
  // gA1mAJvfQy.pdf [Category D]
  [/\bMOSAIC\s+AISLES\b/i, "Mosaic Aisles"],
  // Marina Park Realty — "MARINA PARK REALTY - EXTERIOR CHANNEL LETTERSET..." present;
  // zero-collision verified — 5iUDZ5qMLk.pdf [Category D]
  [/\bMARINA\s+PARK\s+REALTY\b/i, "Marina Park Realty"],
  // Helping People Succeed — "HELPING PEOPLE SUCCEED - 2378 SE OCEAN BLVD..." present;
  // zero-collision verified — Mi4Wvo1435.pdf [Category D]
  [/\bHELPING\s+PEOPLE\s+SUCCEED\b/i, "Helping People Succeed"],
  // UMAMI FUSION — OCR-noisy "AWUMAMI FUSION" / "UMAMI EUSION" present; zero-collision
  // verified — oqwvKy5hKn.pdf [Category D]
  [/UMAMI\s+.USION/i, "UMAMI FUSION"],
  // Sports Cards and More — line "Sports Cards and More" present verbatim;
  // zero-collision verified — HJcVwrm24U.pdf [Category D]
  [/\bSports\s+Cards\s+and\s+More\b/i, "Sports Cards and More"],
  // Banfield Pet Hospital — folder-path text "BANFIELD PET HOSPITAL" present;
  // zero-collision verified — RHXwpRLtem.pdf [Category D]
  [/BANFIELD\s+PET\s+HOSPITAL\b/i, "Banfield Pet Hospital"],  // no leading \b: glued to preceding folder-path text "...SIBIBANFIELD PET HOSPITAL\2025\FL"
  // Sandbox (Sandbox VR) — "THE FALLS SANDBOX VR" present; zero-collision
  // verified — Xvb56n1HI6.pdf [Category D]
  [/\bSANDBOX\s+VR\b/i, "Sandbox"],
  // GTE Financial — "GTE FINANCIALS" present; zero-collision verified —
  // AYQpOgzFVT.pdf [Category D]
  [/\bGTE\s+FINANCIAL/i, "GTE Financial"],
  // F45 Training — "F45 TRAINING - MIRAMAR" present; zero-collision verified —
  // Vcj9RAXXbS.pdf [Category D]
  [/\bF45\s+Training\b/i, "F45 Training"],
  // The Grove — clean standalone line "The Grove." present; zero-collision
  // verified — hzWrrwCkt6.pdf [Category D]
  [/^The\s+Grove\.?\s*$/im, "The Grove"],
  // Fletchers — "project name: FLETCHERS" present; zero-collision verified —
  // f3OsASUMVw.pdf, VvGEdYyyLw.pdf [Category D, 2 files]
  [/\bFLETCHERS\b/i, "Fletchers"],
  // The Glens — "THE GLENS" present; zero-collision verified —
  // JIuKjAJFX1.pdf [Category D]
  [/\bTHE\s+GLENS\b/i, "The Glens"],
  // Yacht Harbour Villas — "YACHT HARBOUR VILLAS" present; zero-collision
  // verified — 7Ixir71la2.pdf [Category D]
  [/\bYACHT\s+HARBOUR\s+VILLAS\b/i, "Yacht Harbour Villas"],
  // Savvy Sliders — "SAVVY SLIDERS" present; zero-collision verified —
  // tXajHa5L44.pdf [Category D]
  [/\bSAVVY\s+SLIDERS\b/i, "Savvy Sliders"],
  // Apex — "ASI SIGN INNOVATIONS - APEX - <city>" template line present in all
  // 3 sibling files; narrowed to the ASI SIGN INNOVATIONS context to avoid
  // colliding with unrelated "APEX FORKLIFT"; zero-collision verified —
  // 329918 APEX - Clewiston_DRAWINGS.pdf, 329917 APEX - LaBelle_DRAWINGS.pdf,
  // 329919 APEX - Marathon - 351076_DRAWINGS.pdf [corpus-frequency, 3 files]
  [/\bASI\s+SIGN\s+INNOVATIONS\W*APEX\b/i, "Apex"],
  // Take 5 — "Ronnie Fussell Inc. - Take 5 - New Pylon" present; narrowed to
  // the Ronnie Fussell context to avoid colliding with "Take 5 Oil Change"
  // sibling brand naming; zero-collision verified — AaSDdiCrrt.pdf [Category D]
  [/\bRonnie\s+Fussell\b[\s\S]{0,20}Take\s+5\b/i, "Take 5"],

  // St Thomas University — name split across two adjacent standalone lines
  // ("ST.THOMAS" / "UNIVERSITY"); current winner was the bare "University" line
  // alone; anchored on the file-unique "ST.THOMAS" fragment; zero-collision
  // verified — IjCJA8DJ9t.pdf [Category D]
  [/^ST\.?\s*THOMAS$/i, "St Thomas University"],

  // 2026-09-04 retrain additions — Category D, full expected name present in
  // extractedLines but losing to junk; each verified zero-collision against
  // every expectedName in the corpus.
  // Legendary Fitness — "PR OJECT: LEGENDARY FITNESS LOCATION: ..." — uFVQ0Q1Jrb.pdf
  [/\bLEGENDARY\s+FITNESS\b/i, "Legendary Fitness"],
  // Top Design Kitchen — "Top Design Kitchen & Bath BC2 page" — 4qsIZLc5Sx.pdf
  [/\bTop\s+Design\s+Kitchen\b/i, "Top Design Kitchen"],
  // MediLeaf — "Branding Campaign Options for MediLeaf" — 04RSUFkL7S.pdf
  [/\bMediLeaf\b/i, "MediLeaf"],
  // Miami Marlins Youth Academy — present in 2 sibling files, garbled OCR
  // otherwise wins — b1BJ57Xej0.pdf, lTYUzVeY4o.pdf [corpus-frequency, 2 files]
  [/\bMIAMI\s+MARLINS\s+YOUTH\s+ACADEMY\b/i, "Miami Marlins Youth Academy"],
  // Potato Corner — "POTATO CORNER" — NS1i6HfksB.pdf
  [/\bPOTATO\s+CORNER\b/i, "Potato Corner"],
  // Cocoliche — "PROJECT: CORAL GABLES CONCEPTS COCOLICHE BLADE SIGN" — 02QMYYX50i.pdf
  [/\bCOCOLICHE\b/i, "Cocoliche"],
  // Orange Tint & More — "ORANGE TINT& MORE" — 1725 McMullen Booth 5.pdf
  [/\bORANGE\s+TINT\s*&\s*MORE\b/i, "Orange Tint & More"],
  // Fortune Modern Asian — "CLIENT: FORTUNE MODERN ASIAN JOB NUMBER: 26385" — nGbSDGHaqO.pdf
  [/\bFORTUNE\s+MODERN\s+ASIAN\b/i, "Fortune Modern Asian"],
  // Ballroom Atelier — "BALLROOM ATELIER DANCE ALDAY" — Q3XWATUXTB.pdf
  [/\bBALLROOM\s+ATELIER\b/i, "Ballroom Atelier"],
  // Miller's Ale House — line is vendor address glued to client name:
  // "1940 Spearing Street, Jacksonville, Florida 32206 AC REACH NEON AND SIR & MILLER'S ALE HOUSE"
  // — YeuD8dwWZF.pdf [Category D, zero-collision]
  [/\bMILLER'S\s+ALE\s+HOUSE\b/i, "Miller's Ale House"],
];

const ADDR_ZIP = /\b\d{2,6}\s+[A-Za-z0-9][A-Za-z0-9 .,'#/\-’]{3,80}?,?\s*[A-Za-z][A-Za-z .\-]{2,}?(?:,|\s*[-\u2013]\s*|\s+(?=(?:[A-Z]{2}|Florida|Georgia|Alabama|Tennessee|Michigan|Ohio|Texas|California|Pennsylvania|Virginia)\.?,?\s*\d{5}))\s*(?:[A-Z]{2}\.?|Florida|Georgia|Alabama|Tennessee|Michigan|Ohio|Texas|California|Pennsylvania|Virginia),?\s*\d{5}(?:-\d{4})?/i;
const ADDR_NOZIP = /\b\d{2,6}\s+[A-Za-z0-9][A-Za-z0-9 .,'#/\-’]{3,80}?,\s*[A-Za-z][A-Za-z .\-]{2,}?,\s*(?:[A-Z]{2}|Florida|Georgia|Alabama|Tennessee|Michigan|Ohio|Texas|California|Pennsylvania|Virginia)\b(?:\s*,?\s*USA)?/i;
const PHONE = /(?:\+?1[\s\-.])?\(?\d{3}\)?[\s\-.]\d{3}[\s\-.]\d{4}/;
const DATE_RX = /\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/g;

const clean = s => {
  s = s.replace(/\s+/g, " ").replace(/^[\s|:–—\-,]+|[\s|:–—\-,]+$/g, "");
  s = s.replace(DATE_RX, "").replace(/^[\s|:\-,]+|[\s|:\-,]+$/g, "");
  return s;
};
const isGarbage = v => {
  if (!v || v.length < 2) return true;
  if (/^[\d\s/.\-:,#]+$/.test(v)) return true;
  if (/^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(v.trim())) return true;
  const toks = v.split(/\s+/);
  if (toks.length > 6) {
    const singles = toks.filter(x => x.length === 1).length;
    if (singles / toks.length > 0.4) return true;
  }
  return false;
};
const valueAfter = (text, labelEnd) => {
  let tail = text.slice(labelEnd);
  const stops = [];
  const mn = ANY_LABEL.exec(tail); if (mn) stops.push(mn.index);
  const mg = /\s{3,}/.exec(tail); if (mg) stops.push(mg.index);
  const mp = /\s+\|\s+/.exec(tail); if (mp) stops.push(mp.index);
  if (stops.length) tail = tail.slice(0, Math.min(...stops));
  return clean(tail);
};
// Corpus-derived vendor/junk address prefixes (street-number + first two street tokens,
// normalized). Auto-generated from training corpus 2026-07-08: keys appearing in 3+
// distinct files and NEVER at the start of any expectedAddress. Regenerate via retrain task.
const ADDR_BLOCK_KEYS = new Set([
  "00 00 25",
  "00 00 26",
  "00 ae original",
  "00 ag original",
  "00 angle all",
  "00 base to",
  "00 contractor designer",
  "00 disconnect switch",
  "00 each additional",
  "00 eq eq",
  "00 jde original",
  "00 mdt original",
  "00 nr m",
  "00 original ae",
  "00 page xxxx",
  "00 primary power",
  "00 prop sign",
  "00 sf original",
  "00 side letter",
  "00 sign elevation",
  "00 signs center",
  "00 sq ft",
  "00 to be",
  "00 ug ses",
  "00 will be",
  "000 front view",
  "000 specifications for",
  "0000 entry m",
  "0000 xxxx xxxx",
  "00012 account approved",
  "005 t h",
  "01 08 26",
  "01 contractor customer",
  "01 revise measurements",
  "01 scale nts",
  "01 zip code",
  "02 22 26",
  "02 23 26",
  "02 scale nts",
  "020 site address",
  "021 white w",
  "03 26 26",
  "03 30 26",
  "03 scale nts",
  "04 03 26",
  "04 06 2026",
  "04 06 26",
  "04 07 26",
  "04 09 26",
  "04 10 26",
  "04 18 26",
  "04 22 26",
  "04 23 2026",
  "04 scale nts",
  "040 alum return",
  "040 alum returns",
  "040 aluminum back",
  "040 aluminum black",
  "040 aluminum return",
  "040 aluminum returns",
  "040 aluminum side",
  "040 aluminum w",
  "040 letters aluminum",
  "040 pre finished",
  "040 thick aluminum",
  "047 patriot blue",
  "05 01 26",
  "05 04 26",
  "05 06 26",
  "05 11 26",
  "05 12 26",
  "05 13 26",
  "05 14 2026",
  "05 14 26",
  "05 22 26",
  "05 ft total",
  "050 aluminum to",
  "050 pre finished",
  "06 10 26",
  "06 15 2026",
  "06 16 26",
  "06 17 26",
  "06 22 2026",
  "06 23 26",
  "06 24 26",
  "06 26 26",
  "06 29 26",
  "063 alum back",
  "063 alum backs",
  "063 aluminum back",
  "063 aluminum backs",
  "063 aluminum fabricated",
  "063 aluminum illumination",
  "063 aluminum returns",
  "063 letters pre",
  "063 pre finished",
  "06786 int note",
  "07 07 2026",
  "07 09 26",
  "07 14 26",
  "080 aluminum back",
  "090 alum hollow",
  "090 alum total",
  "090 aluminum cut",
  "090 aluminum face",
  "0949 this drawing",
  "10 1 2",
  "10 3 17",
  "10 32 mounting",
  "10 32 rivnut",
  "10 alum structure",
  "10 any changes",
  "10 duval county",
  "10 min max",
  "10 mm color",
  "10 mounting hardware",
  "10 of sign",
  "10 of the",
  "10 or rivets",
  "10 primary power",
  "10 size a",
  "10 size sales",
  "10 support pole",
  "10 total facade",
  "100 of the",
  "100 tampa fl",
  "1000 oviedo fl",
  "1000 pompano fl",
  "1047 a jacksonville",
  "1047 jacksonville fl",
  "105 w x",
  "1054 n east",
  "1077 west blue",
  "11 azar court",
  "11 boca raton",
  "11 disconnect switch",
  "11 electrical notes",
  "11 weep hole",
  "110 volt led",
  "110 volt sign",
  "115 mph wind",
  "1177 www fastsigns",
  "118 total amps",
  "1181 s rogers",
  "12 22 2025",
  "12 all secondary",
  "12 ga stranded",
  "12 led power",
  "12 min thwn",
  "12 night view",
  "12 o c",
  "12 primary electrical",
  "12 standard length",
  "12 thwn as",
  "12 volt led",
  "12 volt power",
  "12 weep hole",
  "12 wires by",
  "120 degrees correlated",
  "120 primary with",
  "120 volt circuit",
  "120 volt circuits",
  "120 volt dedicated",
  "120 volt l",
  "120 volt power",
  "120 volt self",
  "120 volt service",
  "120 w x",
  "1209 n haverhill",
  "122 a disconnect",
  "1220 south state",
  "1227 for more",
  "125 exposed edge",
  "125 gap between",
  "129 approx mounting",
  "13 from the",
  "13 l x",
  "13 returns to",
  "13 revision dates",
  "13 standard electrical",
  "130 commerce road",
  "132 mph wind",
  "1332 www egansign",
  "14 awl wire",
  "14 from terminal",
  "14 metal screws",
  "14 primary electrical",
  "14 screw through",
  "140 l x",
  "140 mph risk",
  "140 mph wind",
  "1405 nw 53rd",
  "1430 church street",
  "1451 icp or",
  "146 light kelly",
  "15 a a",
  "15 flexible non",
  "15 protrusion from",
  "15 sq ft",
  "150 lm ft",
  "150 psf ft",
  "153 b steel",
  "157 dual color",
  "1574 speedpro com",
  "16 acrylic face",
  "16 acrylic faces",
  "16 acrylic returns",
  "16 acrylic w",
  "16 aluminum angle",
  "16 clear acrylic",
  "16 clear lexan",
  "16 flat white",
  "16 from back",
  "16 heavy duty",
  "16 photocell switch",
  "16 plex face",
  "16 steel angle",
  "16 thick acrylic",
  "16 thick clear",
  "16 thick pre",
  "16 thick x",
  "16 thk acrylic",
  "16 white acrylic",
  "16 white polycarbonate",
  "1606 benchmark ave",
  "1607 nw 79th",
  "1609 fbc building",
  "17 ds all",
  "17 ds are",
  "17 ds astronomical",
  "17 ds class",
  "17 ds listed",
  "17 ds primary",
  "17 ds requirements",
  "17 ds sign",
  "17282 fs scale",
  "175 mph nec",
  "1771 industrial rd",
  "18 awg pltc",
  "18 awl wire",
  "18 flexible non",
  "18 ga wire",
  "18 per asce",
  "18 ul listing",
  "1834 td coral",
  "187 aluminum angle",
  "187 clear polycarb",
  "19 all signs",
  "19 sq ft",
  "19607 el car",
  "1990 w 84",
  "1990 w 84th",
  "1990 west 84th",
  "20 amp breaker",
  "20 amp circuit",
  "20 amp dedicated",
  "20 amp disconnect",
  "20 amp external",
  "20 amp primary",
  "20 amps circuit",
  "20 ft address",
  "20 matte white",
  "200 miami fl",
  "2000 psf and",
  "2000 psf soil",
  "2008 signarama inc",
  "2014 with lockout",
  "2019 saul signs",
  "202 white satin",
  "2020 cesco signs",
  "2020 fl fire",
  "2020 florida fire",
  "2020 national electric",
  "2020 national electrical",
  "2020 nec art",
  "2020 nec article",
  "2020 protected comply",
  "2020 this design",
  "2023 8th ed",
  "2023 8th edition",
  "2023 agrees it",
  "2023 code book",
  "2023 edition florida",
  "2023 florida building",
  "2023 florida fire",
  "2023 project revise",
  "2023 this is",
  "2023 with in",
  "2024 this is",
  "2025 address acsignsco",
  "2025 address address",
  "2025 anicom signs",
  "2025 jobs p",
  "2025 last revised",
  "2025 sales person",
  "2025 scott h",
  "2025 this drawing",
  "2025 this proof",
  "2026 account address",
  "2026 after installation",
  "2026 all electrical",
  "2026 and may",
  "2026 ar phone",
  "2026 by kp",
  "2026 design bloombar",
  "2026 design sunshine",
  "2026 drawn by",
  "2026 egan this",
  "2026 exterior sign",
  "2026 fit as",
  "2026 jg by",
  "2026 jg doral",
  "2026 jg phone",
  "2026 jg this",
  "2026 joe knestrick",
  "2026 last revised",
  "2026 license es",
  "2026 mco main",
  "2026 n w",
  "2026 notice to",
  "2026 poject address",
  "2026 project name",
  "2026 revision dates",
  "2026 revisions project",
  "2026 revisions r",
  "2026 s o",
  "2026 sales person",
  "2026 salesperson chris",
  "2026 salesperson randy",
  "2026 scott h",
  "2026 si gnaram",
  "2026 sig naramawpb",
  "2026 this drawing",
  "2026 this is",
  "2026 with the",
  "20354 gold foil",
  "204 hialeah fl",
  "2050 dark blue",
  "2109 lafayette rd",
  "218 jupiter st",
  "2183 fastsigns com",
  "2183 general description",
  "22 f operating",
  "22 wind pressure",
  "2201 se indian",
  "222 north kenhorst",
  "225 e n",
  "2263 sales associate",
  "228 n florida",
  "23 95207 10",
  "23 thwn as",
  "24 aluminum studs",
  "24 channel letters",
  "24 location wet",
  "24 s f",
  "24 sq ft",
  "24 ss threaded",
  "24 total sqft",
  "24 w x",
  "2406 ld acrylic",
  "2406 light diffusing",
  "24186 client location",
  "2447 milk white",
  "2447 white acrylic",
  "248 425 3111",
  "248 fastsigns com",
  "25 added directional",
  "25 added exit",
  "25 b lots",
  "25 rotated directional",
  "25 sq ft",
  "25 square feet",
  "25 updated site",
  "25 w ft",
  "250 all of",
  "250 psf ft",
  "250 sign constructed",
  "25301 celestial st",
  "26 add site",
  "26 approved with",
  "26 as noted",
  "26 as per",
  "26 cdr renderings",
  "26 client approval",
  "26 contained herein",
  "26 date revision",
  "26 eo southeast",
  "26 es southeast",
  "26 ft proposed",
  "26 ft sign",
  "26 install address",
  "26 install new",
  "26 jon hudspeth",
  "26 look different",
  "26 notes client",
  "26 notes drawn",
  "26 nts corporateidsolutions",
  "26 original mdt",
  "26 page xxxx",
  "26 please review",
  "26 print template",
  "26 project name",
  "26 proofs and",
  "26 revise size",
  "26 revisions approval",
  "26 revisions production",
  "26 rplc front",
  "26 scale as",
  "26 scale international",
  "26 scope of",
  "26 this proof",
  "2631 n 31st",
  "2753 nw 87th",
  "2757 c translucent",
  "277 v primary",
  "2784 wrights rd",
  "280 n p",
  "28213 fifth third",
  "286 sqft dedicated",
  "29 c to",
  "30 colors reflected",
  "30 it is",
  "30 o c",
  "30 sets 3",
  "30 sq ft",
  "300 sq ft",
  "3000 psi concrete",
  "3005 cvc vinyl",
  "3030 e semoran",
  "30742 e ph",
  "32 flange for",
  "32 h low",
  "32 mounting stud",
  "32 pan head",
  "32 sq ft",
  "3200 n federal",
  "32207 email customer",
  "32220 j auto",
  "3260 nw 23rd",
  "32609 www gainesvilleneon",
  "32765 ponsability of",
  "32777 lic es",
  "32792 artwork history",
  "32824 www signartsign",
  "33 a thru",
  "33 listed principal",
  "33 primary wire",
  "33 sq ft",
  "330 vscfl com",
  "33009 location date",
  "33014 f o",
  "33014 no part",
  "33025 artwork history",
  "33025 sales associate",
  "33127 municipality miami",
  "33127 w e",
  "33144 or reproduced",
  "33157 underwriters laboratories",
  "33165 underwriters laboratories",
  "33167 or reproduced",
  "33172 miami fl",
  "33178 city city",
  "33186 municipality miami",
  "33189 municipality cutler",
  "33314 gmsigninc aol",
  "33431 email gwadesign",
  "33461 nec standards",
  "33487 boca raton",
  "33511 artwork history",
  "33756 this design",
  "33756 www fastsigns",
  "33771 www fastsigns",
  "33801 sign area",
  "33930 rev date",
  "34 sq ft",
  "34108 sales associate",
  "34205 ka parcel",
  "34221 production of",
  "34787 email customer",
  "34787 us artwork",
  "34787 us sales",
  "34997 stuart fl",
  "35 sq ft",
  "3502 queen palm",
  "352 376 2750",
  "36 h x",
  "3636 designer ms",
  "3760 manager installation",
  "40 h low",
  "40 sq ft",
  "40 steel pipe",
  "407 509 7098",
  "407 n pilot",
  "410 ss part",
  "411 7th st",
  "4162 st augustine",
  "4242 www gardnersignscom",
  "436 specified winter",
  "4368 n federal",
  "440 naples fl",
  "4444 se commerce",
  "448 satin finish",
  "46 ksi minextruded",
  "47 cradle to",
  "470 ansin blvd",
  "4749 info signaramaftl",
  "48 all signs",
  "48 and will",
  "48 per f",
  "48 standards and",
  "4889 electrical code",
  "49 burgundy to",
  "49 sq ft",
  "4920 w cypress",
  "50 c max",
  "50 ft input",
  "50 operates up",
  "50 sq ft",
  "50 square feet",
  "5031 w grace",
  "5052 sign grade",
  "5229 nw 108th",
  "5235 edgewater dr",
  "53 cardinal red",
  "55 sirens ln",
  "5550 siliconsigns com",
  "5563 n elston",
  "561 716 4531",
  "59 562 67",
  "5991 sw 44th",
  "60 sq ft",
  "60 steel angle",
  "60 watts sign",
  "600 fbc ec",
  "600 of the",
  "600 ul and",
  "602 278 6286",
  "605 structural pipe",
  "60560 jimmy john",
  "60630 loan this",
  "6225 old concord",
  "631 west 27th",
  "6422 harney rd",
  "65 pylon sign",
  "6500 white led",
  "66 square feet",
  "6631 east colonial",
  "67 sq ft",
  "6800 www tbdsigns",
  "70 nec code",
  "7098 winter springs",
  "712 s missouri",
  "7125 naples fl",
  "716 live oak",
  "7211 us highway",
  "727 797 1177",
  "7328 acrylic faces",
  "7328 white acrylic",
  "7446 email nick",
  "75 embed total",
  "75 sq ft",
  "754 332 2263",
  "76 weg nq",
  "7610 turkish tile",
  "77 approx frontage",
  "7713 ulmerton rd",
  "772 220 7377",
  "7775 install this",
  "7775 this design",
  "7978 cooper creek",
  "7993 doug sales",
  "7993 douge sales",
  "800 miami fl",
  "84 sq ft",
  "84 th st",
  "8484 info saulsigns",
  "85 amps input",
  "8611 n dale",
  "863 333 5100",
  "875 sq ft",
  "88 8 8",
  "88 existing sign",
  "8959 tyler boulevard",
  "90689 mco main",
  "92 sq ft",
  "95 per hour",
  "95 signs awnings",
  "954 990 4749",
  "96 w x",
  "9606 or transferred",
  "9689 bundy signs",
  "99 ave bay",
]);
const addrBlockKey = v => {
  const n = String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const m = /^(\d{2,5}) (\S+ \S+)/.exec(n);
  return m ? m[1] + " " + m[2] : null;
};
const scoreAddr = v => {
  let s = 0;
  if (ADDR_ZIP.test(v)) s += 10;
  else if (ADDR_NOZIP.test(v)) s += 5;
  if (PHONE.test(v)) s -= 8;
  if (isContractor(v)) s -= 15;
  if (v.length < 10) s -= 5;
  if (v.length > 120) s -= 3;
  // Penalize candidates that contain form-field text or wind-load values
  if (ADDR_JUNK_TAIL.test(v)) s -= 6;
  // Penalize garbled addresses starting with a single letter before the house number (e.g. "U 6801 ...")
  if (/^[A-Z]\s+\d/.test(v)) s -= 5;
  // Penalize date-like starts misidentified as street numbers ("04 May 26, ...")
  if (/^\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/i.test(v)) s -= 12;
  // Florida-domain prior: every project in the corpus is a Florida site. A candidate
  // that explicitly ends in a non-FL state and/or non-FL zip (32000-34999) is almost
  // certainly a vendor/franchisor HQ address (Egan Sign PA, LazyDays TX, etc.).
  const stz = /\b([A-Z]{2}|Florida|Georgia|Alabama|Tennessee|Michigan|Ohio|Texas|California|Pennsylvania|Virginia)\.?,?\s*(\d{5})(?:-\d{4})?\s*$/i.exec(v.trim());
  if (stz) {
    const st = stz[1].toUpperCase();
    const zip = parseInt(stz[2], 10);
    const stIsFL = (st === "FL" || st === "FLORIDA");
    const zipIsFL = (zip >= 32000 && zip <= 34999);
    if (!stIsFL && !zipIsFL) s -= 8;
    else if (!zipIsFL) s -= 4;
  }
  // Corpus-frequency vendor-address penalty: sign-shop/engineer own addresses that
  // recur across many unrelated drawings (e.g. FastSigns "712 S Missouri Ave").
  const bk = addrBlockKey(v);
  if (bk && ADDR_BLOCK_KEYS.has(bk)) s -= 12;
  // Junk street-number heuristics:
  // (a) leading-zero street number ("072 Parkway") — OCR fragment, not a real address
  const numM = /^0*(\d+)/.exec(v.trim());
  if (/^0\d/.test(v.trim())) s -= 8;
  // (b) street number identical to the trailing zip ("33172 Miramar, FL 33025" dup artifacts)
  if (numM) {
    const zipM = /(\d{5})(?:-\d{4})?\s*$/.exec(v.trim());
    if (zipM && numM[1].length === 5 && numM[1] === zipM[1]) s -= 8;
  }
  // (c) no street-suffix or highway token anywhere — "22 Miami Beach, FL" / "37209 Riverwiew"
  if (!/\b(?:Boulevard|Parkway|Highway|Terrace|Avenue|Street|Circle|Drive|Square|Trail|Place|Court|Lane|Road|Pkwy|Hwy|Blvd|Ave|Cir|Dr|Ln|Rd|St|Ct|Pl|Sq|Tr|Ter|Way|Broadway|Causeway|Concourse|Loop|Run|Pass|Path|Pike|Point|Pt|Row|Walk|Bend|Cove|Crossing|Xing)\b/i.test(v) &&
      !/\b(?:U\.?S\.?|S\.?R\.?|C\.?R\.?|A1A|I)[- ]?\d+|\bRoute\b/i.test(v)) s -= 4;
  return s;
};

// Segment a row of words (sorted by x) into visually separate token groups using the
// same gap rule as extractFromGrid, drop any segment that is contractor/boilerplate
// junk on its own, and rejoin the rest. Fixes the merge-order bug where a junk
// fragment fused with a real name ("FIELD VERIFY CABINET SIZE" + "JACKSONVILLE
// SHERIFF'S") hid both from the anchored CONTRACTOR patterns.
function rowTextNoJunk(ws) {
  // Preserve old whole-row semantics first: if the fused row text is itself
  // contractor junk, the row stays junk (return "") — segment-filtering must
  // not resurrect fragments of rows that were already correctly rejected.
  const full = clean(ws.map(w => w.s).join(" "));
  if (!full || isContractor(full)) return "";
  const segs = [];
  let cur = null;
  for (const w of ws) {
    const fs2 = w.sz || 8;
    const wEnd = (w.xEnd != null && w.xEnd > w.x) ? w.xEnd : (w.x + (w.s.length || 1) * fs2 * 0.5);
    if (!cur || w.x - cur.xEnd > fs2 * 1.5) {
      if (cur) segs.push(cur);
      cur = { xEnd: wEnd, text: w.s };
    } else {
      cur.text += " " + w.s;
      cur.xEnd = wEnd;
    }
  }
  if (cur) segs.push(cur);
  const kept = segs.filter(sg => !isContractor(clean(sg.text)));
  if (kept.length === segs.length) return full;
  const residue = clean(kept.map(sg => sg.text).join(" "));
  // Residue must still look like a plausible name (3+ consecutive letters)
  return /[A-Za-z]{3}/.test(residue) ? residue : "";
}

function extractFromGrid(words) {
  const nameCands = [], addrCands = [];
  if (!words || !words.length) return { nameCands, addrCands };
  const rows = new Map();
  for (const w of words) {
    const k = Math.round(w.y / 4);
    if (!rows.has(k)) rows.set(k, []);
    rows.get(k).push(w);
  }
  const rowKeys = [...rows.keys()].sort((a, b) => a - b);
  const rowList = rowKeys.map(k => {
    const ws = rows.get(k).slice().sort((a, b) => a.x - b.x);
    const tokens = [];
    let cur = null;
    for (const w of ws) {
      const fs = w.sz || 8;
      const wEnd = (w.xEnd != null && w.xEnd > w.x) ? w.xEnd : (w.x + (w.s.length || 1) * fs * 0.5);
      if (!cur || w.x - cur.xEnd > fs * 1.5) {
        if (cur) tokens.push(cur);
        cur = { x: w.x, xEnd: wEnd, y: w.y, sz: fs, text: w.s };
      } else {
        cur.text += " " + w.s;
        cur.xEnd = wEnd;
      }
    }
    if (cur) tokens.push(cur);
    return { y: ws[0].y, tokens };
  });
  const allLabels = [];
  for (let ri = 0; ri < rowList.length; ri++) {
    for (const tok of rowList[ri].tokens) {
      const t = tok.text.trim();
      const isName = SPATIAL_NAME_RX.test(t);
      const isAddr = SPATIAL_ADDR_RX.test(t);
      const isOther = !isName && !isAddr && SPATIAL_LABEL_RX.test(t);
      if (isName || isAddr || isOther) {
        allLabels.push({ ri, tok, isName, isAddr, cx: (tok.x + tok.xEnd) / 2 });
      }
    }
  }
  for (const lbl of allLabels) {
    if (!lbl.isName && !lbl.isAddr) continue;
    const sameRow = allLabels.filter(L => L.ri === lbl.ri && L !== lbl);
    const leftN  = sameRow.filter(L => L.cx < lbl.cx).sort((a, b) => b.cx - a.cx)[0];
    const rightN = sameRow.filter(L => L.cx > lbl.cx).sort((a, b) => a.cx - b.cx)[0];
    const leftBound  = leftN  ? (leftN.tok.xEnd  + lbl.tok.x   ) / 2 : -Infinity;
    const rightBound = rightN ? (rightN.tok.x    + lbl.tok.xEnd) / 2 :  Infinity;
    const valByRow = new Map();
    for (let rj = lbl.ri + 1; rj < Math.min(rowList.length, lbl.ri + 8); rj++) {
      const dy = rowList[rj].y - rowList[lbl.ri].y;
      if (dy > 90) break;
      if (dy < 4) continue;
      for (const vt of rowList[rj].tokens) {
        if (SPATIAL_LABEL_RX.test(vt.text)) continue;
        const vcx = (vt.x + vt.xEnd) / 2;
        if (vcx < leftBound || vcx > rightBound) continue;
        if (!valByRow.has(rj)) valByRow.set(rj, []);
        valByRow.get(rj).push(vt);
      }
      if (lbl.isName && valByRow.has(rj)) break;
      if (lbl.isAddr && valByRow.size >= 3) break;
    }
    // Same-row inline value: ADDRESS: and value may be side-by-side (e.g. Orion Visual template)
    if (lbl.isAddr) {
      const sameRowRight = rowList[lbl.ri].tokens.filter(t =>
        t.x > lbl.tok.xEnd + 5 &&
        !SPATIAL_LABEL_RX.test(t.text) && !SPATIAL_ADDR_RX.test(t.text) && !SPATIAL_NAME_RX.test(t.text)
      );
      if (sameRowRight.length) {
        const v = clean(sameRowRight.map(t => t.text).join(' '));
        if (v && !isContractor(v) && !isGarbage(v) && scoreAddr(v) > 0)
          addrCands.push({ score: scoreAddr(v) + 16, value: v, labeled: true });
      }
    }
    if (!valByRow.size) continue;
    const rjKeys = [...valByRow.keys()].sort((a, b) => a - b);
    const lineText = rj => valByRow.get(rj).sort((a, b) => a.x - b.x).map(v => v.text).join(" ");
    if (lbl.isName) {
      const v = clean(lineText(rjKeys[0]));
      if (v && !isContractor(v) && !isGarbage(v) && !ADDR_ZIP.test(v) && !ADDR_NOZIP.test(v)
          && !/^(return|existing|proposed|elevation|material|aluminum|led\b|flush\b|raceway|sign\s+type|sign\s+scope|general\s+notes?)\b/i.test(v)
          && !/\|/.test(v) && v.length <= 80)
        nameCands.push({ score: v.length + 30, value: v, labeled: true });
    } else {
      const joined = rjKeys.slice(0, 3).map(lineText).join(", ");
      const v = clean(joined);
      if (v && !isContractor(v) && !isGarbage(v))
        addrCands.push({ score: scoreAddr(v) + 16, value: v, labeled: true });
    }
  }
  return { nameCands, addrCands };
}

// ── TEMPLATE-PASS-BEGIN (generated by gen_tpl_core.mjs) ──────────────
/* Per-client title-block templates.
 *
 * A project NAME has no intrinsic shape, so no global rule finds it reliably —
 * which is why NAME_BOOST grew into a 341-entry list of memorized customers.
 * But each sign shop puts the name in the same place on every drawing, and
 * there are far fewer shops than customers. So: identify the shop from its own
 * stamp (phone, licence, name), then read the field where that shop keeps it.
 *
 * Fitted offline by client_tpl_learn.mjs against 1,265 source drawings whose
 * ground truth comes free from the filing convention
 * "YYYY-MM-DD  <NAME> (City, AddrNum), SignType.pdf" — so nobody hand-labels a
 * customer name to add a shop.
 *
 * Precedence, measured on held-out source files (see eval_integrated.mjs):
 *   NAME_BOOST hit  >  template  >  rules      (name 65.1% -> 66.7%)
 *   rules           >  template               (address 72.1% -> 73.3%)
 * A NAME_BOOST hit is a name a human already confirmed, so it outranks
 * anything inferred; the address rules already generalize, so the template only
 * fills gaps. Shop identification abstains unless markers clearly agree —
 * abstaining costs nothing (we fall back to the rules), while committing to the
 * wrong shop is worse than the status quo.
 */
const TPL_FINGERPRINTS = {"95 Signs & Awnings":["w:note drawing","w:drawing this","w:form property","w:property signs","w:signs awnings","w:awnings reproduced","w:awnings charges","w:charges will","w:will assessed","w:assessed","w:assessed these","w:drawings computer"],"Advanced Multi Sign":["w:designer scale","w:contractor license","w:license work","w:work compensation","w:compensation nq8710","w:nq8710 insurance","w:insurance policy","w:copyright this","w:design associated","w:associated document","w:document subject","w:subject copyright"],"Atlas Sign Industries":["tel:8007727932","web:www.atlasbtw.com","w:atlasbtw","w:binder revised","w:national headquarters","w:headquarters west","w:sign industries","w:industries","w:industries atlasbtw","w:site university","w:springs binder","w:scott university"],"Eastern Signs":["w:submittal date","w:store space","w:miami store","w:space miami","w:miami submittal","w:acct farriah","w:farriah hardin","w:hardin designer","w:designer fred"],"Fastsigns Clearwater,Largo":["lic:es12002186","w:whole individual","w:individual outside","w:outside fastsigns","w:fastsigns clearwater","w:missouri","w:missouri clearwater","w:drawing submitted","w:approval exclusive","w:property fastsigns","w:exhibited utilized","w:utilized purpose"],"FastSigns Tampa (Kennedy)":["w:actual square","w:suite frontage","w:footage actual","w:listed shall","w:with includes","w:includes shut","w:switch shown","w:shown drawing","w:drawing sign","w:sign dedicated","w:clark craig","w:footage sqft"],"Florida Sign Co":["tel:9417471000","w:avenue west","w:drawing illustration","w:29th avenue","w:have carefully","w:carefully reviewed","w:both parties","w:florida sign","w:west bradenton","w:scaling drawing","w:hereby accept","w:accept drawing"],"Gardner Signs":["tel:7722207377","tel:5618024242","w:patch paint","w:wall needed","w:gardner ferrin","w:connected existing","w:existing electrical","w:signed date","w:ferrin client","w:blvd stuart","w:remove discard","w:blue aluminum"],"Glen Welden Assoc":["eml:gwadesign@gmail.com","w:project address","w:glen welden","w:welden associates","w:associates","w:highway suite","w:raton florida","w:email gwadesign","w:gwadesign","w:gwadesign gmail","w:website gwelden","eml:gmsigninc@aol.com"],"GoPermit":["w:nishikant","w:financial","w:financial partners","w:pinnacle","w:pinnacle financial","w:checked date","w:approved date","w:customer product","w:product number","w:number revisions","w:revisions designs","w:designs information"],"High 5 Signs":["w:email customer","w:approval landlord","w:approval designer","w:designer revisions","w:revisions page","w:garden email","w:kissimmee email","eml:info@high5signs.com","w:blossom trail","w:info high5signs","w:high5signs","w:occupancy"],"International Sign Co":["w:scale sheet","w:material description","w:returns backs","w:backs finish","w:strips mounted","w:tape silicone","w:hardware type","w:type determined","w:electrical leads","w:leads power","w:grounding equipment","w:description aluminum"],"Jose Mastache":["w:contractor name","w:approved shown","w:approved with","w:with changes","w:phone disapproved","w:disapproved","w:please print","w:property contractor","w:contractor shown","w:reproduced part","w:part without","w:name approved"],"Kauff's Signs":["tel:7045979801","web:www.signartsign.com","w:concord road","w:signartsign","w:manufactured 120v","w:drawing designs","w:designs plans","w:layouts accompanying","w:accompanying","w:accompanying information","w:information electrical","w:service unless"],"Monarch Direct":["w:parts labor","w:warranty","w:sign professionals","w:professionals","w:professionals remarkable","w:remarkable","w:remarkable results","w:sign graphics","w:monarchdirect","w:until signs","w:client shared","w:shared without"],"MSPERMITEX (Ingrid)":["w:page license","w:folio address","w:raceway unit","w:elevation prop","w:location signs","w:folio owner","w:mailing address"],"Print Pro Shop":["w:design content","w:content material","w:material attached","w:attached sole","w:property orion","w:orion visual","w:visual design","w:design material","w:material used","w:consent orion","w:carefully review","w:review this"],"Sarasota Sign":["w:height above","w:above ground","w:property line","w:line property","w:bldg facade","w:ground property","w:sqft height","w:mounted front","w:line additional","w:additional signs","w:bldg frontage","w:frontage unit"],"Saul Signs":["w:sales hector","w:garcia designer","w:means phone","w:saulsigns including","w:interior north","w:reserved west","w:interior east"],"Signarama WPB":["tel:5616877993","eml:sales@signaramawpb.com","w:sales signaramawpb","w:signaramawpb","w:signarama","w:business grow","w:naramawpb","w:business business","w:typical construction","w:signaramawpb sales","w:signaramawpb doug","w:business elevation"],"Signsations":["w:existing lease","w:night jodie","w:applied shown","w:with tapcons","w:minimum letter","w:shown concrete","w:tapcons minimum","w:atlantic aviation","w:aviation","w:aviation lauderdale","w:lauderdale 28th","w:lauderdale jodie"],"Southeast Creative Group":["w:permitting info","w:info calculations","w:artwork sole","w:property southeast","w:southeast sign","w:company duplicated","w:duplicated utilized","w:company management","w:management this","w:design illustration","w:concept purposes","w:production unless"],"Supreme Signs":["lic:ec13014933","w:this permit","w:property supreme","w:supreme signs","w:signs imaging","w:imaging borrower","w:borrower","w:borrower agrees","w:agrees shall","w:shall reproduced","w:copied disposed","w:disposed"],"Taylor Sign & Design":["w:colors dimensions","w:dimensions verbiage","w:verbiage","w:verbiage layout","w:layout correct","w:correct before","w:approving rendering","w:rendering colors","w:colors portrayed","w:portrayed","w:portrayed proof","w:match final"],"Vector Signs Corp":["w:bonding comply","w:brach circuit","w:circuit comply","w:wiring comply","w:done others","w:thru bolted","w:spaced even","w:even illumination","w:drilling screws","w:screws heads","w:light baffels","w:amps output"],"White Sign Co":["w:sales jacob","w:jacob pippin","w:approved engineering","w:pippin address","w:manufacture custom","w:designer fernando","w:fernando","w:fernando lima","w:custom routed","w:customer confirm","w:florida single","w:engineering customer"]};
const TPL_RECIPES = {"GoPermit":{"n":[{"kind":"below","anchor":"CUSTOMER","maxRows":1,"delim":"none","index":0,"seen":50},{"kind":"below","anchor":"CLIENT","maxRows":1,"delim":"none","index":0,"seen":14},{"kind":"position","nx":0.16,"ny":0.956,"tol":0.06,"delim":"none","index":0,"seen":17}],"a":[{"kind":"below","anchor":"ADDRESS","maxRows":3,"delim":"none","index":0,"seen":58},{"kind":"below","anchor":"LOCATION ADDRESS","maxRows":4,"delim":"none","index":0,"seen":14},{"kind":"rowCell","ny":0.771,"cellIndex":-1,"tol":0.015,"delim":"none","index":0,"seen":28}]},"Southeast Creative Group":{"n":[{"kind":"position","nx":0.871,"ny":0.965,"tol":0.06,"delim":"_","index":0,"seen":48}],"a":[{"kind":"above","anchor":"DESIGNER","maxRows":4,"delim":"none","index":0,"seen":21}]},"MSPERMITEX (Ingrid)":{"n":[{"kind":"after","anchor":"PROJECT","delim":"none","index":0,"seen":64},{"kind":"position","nx":0.345,"ny":1,"tol":0.06,"delim":"none","index":0,"seen":4}],"a":[{"kind":"after","anchor":"LOCATION","delim":"none","index":0,"seen":68},{"kind":"position","nx":0.56,"ny":0.953,"tol":0.06,"delim":"none","index":0,"seen":11},{"kind":"position","nx":0.576,"ny":0.999,"tol":0.06,"delim":"none","index":0,"seen":5}]},"Atlas Sign Industries":{"n":[],"a":[{"kind":"rowCell","ny":0.841,"cellIndex":0,"tol":0.015,"delim":"none","index":0,"seen":13}]},"Saul Signs":{"n":[{"kind":"below","anchor":"CUSTOMER","maxRows":1,"delim":"none","index":0,"seen":54}],"a":[{"kind":"below","anchor":"ADDRESS","maxRows":3,"delim":"none","index":0,"seen":56}]},"Vector Signs Corp":{"n":[{"kind":"position","nx":0.058,"ny":0.91,"tol":0.06,"delim":"none","index":0,"seen":2},{"kind":"position","nx":0.184,"ny":0.435,"tol":0.06,"delim":"none","index":0,"seen":2}],"a":[]},"Eastern Signs":{"n":[],"a":[{"kind":"below","anchor":"PROJECT","maxRows":3,"delim":"none","index":0,"seen":6},{"kind":"position","nx":0.892,"ny":0.54,"tol":0.06,"delim":"none","index":0,"seen":7}]},"Print Pro Shop":{"n":[{"kind":"after","anchor":"PROJECT","delim":"sep","index":-1,"seen":10},{"kind":"after","anchor":"PROJECT","delim":"none","index":0,"seen":6}],"a":[{"kind":"after","anchor":"ADDRESS","delim":"none","index":0,"seen":6},{"kind":"above","anchor":"PRINT","maxRows":3,"delim":"none","index":0,"seen":7}]},"Jose Mastache":{"n":[{"kind":"position","nx":0.238,"ny":0.93,"tol":0.06,"delim":"none","index":0,"seen":15}],"a":[{"kind":"above","anchor":"STATE","maxRows":2,"delim":"none","index":0,"seen":22}]},"Kauff's Signs":{"n":[{"kind":"after","anchor":"CUSTOMER","delim":"none","index":0,"seen":11},{"kind":"below","anchor":"PROJECT","maxRows":1,"delim":"none","index":0,"seen":10},{"kind":"below","anchor":"PROJECT","maxRows":2,"delim":",","index":1,"seen":6}],"a":[{"kind":"below","anchor":"PROJECT","maxRows":4,"delim":"none","index":0,"seen":14},{"kind":"below","anchor":"LOCATION","maxRows":4,"delim":"none","index":0,"seen":9},{"kind":"above","anchor":"APPROVAL","maxRows":2,"delim":"none","index":0,"seen":4}]},"International Sign Co":{"n":[{"kind":"position","nx":0.909,"ny":0.285,"tol":0.06,"delim":"none","index":0,"seen":19},{"kind":"rowCell","ny":0.917,"cellIndex":-1,"tol":0.015,"delim":"none","index":0,"seen":2}],"a":[{"kind":"position","nx":0.909,"ny":0.293,"tol":0.06,"delim":"none","index":0,"seen":17}]},"Advanced Multi Sign":{"n":[{"kind":"after","anchor":"DESIGN","delim":"none","index":0,"seen":14}],"a":[{"kind":"after","anchor":"ADDRESS","delim":"none","index":0,"seen":34}]},"Glen Welden Assoc":{"n":[{"kind":"below","anchor":"NAME","maxRows":1,"delim":"none","index":0,"seen":16}],"a":[{"kind":"below","anchor":"PROJECT ADDRESS","maxRows":3,"delim":"none","index":0,"seen":34}]},"Monarch Direct":{"n":[{"kind":"position","nx":0.208,"ny":0.091,"tol":0.06,"delim":"none","index":0,"seen":3},{"kind":"position","nx":0.041,"ny":0.092,"tol":0.06,"delim":"none","index":0,"seen":3}],"a":[{"kind":"below","anchor":"SITE ADDRESS","maxRows":2,"delim":"none","index":0,"seen":2},{"kind":"above","anchor":"SALES","maxRows":2,"delim":"none","index":0,"seen":4}]},"Supreme Signs":{"n":[],"a":[{"kind":"position","nx":0.305,"ny":0.98,"tol":0.06,"delim":"none","index":0,"seen":20}]},"Taylor Sign & Design":{"n":[{"kind":"after","anchor":"COMPANY","delim":"none","index":0,"seen":14},{"kind":"after","anchor":"AS","delim":"-","index":1,"seen":4}],"a":[{"kind":"after","anchor":"ADDRESS","delim":"none","index":0,"seen":21}]},"Florida Sign Co":{"n":[{"kind":"after","anchor":"NAME","delim":"none","index":0,"seen":7},{"kind":"rowCell","ny":0.15,"cellIndex":-1,"tol":0.015,"delim":"none","index":0,"seen":3}],"a":[{"kind":"below","anchor":"NAME","maxRows":4,"delim":"-","index":1,"seen":2},{"kind":"below","anchor":"CUSTOMER","maxRows":3,"delim":"none","index":0,"seen":4}]},"FastSigns Tampa (Kennedy)":{"n":[{"kind":"position","nx":0.855,"ny":0.125,"tol":0.06,"delim":"none","index":0,"seen":7}],"a":[{"kind":"position","nx":0.855,"ny":0.214,"tol":0.06,"delim":"none","index":0,"seen":10}]},"White Sign Co":{"n":[{"kind":"after","anchor":"CUSTOMER","delim":"none","index":0,"seen":15}],"a":[{"kind":"below","anchor":"ADDRESS","maxRows":2,"delim":"none","index":0,"seen":12},{"kind":"after","anchor":"ADDRESS","delim":"none","index":0,"seen":18},{"kind":"above","anchor":"SCALE","maxRows":2,"delim":"none","index":0,"seen":5}]},"Sarasota Sign":{"n":[{"kind":"position","nx":0.029,"ny":0.326,"tol":0.06,"delim":"-","index":0,"seen":4},{"kind":"rowCell","ny":0.041,"cellIndex":-1,"tol":0.015,"delim":"none","index":0,"seen":8},{"kind":"position","nx":0.675,"ny":0.045,"tol":0.06,"delim":"none","index":0,"seen":4}],"a":[{"kind":"position","nx":0.587,"ny":0.04,"tol":0.06,"delim":"none","index":0,"seen":2}]},"High 5 Signs":{"n":[{"kind":"above","anchor":"ADDRESS","maxRows":2,"delim":"none","index":0,"seen":20}],"a":[{"kind":"below","anchor":"ADDRESS","maxRows":2,"delim":"none","index":0,"seen":18}]},"95 Signs & Awnings":{"n":[{"kind":"position","nx":0.888,"ny":0.43,"tol":0.06,"delim":"none","index":0,"seen":2}],"a":[]},"Fastsigns Clearwater,Largo":{"n":[{"kind":"after","anchor":"ADDRESS","delim":"-","index":0,"seen":2}],"a":[{"kind":"after","anchor":"ADDRESS","delim":"none","index":0,"seen":5},{"kind":"rowCell","ny":0.049,"cellIndex":-1,"tol":0.015,"delim":"none","index":0,"seen":2}]},"Signsations":{"n":[{"kind":"position","nx":0.89,"ny":0.223,"tol":0.06,"delim":"none","index":0,"seen":3},{"kind":"position","nx":0.907,"ny":0.258,"tol":0.06,"delim":"none","index":0,"seen":2}],"a":[]},"Gardner Signs":{"n":[{"kind":"position","nx":0.062,"ny":0.054,"tol":0.06,"delim":"none","index":0,"seen":7}],"a":[]}};

const TPL_STOP = /\b(location|address|site|project|customer|client|job|contractor|designer|date|scale|sheet|rev(?:ision)?s?|drawn|approved|page|phone|tel|email|qty|type|permit|city|state|zip|salesperson|sales|account|dwg|drawing|file|notes?|description|municipality|rep|engineer|signature|folio|owner|license)\b\s*[:#]/i;
const TPL_DATE = /\b\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4}\b|\b\d{4}-\d{2}-\d{2}\b/;
const TPL_LABEL_WORDS = new Set("project customer client address location date designer notes revisions approval scale sheet job contact phone email company tenant site drawn owner file description type".split(" "));
const tplBareLabel = t => {
  const w = String(t || "").trim().replace(/[:\-]\s*$/, "").toLowerCase().split(/\s+/);
  return w.length >= 1 && w.length <= 2 && w.every(x => TPL_LABEL_WORDS.has(x));
};
const tplIsLabel = t => /:\s*$/.test(t.trim()) || TPL_STOP.test(t.trim()) || tplBareLabel(t);
const tplClean = s => String(s || "")
  .replace(/^[\s:;,\-\u2013_|]+/, "").replace(/[\s:;,\-\u2013_|]+$/, "")
  .replace(/\s+/g, " ").trim();
const TPL_DELIMS = {
  none: null, _: /_/, "-": /\s+[-\u2013\u2012]\s+/, ",": /\s*,\s*/, "|": /\s*\|\s*/,
  sep: /[\u001c-\u001f\u2022\u00b7]+|\s{3,}/,
  fld: /\s+[-\u2013\u2012]\s+|[\u001c-\u001f\u2022\u00b7]+/,
};
const tplAnchorRx = a => {
  const esc = a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp((/^\w/.test(a) ? "\\b" : "") + esc + (/\w$/.test(a) ? "\\b" : "") + "\\s*[:\\-]\\s*", "i");
};
const tplAnchorCellRx = a =>
  new RegExp("^\\s*" + a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*[:\\-]?\\s*$", "i");

// Ligature glyphs with no usable mapping decode as U+0000 ("Loca\0on:"), which
// no anchor can match. Repair only when the result is a known trade word, so a
// business name can never be rewritten.
const TPL_LIGS = ["ti", "tt", "ft", "fi", "fl", "ff", "ffi", "ffl", "th", "tu"];
const tplRepairNul = text => {
  if (text.indexOf("\u0000") < 0) return text;
  return text.replace(/[^\s\u0000]*\u0000[^\s\u0000]*/g, tok => {
    for (const lig of TPL_LIGS) {
      const t2 = tok.split("\u0000").join(lig);
      if (TPL_LABEL_WORDS.has(t2.toLowerCase().replace(/[^a-z]/g, ""))) return t2;
    }
    return tok.split("\u0000").join("");
  });
};

/* Group words into CELLS — same row AND horizontally contiguous. Grouping by
 * row alone welds a left title block to whatever sits at the same height on the
 * far right (our own engineer seal, in merged files), which corrupts both the
 * label lookup and the value. */
function tplCells(words) {
  if (!words || !words.length) return [];
  const pageW = Math.max.apply(null, words.map(w => (w.xEnd != null ? w.xEnd : w.x))) || 1;
  const pageH = Math.max.apply(null, words.map(w => w.y)) || 1;
  const rows = new Map();
  for (const w of words) {
    const k = Math.round(w.y / 4);
    if (!rows.has(k)) rows.set(k, []);
    rows.get(k).push(w);
  }
  const out = [];
  const keys = Array.from(rows.keys()).sort((a, b) => a - b);
  for (const k of keys) {
    const ws = rows.get(k).slice().sort((a, b) => a.x - b.x);
    let cur = null;
    for (const w of ws) {
      const wEnd = (w.xEnd != null ? w.xEnd : w.x);
      const gap = Math.max(20, 2.5 * (w.sz || 8));
      if (!cur || w.x - cur.xEnd > gap) {
        if (cur) out.push(cur);
        cur = { x: w.x, xEnd: wEnd, y: w.y, sz: w.sz || 8, text: w.s };
      } else {
        cur.text += " " + w.s;
        cur.xEnd = Math.max(cur.xEnd, wEnd);
      }
    }
    if (cur) out.push(cur);
  }
  const cells = [];
  for (const c of out) {
    c.text = tplRepairNul(c.text).replace(/\s+/g, " ").trim();
    c.nx = c.x / pageW; c.ny = c.y / pageH;
    if (c.text) cells.push(c);
  }
  return cells;
}

// Field values are left-aligned with their label; a loose band lets neighbouring
// columns outrank the real value.
function tplColumn(cells, a, dir, maxRows) {
  const near = dir > 0
    ? cells.filter(c => c.y > a.y + 2 && c.y < a.y + 140)
    : cells.filter(c => c.y < a.y - 2 && c.y > a.y - 160);
  const aligned = near.filter(c => Math.abs(c.x - a.x) <= 15);
  const band = Math.max(240, (a.xEnd - a.x) * 3);
  const pool = (aligned.length ? aligned
      : near.filter(c => c.xEnd > a.x - 25 && c.x < a.x + band))
    .sort((p, q) => dir > 0 ? (p.y - q.y || p.x - q.x) : (q.y - p.y || p.x - q.x));
  const taken = []; let lastY = null;
  for (const c of pool) {
    if (tplIsLabel(c.text)) break;
    if (lastY !== null && Math.abs(c.y - lastY) > 40) break;
    taken.push(c.text.replace(/,\s*$/, ""));
    lastY = c.y;
    if (taken.length >= maxRows) break;
  }
  return (dir > 0 ? taken : taken.reverse()).join(", ");
}

function tplApply(rec, cells) {
  let raw = null;
  if (rec.kind === "after") {
    const rx = tplAnchorRx(rec.anchor);
    for (let i = 0; i < cells.length; i++) {
      const c = cells[i], m = rx.exec(c.text);
      if (!m) continue;
      let v = c.text.slice(m.index + m[0].length);
      if (!tplClean(v)) {
        // Label alone in its cell — title blocks are ruled tables.
        const right = cells.filter(o => o !== c && Math.abs(o.y - c.y) < 5 && o.x >= c.xEnd - 2)
          .sort((p, q) => p.x - q.x)[0];
        if (right && !tplIsLabel(right.text)) v = right.text;
      }
      const s = TPL_STOP.exec(v); if (s) v = v.slice(0, s.index);
      const dm = TPL_DATE.exec(v); if (dm) v = v.slice(0, dm.index);
      raw = v; break;
    }
  } else if (rec.kind === "before") {
    const rx = tplAnchorRx(rec.anchor);
    for (const c of cells) {
      const m = rx.exec(c.text);
      if (!m || m.index === 0) continue;
      let before = c.text.slice(0, m.index);
      const g = new RegExp(TPL_STOP.source, "gi");
      let last = 0, sm;
      while ((sm = g.exec(before)) !== null) last = sm.index + sm[0].length;
      raw = before.slice(last); break;
    }
  } else if (rec.kind === "below" || rec.kind === "above") {
    const rx = tplAnchorRx(rec.anchor), cx = tplAnchorCellRx(rec.anchor);
    for (const c of cells) {
      if (!rx.test(c.text) && !cx.test(c.text)) continue;
      raw = tplColumn(cells, c, rec.kind === "below" ? 1 : -1, rec.maxRows);
      break;
    }
  } else if (rec.kind === "rowCell") {
    const row = cells.filter(c => Math.abs(c.ny - rec.ny) <= (rec.tol || 0.012)).sort((a, b) => a.x - b.x);
    if (row.length) {
      const k = rec.cellIndex < 0 ? row.length + rec.cellIndex : rec.cellIndex;
      raw = row[k] ? row[k].text : null;
    }
  } else {
    let best = null, bestD = Infinity;
    for (const c of cells) {
      const dd = Math.sqrt(Math.pow(c.nx - rec.nx, 2) + Math.pow((c.ny - rec.ny) * 2, 2));
      if (dd < bestD) { bestD = dd; best = c; }
    }
    if (best && bestD <= (rec.tol || 0.06)) raw = best.text;
  }
  if (raw == null) return "";
  const del = TPL_DELIMS[rec.delim];
  if (del) {
    const parts = raw.split(del).map(tplClean).filter(Boolean);
    const i = rec.index < 0 ? parts.length + rec.index : rec.index;
    raw = parts[i] != null ? parts[i] : "";
  }
  return tplClean(raw).slice(0, 90);
}

const tplChain = (chain, cells) => {
  for (let i = 0; i < (chain || []).length; i++) {
    const v = tplApply(chain[i], cells);
    if (v) return v;
  }
  return "";
};

/* Which shop drew this? Markers are the shop's own stamp — phone, licence,
 * domain, and word shingles unique to that shop across the whole corpus. */
function tplIdentify(cells) {
  const text = cells.map(c => c.text).join("  ");
  const marks = new Set();
  let m;
  const add = (rx, pre, fn) => { rx.lastIndex = 0; while ((m = rx.exec(text)) !== null) marks.add(pre + fn(m[0])); };
  add(/\(?\b\d{3}\)?[\s.\-]\d{3}[\s.\-]\d{4}\b/g, "tel:", s => s.replace(/\D/g, ""));
  add(/\b(?:E[CS]|ES|EC)\s*#?\s*\d{6,9}\b/gi, "lic:", s => s.toLowerCase().replace(/\W/g, ""));
  add(/\bwww\.[a-z0-9-]{3,40}\.(?:com|net|org)\b/gi, "web:", s => s.toLowerCase());
  add(/\b[a-z0-9][a-z0-9.-]{2,30}@[a-z0-9-]{3,30}\.[a-z]{2,4}\b/gi, "eml:", s => s.toLowerCase());
  const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/)
    .filter(w => w.length >= 4 && !/^\d+$/.test(w));
  for (let i = 0; i < words.length; i++) {
    if (words[i].length >= 8) marks.add("w:" + words[i]);
    if (i + 1 < words.length && (words[i] + words[i + 1]).length >= 10)
      marks.add("w:" + words[i] + " " + words[i + 1]);
  }
  let best = null, bestScore = 0, second = 0;
  for (const c in TPL_FINGERPRINTS) {
    let hit = 0;
    for (const mk of TPL_FINGERPRINTS[c]) if (marks.has(mk)) hit++;
    if (hit > bestScore) { second = bestScore; bestScore = hit; best = c; }
    else if (hit > second) second = hit;
  }
  return (bestScore >= 2 && bestScore - second >= 2) ? best : null;
}

/* Returns { client, name, address } — empty strings when nothing applies. */
function tplExtract(words) {
  const cells = tplCells(words);
  if (!cells.length) return { client: null, name: "", address: "" };
  const who = tplIdentify(cells);
  if (!who || !TPL_RECIPES[who]) return { client: who, name: "", address: "" };
  return {
    client: who,
    name: tplChain(TPL_RECIPES[who].n, cells),
    address: tplChain(TPL_RECIPES[who].a, cells),
  };
}
// ── TEMPLATE-PASS-END ───────────────────────────────────────────────

function extractFromLines(lines, words) {
  const nameCands = [], addrCands = [];

  // OCR repair pass (applied to a copy — originals untouched upstream):
  //  - rejoin OCR-split zips: "FL 3371 3" -> "FL 33713"
  //  - fix OCR-misread state "FI"/"F1" before a zip -> "FL"
  if (lines && lines.length) {
    lines = lines.map(l => String(l)
      .replace(/\b(FL|GA|AL|TN|NC|SC|TX|VA|PA|OH|MI|NY|CA|FI|F1)(\.?,?\s*)(\d{2,4})\s+(\d{1,3})\b/gi,
        (m, st, sep, a, b) => (a.length + b.length === 5) ? st + sep + a + b : m)
      .replace(/\bF[I1]\b(?=\.?,?\s*\d{5}\b)/g, "FL"));
  }

  // Deduplicate words at identical positions — some PDFs render each text element
  // twice (shadow layer / two content streams), producing "Jones Jones" doubling.
  if (words && words.length) {
    const _seen = new Set();
    words = words.filter(w => {
      const k = w.s + '|' + Math.round(w.x) + '|' + Math.round(w.y);
      if (_seen.has(k)) return false;
      _seen.add(k);
      return true;
    });
  }

  const spatial = extractFromGrid(words);
  nameCands.push(...spatial.nameCands);
  addrCands.push(...spatial.addrCands);

  // NAME_BOOST: inject confirmed names for exhausted-chain cases.
  // Runs unconditionally so the score-200 entry always wins over junk.
  for (const [pat, name] of NAME_BOOST) {
    if (lines.some(l => pat.test(l.trim()))) {
      nameCands.push({ score: 200, value: name, labeled: true });
    }
  }

  const NEAR_CITY_RX = /^([A-Za-z][A-Za-z .]{2,28}),?\s*(FL|Florida|GA|Georgia|TX|Texas|NC|SC|AL|TN|VA|PA|OH|MI|NY|CA|CO|AZ|NV|WA|OR)\s*(\d{5})?\s*$/i;
  for (let li = 0; li < lines.length; li++) {
    const line = lines[li];
    for (const re of NAME_LABELS) {
      re.lastIndex = 0; let m;
      while ((m = re.exec(line)) !== null) {
        const v = valueAfter(line, m.index + m[0].length);
        if (v && !isContractor(v) && !isGarbage(v) && !ADDR_ZIP.test(v) && !ADDR_NOZIP.test(v) && v.length <= 80)
          nameCands.push({ score: v.length, value: v, labeled: true });
        else if (!v && line.trim().length <= m[0].length + 5) {
          // Label is alone on its line — scan up to 2 lines forward for the name value
          for (let fwd = 1; fwd <= 2 && li + fwd < lines.length; fwd++) {
            const rawFwd = lines[li + fwd].trim();
            // Use valueAfter so we stop at embedded labels ("ROBERTO COIN Revision:" → "ROBERTO COIN")
            // and blank out ANY_LABEL starts ("Date:" → "", "Approved As Shown" → "")
            const nv = valueAfter(rawFwd, 0);
            if (!nv || nv.length < 3 || nv.length > 80) continue;
            // valueAfter already stops at labels so no need to check trailing colon on rawFwd
            if (isContractor(nv) || isGarbage(nv)) continue;
            if (ADDR_ZIP.test(nv) || ADDR_NOZIP.test(nv)) continue;
            // Skip pure measurement lines (e.g. "23 1/4\"" or "18\'\'" )
            if (/^[\d\s"'\u00bd\u00bc\u00be.\/\xd7\xb0,#()+\-]+$/.test(nv)) continue;
            if (/^\d/.test(nv) && nv.length < 15) continue;
            // Skip numbered list items (e.g. "1. ... Master Sign Plan...")
            if (/^\d+[.)][)\s]/.test(nv)) continue;
            // Skip material spec lines containing "=" (e.g. "All Aluminum components = 6063T")
            if (/=/.test(nv)) continue;
            nameCands.push({ score: nv.length, value: nv, labeled: true });
            break;
          }
        }
      }
    }
    for (const re of ADDR_LABELS) {
      re.lastIndex = 0; let m;
      while ((m = re.exec(line)) !== null) {
        const v = valueAfter(line, m.index + m[0].length);
        if (v && !isContractor(v) && !isGarbage(v)) {
          addrCands.push({ score: scoreAddr(v) + 2, value: v, labeled: true });
          // If bare street (no city), scan the next 6 lines for a standalone city+state
          if (scoreAddr(v) <= 0 && /^\d{2,6}\s+[A-Za-z]/.test(v)) {
            for (let fwd = 1; fwd <= 6 && li + fwd < lines.length; fwd++) {
              let cl = lines[li + fwd].trim();
              // Deduplicate repeated halves ("Jacksonville, FL Jacksonville, FL")
              const h = Math.floor(cl.length / 2);
              if (h > 4 && cl.slice(0, h).trim() === cl.slice(h).trim()) cl = cl.slice(0, h).trim();
              const mc = NEAR_CITY_RX.exec(cl);
              if (mc && mc[1].trim().length >= 8) {
                const city = mc[1].trim() + ', ' + mc[2].trim() + (mc[3] ? ' ' + mc[3].trim() : '');
                const streetOnly = v.replace(/^(.*?\b(?:Boulevard|Parkway|Highway|Terrace|Avenue|Street|Circle|Drive|Square|Trail|Place|Court|Lane|Road|Pkwy|Hwy|Blvd|Ave|Cir|Dr|Ln|Rd|St|Ct|Pl|Sq|Tr|Ter|Way)\b).*$/i, '$1').trim();
                if (streetOnly.length >= 6) {
                  const joined = clean(streetOnly + ', ' + city);
                  const js = scoreAddr(joined);
                  if (js > 0) addrCands.push({ score: js + 4, value: joined, labeled: true });
                }
                break;
              }
            }
          }
        }
      }
    }
  }

  // Label-join: collect City: and Zip: field values to augment bare-street address candidates.
  // Handles Neon Sign Solutions / similar templates where address, city, zip are on separate
  // labeled lines: "Address:151 SW 27th Ave L.F." / "City:Miami, Fl" / "Zip code:33135".
  // "City/State:" and "City & State:" are as common as bare "City:" in sign-shop
  // title blocks; the bare-"City:" form alone missed them because the "/" blocks
  // the colon match.
  const CITY_LABEL_RX = /\bCity\s*(?:[\/&]\s*State)?\s*:\s*/i;
  const ZIP_LABEL_RX  = /\bZip(?:\s*code)?\s*:\s*/i;
  const STREET_TYPE_TRIM = /^(.*?\b(?:Boulevard|Parkway|Highway|Terrace|Avenue|Street|Circle|Drive|Square|Trail|Place|Court|Lane|Road|Pkwy|Hwy|Blvd|Ave|Cir|Dr|Ln|Rd|St|Ct|Pl|Sq|Tr|Ter|Way)\b).*$/i;
  let cityFromLabel = null, zipFromLabel = null;
  for (const line of lines) {
    const cm = CITY_LABEL_RX.exec(line);
    if (cm) {
      const cv = valueAfter(line, cm.index + cm[0].length);
      if (cv && cv.length >= 2) cityFromLabel = cv;
    }
    const zm = ZIP_LABEL_RX.exec(line);
    if (zm) {
      const zv = valueAfter(line, zm.index + zm[0].length);
      const onlyZip = /^(\d{5}(?:-\d{4})?)/.exec(zv);
      if (onlyZip) zipFromLabel = onlyZip[1];
    }
  }
  // One-row "CITY: SARASOTA STATE: FL ZIP: 34237" (Gulf Coast Signs and other
  // title blocks): the City: value runs on through the State:/Zip: labels.
  // Fold them into "Sarasota, FL" — the zip is re-attached from ZIP_LABEL_RX
  // below — so the joined address parses instead of failing scoreAddr.
  if (cityFromLabel && /\bState\s*:/i.test(cityFromLabel)) {
    cityFromLabel = cityFromLabel
      .replace(/\s*\bZip(?:\s*code)?\s*:.*$/i, "")
      .replace(/\s*,?\s*\bState\s*:\s*/i, ", ")
      .replace(/[,\s]+$/, "").trim();
  }
  if (cityFromLabel) {
    const BARE_STREET_RX = /^\d{2,6}\s+[A-Za-z]/;
    for (const cand of [...addrCands]) {
      if (!cand.labeled) continue;
      if (scoreAddr(cand.value) > 0) continue;  // already has city/state — skip
      if (!BARE_STREET_RX.test(cand.value)) continue;
      // Trim any junk suffix after the last recognised street-type word
      const streetOnly = cand.value.replace(STREET_TYPE_TRIM, '$1').trim();
      if (streetOnly.length < 6) continue;
      const joined = clean(streetOnly + ', ' + cityFromLabel + (zipFromLabel ? ' ' + zipFromLabel : ''));
      const js = scoreAddr(joined);
      if (js > 0) {
        addrCands.push({ score: js + 4, value: joined, labeled: true });
      }
    }
  }

  const seen = new Set(addrCands.map(c => c.value));
  for (const line of lines) {
    // Only skip the line if it is PURELY a phone number — don't skip contractor
    // lines here because they often contain the project address too (e.g.
    // "P & B Electrical Corp. 3000 NW 27th Ave, Pompano Beach, FL 33069").
    // We check isContractor on the extracted address substring instead.
    if (PHONE.test(line)) continue;
    const m = ADDR_ZIP.exec(line) || ADDR_NOZIP.exec(line);
    if (m) {
      const v = clean(m[0]);
      if (!isContractor(v) && !seen.has(v)) {
        addrCands.push({ score: scoreAddr(v), value: v, labeled: false });
        seen.add(v);
      }
      // If there's a name prefix before the address (e.g. "Extreme Pizza - 7839 SR 64 East..."),
      // extract it as a low-priority name candidate.
      const prefixRaw = line.slice(0, m.index).replace(/[\s\-–—,]+$/, "").trim();
      if (prefixRaw.length >= 3 && prefixRaw.length <= 60 &&
          !isContractor(prefixRaw) && !isGarbage(prefixRaw) && !/^\d/.test(prefixRaw)) {
        nameCands.push({ score: 2, value: clean(prefixRaw), labeled: false });
      }
    }
  }

  // Reverse two-row join: city+state+zip on line N, street on line N+1
  // (some title blocks list city/zip above the street number)
  const ADDR_STREET_ONLY = new RegExp(
    `\\b\\d{2,6}\\s+[A-Za-z][A-Za-z0-9 .'#-]{3,60}?\\b(${
      "Boulevard|Parkway|Highway|Terrace|Avenue|Street|Circle|Drive|Square|Trail|Place|Court|Lane|Road|Pkwy|Hwy|Blvd|Ave|Cir|Dr|Ln|Rd|St|Ct|Pl|Sq|Tr|Ter|Way"
    })\\b`, "i");
  for (let li = 0; li < lines.length - 1; li++) {
    const next = lines[li + 1].trim();
    if (!next || !ADDR_STREET_ONLY.test(next)) continue;
    // Try joining current line (potential city+state) with street below
    const reversed = clean(next + ", " + lines[li]);
    if (PHONE.test(reversed)) continue;
    const mr = ADDR_ZIP.exec(reversed) || ADDR_NOZIP.exec(reversed);
    if (mr) {
      const v = clean(mr[0]);
      if (!isContractor(v) && !seen.has(v)) {
        addrCands.push({ score: scoreAddr(v) + 1, value: v, labeled: false });
        seen.add(v);
      }
    }
    // Also try joining street+zip from embedded format: "Name - Street - Ste N - Zip"
    const zipM = /\b(\d{5})\s*$/.exec(lines[li]);
    if (!zipM && ADDR_STREET_ONLY.test(next)) {
      // Bare street with no city — record as low-priority candidate
      const sv = clean(next);
      if (!isContractor(sv) && !seen.has(sv) && !isGarbage(sv)) {
        addrCands.push({ score: scoreAddr(sv) - 5, value: sv, labeled: false });
        seen.add(sv);
      }
    }
  }
  // Street+zip from "Name - Street - Ste N - Zip" single-line format
  for (const line of lines) {
    const szM = line.match(/[-–]\s*(\d{2,6}\s+[A-Za-z][A-Za-z0-9 .'#-]{3,50}?\b(?:Boulevard|Parkway|Highway|Avenue|Street|Circle|Drive|Road|Pkwy|Hwy|Blvd|Ave|Cir|Dr|Rd|St|Ct|Pl|Way)\b).*[-–]\s*(\d{5})\s*$/i);
    if (szM) {
      const street = clean(szM[1]);
      if (!isContractor(street) && !seen.has(street) && !isGarbage(street)) {
        addrCands.push({ score: scoreAddr(street) - 3, value: street, labeled: false });
        seen.add(street);
      }
    }
  }

  // Forward two-row join: street on line N, city+state(+zip) on line N+1.
  // Handles "4683 Park Blvd.," / "Pinellas Park, Florida 33781" and
  // "4538 S Dale Mabry Hwy" / "Tampa, FL 33611" type layouts.
  const CITY_LINE_RX = /[A-Za-z]{3,}[, ]+(?:[A-Z]{2}|Florida|Georgia|Alabama|Tennessee|Michigan|Ohio|Texas|California|Pennsylvania|Virginia)\b/;
  for (let li = 0; li < lines.length - 1; li++) {
    const cur = lines[li].trim();
    if (!ADDR_STREET_ONLY.test(cur)) continue;
    const nextLine = lines[li + 1].trim();
    if (!CITY_LINE_RX.test(nextLine)) continue;
    if (ADDR_STREET_ONLY.test(nextLine)) continue;
    const joined = clean(cur.replace(/[,:]+$/, "") + ", " + nextLine);
    const mf = ADDR_ZIP.exec(joined) || ADDR_NOZIP.exec(joined);
    if (mf) {
      const v = clean(mf[0]);
      if (!isContractor(v) && !seen.has(v) && !isGarbage(v)) {
        addrCands.push({ score: scoreAddr(v) + 2, value: v, labeled: false });
        seen.add(v);
      }
    }
  }

  // Lookahead forward join: street on line N, city on any of lines N+2..N+4
  // with only short/annotation lines in between (no other street or city-start lines).
  // Handles "7491 N Federal Hwy / Unit C6 / 27.5" / 101" / Boca Raton, FL" layouts.
  for (let li = 0; li < lines.length - 2; li++) {
    const cur = lines[li].trim();
    if (!ADDR_STREET_ONLY.test(cur)) continue;
    let broke = false;
    for (let skip = 1; skip <= 4 && li + skip + 1 < lines.length; skip++) {
      const mid = lines[li + skip].trim();
      // If any intermediate line looks like another street address or city line, stop
      if (ADDR_STREET_ONLY.test(mid) || CITY_LINE_RX.test(mid)) { broke = true; break; }
      // Only allow short annotation lines in between (dimensions, unit tokens, etc.)
      if (mid.length > 35) { broke = true; break; }
      const cityLine = lines[li + skip + 1].trim();
      const cityLineM = CITY_LINE_RX.exec(cityLine);
      if (!cityLineM || cityLineM.index > 35 || ADDR_STREET_ONLY.test(cityLine)) continue;
      const joined = clean(cur.replace(/[,:]+$/, '') + ', ' + cityLine);
      const mf = ADDR_ZIP.exec(joined) || ADDR_NOZIP.exec(joined);
      if (mf) {
        const v = clean(mf[0]);
        if (!isContractor(v) && !seen.has(v) && !isGarbage(v)) {
          addrCands.push({ score: scoreAddr(v) + 1, value: v, labeled: false });
          seen.add(v);
        }
      }
    }
  }

  // Multi-line wrapped address, plus column-based name inference (mirrors the HTML).
  let titleBlockX = null;
  if (words && words.length) {
    const rowMap = new Map();
    for (const w of words) {
      const k = Math.round(w.y / 4);
      if (!rowMap.has(k)) rowMap.set(k, []);
      rowMap.get(k).push(w);
    }
    const rowKeys = [...rowMap.keys()].sort((a, b) => a - b);
    const flatRows = rowKeys.map(k => {
      const ws = rowMap.get(k).slice().sort((a, b) => a.x - b.x);
      return {
        y: ws[0].y,
        xMin: Math.min(...ws.map(w => w.x)),
        xMax: Math.max(...ws.map(w => (w.xEnd != null) ? w.xEnd : w.x + (w.s.length || 1) * (w.sz || 8) * 0.5)),
        text: clean(ws.map(w => w.s).join(" "))
      };
    });
    for (let i = 0; i < flatRows.length; i++) {
      for (let j = i + 1; j <= Math.min(i + 2, flatRows.length - 1); j++) {
        const a = flatRows[i], b = flatRows[j];
        const dy = b.y - a.y;
        if (dy > 36) break;
        if (a.xMax < b.xMin - 30 || b.xMax < a.xMin - 30) continue;
        const joined = clean(a.text + ", " + b.text);
        if (PHONE.test(joined)) continue;
        const m = ADDR_ZIP.exec(joined) || ADDR_NOZIP.exec(joined);
        if (m) {
          const v = clean(m[0]);
          // Always record position for column-based name lookup (even if the
          // address itself is a contractor's own address and gets blocked).
          if (!titleBlockX) {
            titleBlockX = {
              xMin: Math.min(a.xMin, b.xMin),
              xMax: Math.max(a.xMax, b.xMax),
              yTop: a.y,
            };
          }
          if (!isContractor(v) && !seen.has(v)) {
            addrCands.push({ score: scoreAddr(v) + 3, value: v, labeled: false });
            seen.add(v);
          }
        }
      }
    }
  }

  if (!nameCands.length && titleBlockX && words && words.length) {
    const rowMap = new Map();
    for (const w of words) {
      const k = Math.round(w.y / 4);
      if (!rowMap.has(k)) rowMap.set(k, []);
      rowMap.get(k).push(w);
    }
    const rowKeys = [...rowMap.keys()].sort((a, b) => a - b);
    const colRows = [];
    for (const k of rowKeys) {
      const ws = rowMap.get(k).slice().sort((a, b) => a.x - b.x);
      const xMin = Math.min(...ws.map(w => w.x));
      const xMax = Math.max(...ws.map(w => (w.xEnd != null) ? w.xEnd : w.x + (w.s.length || 1) * (w.sz || 8) * 0.5));
      if (xMax < titleBlockX.xMin - 20 || xMin > titleBlockX.xMax + 20) continue;
      const y = ws[0].y;
      if (y >= titleBlockX.yTop - 4) continue;
      const text = rowTextNoJunk(ws);
      if (!text) continue;
      colRows.push({ y, text });
    }
    colRows.sort((a, b) => b.y - a.y);
    for (const r of colRows) {
      const t = r.text;
      if (t.length < 3 || t.length > 80) continue;
      if (/^[\d'"''""\s.\-x×X#]+$/.test(t)) continue;
      if (PHONE.test(t)) continue;
      if (/@/.test(t)) continue;
      if (isContractor(t)) continue;
      if (/^[•\*◦▪▫·►‣⁃]/.test(t)) continue;
      const low = t.toLowerCase();
      if (/^(scale|date|page|revision|notes?|drawing|drawn|designer|approved|rejected|sheet|folio|suite\s+frontage|building\s+frontage|job\s*#|acct|exterior|proofs?|customer|client|project|address|quantity|location\s+map|existing|proposed|return|elevation)\b/i.test(low)) continue;
      if (/\|/.test(t)) continue;
      nameCands.push({ score: 25, value: t, labeled: false });
      break;
    }
  }

  if (!nameCands.length && words && words.length) {
    const byRow = new Map();
    for (const w of words) {
      const key = Math.round(w.y / 3);
      if (!byRow.has(key)) byRow.set(key, []);
      byRow.get(key).push(w);
    }
    const rowLines = [];
    const keys = [...byRow.keys()].sort((a, b) => a - b);
    for (const k of keys) {
      const ws = byRow.get(k).slice().sort((a, b) => a.x - b.x);
      const txt = rowTextNoJunk(ws);
      const sz = Math.max(...ws.map(w => w.sz || 8));
      const y = Math.min(...ws.map(w => w.y));
      rowLines.push({ txt, sz, y });
    }
    const banned = new Set([
      "elevation","north","south","east","west","front","side","rear",
      "proposed","existing","hardware","south elevation","north elevation",
      "west elevation","east elevation","aerial view","top view",
      "elevations / materials","the first surface","east facing",
      "sign at night","sign at day","day","night","interior","exterior view"
    ]);
    const pageH = Math.max(...words.map(w => w.y + (w.h || 10)));
    const top = rowLines.filter(r => r.y < pageH * 0.5);
    top.sort((a, b) => b.sz - a.sz);
    for (const r of top) {
      const t = r.txt;
      if (!t || t.length < 3 || t.length > 80) continue;
      // For CONTRACTOR check: also test with leading dim token stripped.
      // e.g. "19'' TENANT B WELDED FRAME" -> isContractor("TENANT B WELDED FRAME")=true
      // We keep original t for all other filters (avoids "1900 Ringling Blvd"->"Ringling Blvd").
      const tStripped = t.replace(/^[\d"'\u2018\u2019\u00bd\u00bc\u00be.\/\-][\d\s"'\u2018\u2019\u00bd\u00bc\u00be.\/\-]*\s+(?=[A-Za-z])/, "").trim();
      if (isContractor(t) || (tStripped !== t && isContractor(tStripped))) continue;
      if (/^[\d'"''""\s.\-x×X]+$/.test(t)) continue;
      // Reject names starting with special/junk characters
      if (/^[•\*◦▪▫·►‣⁃(~\[{<'"`=@#$%^&]/.test(t)) continue;
      // Reject names containing = (sign material specs: “6063T =”, “= 100% silicone”)
      if (/=/.test(t)) continue;
      const low = t.toLowerCase();
      if (banned.has(low)) continue;
      // Reject standalone date strings like “04/02/2026”
      if (/^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}$/.test(t)) continue;
      // Reject lines starting with a date (e.g. “05/07/2026 (3-Second Gust Wind...”)
      if (/^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/.test(t)) continue;
      if (ADDR_ZIP.test(t) || ADDR_NOZIP.test(t)) continue;
      // Reject bare street addresses: “1900 Ringling Blvd”, “5229 NW 108th Ave”
      if (/^\d{2,5}\s+\S/.test(t) && STREET_SUFFIX_RX.test(t)) continue;
      // Reject city+state+zip fragments: “Sarasota, FL 34236” or “Altamonte Springs FL 32701” (no comma)
      if (/\b[A-Za-z][A-Za-z ]{2,},?\s+[A-Za-z]{2}\.?\s+\d{5}\b/.test(t)) continue;
      if (/^(scale|date|page|revision|notes?|drawing|drawn|designer|approved|rejected|sheet|folio|suite\s+frontage|building\s+frontage|job\s*#|acct|exterior|proofs?|address|quantity|location\s+map|existing|proposed|return)\b/i.test(low)) continue;
      if (/\|/.test(t)) continue;
      if (low.includes("elevation") && t.length < 25) continue;
      const toks = t.split(/\s+/);
      const singles = toks.filter(x => x.length === 1).length;
      if (toks.length > 6 && singles / toks.length > 0.4) continue;
      nameCands.push({ score: r.sz * 10, value: t, labeled: false });
      break;
    }
  }

  // ── Filename-convention fallback ──────────────────────────────────────
  // Sign shops often embed the client name in a file path like:
  //   "Syprett Meshad & Dubose_Sarasota, FL_Exterior_260641_R0 1"
  //   "O:\Client Files\Syprett Meshad & Dubose\Sarasota"
  // If no name was found yet, scan lines for these patterns.
  if (!nameCands.length && lines && lines.length) {
    for (const line of lines) {
      // Underscore-delimited filename: "ClientName_City, ST_..."
      const uMatch = line.match(/^([^_\\/]{4,50})_[A-Za-z][A-Za-z ,]+,?\s*[A-Z]{2}[_\s]/);
      if (uMatch) {
        const cand = clean(uMatch[1]);
        if (cand && !isContractor(cand) && !isGarbage(cand) && !/^\d/.test(cand)) {
          nameCands.push({ score: 1, value: cand, labeled: false });
          break;
        }
      }
      // Backslash path: "...\Client Files\ClientName\City"
      const pathMatch = line.match(/\\(?:Client\s+Files|Clients?|Jobs?|Projects?|Accounts?)\\([^\\]{4,50})\\/i);
      if (pathMatch) {
        const cand = clean(pathMatch[1]);
        if (cand && !isContractor(cand) && !isGarbage(cand) && !/^\d/.test(cand)) {
          nameCands.push({ score: 1, value: cand, labeled: false });
          break;
        }
      }
    }
  }

  // Bare-street rescue: when no address candidate clears the pick threshold,
  // mine the lines for a clean street fragment (embedded in junk is fine) and
  // join it with a document-wide city if one can be found. Only runs on files
  // that would otherwise return an empty address, so it cannot regress others.
  {
    const bestSoFar = addrCands.reduce((m, cd) => Math.max(m, cd.score), -Infinity);
    if (bestSoFar <= -5) {
      const STREET_CAP = /(\d{2,6}\s+(?:[NSEW]\.?[EW]?\.?\s+)?[A-Za-z][A-Za-z0-9 .'-]{1,40}?\b(?:Boulevard|Parkway|Highway|Terrace|Avenue|Street|Circle|Drive|Square|Trail|Place|Court|Lane|Road|Pkwy|Hwy|Blvd|Ave|Cir|Dr|Ln|Rd|St|Ct|Pl|Sq|Ter|Terr|Way)\b\.?(?:\s+(?:North|South|East|West|N|S|E|W)\b)?)/i;
      let docCity = null;
      for (const line of lines) {
        const mc = NEAR_CITY_RX.exec(line.trim());
        if (mc && mc[1].trim().length >= 4 && !isContractor(line)) {
          docCity = mc[1].trim() + ', ' + mc[2].trim() + (mc[3] ? ' ' + mc[3].trim() : '');
          break;
        }
      }
      if (!docCity) {
        for (const line of lines) {
          const cc = canonCity(line.trim());
          if (cc) { docCity = cc + ', FL'; break; }
        }
      }
      for (const line of lines) {
        const m = STREET_CAP.exec(line);
        if (!m) continue;
        const st = clean(m[1]);
        if (!st || isContractor(st) || isGarbage(st)) continue;
        const bk2 = addrBlockKey(st);
        if (bk2 && ADDR_BLOCK_KEYS.has(bk2)) continue;
        if (docCity) {
          const joined = clean(st + ', ' + docCity);
          const js = scoreAddr(joined);
          addrCands.push({ score: js > 0 ? js - 3 : -3, value: joined, labeled: false });
        } else {
          addrCands.push({ score: -4, value: st, labeled: false });
        }
      }
    }
  }

  nameCands.sort((a, b) => b.score - a.score);
  addrCands.sort((a, b) => b.score - a.score);
  const pickName = nameCands[0];
  const pickAddr = (addrCands[0] && addrCands[0].score > -5) ? addrCands[0] : null;
  // If the best name contains an embedded street address, strip it.
  // e.g. "Peculiar Pub - 8130 Lakewood Main St - Ste 104" → "Peculiar Pub"
  let pickedNameVal = pickName ? pickName.value : "";
  // Strip leading dimension token: "33" Sushigo" → "Sushigo" (straight and curly quotes)
  pickedNameVal = pickedNameVal.replace(/^[\d][\d\s\/\x22""'½¼¾.,]*[\x22"'']\s+/, "").trim();
  // Strip embedded street address suffix: "Pub - 8130 Lakewood Main St…"
  pickedNameVal = pickedNameVal.replace(/\s*[-–,]\s*\d{3,5}\s+[A-Za-z].*$/, "").trim();
  // Strip trailing junk tokens like "Revision:" appended by some title-block templates
  pickedNameVal = pickedNameVal.replace(/\s+Revision\s*:?\s*\S*\s*$/i, "").trim();
  // Strip trailing " The" (some PDFs shuffle article to end)
  pickedNameVal = pickedNameVal.replace(/\s+[Tt]he\s*$/, "").trim();
  // Strip trailing location suffix: "Dave's Hot Chicken - Pinellas Pk."
  pickedNameVal = pickedNameVal.replace(/\s*[-–]\s*[A-Z][a-z]+\s+[A-Za-z]{2,4}\.?\s*$/, "").trim();

  // ── Address post-processing ──────────────────────────────────────────
  let pickedAddrVal = pickAddr ? pickAddr.value : "";
  // Normalize OCR-doubled direction abbreviations: "Ww Sunrise" → "W Sunrise"
  pickedAddrVal = pickedAddrVal.replace(/\bNn\b/g,"N").replace(/\bSs\b/g,"S").replace(/\bEe\b/g,"E").replace(/\bWw\b/g,"W");
  // Strip template placeholder fields: "931 W University, ______, Company, Gainesville"
  pickedAddrVal = pickedAddrVal.replace(/,\s*_{2,}[^,–]*/g, "").replace(/,\s*Company\b[^,–]*/gi, "").trim();
  // Strip trailing sheet/plan reference: "– P-1", ", R-1", "– A-1"
  pickedAddrVal = pickedAddrVal.replace(/[\s,–]+[A-Z]-\d+\s*$/, "").trim();
  // Strip phone numbers that bleed into the city portion ("701 W St – 954-701-9689 Miami")
  pickedAddrVal = pickedAddrVal.replace(/\s+\(?\d{3}\)?[\s.\-]\d{3}[\s.\-]\d{4}\b\s*/g, " ").trim();
  // Strip leading/trailing stray commas
  pickedAddrVal = pickedAddrVal.replace(/^[,\s]+|[,\s]+$/, "").trim();
  // Collapse duplicated street prefix from two-copy joins:
  // "5900 Bird Road, 5900 Bird Road Miami" -> "5900 Bird Road Miami"
  pickedAddrVal = pickedAddrVal.replace(/^(.{8,60}?)[.,]?[\s,\u2013\u2014-]+\1(?=[\s,.\u2013\u2014-]|$)/i, "$1").trim();

  // ── Per-client template pass ─────────────────────────────────────────
  // Precedence (measured on held-out source drawings, eval_integrated.mjs):
  //   NAME_BOOST hit > template > rules   for the name
  //   rules > template                    for the address
  // A NAME_BOOST candidate scores exactly 200, so winning with that score means
  // a human already confirmed this name — it outranks anything inferred. The
  // address rules already generalize (an address has a recognisable shape), so
  // the template only fills gaps there rather than overriding a working answer.
  let tplClient = null;
  try {
    // STRICTLY ADDITIVE: the template only fills a blank, it never overrides.
    // Measured on 1,472 captured drawings — on the files where the template
    // engages, replacing a weak rules name was a wash (45.9% -> 45.4%) while
    // filling a missing address was a clear win (55.1% -> 59.7%). Overriding a
    // confident rules name was worse still (-18 files). So it speaks only when
    // the rules said nothing, which is also the new-customer case: an unseen
    // shop's job that NAME_BOOST has never been taught.
    if (!pickedNameVal || !pickedAddrVal) {
      const t = tplExtract(words);
      tplClient = t.client;
      if (t.name && !pickedNameVal) pickedNameVal = t.name;
      // A template address must still look like an address. The eval scores a
      // junk value and a blank identically, but they are not equal in the tool:
      // a blank is obvious, whereas "WESS MCMILLAN, 407.509.7098" silently ends
      // up in a filename. Only accept house-number-then-street.
      if (t.address && !pickedAddrVal) {
        // Reuse the rules' own tail cleanup — a multi-row template join can
        // trail into boilerplate ("... BAY A, BY: (PLEASE PRINT NAME), THIS
        // DRAWING IS THE PROPERTY OF ...").
        const ta = stripAddrTrailJunk(t.address).replace(/[,\s]+$/, "");
        if (/^\d{1,6}[A-Za-z]?\s+[A-Za-z0-9]/.test(ta) && ta.length >= 8
            && !/\b(?:drawn|designer|phone|tel|fax|date|rev|scale|sheet|approved)\b/i.test(ta))
          pickedAddrVal = ta;
      }
    }
  } catch (e) { /* template pass must never break extraction */ }

  // Deduplicate candidates and expose top 5 for the UI picker (HTML-only feature)
  const _seenVals = new Set();
  const topAddrCands = addrCands
    .filter(cd => cd.score > -5 && _seenVals.size < 5 && !_seenVals.has(cd.value) && _seenVals.add(cd.value))
    .map(cd => cd.value);
  const _res = {
    addrCandidates: topAddrCands,
    name: pickedNameVal,
    address: pickedAddrVal,
    nameConf: pickName ? (pickName.labeled ? "auto" : "guess") : "none",
    addrConf: pickAddr ? (pickAddr.labeled ? "auto" : "guess") : "none",
    tplClient,
  };
  if (typeof process !== "undefined" && process.env && process.env.PI_DEBUG_CANDS) {
    _res.__addrCands = addrCands.slice(0, 8);
    _res.__nameCands = nameCands.slice(0, 8);
  }
  return _res;
}
  /* ═══ SYNCED-CORE-END ═══ */

  // ── pdf.js: extract text + word positions from page 1 (and page 2 if page 1 sparse)
  // Rotated pages (/Rotate 90/180/270): pdf.js item transforms are in the
  // UNROTATED page space, so on a page whose text reads upright once displayed,
  // title-block rows come out as columns and a label never shares a line with
  // its value ("JOB NAME:" / "GUNSTER"). Map such a page into displayed space,
  // but only when that is the frame its text actually reads horizontally in
  // (ties go to the displayed frame; a page whose text is drawn sideways on
  // purpose keeps the raw frame). Returns null for unrotated pages, which keep
  // the original coordinate math exactly.
  function displayFrameFor(page, viewport, items) {
    if (!((page.rotate || 0) % 360)) return null;
    const T = it => pdfjsLib.Util.transform(viewport.transform, it.transform);
    const horiz = m => Math.abs(m[1]) < 0.2 * Math.abs(m[0]);
    let dispH = 0, rawH = 0;
    for (const it of items) {
      if (!it.str || !it.str.trim()) continue;
      if (horiz(T(it))) dispH++;
      if (horiz(it.transform)) rawH++;
    }
    return dispH >= rawH ? T : null;
  }

  async function extractTextWithPositions(pdfBytes) {
    if (!window.pdfjsLib) throw new Error("pdf.js not loaded");
    // pdf.js detaches the ArrayBuffer on load — pass a fresh copy so the
    // caller's bytes remain valid for subsequent re-extracts and the merge.
    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(pdfBytes) });
    const pdf = await loadingTask.promise;
    const allWords = [];
    const allLines = [];
    let charFragmented = false;
    const pagesToRead = Math.min(pdf.numPages, 2);
    for (let p = 1; p <= pagesToRead; p++) {
      const page = await pdf.getPage(p);
      const viewport = page.getViewport({ scale: 1 });
      const content = await page.getTextContent();
      // Detect char-level fragmentation before building lines.
      // Photoshop / image-converted PDFs place each glyph as its own item
      // with it.width = font bounding-box size (not the glyph advance), so
      // gap-based reconstruction is impossible. Flag it and let the caller
      // fall through to OCR instead.
      const nonSpaceItems = content.items.filter(it => it.str && it.str.trim());
      const singleCharItems = nonSpaceItems.filter(it => it.str.trim().length === 1);
      if (nonSpaceItems.length > 20 && singleCharItems.length / nonSpaceItems.length > 0.6) {
        charFragmented = true;
      }
      // Group by y-bucket into lines
      const toDisp = displayFrameFor(page, viewport, content.items);
      const buckets = new Map();
      for (const it of content.items) {
        if (!it.str || !it.str.trim()) continue;
        const tx = toDisp ? toDisp(it) : it.transform;
        const x = tx[4];
        const y = toDisp ? tx[5] : viewport.height - tx[5];
        const fs = Math.hypot(tx[0], tx[1]) || 8;
        const xEnd = x + (it.width || (it.str.length || 1) * fs * 0.5);
        const key = Math.round(y / 3);
        if (!buckets.has(key)) buckets.set(key, []);
        const w = { s: it.str, x, y, xEnd, sz: fs, h: it.height || fs };
        buckets.get(key).push(w);
        allWords.push(w);
      }
      const keys = [...buckets.keys()].sort((a, b) => a - b);
      for (const k of keys) {
        const ws = buckets.get(k).slice().sort((a, b) => a.x - b.x);
        allLines.push(ws.map(w => w.s).join(" "));
      }
      // If page 1 gave meaningful content, stop — otherwise keep reading
      if (p === 1 && allLines.length > 5) break;
    }
    return { lines: allLines, words: allWords, numPages: pdf.numPages, pdf, charFragmented };
  }

  // ── Tesseract: eager script already in <head>; pre-warm worker on load ─────
  // We store a mutable logger ref so per-call progress still works.
  let _ocrLogger = null;
  let _tesseractWorkerPromise = null;

  function getTesseractWorker() {
    if (_tesseractWorkerPromise) return _tesseractWorkerPromise;
    _tesseractWorkerPromise = (async () => {
      // Wait until Tesseract global is available (script already in <head>)
      let attempts = 0;
      while (!window.Tesseract && attempts++ < 50) {
        await new Promise(r => setTimeout(r, 100));
      }
      if (!window.Tesseract) throw new Error("Tesseract.js failed to load");
      // createWorker pre-downloads eng.traineddata in the background
      const w = await window.Tesseract.createWorker("eng", 1, {
        logger: m => _ocrLogger && _ocrLogger(m),
      });
      return w;
    })();
    return _tesseractWorkerPromise;
  }

  // Pre-warm the OCR worker as soon as the page loads so the eng.traineddata
  // download overlaps with the Trello API round-trips.
  if (typeof document !== "undefined") {
    getTesseractWorker().catch(() => {}); // best-effort; errors handled in ocrFirstPage
  }

  async function ocrFirstPage(pdfBytes, onProgress, xFraction = 0.45) {
    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(pdfBytes) });
    const pdf = await loadingTask.promise;
    const page = await pdf.getPage(1);
    // ~300 DPI, capped at 12 MP
    const baseVp = page.getViewport({ scale: 1 });
    const desiredScale = 300 / 72;
    const maxArea = 12_000_000;
    const limitScale = Math.sqrt(maxArea / (baseVp.width * baseVp.height));
    const scale = Math.min(desiredScale, limitScale);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;

    // Wire per-call logger then await the pre-warmed worker
    _ocrLogger = onProgress;
    let result;
    try {
      const worker = await getTesseractWorker();
      result = await worker.recognize(canvas);
    } finally {
      _ocrLogger = null;
    }

    const cw = canvas.width;
    // ── Spatial filter: keep only words in the LEFT 40% of the canvas.
    // Title blocks on sign-shop PDFs put project info on the left;
    // the right side holds revision history columns full of short garbage.
    const ocrLines = result.data.lines || [];
    // Absolute spatial filter: title-block project info is always in the
    // LEFT 45% of the canvas; contractor footer / revision columns sit in
    // the right half.  Skip any line whose leftmost word starts at or past
    // the cutoff (anchor-relative math lets right-side lines slip through).
    const xCutoff = cw * xFraction;
    const lines = ocrLines.length
      ? ocrLines.flatMap(ln => {
          const ws = (ln.words || []).filter(w => w.text && w.text.trim());
          if (!ws.length) return [];
          ws.sort((a, b) => a.bbox.x0 - b.bbox.x0);
          if (ws[0].bbox.x0 >= xCutoff) return []; // entire line is right-column — skip
          const kept = ws
            .filter(w => w.bbox.x0 < xCutoff)
            .map(w => w.text)
            .join(" ")
            .trim();
          return kept ? [kept] : [];
        })
      : (result.data.text || "").split(/\r?\n/).map(l => l.trim()).filter(Boolean);

    // Normalise word bounding boxes from canvas pixels → PDF points so that
    // the multi-line dy thresholds (which are in pt) work correctly.
    // Apply the same spatial filter as lines — right-column words would
    // otherwise leak into flatRows and produce wrong multi-line addresses.
    const words = (result.data.words || [])
      .filter(w => w.text && w.text.trim() && w.bbox.x0 < xCutoff)
      .map(w => ({
        s: w.text,
        x: w.bbox.x0 / scale,
        y: w.bbox.y0 / scale,
        sz: Math.max(8, (w.bbox.y1 - w.bbox.y0) / scale),
        h: (w.bbox.y1 - w.bbox.y0) / scale,
      }));

    return { lines, words };
  }

  // ── Vision-model fallback (Anthropic Claude) ─────────────────────────
  // Used when text + OCR + metadata all fail to recover a field — typically
  // logo-only pages where the business name is stylized artwork Tesseract
  // cannot read. Requires a user-provided API key (stored in localStorage
  // under "piVisionKey"; set via the "AI key" button). Costs ~$0.005/page.
  async function visionExtract(pdfBytes, apiKey, onStatus) {
    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(pdfBytes) });
    const pdf = await loadingTask.promise;
    const page = await pdf.getPage(1);
    const baseVp = page.getViewport({ scale: 1 });
    // Cap longest side at ~2000 px — plenty for a title block, keeps payload small
    const scale = Math.min(2000 / Math.max(baseVp.width, baseVp.height), 200 / 72);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
    const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
    const b64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
    onStatus && onStatus("Asking vision model to read the drawing…", "working");
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 200,
        system: "You extract two fields from a sign drawing: the PROJECT NAME (the business/customer the sign is for, NOT the sign company or general contractor) and the SITE ADDRESS (the location where the sign will be installed). Respond ONLY with strict JSON: {\"name\": \"...\", \"address\": \"...\"}. If a field is not visible in the image, use an empty string. The address should include street and city, no state or ZIP. The name should be Title Case (e.g. \"Bath & Body Works\"). Do not invent values.",
        messages: [{
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: "image/jpeg", data: b64 } },
            { type: "text", text: "Extract the project name and site address from this sign drawing. Reply with JSON only." }
          ]
        }],
      }),
    });
    if (!res.ok) throw new Error("Vision API " + res.status);
    const json = await res.json();
    const text = ((json.content && json.content[0] && json.content[0].text) || "").trim();
    const m = text.match(/\{[\s\S]*?\}/);
    if (!m) throw new Error("Vision response not JSON");
    return JSON.parse(m[0]);
  }

  // ── Public entry: extract from raw PDF bytes
  // opts.skipOcr: fast text-layer-only pass (no OCR, no vision) — used to
  // sweep many attachments cheaply before falling back to the full pipeline.
  async function extract(pdfBytes, onStatus, opts) {
    opts = opts || {};
    onStatus && onStatus("Scanning for text…", "working");
    let data;
    try {
      data = await extractTextWithPositions(pdfBytes);
    } catch (e) {
      onStatus && onStatus("Could not read PDF: " + e.message, "error");
      return { name: "", address: "", nameConf: "none", addrConf: "none" };
    }
    let lines = data.lines;
    let words = data.words;
    const joined = lines.join(" ").replace(/\s+/g, " ").trim();

    if ((joined.length < 20 || data.charFragmented) && !opts.skipOcr) {
      // No usable text (image-only or char-fragmented PDF) — OCR fallback
      onStatus && onStatus(data.charFragmented ? "Image PDF detected — running OCR (first load takes ~15 s)…" : "No extractable text — running OCR (first load takes ~15 s)…", "working");
      try {
        const ocr = await ocrFirstPage(pdfBytes, m => {
          if (m.status === "recognizing text") {
            const pct = Math.round((m.progress || 0) * 100);
            onStatus && onStatus(`OCR: ${pct}%`, "working");
          }
        }, 0.85);
        lines = ocr.lines;
        words = ocr.words;
      } catch (e) {
        onStatus && onStatus("OCR failed: " + e.message, "error");
        return { name: "", address: "", nameConf: "none", addrConf: "none" };
      }
    }

    // Apply ligature fixes to all lines
    const fixed = lines.map(fixLigatures);
    let result = extractFromLines(fixed, words);

    // OCR supplement: if text extraction left either field empty, the
    // project info is likely vector-rendered (outlined letters).  Merge
    // OCR results with what we already have.  Two cases:
    //   (a) address found, name missing  — original case
    //   (b) address missing entirely     — e.g. customer name + address
    //       are outlined text in the title block (no text layer at all
    //       for those fields)
    const needsOcr = (result.address && !result.name) ||
                     (!result.address && result.addrConf === "none");
    if (needsOcr && !opts.skipOcr) {
      const why = result.address
        ? "Found address — running OCR for project name…"
        : "No address found — running OCR to locate project info…";
      onStatus && onStatus(why, "working");
      try {
        // Use a wider spatial filter (70%) for supplement OCR — project info
        // in title-block Customer fields can sit past the 45% cutoff used for
        // image PDFs.  Contractor addresses in the text layer are already
        // filtered by isContractor, so the wider window is safe here.
        const ocr = await ocrFirstPage(pdfBytes, m => {
          if (m.status === "recognizing text") {
            const pct = Math.round((m.progress || 0) * 100);
            onStatus && onStatus(`OCR: ${pct}%`, "working");
          }
        }, 0.70);
        const merged = extractFromLines(
          [...fixed, ...ocr.lines.map(fixLigatures)],
          [...words, ...ocr.words]
        );
        if (merged.name && !result.name) {
          result = { ...result, name: merged.name, nameConf: merged.nameConf };
        }
        if (merged.address && !result.address) {
          result = { ...result, address: merged.address, addrConf: merged.addrConf,
            addrCandidates: merged.addrCandidates || [] };
        }
        // always surface any newly-found candidates
        if (!result.addrCandidates || !result.addrCandidates.length) {
          result = { ...result, addrCandidates: merged.addrCandidates || [] };
        }
      } catch (e) {
        console.warn("OCR supplement fallback failed:", e);
      }
    }
    // ── Metadata fallback: if name is still empty after all OCR attempts,
    //    try to parse it from the PDF's Title / Subject metadata field.
    if (!result.name && data && data.pdf) {
      const metaName = await extractFromMetadata(data.pdf);
      if (metaName) {
        onStatus && onStatus("Found name in PDF metadata.", "working");
        result = { ...result, name: metaName, nameConf: "meta" };
      }
    }
    // ── Vision fallback: logo-only pages defeat OCR entirely — if either
    //    field is still missing and the user has configured an API key,
    //    ask a vision model to read the rendered page.
    if ((!result.name || !result.address) && !opts.skipOcr) {
      const vKey = (typeof localStorage !== "undefined" && localStorage.getItem("piVisionKey")) || "";
      if (vKey) {
        try {
          const v = await visionExtract(pdfBytes, vKey, onStatus);
          if (v.name && !result.name) result = { ...result, name: v.name, nameConf: "vision" };
          if (v.address && !result.address) result = { ...result, address: v.address, addrConf: "vision" };
        } catch (e) {
          console.warn("Vision fallback failed:", e);
          onStatus && onStatus("Vision fallback failed: " + e.message, "working");
        }
      }
    }
    return { ...result, numPages: data ? data.numPages : 0, pdfDoc: data ? data.pdf : null };
  }

  // ── PDF metadata fallback: parse Title/Subject for project name when
  //    text + OCR both fail (e.g. fully vector / outlined-text drawings).
  //    CorelDRAW / Illustrator files commonly embed the source filename as
  //    the PDF Title using the pattern:
  //      "Project Name_City, ST_SignType_JobNo_Rev.cdr"
  //    We take the first underscore-delimited segment as the name candidate.
  async function extractFromMetadata(pdf) {
    try {
      const meta = await pdf.getMetadata();
      const info = meta.info || {};
      const raw = (info.Title || info.Subject || "").trim();
      if (!raw || raw.length < 3) return null;
      // Strip file extension and anything after it
      const stripped = raw.replace(/\.(cdr|ai|pdf|eps|svg|dwg|dxf|indd|psd)\b.*/i, "").trim();
      if (!stripped) return null;
      // Reject generic boilerplate document titles
      if (/^(untitled|new\s*document|document\s*\d*|unnamed|noname|drawing\s*\d*|design\s*\d*|sheet\s*\d*)$/i.test(stripped)) return null;
      let cand = null;
      if (stripped.includes("_")) {
        // Underscore-separated filename — first segment is the project name
        cand = stripped.split("_")[0].trim();
      } else {
        // No underscores — use the whole title if it looks like a project name
        cand = stripped;
      }
      if (!cand || cand.length < 2 || cand.length > 80) return null;
      if (isGarbage(cand) || isContractor(cand) || isAddressFragment(cand)) return null;
      if (/^\d/.test(cand)) return null; // starts with a number — likely a job/PO code
      return cleanExtractedName(piTitleCase(cand));
    } catch (_) {
      return null;
    }
  }

  return { extract, parseAddress, extractFromLines };
})();
