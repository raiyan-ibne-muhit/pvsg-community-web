const USE_REAL_IMAGES = true;

const COMMUNITY = {
  name: "Harborline Gaming",
  shortMark: "HLG",
  seasonLabel: "Winter Split 2026",
  discordInviteUrl: "https://discord.gg/harborline-example",
  defaultTimezone: "Asia/Dhaka",
  timezoneLabel: "BST (UTC+6)",
  timezoneShort: "BST",
  scheduleSummary: "Wed, Fri & Sat nights · 20:00–21:00 BST",
  description: "A focused competitive gaming club running scheduled weekly match nights across Valorant, Rocket League, and Counter-Strike 2. RSVP ahead, check in on Discord, and track split standings.",
  games: [
    {
      slug: "valorant", name: "Valorant", shortName: "VAL", genre: "Tactical Shooter", teamSize: "5v5",
      matchNight: "Fridays · 20:00 BST", format: "Best of 3 balanced custom lobbies", serverRegion: "Singapore",
      summary: "Balanced captain-drafted five-stacks with competitive map veto, dedicated overtime rules, and weekly split points.",
      hubRules: [
        "All lobbies use Tournament Mode with standard overtime (win by 2).",
        "Map veto runs in the Discord match thread 15 minutes before start.",
        "Smurfing or alternate accounts are strictly prohibited for draft balance."
      ],
      img: "./public/images/game-valorant.jpg",
      svg: `<svg class="banner-art" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="320" fill="#1e152a"/><polygon points="0,320 260,120 520,210 800,80 800,320" fill="#2a1f3a"/><polygon points="90,320 340,150 480,220 390,320" fill="#4e6766" opacity="0.35"/><line x1="180" y1="60" x2="620" y2="60" stroke="#5ab1bb" stroke-opacity="0.35" stroke-width="2"/><rect x="250" y="54" width="60" height="6" fill="#5ab1bb" opacity="0.65"/><rect x="490" y="54" width="60" height="6" fill="#5ab1bb" opacity="0.45"/><polygon points="560,130 740,70 740,260 560,260" fill="#2a1f3a" opacity="0.85"/><line x1="560" y1="130" x2="740" y2="70" stroke="#5ab1bb" stroke-opacity="0.5"/></svg>`
    },
    {
      slug: "rocket-league", name: "Rocket League", shortName: "RL", genre: "Vehicular Soccer", teamSize: "3v3",
      matchNight: "Wednesdays · 20:00 BST", format: "Four-round Swiss bracket, Bo5 finals", serverRegion: "Asia-SE Maritime",
      summary: "Fast midweek 3v3 Swiss nights with seeded rotations and recorded standings across the full winter split.",
      hubRules: [
        "Matches use standard DFH Stadium / competitive arena rotation only.",
        "Teams must join the private lobby within 5 minutes of bracket posting.",
        "Disconnections within the first 30 seconds before any goal allow one replay."
      ],
      img: "./public/images/game-rocket-league.jpg",
      svg: `<svg class="banner-art" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="320" fill="#1e152a"/><ellipse cx="400" cy="270" rx="460" ry="150" fill="#2a1f3a"/><ellipse cx="400" cy="220" rx="340" ry="70" fill="none" stroke="#5ab1bb" stroke-opacity="0.35" stroke-width="2"/><path d="M60 190 Q400 20 740 190" fill="none" stroke="#4e6766" stroke-width="2" opacity="0.7"/><path d="M120 200 Q400 60 680 200" fill="none" stroke="#4e6766" stroke-width="1.5" opacity="0.5"/><rect x="0" y="196" width="800" height="2" fill="#5ab1bb" opacity="0.5"/></svg>`
    },
    {
      slug: "counter-strike-2", name: "Counter-Strike 2", shortName: "CS2", genre: "Tactical Shooter", teamSize: "5v5",
      matchNight: "Saturdays · 21:00 BST", format: "Pick-up 10-mans (MR12)", serverRegion: "Singapore / Mumbai",
      summary: "Structured Saturday 10-mans running Active Duty maps, clean voice comms, and automated stat verification via screenshot.",
      hubRules: [
        "Active Duty map pool only; captains alternate bans down to the decider.",
        "MR12 regulation with MR3 overtime at $10,000 start money.",
        "One 60-second tactical timeout per side; pauses require lobby host approval."
      ],
      img: "./public/images/game-cs2.jpg",
      svg: `<svg class="banner-art" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="320" fill="#1e152a"/><polygon points="220,0 800,0 800,220 220,220" fill="#4e6766" opacity="0.32"/><polygon points="0,0 240,0 160,320 0,320" fill="#2a1f3a"/><rect x="330" y="70" width="90" height="190" fill="#2a1f3a"/><rect x="460" y="110" width="120" height="150" fill="#1e152a"/><line x1="220" y1="220" x2="800" y2="220" stroke="#5ab1bb" stroke-opacity="0.4" stroke-width="2"/><polygon points="160,320 480,170 800,240 800,320" fill="#2a1f3a" opacity="0.88"/></svg>`
    }
  ],
  matchNightSteps: [
    { step: "01", title: "RSVP before check-in", detail: "Claim your seat on the event card so moderators can balance lobbies and cap backups before match night starts." },
    { step: "02", title: "Check in on Discord", detail: "Join the game voice channel and confirm readiness 15 minutes prior to the scheduled start time." },
    { step: "03", title: "Draft & play the lobby", detail: "Captains pick balanced rosters from checked-in members, complete the map veto, and launch the match server." },
    { step: "04", title: "Log results & standings", detail: "Post the final scoreboard screenshot in the match thread. Moderators verify results and update the leaderboard." }
  ],
  rules: [
    { number: "01", title: "Respect players and moderators", detail: "Competitive banter is fine; harassment, slurs, personal attacks, or deliberate griefing result in immediate removal." },
    { number: "02", title: "Honor your RSVP", detail: "Cancel your RSVP at least 2 hours early if plans change so reserve players can fill the slot without delaying the lobby." },
    { number: "03", title: "Use one verified account", detail: "Register your main in-game handle accurately. Hidden alternate accounts skew draft balancing and forfeit split points." },
    { number: "04", title: "Check in on time", detail: "Seats not confirmed in Discord voice 10 minutes before lobby launch are released to the standby queue." },
    { number: "05", title: "No cheats, exploits, or third-party scripts", detail: "Zero tolerance for unauthorized overlays, bugs used for unfair advantage, or macro abuse." },
    { number: "06", title: "Keep match comms clear", detail: "Use push-to-talk or calibrated noise suppression during live rounds and keep side-channel chatter out of match threads." },
    { number: "07", title: "Submit disputes privately", detail: "Send scoreboard issues, pauses, or conduct reports to an on-duty moderator in Discord rather than arguing in public chat." },
    { number: "08", title: "Follow the host call during live matches", detail: "Lobby hosts keep schedules moving. Final rulings on remakes, subs, or server selection stand for the night." }
  ]
};

const EVENTS = [
  { id: "ev-val-20", title: "Friday Scrims #20", gameSlug: "valorant", startTimeIso: "2026-12-25T14:00:00Z", durationMinutes: 150, format: "5v5 Custom · Bo3", host: "Nadia K.", status: "upcoming", capacity: 12, description: "Captain-drafted balanced five-stacks using the current competitive map pool. Two maps guaranteed with a decider if tied 1–1.", lobbyNote: "Check in on #valorant-match-night 15 minutes before start.", rsvps: ["kestrel","farhan_k","rhea_s","zayan","mahi","shuvo","tara","nyx","rafin"] },
  { id: "ev-cs2-15", title: "Saturday 10-Mans #15", gameSlug: "counter-strike-2", startTimeIso: "2026-12-26T15:00:00Z", durationMinutes: 165, format: "5v5 Pick-Up · MR12", host: "Tariq H.", status: "upcoming", capacity: 12, description: "Structured Saturday 10-mans across Active Duty maps with alternating captain bans and MR3 overtime if tied at 12–12.", lobbyNote: "Server password posts in Discord voice channel at 20:50 BST.", rsvps: ["nadir","tanim","orion_bd","dev_r","alvi","irfan","anika"] },
  { id: "ev-rl-13", title: "Midweek Swiss Night #13", gameSlug: "rocket-league", startTimeIso: "2026-12-30T14:00:00Z", durationMinutes: 120, format: "3v3 Swiss · 4 Rounds", host: "Samira R.", status: "upcoming", capacity: 18, description: "Four-round seeded Swiss night counting double points toward Winter Split placement seeding.", lobbyNote: "Solo sign-ups are paired into balanced trios at check-in.", rsvps: ["safa","linus_m","kestrel","mahi","dev_r","tara","rafin","zayan","alvi","shuvo"] },
  { id: "ev-val-21", title: "New Year Customs", gameSlug: "valorant", startTimeIso: "2027-01-01T14:00:00Z", durationMinutes: 180, format: "5v5 Bracket · Bo1 / Bo3 Final", host: "Nadia K.", status: "upcoming", capacity: 20, description: "Extended Friday night four-team mini-bracket opening the January stretch of Winter Split 2026.", lobbyNote: "Captain nominations open 24 hours before lobby launch.", rsvps: ["kestrel","rhea_s","farhan_k","nyx","tara","shuvo"] },
  { id: "ev-cs2-16", title: "Winter Cup Qualifier", gameSlug: "counter-strike-2", startTimeIso: "2027-01-02T15:00:00Z", durationMinutes: 180, format: "5v5 Single Elim · Bo3 Final", host: "Tariq H.", status: "upcoming", capacity: 20, description: "Seeding qualifier locking the top two rosters into the January Winter Cup bracket.", lobbyNote: "Map veto uses standard 7-map Active Duty pool.", rsvps: ["nadir","tanim","irfan","orion_bd","anika","alvi","dev_r","linus_m"] },
  { id: "ev-rl-14", title: "Winter Finals Seeded Bracket", gameSlug: "rocket-league", startTimeIso: "2027-01-06T14:00:00Z", durationMinutes: 150, format: "3v3 Double Elim · Bo5", host: "Samira R.", status: "upcoming", capacity: 18, description: "Double-elimination bracket deciding the top four trios heading into the closing split finale.", lobbyNote: "Seeded from Winter Split points through December 30.", rsvps: ["safa","linus_m","zayan","mahi","shuvo"] },
  { id: "ev-cs2-14", title: "Saturday 10-Mans #14", gameSlug: "counter-strike-2", startTimeIso: "2026-12-19T15:00:00Z", durationMinutes: 140, format: "5v5 Pick-Up · MR12", host: "Tariq H.", status: "past", capacity: 10, description: "Two tight series across Ancient and Mirage with overtime in the second map.", rsvps: ["nadir","tanim","orion_bd","dev_r","alvi","irfan","anika","kestrel","rafin","linus_m"], result: { winner: "Team Nadir", score: "13–9, 16–14", summary: "Closed out Mirage in first overtime after an 8–4 attacking half." } },
  { id: "ev-val-19", title: "Friday Scrims #19", gameSlug: "valorant", startTimeIso: "2026-12-18T14:00:00Z", durationMinutes: 155, format: "5v5 Custom · Bo3", host: "Nadia K.", status: "past", capacity: 10, description: "Full three-map series across Ascent, Haven, and Sunset.", rsvps: ["kestrel","farhan_k","rhea_s","zayan","mahi","shuvo","tara","nyx","rafin","anika"], result: { winner: "Team Kestrel", score: "2–1", summary: "Reversed a map-one loss with disciplined mid-round holds on Sunset (13–8)." } },
  { id: "ev-rl-12", title: "Midweek Swiss Night #12", gameSlug: "rocket-league", startTimeIso: "2026-12-16T14:00:00Z", durationMinutes: 120, format: "3v3 Swiss · 4 Rounds", host: "Samira R.", status: "past", capacity: 18, description: "Six trios completed four Swiss rounds with one undefeated finish.", rsvps: ["safa","linus_m","kestrel","mahi","dev_r","tara","rafin","zayan","alvi","shuvo","orion_bd","nadir"], result: { winner: "Safa / Linus / Zayan", score: "4–0 series", summary: "Swept round four 3–1 to take the sole top seed entering Week 13." } },
  { id: "ev-val-18", title: "Mid-Split Mini-Bracket", gameSlug: "valorant", startTimeIso: "2026-12-11T14:00:00Z", durationMinutes: 180, format: "5v5 Bracket · Bo1 / Bo3 Final", host: "Nadia K.", status: "past", capacity: 20, description: "Four-team mid-split event awarding bonus standings points for top two finishes.", rsvps: ["kestrel","farhan_k","rhea_s","zayan","mahi","shuvo","tara","nyx","rafin","anika","tanim","dev_r","alvi","irfan","safa","linus_m","nadir","orion_bd"], result: { winner: "Team Rhea", score: "2–0 final", summary: "Won both opening duels and post-plants across Bind (13–10) and Ascent (13–7)." } }
];

const NEWS = [
  { id: "news-1", title: "Winter Cup Qualifier dates and RSVP caps locked", category: "Schedule", publishedAtIso: "2026-12-22T12:00:00Z", author: "Nadia K.", role: "League Lead", excerpt: "Registration is open for the January 1 Valorant customs bracket and January 2 Counter-Strike 2 qualifier. Both lobbies cap at 20 confirmed players.", body: ["The closing stretch of Winter Split 2026 is now locked on the schedule page. Valorant opens January with an extended four-team bracket on Friday, January 1 at 20:00 BST, followed by the Counter-Strike 2 Winter Cup Qualifier on Saturday, January 2 at 21:00 BST.", "To keep queues predictable, both events cap at 20 RSVP slots. Standby spots remain open inside the Discord match thread for players willing to fill last-minute drops during check-in."] },
  { id: "news-2", title: "Double points applied to Rocket League Swiss Night #13", category: "Standings", publishedAtIso: "2026-12-17T16:30:00Z", author: "Samira R.", role: "Event Host", excerpt: "Round four results from Week 12 are live on the leaderboard. Midweek Swiss Night #13 on December 30 carries double seeding weight for the January bracket.", body: ["Week 12 standings have been verified and posted to the leaderboard. Congratulations to Safa, Linus, and Zayan on an undefeated 4–0 run through the Swiss rounds.", "Swiss Night #13 on December 30 awards double split points toward seeding for the January 6 double-elimination bracket."] },
  { id: "news-3", title: "Updated pause and timeout rules for Saturday CS2 10-mans", category: "Rules", publishedAtIso: "2026-12-12T10:15:00Z", author: "Tariq H.", role: "Head Moderator", excerpt: "Each side now gets one 60-second tactical timeout per map in MR12 regulation. Technical pauses require host confirmation in voice.", body: ["Captains now hold one 60-second tactical timeout per side, triggered in chat at the end of a live round.", "Technical pauses for crashes or routing spikes remain available whenever needed, provided the team alerts the lobby host in voice."] },
  { id: "news-4", title: "Mid-Split Valorant Mini-Bracket recap", category: "Event Recap", publishedAtIso: "2026-12-11T19:40:00Z", author: "Nadia K.", role: "League Lead", excerpt: "Four balanced rosters battled through three hours of Bo1 semis and a Bo3 final. Team Rhea closed out the trophy 2–0 on Bind and Ascent.", body: ["Thank you to all 18 players who checked in on time. Draft parity held up well across the night, with both semifinals finishing within three rounds.", "Team Rhea closed Bind (13–10) and Ascent (13–7) to finish undefeated."] },
  { id: "news-5", title: "Reminder: keep your main in-game handle consistent", category: "Rules", publishedAtIso: "2026-12-04T09:00:00Z", author: "Tariq H.", role: "Head Moderator", excerpt: "Matching your RSVP tag to your primary Discord and in-game handle speeds up captain drafts and avoids missed split points.", body: ["Use the same handle listed in our standings table when signing up so scoreboard verification completes without manual lookups."] }
];

const STANDINGS = [
  { id: "val-kestrel", player: "kestrel", gameSlug: "valorant", division: "Tier A", points: 468, wins: 13, matches: 17, streak: "W3" },
  { id: "val-rhea", player: "rhea_s", gameSlug: "valorant", division: "Tier A", points: 452, wins: 12, matches: 16, streak: "W4" },
  { id: "val-farhan", player: "farhan_k", gameSlug: "valorant", division: "Tier A", points: 418, wins: 11, matches: 17, streak: "L1" },
  { id: "val-zayan", player: "zayan", gameSlug: "valorant", division: "Tier A", points: 396, wins: 10, matches: 16, streak: "W2" },
  { id: "val-mahi", player: "mahi", gameSlug: "valorant", division: "Tier B", points: 364, wins: 9, matches: 15, streak: "W1" },
  { id: "val-tara", player: "tara", gameSlug: "valorant", division: "Tier B", points: 341, wins: 8, matches: 14, streak: "L2" },
  { id: "val-nyx", player: "nyx", gameSlug: "valorant", division: "Tier B", points: 328, wins: 8, matches: 15, streak: "W1" },
  { id: "rl-safa", player: "safa", gameSlug: "rocket-league", division: "Premier", points: 492, wins: 15, matches: 19, streak: "W5" },
  { id: "rl-linus", player: "linus_m", gameSlug: "rocket-league", division: "Premier", points: 470, wins: 14, matches: 19, streak: "W4" },
  { id: "rl-zayan", player: "zayan", gameSlug: "rocket-league", division: "Premier", points: 434, wins: 12, matches: 18, streak: "W4" },
  { id: "rl-shuvo", player: "shuvo", gameSlug: "rocket-league", division: "Challenger", points: 388, wins: 10, matches: 17, streak: "L1" },
  { id: "rl-rafin", player: "rafin", gameSlug: "rocket-league", division: "Challenger", points: 356, wins: 9, matches: 16, streak: "W2" },
  { id: "rl-dev", player: "dev_r", gameSlug: "rocket-league", division: "Challenger", points: 312, wins: 7, matches: 15, streak: "L1" },
  { id: "cs2-nadir", player: "nadir", gameSlug: "counter-strike-2", division: "Division 1", points: 484, wins: 14, matches: 18, streak: "W3" },
  { id: "cs2-tanim", player: "tanim", gameSlug: "counter-strike-2", division: "Division 1", points: 446, wins: 12, matches: 17, streak: "W2" },
  { id: "cs2-orion", player: "orion_bd", gameSlug: "counter-strike-2", division: "Division 1", points: 408, wins: 11, matches: 18, streak: "L1" },
  { id: "cs2-irfan", player: "irfan", gameSlug: "counter-strike-2", division: "Division 2", points: 372, wins: 9, matches: 15, streak: "W1" },
  { id: "cs2-alvi", player: "alvi", gameSlug: "counter-strike-2", division: "Division 2", points: 344, wins: 8, matches: 15, streak: "L2" },
  { id: "cs2-anika", player: "anika", gameSlug: "counter-strike-2", division: "Division 2", points: 318, wins: 7, matches: 14, streak: "W1" }
];

const NAV = [
  { href: "#/", label: "Home", route: "/" },
  { href: "#/events", label: "Events", route: "/events" },
  { href: "#/games", label: "Games", route: "/games" },
  { href: "#/leaderboard", label: "Leaderboard", route: "/leaderboard" },
  { href: "#/news", label: "News", route: "/news" },
  { href: "#/about", label: "About", route: "/about" }
];

const state = {
  eventsTab: "upcoming",
  eventsGame: "all",
  gameHubTab: "upcoming",
  lbGame: "all",
  lbSortKey: "points",
  lbSortDir: "desc",
  rsvpPromptEventId: null,
  openRosters: {},
  rsvps: {},
  handle: ""
};

try {
  state.rsvps = JSON.parse(localStorage.getItem("harborline.rsvps.v1") || "{}");
  state.handle = localStorage.getItem("harborline.handle.v1") || "";
} catch {}

function saveRsvp(eventId, handle, attending) {
  const clean = handle.trim().replace(/\s+/g, "_").slice(0, 24);
  state.rsvps[eventId] = { handle: clean, attending };
  if (clean) state.handle = clean;
  try {
    localStorage.setItem("harborline.rsvps.v1", JSON.stringify(state.rsvps));
    if (clean) localStorage.setItem("harborline.handle.v1", clean);
  } catch {}
}

function mergedAttendees(ev) {
  const ov = state.rsvps[ev.id];
  if (!ov || !ov.handle) return { attendees: ev.rsvps, attending: false, handle: "" };
  const rest = ev.rsvps.filter((p) => p.toLowerCase() !== ov.handle.toLowerCase());
  return ov.attending
    ? { attendees: [ov.handle, ...rest], attending: true, handle: ov.handle }
    : { attendees: rest, attending: false, handle: ov.handle };
}

function gameBySlug(slug) { return COMMUNITY.games.find((g) => g.slug === slug); }
function fmtDateTime(iso) {
  return new Intl.DateTimeFormat("en-US", { timeZone: COMMUNITY.defaultTimezone, weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(iso)) + " " + COMMUNITY.timezoneShort;
}
function fmtShortDate(iso) {
  return new Intl.DateTimeFormat("en-US", { timeZone: COMMUNITY.defaultTimezone, month: "short", day: "numeric", year: "numeric" }).format(new Date(iso));
}
function fmtTile(iso) {
  const d = new Date(iso);
  const tz = COMMUNITY.defaultTimezone;
  return {
    weekday: new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short" }).format(d).toUpperCase(),
    day: new Intl.DateTimeFormat("en-US", { timeZone: tz, day: "2-digit" }).format(d),
    month: new Intl.DateTimeFormat("en-US", { timeZone: tz, month: "short" }).format(d).toUpperCase(),
    time: new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false }).format(d)
  };
}
function computeCountdown(iso, durationMinutes) {
  const now = Date.now();
  const start = Date.parse(iso);
  const diff = start - now;
  if (diff <= 0) {
    return now < start + durationMinutes * 60000
      ? { state: "live" }
      : { state: "completed" };
  }
  const s = Math.floor(diff / 1000);
  const pad = (n) => String(Math.floor(n)).padStart(2, "0");
  return { state: "upcoming", days: pad(s / 86400), hours: pad((s % 86400) / 3600), minutes: pad((s % 3600) / 60), seconds: pad(s % 60) };
}
function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function mediaHtml(game, cls = "banner-art") {
  return USE_REAL_IMAGES ? `<img src="${game.img}" alt="${esc(game.name)} cover" class="${cls}" />` : game.svg.replace('class="banner-art"', `class="${cls}"`);
}

function currentRoute() {
  const raw = (window.location.hash || "#/").replace(/^#/, "");
  return raw.startsWith("/") ? raw : "/" + raw;
}

function renderChrome(route) {
  document.getElementById("brand-name").textContent = COMMUNITY.name;
  document.getElementById("brand-sub").textContent = `${COMMUNITY.shortMark} · ${COMMUNITY.seasonLabel}`;
  document.getElementById("header-discord").href = COMMUNITY.discordInviteUrl;
  document.getElementById("footer-name").textContent = COMMUNITY.name;
  document.getElementById("footer-meta").textContent = `${COMMUNITY.scheduleSummary} · All times in ${COMMUNITY.timezoneLabel}`;

  const navHtml = NAV.map((n) => {
    const active = n.route === "/" ? route === "/" : route === n.route || route.startsWith(n.route + "/");
    return `<a href="${n.href}" class="nav-link${active ? " active" : ""}" ${active ? 'aria-current="page"' : ""}>${n.label}</a>`;
  }).join("");
  document.getElementById("desktop-nav").innerHTML = navHtml;
  document.getElementById("mobile-nav").innerHTML = NAV.map((n) => {
    const active = n.route === "/" ? route === "/" : route === n.route || route.startsWith(n.route + "/");
    return `<a href="${n.href}" class="${active ? "active" : ""}">${n.label}</a>`;
  }).join("") + `<a href="${COMMUNITY.discordInviteUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%;margin-top:12px;">Join the Discord</a>`;

  document.getElementById("footer-links").innerHTML = NAV.slice(1).map((n) => `<a href="${n.href}" class="link-teal" style="color:var(--muted);">${n.label}</a>`).join("") + `<a href="${COMMUNITY.discordInviteUrl}" target="_blank" rel="noopener noreferrer" class="link-teal">Discord</a>`;
}

function rsvpControlHtml(ev, compact) {
  const m = mergedAttendees(ev);
  const isFull = m.attendees.length >= ev.capacity && !m.attending;
  if (state.rsvpPromptEventId === ev.id && !m.attending) {
    return `<form class="rsvp-form" data-rsvp-form="${ev.id}">
      <label class="sr-only" for="handle-${ev.id}">In-game handle</label>
      <input id="handle-${ev.id}" class="input" type="text" maxlength="24" placeholder="Your in-game handle" value="${esc(state.handle)}" required />
      <button type="submit" class="btn btn-primary">${isFull ? "Join waitlist" : "Confirm RSVP"}</button>
      <button type="button" class="btn btn-ghost" data-rsvp-cancel-input="1">Cancel</button>
    </form>`;
  }
  return `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
    <div style="display:flex;align-items:center;gap:10px;">
      <button type="button" class="btn ${m.attending ? "btn-outline" : "btn-primary"}" data-rsvp-toggle="${ev.id}" aria-pressed="${m.attending}">
        ${m.attending ? "✓ RSVP confirmed" : isFull ? "Join waitlist" : "RSVP now"}
      </button>
      ${m.attending ? `<button type="button" data-rsvp-drop="${ev.id}" style="font-size:12px;color:var(--muted);text-decoration:underline;text-underline-offset:4px;">Cancel</button>` : ""}
    </div>
    ${compact ? "" : `<p style="font-size:12px;color:var(--muted);">${m.attending ? `Saved on this device as <span class="mono" style="color:var(--text);">${esc(m.handle)}</span>` : "Saved locally · backend sync added in Phase 3"}</p>`}
  </div>`;
}

function renderHome() {
  const upcoming = EVENTS.filter((e) => e.status === "upcoming").sort((a, b) => Date.parse(a.startTimeIso) - Date.parse(b.startTimeIso));
  const next = upcoming[0];
  const nextGame = gameBySlug(next.gameSlug);
  const m = mergedAttendees(next);
  const fill = Math.min(100, Math.round((m.attendees.length / next.capacity) * 100));
  const spotsLeft = Math.max(0, next.capacity - m.attendees.length);

  return `<div class="container stack">
    <section class="hero-grid">
      <div style="display:flex;flex-direction:column;gap:24px;padding-top:8px;">
        <div>
          <p class="section-eyebrow">${COMMUNITY.seasonLabel} · ${COMMUNITY.timezoneLabel}</p>
          <h1 class="hero-title">${COMMUNITY.name}</h1>
          <p class="lead">${COMMUNITY.description}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:12px;">
          <a href="${COMMUNITY.discordInviteUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-lg btn-primary">Join the Discord</a>
          <a href="#/events" class="btn btn-lg btn-secondary">View Schedule</a>
        </div>
        <div class="hero-cadence">
          <p class="section-eyebrow" style="color:var(--muted);">Weekly match nights</p>
          <ul class="cadence-list">
            ${COMMUNITY.games.map((g) => `<li><a href="#/games/${g.slug}" class="cadence-row">
              <span style="display:flex;align-items:center;gap:10px;font-weight:500;"><span class="mono" style="font-size:11px;color:var(--teal);">${g.shortName}</span>${g.name}</span>
              <span class="mono tabular" style="font-size:12px;color:var(--muted);">${g.matchNight}</span>
            </a></li>`).join("")}
          </ul>
        </div>
      </div>

      <section class="panel-strong" aria-labelledby="next-ev-title">
        <div class="banner">
          ${mediaHtml(nextGame)}
          <div class="banner-scrim"></div>
          <div class="banner-overlay">
            <div style="display:flex;gap:8px;align-items:center;">
              <span class="tag-teal">Next Event</span>
              <a href="#/games/${nextGame.slug}" class="tag-dark">${nextGame.name}</a>
            </div>
            <span class="mono tabular" style="font-size:12px;color:var(--text);">${next.format}</span>
          </div>
        </div>
        <div class="panel-body">
          <div>
            <h2 id="next-ev-title" style="font-size:26px;font-weight:600;">${esc(next.title)}</h2>
            <p style="font-size:14px;color:var(--muted);margin-top:6px;">${fmtDateTime(next.startTimeIso)} · Host: <span style="color:var(--text);">${next.host}</span></p>
          </div>
          <div id="hero-countdown" data-start="${next.startTimeIso}" data-duration="${next.durationMinutes}"></div>
          <div class="rsvp-box">
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;">
              <p style="font-size:14px;font-weight:500;"><span class="mono tabular" style="color:var(--teal);font-weight:700;">${m.attendees.length}</span> <span class="tabular" style="color:var(--muted);">/ ${next.capacity} signed up</span></p>
              <span class="mono tabular" style="font-size:12px;color:var(--muted);">${spotsLeft === 0 ? "Lobby full · waitlist open" : `${spotsLeft} spot${spotsLeft === 1 ? "" : "s"} left`}</span>
            </div>
            <div class="meter-track"><div class="meter-fill" style="width:${fill}%"></div></div>
            <ul class="chip-list">
              ${m.attendees.slice(0, 10).map((p) => `<li class="chip${m.attending && p.toLowerCase() === m.handle.toLowerCase() ? " chip-you" : ""}">${esc(p)}</li>`).join("")}
              ${m.attendees.length > 10 ? `<li class="chip">+${m.attendees.length - 10} more</li>` : ""}
            </ul>
          </div>
          ${rsvpControlHtml(next, false)}
        </div>
      </section>
    </section>

    <section>
      <div class="section-head">
        <div><p class="section-eyebrow">Schedule</p><h2 class="section-title">Upcoming Events</h2></div>
        <a href="#/events" class="link-teal">All events &amp; filters →</a>
      </div>
      <div class="panel">
        ${upcoming.slice(1, 5).map((ev) => {
          const t = fmtTile(ev.startTimeIso);
          const em = mergedAttendees(ev);
          return `<a href="#/games/${ev.gameSlug}" class="summary-row">
            <div style="display:flex;align-items:center;gap:16px;">
              <div class="date-tile">
                <div class="mono" style="font-size:10px;color:var(--muted);">${t.weekday}</div>
                <div class="mono tabular" style="font-size:18px;font-weight:600;">${t.day}</div>
                <div class="mono" style="font-size:10px;color:var(--muted);">${t.month}</div>
              </div>
              <div>
                <div style="font-size:11px;font-family:var(--font-mono);color:var(--teal);text-transform:uppercase;">${gameBySlug(ev.gameSlug).name} <span style="color:var(--muted);">· ${t.time} ${COMMUNITY.timezoneShort}</span></div>
                <div style="font-size:16px;font-weight:600;margin-top:2px;">${esc(ev.title)}</div>
                <div style="font-size:12px;color:var(--muted);">${ev.format}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:14px;">
              ${em.attending ? `<span class="tag-soft">Going</span>` : ""}
              <span class="mono tabular" style="font-size:12px;color:var(--muted);"><strong style="color:var(--text);">${em.attendees.length}</strong>/${ev.capacity} RSVP</span>
              <span style="color:var(--muted);">→</span>
            </div>
          </a>`;
        }).join("")}
      </div>
    </section>

    <section>
      <div class="section-head">
        <div><p class="section-eyebrow">Announcements</p><h2 class="section-title">Latest News</h2></div>
        <a href="#/news" class="link-teal">Read all announcements →</a>
      </div>
      <div class="grid-3">
        ${NEWS.slice(0, 3).map((post) => `<article class="news-card">
          <div>
            <div style="display:flex;justify-content:space-between;gap:8px;font-family:var(--font-mono);font-size:11px;">
              <span style="color:var(--teal);text-transform:uppercase;">${post.category}</span>
              <span class="tabular" style="color:var(--muted);">${fmtShortDate(post.publishedAtIso)}</span>
            </div>
            <h3 style="font-size:18px;font-weight:600;line-height:1.3;margin-top:12px;"><a href="#/news">${esc(post.title)}</a></h3>
            <p style="font-size:14px;color:var(--muted);margin-top:8px;">${esc(post.excerpt)}</p>
          </div>
          <p style="margin-top:18px;padding-top:12px;border-top:1px solid var(--border);font-size:12px;color:var(--muted);"><strong style="color:var(--text);">${post.author}</strong> · ${post.role}</p>
        </article>`).join("")}
      </div>
    </section>
  </div>`;
}

function eventCardHtml(ev, hideGameLink) {
  const t = fmtTile(ev.startTimeIso);
  const m = mergedAttendees(ev);
  const g = gameBySlug(ev.gameSlug);
  const isPast = ev.status === "past";
  const fill = Math.min(100, Math.round((m.attendees.length / ev.capacity) * 100));
  const open = !!state.openRosters[ev.id];
  return `<article class="event-card">
    <div class="event-card-main">
      <div style="display:flex;gap:16px;align-items:flex-start;flex:1;">
        <div class="date-tile" style="width:64px;padding:10px 6px;">
          <div class="mono" style="font-size:10px;color:var(--muted);">${t.month}</div>
          <div class="mono tabular" style="font-size:22px;font-weight:600;">${t.day}</div>
          <div class="mono tabular" style="font-size:10px;color:var(--muted);">${t.time}</div>
        </div>
        <div style="min-width:0;flex:1;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12px;color:var(--muted);">
            ${hideGameLink ? `<span class="mono" style="color:var(--teal);text-transform:uppercase;">${g.name}</span>` : `<a href="#/games/${g.slug}" class="mono" style="color:var(--teal);text-transform:uppercase;">${g.name}</a>`}
            <span>· ${ev.format} · Host: ${ev.host}</span>
          </div>
          <h3 style="font-size:20px;font-weight:600;margin-top:4px;">${esc(ev.title)}</h3>
          <p style="font-size:14px;color:var(--muted);margin-top:6px;">${esc(ev.description)}</p>
          <p class="mono tabular" style="font-size:12px;color:var(--muted);margin-top:8px;">${fmtDateTime(ev.startTimeIso)}${ev.lobbyNote && !isPast ? " · " + ev.lobbyNote : ""}</p>
        </div>
      </div>
      <div class="event-card-side">
        ${isPast && ev.result ? `
          <span class="section-eyebrow" style="color:var(--muted);">Final Result</span>
          <p style="font-size:16px;font-weight:600;">${ev.result.winner}</p>
          <p class="mono tabular" style="font-size:14px;font-weight:600;color:var(--teal);">${ev.result.score}</p>
          <p style="font-size:12px;color:var(--muted);">${ev.result.summary}</p>
          <p class="mono tabular" style="font-size:12px;color:var(--muted);">${m.attendees.length} played</p>
        ` : `
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <span class="tabular" style="font-size:14px;"><strong class="mono" style="color:var(--teal);">${m.attendees.length}</strong> / ${ev.capacity} signed up</span>
            <button type="button" data-roster-toggle="${ev.id}" aria-expanded="${open}" style="font-size:12px;color:var(--muted);text-decoration:underline;text-underline-offset:4px;">${open ? "Hide list" : "View list"}</button>
          </div>
          <div class="meter-track" style="margin-top:0;"><div class="meter-fill" style="width:${fill}%"></div></div>
          ${rsvpControlHtml(ev, true)}
        `}
      </div>
    </div>
    ${!isPast && open ? `<div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);">
      <p class="section-eyebrow" style="color:var(--muted);">Signed-up players (${m.attendees.length})</p>
      <ul class="chip-list">${m.attendees.map((p) => `<li class="chip${m.attending && p.toLowerCase() === m.handle.toLowerCase() ? " chip-you" : ""}">${esc(p)}</li>`).join("")}</ul>
    </div>` : ""}
  </article>`;
}

function renderEvents() {
  const up = EVENTS.filter((e) => e.status === "upcoming");
  const past = EVENTS.filter((e) => e.status === "past");
  const list = (state.eventsTab === "upcoming" ? up : past)
    .filter((e) => state.eventsGame === "all" || e.gameSlug === state.eventsGame)
    .sort((a, b) => state.eventsTab === "upcoming" ? Date.parse(a.startTimeIso) - Date.parse(b.startTimeIso) : Date.parse(b.startTimeIso) - Date.parse(a.startTimeIso));

  return `<div class="container">
    <header style="margin-bottom:32px;">
      <p class="section-eyebrow">Schedule · ${COMMUNITY.timezoneLabel}</p>
      <h1 class="page-title">Events &amp; Match Nights</h1>
      <p class="lead">Filter upcoming lobbies and past results by game. RSVP ahead of check-in so hosts can balance teams before launch.</p>
    </header>
    <div class="toolbar">
      <div role="tablist" aria-label="Event timeframe" class="tablist">
        <button type="button" role="tab" aria-selected="${state.eventsTab === "upcoming"}" class="tab-btn${state.eventsTab === "upcoming" ? " active" : ""}" data-ev-tab="upcoming">Upcoming <span class="mono tabular" style="font-size:12px;">${up.length}</span></button>
        <button type="button" role="tab" aria-selected="${state.eventsTab === "past"}" class="tab-btn${state.eventsTab === "past" ? " active" : ""}" data-ev-tab="past">Past <span class="mono tabular" style="font-size:12px;">${past.length}</span></button>
      </div>
      <div role="group" aria-label="Filter events by game" class="filter-group">
        <button type="button" aria-pressed="${state.eventsGame === "all"}" class="filter-btn${state.eventsGame === "all" ? " active" : ""}" data-ev-game="all">All Games</button>
        ${COMMUNITY.games.map((g) => `<button type="button" aria-pressed="${state.eventsGame === g.slug}" class="filter-btn${state.eventsGame === g.slug ? " active" : ""}" data-ev-game="${g.slug}">${g.name}</button>`).join("")}
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:16px;">
      ${list.length ? list.map((ev) => eventCardHtml(ev, false)).join("") : `<div class="panel" style="padding:36px;text-align:center;color:var(--muted);">No events match this filter.</div>`}
    </div>
  </div>`;
}

function leaderboardHtml(lockedGame) {
  const filter = lockedGame || state.lbGame;
  const base = STANDINGS.filter((r) => filter === "all" || r.gameSlug === filter)
    .sort((a, b) => b.points - a.points || b.wins - a.wins)
    .map((r, i) => ({ ...r, rank: i + 1, winRate: (r.wins / r.matches) * 100 }));
  const key = state.lbSortKey;
  const dir = state.lbSortDir;
  base.sort((a, b) => {
    let c = 0;
    if (key === "rank") c = a.rank - b.rank;
    else if (key === "player") c = a.player.localeCompare(b.player);
    else if (key === "game") c = gameBySlug(a.gameSlug).name.localeCompare(gameBySlug(b.gameSlug).name) || a.division.localeCompare(b.division);
    else if (key === "points") c = a.points - b.points;
    else if (key === "wins") c = a.wins - b.wins;
    else if (key === "winRate") c = a.winRate - b.winRate;
    if (c === 0) c = a.rank - b.rank;
    return dir === "asc" ? c : -c;
  });
  const sortAttr = (k) => key === k ? (dir === "asc" ? "ascending" : "descending") : "none";
  const arrow = (k) => key === k ? (dir === "asc" ? "↑" : "↓") : "↕";

  return `${lockedGame ? "" : `<div role="group" aria-label="Filter standings by game" class="filter-group" style="margin-bottom:20px;">
      <button type="button" aria-pressed="${filter === "all"}" class="filter-btn${filter === "all" ? " active" : ""}" data-lb-game="all">All Games</button>
      ${COMMUNITY.games.map((g) => `<button type="button" aria-pressed="${filter === g.slug}" class="filter-btn${filter === g.slug ? " active" : ""}" data-lb-game="${g.slug}">${g.name}</button>`).join("")}
    </div>`}
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Standings table</caption>
        <thead><tr>
          <th scope="col" aria-sort="${sortAttr("rank")}"><button type="button" data-sort="rank">Rank <span>${arrow("rank")}</span></button></th>
          <th scope="col" aria-sort="${sortAttr("player")}"><button type="button" data-sort="player">Player <span>${arrow("player")}</span></button></th>
          <th scope="col" aria-sort="${sortAttr("game")}"><button type="button" data-sort="game">${lockedGame ? "Division" : "Game / Division"} <span>${arrow("game")}</span></button></th>
          <th scope="col" class="right" aria-sort="${sortAttr("points")}"><button type="button" data-sort="points">Points <span>${arrow("points")}</span></button></th>
          <th scope="col" class="right" aria-sort="${sortAttr("wins")}"><button type="button" data-sort="wins">Wins / Matches <span>${arrow("wins")}</span></button></th>
          <th scope="col" class="right" aria-sort="${sortAttr("winRate")}"><button type="button" data-sort="winRate">Win % <span>${arrow("winRate")}</span></button></th>
          <th scope="col" class="right">Form</th>
        </tr></thead>
        <tbody>
          ${base.map((r) => `<tr>
            <td class="mono tabular" style="font-weight:600;color:${r.rank <= 3 ? "var(--teal)" : "var(--muted)"};">#${String(r.rank).padStart(2, "0")}</td>
            <td class="mono" style="font-weight:500;">${esc(r.player)}</td>
            <td>${lockedGame ? `<span style="color:var(--muted);">${r.division}</span>` : `<a href="#/games/${r.gameSlug}" style="font-weight:500;">${gameBySlug(r.gameSlug).name}</a> <span class="chip" style="margin-left:6px;padding:1px 6px;font-size:11px;">${r.division}</span>`}</td>
            <td class="right mono tabular" style="font-weight:600;">${r.points}</td>
            <td class="right mono tabular" style="color:var(--muted);"><strong style="color:var(--text);">${r.wins}</strong> / ${r.matches}</td>
            <td class="right mono tabular" style="color:var(--muted);">${r.winRate.toFixed(1)}%</td>
            <td class="right mono tabular"><span class="${r.streak.startsWith("W") ? "tag-soft" : "chip"}">${r.streak}</span></td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function renderGames() {
  return `<div class="container">
    <header style="margin-bottom:32px;">
      <p class="section-eyebrow">Game Hubs</p>
      <h1 class="page-title">Main Games</h1>
      <p class="lead">Open a dedicated hub to inspect that game's match nights, lobby rules, upcoming RSVPs, past scores, and current split standings.</p>
    </header>
    <div class="grid-3">
      ${COMMUNITY.games.map((g) => {
        const up = EVENTS.filter((e) => e.gameSlug === g.slug && e.status === "upcoming").length;
        const pl = STANDINGS.filter((r) => r.gameSlug === g.slug).length;
        return `<article class="panel" style="display:flex;flex-direction:column;">
          <a href="#/games/${g.slug}" class="banner" style="height:175px;display:block;">
            ${mediaHtml(g)}
            <div class="banner-scrim"></div>
            <div class="banner-overlay"><span class="tag-dark" style="color:var(--teal);">${g.shortName} · ${g.teamSize}</span></div>
          </a>
          <div class="panel-body" style="flex:1;justify-content:space-between;">
            <div>
              <p class="mono" style="font-size:12px;color:var(--muted);">${g.genre}</p>
              <h2 style="font-size:22px;font-weight:600;margin-top:4px;"><a href="#/games/${g.slug}">${g.name}</a></h2>
              <p style="font-size:14px;color:var(--muted);margin-top:8px;">${g.summary}</p>
            </div>
            <div style="border-top:1px solid var(--border);padding-top:14px;display:flex;flex-direction:column;gap:10px;">
              <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted);"><span>Match night</span><span class="mono tabular" style="color:var(--text);">${g.matchNight}</span></div>
              <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted);"><span>Upcoming / Ranked</span><span class="mono tabular" style="color:var(--text);">${up} events · ${pl} players</span></div>
              <a href="#/games/${g.slug}" class="btn btn-secondary" style="width:100%;margin-top:4px;">Open ${g.shortName} hub →</a>
            </div>
          </div>
        </article>`;
      }).join("")}
    </div>
  </div>`;
}

function renderGameHub(slug) {
  const g = gameBySlug(slug);
  if (!g) return `<div class="container"><h1 class="page-title">Game not found</h1><p class="lead"><a href="#/games" class="link-teal">← Back to games</a></p></div>`;
  const up = EVENTS.filter((e) => e.gameSlug === g.slug && e.status === "upcoming");
  const past = EVENTS.filter((e) => e.gameSlug === g.slug && e.status === "past");
  const activeList = state.gameHubTab === "upcoming" ? up : past;

  return `<div class="container stack" style="gap:44px;">
    <div>
      <a href="#/games" class="mono" style="font-size:12px;color:var(--muted);">← All games</a>
      <section class="game-hero" style="margin-top:16px;">
        ${mediaHtml(g, "game-hero-bg")}
        <div class="game-hero-scrim"></div>
        <div class="game-hero-content">
          <div style="max-width:56ch;">
            <p class="section-eyebrow">${g.genre} · ${g.teamSize} · ${g.serverRegion}</p>
            <h1 class="hero-title">${g.name}</h1>
            <p class="lead">${g.summary}</p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px;align-items:center;">
              <a href="${COMMUNITY.discordInviteUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Join Discord lobby</a>
              <span class="tag-dark mono tabular" style="padding:9px 14px;">${g.matchNight}</span>
            </div>
          </div>
          <div class="game-rules-box">
            <p class="section-eyebrow">Lobby Format</p>
            <p style="font-size:14px;font-weight:500;margin-top:4px;">${g.format}</p>
            <ul style="list-style:none;padding:12px 0 0;margin:12px 0 0;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:8px;font-size:12px;color:var(--muted);">
              ${g.hubRules.map((r) => `<li>• ${r}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>
    </div>

    <section>
      <div class="section-head">
        <h2 class="section-title">${g.name} Schedule</h2>
        <div role="tablist" class="tablist">
          <button type="button" role="tab" aria-selected="${state.gameHubTab === "upcoming"}" class="tab-btn${state.gameHubTab === "upcoming" ? " active" : ""}" data-hub-tab="upcoming">Upcoming <span class="mono tabular" style="font-size:12px;">${up.length}</span></button>
          <button type="button" role="tab" aria-selected="${state.gameHubTab === "past"}" class="tab-btn${state.gameHubTab === "past" ? " active" : ""}" data-hub-tab="past">Past <span class="mono tabular" style="font-size:12px;">${past.length}</span></button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px;">${activeList.map((ev) => eventCardHtml(ev, true)).join("")}</div>
    </section>

    <section>
      <div class="section-head">
        <div><p class="section-eyebrow">${COMMUNITY.seasonLabel}</p><h2 class="section-title">${g.name} Standings</h2></div>
        <a href="#/leaderboard" class="link-teal">Full leaderboard →</a>
      </div>
      ${leaderboardHtml(g.slug)}
    </section>
  </div>`;
}

function renderLeaderboard() {
  return `<div class="container">
    <header style="margin-bottom:28px;">
      <p class="section-eyebrow">Standings · ${COMMUNITY.seasonLabel}</p>
      <h1 class="page-title">Leaderboard</h1>
      <p class="lead">Verified split rankings across all weekly match nights. Select any column header to sort ascending or descending.</p>
    </header>
    ${leaderboardHtml(null)}
  </div>`;
}

function renderNews() {
  return `<div class="container">
    <header style="margin-bottom:32px;">
      <p class="section-eyebrow">Announcements</p>
      <h1 class="page-title">News &amp; Updates</h1>
      <p class="lead">Official schedule changes, rule revisions, standings updates, and event recaps posted by community moderators.</p>
    </header>
    <div class="panel">
      ${NEWS.map((p, idx) => `<article style="padding:28px;${idx > 0 ? "border-top:1px solid var(--border);" : ""}">
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:12px;color:var(--muted);">
          <span class="tag-soft">${p.category}</span>
          <span class="mono tabular">${fmtShortDate(p.publishedAtIso)}</span>
          <span>· <strong style="color:var(--text);">${p.author}</strong> · ${p.role}</span>
        </div>
        <h2 style="font-size:24px;font-weight:600;margin-top:12px;max-width:44ch;">${esc(p.title)}</h2>
        <div style="margin-top:14px;max-width:68ch;display:flex;flex-direction:column;gap:12px;font-size:15px;color:var(--muted);line-height:1.65;">
          ${p.body.map((para) => `<p>${esc(para)}</p>`).join("")}
        </div>
      </article>`).join("")}
    </div>
  </div>`;
}

function renderAbout() {
  return `<div class="container stack" style="gap:48px;">
    <section class="about-grid">
      <div>
        <p class="section-eyebrow">About</p>
        <h1 class="page-title">About ${COMMUNITY.name}</h1>
        <p class="lead">${COMMUNITY.description}</p>
        <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px;">
          <a href="${COMMUNITY.discordInviteUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-lg btn-primary">Join the Discord</a>
          <a href="#/events" class="btn btn-lg btn-secondary">Browse Events</a>
        </div>
      </div>
      <aside class="slate-panel">
        <h2 style="font-size:18px;font-weight:600;">Quick Facts</h2>
        <dl style="margin:16px 0 0;font-size:14px;">
          <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);"><dt style="color:var(--muted);">Active Split</dt><dd class="mono" style="margin:0;">${COMMUNITY.seasonLabel}</dd></div>
          <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);"><dt style="color:var(--muted);">Schedule Timezone</dt><dd class="mono" style="margin:0;">${COMMUNITY.timezoneLabel}</dd></div>
          <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border);"><dt style="color:var(--muted);">Weekly Cadence</dt><dd class="mono tabular" style="margin:0;">3 nights / week</dd></div>
          <div style="display:flex;justify-content:space-between;padding-top:10px;"><dt style="color:var(--muted);">Main Titles</dt><dd style="margin:0;font-weight:500;">VAL · RL · CS2</dd></div>
        </dl>
      </aside>
    </section>

    <section>
      <p class="section-eyebrow">Match Flow</p>
      <h2 class="section-title" style="margin-bottom:20px;">How Match Nights Work</h2>
      <ol class="grid-4" style="list-style:none;padding:0;margin:0;">
        ${COMMUNITY.matchNightSteps.map((s) => `<li class="panel" style="padding:20px;">
          <span class="mono tabular" style="font-size:14px;font-weight:600;color:var(--teal);">${s.step}</span>
          <h3 style="font-size:18px;font-weight:600;margin-top:10px;">${s.title}</h3>
          <p style="font-size:14px;color:var(--muted);margin-top:8px;">${s.detail}</p>
        </li>`).join("")}
      </ol>
    </section>

    <section>
      <p class="section-eyebrow">Code of Conduct</p>
      <h2 class="section-title" style="margin-bottom:20px;">Community Rules</h2>
      <ol class="panel" style="list-style:none;padding:0;margin:0;">
        ${COMMUNITY.rules.map((r, i) => `<li style="display:flex;gap:20px;padding:20px 24px;${i > 0 ? "border-top:1px solid var(--border);" : ""}">
          <span class="mono tabular" style="font-size:14px;font-weight:600;color:var(--teal);width:28px;flex-shrink:0;">${r.number}</span>
          <div><h3 style="font-size:17px;font-weight:600;">${r.title}</h3><p style="font-size:14px;color:var(--muted);margin-top:4px;max-width:68ch;">${r.detail}</p></div>
        </li>`).join("")}
      </ol>
    </section>
  </div>`;
}

function updateCountdownEl() {
  const el = document.getElementById("hero-countdown");
  if (!el) return;
  const c = computeCountdown(el.dataset.start, Number(el.dataset.duration));
  if (c.state === "live") {
    el.innerHTML = `<span class="tag-soft">Live now — match in progress</span>`;
  } else if (c.state === "completed") {
    el.innerHTML = `<span class="chip">Event started</span>`;
  } else {
    el.innerHTML = `<div class="countdown-grid" role="timer" aria-label="Time until next event">
      <div class="cd-cell"><div class="cd-val">${c.days}</div><div class="cd-lbl">Days</div></div>
      <div class="cd-cell"><div class="cd-val">${c.hours}</div><div class="cd-lbl">Hours</div></div>
      <div class="cd-cell"><div class="cd-val">${c.minutes}</div><div class="cd-lbl">Mins</div></div>
      <div class="cd-cell"><div class="cd-val">${c.seconds}</div><div class="cd-lbl">Secs</div></div>
    </div>`;
  }
}

function render() {
  const route = currentRoute();
  renderChrome(route);
  const app = document.getElementById("app");
  if (route === "/") app.innerHTML = renderHome();
  else if (route === "/events") app.innerHTML = renderEvents();
  else if (route === "/games") app.innerHTML = renderGames();
  else if (route.startsWith("/games/")) app.innerHTML = renderGameHub(route.slice(7));
  else if (route === "/leaderboard") app.innerHTML = renderLeaderboard();
  else if (route === "/news") app.innerHTML = renderNews();
  else if (route === "/about") app.innerHTML = renderAbout();
  else app.innerHTML = renderHome();
  updateCountdownEl();
  document.getElementById("mobile-nav").classList.remove("open");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
}

document.addEventListener("click", (e) => {
  const toggle = e.target.closest("[data-rsvp-toggle]");
  if (toggle) {
    const id = toggle.dataset.rsvpToggle;
    const ev = EVENTS.find((x) => x.id === id);
    const m = mergedAttendees(ev);
    if (m.attending) { saveRsvp(id, m.handle, false); }
    else if (state.handle) { saveRsvp(id, state.handle, true); }
    else { state.rsvpPromptEventId = id; }
    render(); return;
  }
  const drop = e.target.closest("[data-rsvp-drop]");
  if (drop) {
    const id = drop.dataset.rsvpDrop;
    const m = mergedAttendees(EVENTS.find((x) => x.id === id));
    saveRsvp(id, m.handle || state.handle, false);
    render(); return;
  }
  if (e.target.closest("[data-rsvp-cancel-input]")) {
    state.rsvpPromptEventId = null; render(); return;
  }
  const rToggle = e.target.closest("[data-roster-toggle]");
  if (rToggle) {
    const id = rToggle.dataset.rosterToggle;
    state.openRosters[id] = !state.openRosters[id];
    render(); return;
  }
  const evTab = e.target.closest("[data-ev-tab]");
  if (evTab) { state.eventsTab = evTab.dataset.evTab; render(); return; }
  const evGame = e.target.closest("[data-ev-game]");
  if (evGame) { state.eventsGame = evGame.dataset.evGame; render(); return; }
  const hubTab = e.target.closest("[data-hub-tab]");
  if (hubTab) { state.gameHubTab = hubTab.dataset.hubTab; render(); return; }
  const lbGame = e.target.closest("[data-lb-game]");
  if (lbGame) { state.lbGame = lbGame.dataset.lbGame; render(); return; }
  const sortBtn = e.target.closest("[data-sort]");
  if (sortBtn) {
    const k = sortBtn.dataset.sort;
    if (state.lbSortKey === k) state.lbSortDir = state.lbSortDir === "asc" ? "desc" : "asc";
    else { state.lbSortKey = k; state.lbSortDir = (k === "player" || k === "game" || k === "rank") ? "asc" : "desc"; }
    render(); return;
  }
});

document.addEventListener("submit", (e) => {
  const form = e.target.closest("[data-rsvp-form]");
  if (!form) return;
  e.preventDefault();
  const id = form.dataset.rsvpForm;
  const input = form.querySelector("input");
  if (input.value.trim().length < 2) return;
  saveRsvp(id, input.value, true);
  state.rsvpPromptEventId = null;
  render();
});

document.getElementById("menu-toggle").addEventListener("click", () => {
  const nav = document.getElementById("mobile-nav");
  const open = nav.classList.toggle("open");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", String(open));
});

window.addEventListener("hashchange", () => { window.scrollTo({ top: 0, behavior: "instant" }); render(); });
render();
setInterval(updateCountdownEl, 1000);
