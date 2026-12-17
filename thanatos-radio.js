// THANATOS RADIO — Concentrated Conversations · The official TEU broadcast
// Persistent player for the hub: daily programming announcements, spoken
// Concentrated Conversations episodes (per-character pitch/rate from voices.js),
// and Shattered Cycle music. Illustrative player concept, not a live broadcast.
// Keeps playing while visitors switch hub tabs (same page). It pauses if a
// visitor opens a separate reader page, because that leaves this page.
// No autoplay — nothing plays until the visitor presses play.
(function () {
  "use strict";
  if (window.__thanatosRadio) return;
  window.__thanatosRadio = true;

  var MUSIC = [
    ["The Raisin Royals — Wrinkle in Time (I've Been Dehydrated All My Life)", "music/raisin-royals/01-wrinkle-in-time.mp3", "Music — The Raisin Royals"],
    ["The Raisin Royals — Vive Les Raisins Secs", "music/raisin-royals/02-vive-les-raisins-secs.mp3", "Music — The Raisin Royals"],
    ["The Raisin Royals — Grape-Zilla (Battle of the Bands)", "music/raisin-royals/03-grape-zilla.mp3", "Music — The Raisin Royals"],
    ["The Raisin Royals — Metal Emergency (Sahara Dry-Out)", "music/raisin-royals/04-metal-emergency.mp3", "Music — The Raisin Royals"],
    ["The Raisin Royals — Bagpipe-Off", "music/raisin-royals/05-bagpipe-off.mp3", "Music — The Raisin Royals"],
    ["The Raisin Royals — Frozen Wrinkles Live (Penguin Edition)", "music/raisin-royals/06-frozen-wrinkles-live.mp3", "Music — The Raisin Royals"],
    ["The Raisin Royals — Moist Is a Banned Word", "music/raisin-royals/07-moist-is-a-banned-word.mp3", "Music — The Raisin Royals"],
    ["The Raisin Royals — Raisin' Hell (Featuring the Grapes of Wrath)", "music/raisin-royals/08-raisin-hell-featuring-the-grapes-of-wrath.mp3", "Music — The Raisin Royals"],
    ["The Raisin Royals — I'm Becoming Artisanal", "music/raisin-royals/09-im-becoming-artisanal.mp3", "Music — The Raisin Royals"],
    ["The Peeling Dead — Rot From The Inside (Take 2)", "radio/peeling-dead-rot-from-the-inside-take2.mp3", "Music — The Peeling Dead"],
    ["Shattered Cycle — Tectonic Heartbeat", "radio/shattered-cycle-tectonic-heartbeat.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Hold Me As We Burn", "radio/shattered-cycle-hold-me-as-we-burn.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Beautiful Broken Frame", "radio/shattered-cycle-beautiful-broken-frame.mp3", "Music — Shattered Cycle"],
    ["The Peeling Dead — Rot From The Inside (Take 1: Mango's Teeth)", "radio/peeling-dead-rot-from-the-inside-take1.mp3", "Music — The Peeling Dead"],
    ["Shattered Cycle — 01 Dead Weight in the Static", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/01-dead-weight-in-the-static.mp3"],
    ["Shattered Cycle — 02 The Concrete Kingdom", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/02-the-concrete-kingdom.mp3"],
    ["Shattered Cycle — 03 Cold Sweat & Wires", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/03-cold-sweat-and-wires.mp3"],
    ["Shattered Cycle — 04 Pulling Oxygen from Fire", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/04-pulling-oxygen-from-fire.mp3"],
    ["Shattered Cycle — 05 Stillness After Rain", "radio/stillness-after-rain-backup.mp3"],
    ["The Peeling Dead — Fight a Cantaloupe", "radio/peeling-dead-fight-a-cantaloupe.mp3", "Music — The Peeling Dead"],
    ["Shattered Cycle — 06 Mirror Without a Mask", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/06-mirror-without-a-mask.mp3"],
    ["Shattered Cycle — 07 Stitching Nerve", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/07-stitching-nerve.mp3"],
    ["Shattered Cycle — 08 Old Roads, New Brakes", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/08-old-roads-new-brakes.mp3"],
    ["The Peeling Dead — Forty Pounds of Produce", "radio/peeling-dead-forty-pounds-of-produce.mp3", "Music — The Peeling Dead"],
    ["Shattered Cycle — 09 No Debt Left to Pay", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/09-no-debt-left-to-pay.mp3"],
    ["Shattered Cycle — 10 The Long Morning", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/10-the-long-morning.mp3"],
    ["Shattered Cycle — 11 Iron in the Chest", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/11-iron-in-the-chest.mp3"],
    ["Shattered Cycle — 12 King of the Ruined Ground", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/12-king-of-the-ruined-ground.mp3"],
    ["The Peeling Dead — Watch a Banana Cry", "radio/peeling-dead-watch-a-banana-cry.mp3", "Music — The Peeling Dead"],
    ["The Peeling Dead — Murder Weapon Fruit", "radio/peeling-dead-murder-weapon-fruit.mp3", "Music — The Peeling Dead"],
    ["The Peeling Dead — Rotten With Pride", "radio/peeling-dead-rotten-with-pride.mp3", "Music — The Peeling Dead"],
    ["The Peeling Dead — You're a Lecture in a Cape", "radio/peeling-dead-lecture-in-a-cape.mp3", "Music — The Peeling Dead"],
    ["The Peeling Dead — Lawn Clippings & Regret", "radio/peeling-dead-lawn-clippings-regret.mp3", "Music — The Peeling Dead"],
    ["The Peeling Dead — Toothpick Riot", "radio/peeling-dead-toothpick-riot.mp3", "Music — The Peeling Dead"],
    ["The Peeling Dead — 40 Grapes, One Brain Cell", "radio/peeling-dead-40-grapes-one-brain-cell.mp3", "Music — The Peeling Dead"],
    ["The Peeling Dead — We Rot, We Rock, We Never Stop", "radio/peeling-dead-we-rot-we-rock.mp3", "Music — The Peeling Dead"],
    ["The Peeling Dead — The Bruised Peel (Acoustic)", "radio/peeling-dead-bruised-peel-acoustic.mp3", "Music — The Peeling Dead"],
    ["Shattered Cycle — Bonus 01: 3:14 AM (Unmixed Demo)", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/bonus-01-3-14-am-unmixed-demo.mp3"],
    ["Shattered Cycle — Bonus 03: Ash & Sovereign (Heavy Industrial Rework)", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/bonus-03-ash-and-sovereign-heavy-industrial-rework.mp3"],
    ["Shattered Cycle — Compass of Stone", "https://github.com/thanatos3182-lab/shattered-cycle/releases/download/v0.5/compass_of_stone.mp3"],
    ["Shattered Cycle — 13 Cold Concrete Vow (Christmas in Recovery)", "radio/cold-concrete-vow.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Alloy and Bone", "radio/alloy-and-bone.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Architect of Ash", "radio/architect-of-ash.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Born in the Dark Night", "radio/born-in-the-dark-night.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Breaking Locks", "radio/breaking-locks.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Breath Is My Own", "radio/breath-is-my-own.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Echoes in the Alloy", "radio/echoes-in-the-alloy.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Flesh and Iron", "radio/flesh-and-iron.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Forging the Iron Face", "radio/forging-the-iron-face.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Hydraulic Resolve", "radio/hydraulic-resolve.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — I Claim This Skin", "radio/i-claim-this-skin.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Kingdom on a Stone", "radio/kingdom-on-a-stone.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Liquefy", "radio/liquefy.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Not a Monster", "radio/not-a-monster.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Nothing Left to Break", "radio/nothing-left-to-break.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — One Single Breath", "radio/one-single-breath.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Paper Skin, Iron Bones", "radio/paper-skin-iron-bones.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Rewritten in Blood", "radio/rewritten-in-blood.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Rising From the Ruins", "radio/rising-from-the-ruins.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Rust & Marrow", "radio/rust-and-marrow.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Scars Upon a Map", "radio/scars-upon-a-map.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — The Antlers Are Grown", "radio/the-antlers-are-grown.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — The Anvil's Edge", "radio/the-anvils-edge.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — The Cocoon Is a Coffin", "radio/the-cocoon-is-a-coffin.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — The Construct", "radio/the-construct.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — The Stag Upon the Throne", "radio/the-stag-upon-the-throne.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Unbound / Becoming", "radio/unbound-becoming.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — War Inside the Bone", "radio/war-inside-the-bone.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Weight of Three", "radio/weight-of-three.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Where the Light Begins", "radio/where-the-light-begins.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — I Can't Unmake the Winter", "radio/i-cant-unmake-the-winter.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Learning to Live Below", "radio/learning-to-live-below.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — The Floor Don't Judge", "radio/the-floor-dont-judge.mp3", "Music — Shattered Cycle"],
    ["Shattered Cycle — Where I Fell (Alternate Take)", "radio/where-i-fell.mp3", "Music — Shattered Cycle"]
  ];

  var EPISODES = [
    ["Concentrated Conversations — Episode 68: Right This Way (Everybody, Again)", "read-concentrated-conversations-episode-68.html"],
    ["Concentrated Conversations — Season 4, Part 3 (Episode 67)", "read-concentrated-conversations-season-4-part-3.html", "radio/episode-67.mp3"],
    ["Concentrated Conversations — Season 4, Part 2: Everybody Makes Friends", "read-concentrated-conversations-season-4-part-2.html", "radio/season-4-part-2.mp3"],
    ["Concentrated Conversations — Season 4: The Whole Universe in One Studio", "read-concentrated-conversations-season-4.html", "radio/season-4.mp3"],
    ["Concentrated Conversations — Season 3", "read-concentrated-conversations-season-3.html", "radio/season-3.mp3"],
    ["Concentrated Conversations — Season 2", "read-concentrated-conversations-season-2.html", "radio/season-2.mp3"],
    ["Concentrated Conversations — Live", "read-concentrated-conversations-live.html", "radio/live.mp3"],
    ["Concentrated Conversations — Season 1", "read-concentrated-conversations.html", "radio/season-1.mp3"]
  ];

  var STORIES = [
    ["Story Reading — Terrence the Toilet (All 3 Parts)", "read-terrence-the-toilet.html"],
    ["Story Reading — The Cathedral of Static (Complete Book)", "read-cathedral-of-static.html"],
    ["Story Reading — The Raisin Royals, Part 1", "read-raisin-royals-1.html"],
    ["Story Reading — The Raisin Royals, Part 2", "read-raisin-royals-2.html"],
    ["Story Reading — The Raisin Royals, Part 3", "read-raisin-royals-3.html"],
    ["Story Reading — The Peeling Dead, Part 1", "read-peeling-dead.html"],
    ["Story Reading — The Peeling Dead, Part 2", "read-peeling-dead-2.html"],
    ["Story Reading — The Peeling Dead, Part 3", "read-peeling-dead-3.html"],
    ["Story Reading — Grape-Zilla Hosts", "read-grape-zilla-hosts.html"],
    ["Story Reading — Keep Me (Vesper)", "read-keep-me-vesper.html"],
    ["Story Reading — Photos You Didn't Take", "read-photos-you-didnt-take.html"],
    ["Story Reading — The Shadow That Gets There First", "read-shadow-that-gets-there-first.html"],
    ["Story Reading — Voicemail From Tomorrow", "read-voicemail-from-tomorrow.html"],
    ["Story Reading — The Man in the Mirror", "read-the-man-in-the-mirror.html"],
    ["Story Reading — Echo Protocol", "read-echo-protocol.html"],
    ["Story Reading — The Machine", "read-the-machine.html"],
    ["Story Reading — The Last Place Left", "read-the-last-place-left.html"],
    ["Story Reading — The Seed", "read-the-seed.html"],
    ["Story Reading — The Toaster Still Looked Guilty", "read-the-toaster-still-looked-guilty.html"],
    ["Story Reading — The Things We Cannot See", "read-the-things-we-cannot-see.html"],
    ["Story Reading — The Dark Demeterd Hammer", "read-the-dark-demeterd-hammer.html"]
  ];

  function announcementText() {
    var today = new Date().toLocaleDateString(undefined, {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
    return [
      "You're listening to Thanatos Radio. Concentrated Conversations, the official broadcast of the Thanatos Entertainment Universe.",
      "Daily programming for " + today + ": announcements, interviews, new releases, production updates, and special episodes.",
      "New releases on the hub now: Concentrated Conversations Episode 68, Right This Way, Everybody, Again, with the whole studio and new Season Two friends.",
      "Also new: Terrence the Toilet, all three parts, and The Cathedral of Static, the complete book.",
      "Story readings are available if you want them: tick the story readings box in the player and Terrence, the Cathedral, the horror books and the short stories join the lineup.",
      "In music: Shattered Cycle, the twelve track debut album, plus extras, is in the playlist below.",
      "Use the program selector to pick an episode or a track. The player keeps playing while you browse the hub tabs. Background listening, no losing the conversation.",
      "Build. Learn. Create. Recover."
    ].join(" ");
  }

  // Radio station + podcast: Radio mode interleaves episodes, station IDs
  // and music like a broadcast day. Podcast mode is episodes back to back.
  // Story readings are OPTIONAL: off by default, listener opts in.
  var BUMPERS = [
    "You're listening to Thanatos Radio. Concentrated Conversations, the official broadcast of the Thanatos Entertainment Universe.",
    "Thanatos Radio. Build. Learn. Create. Recover.",
    "This is Thanatos Radio, where the sock is load-bearing and nobody goes alone.",
    "Thanatos Radio. Sessions are five minutes. No crying after flush.",
    "You're on Thanatos Radio. Keep to the path, and keep it weird."
  ];
  var mode = "radio";       // "radio" | "podcast"
  var includeStories = false;
  var SHOWS = [
    ["Interview 02 — The Peeling Dead [real voices + live performance]", "radio/interview-02-peeling-dead.mp3", "Interviews"],
    ["BRUSH TALK 01 — The Two-Minute Rule", "radio/brush-talk-01.mp3", "Brush Talk"],
    ["Interview 03 — Gary the Crab [real voices]", "radio/interview-03-gary.mp3", "Interviews"],
    ["BRUSH TALK 02 — Listener Letters", "radio/brush-talk-02.mp3", "Brush Talk"],
    ["Interview 04 — Chuck & Pax [real voices]", "radio/interview-04-chuck-pax.mp3", "Interviews"],
    ["BRUSH TALK 03 — Hygiene Is Recovery", "radio/brush-talk-03.mp3", "Brush Talk"],
    ["Interview 05 — Milo & Juniper [real voices]", "radio/interview-05-milo-juniper.mp3", "Interviews"],
    ["Originals 01 — The Green Room", "radio/originals-01-the-green-room.mp3", "Originals"],
    ["Interview 06 — Dottie & Her Dad [real voices]", "radio/interview-06-dottie.mp3", "Interviews"],
    ["Originals 02 — Update Ideas", "radio/originals-02-update-ideas.mp3", "Originals"],
    ["Interview 07 — Admiral Gary Speaks [real voices]", "radio/interview-07-gary-admiral.mp3", "Interviews"],
    ["Originals 03 — Coming Soon", "radio/originals-03-coming-soon.mp3", "Originals"],
    ["Interview 08 — Cinder the Dragon [real voices]", "radio/interview-08-cinder.mp3", "Interviews"],
    ["Originals 04 — Night Shift Studio", "radio/originals-04-night-shift-studio.mp3", "Originals"]
  ];
  var SEGMENTS = [
    ["Nature Documentary — Fred In His Habitat", "radio/segment-nature-documentary-fred.mp3"],
    ["Produce Aisle Weather", "radio/segment-produce-weather.mp3"],
    ["The Maximus Minute", "radio/segment-maximus-minute.mp3"],
    ["Chuck's Training Tip", "radio/segment-chuck-training.mp3"],
    ["Gizmo's Invention Report", "radio/segment-gizmo-invention.mp3"],
    ["Boffo's Ghost Forecast", "radio/segment-boffo-forecast.mp3"],
    ["Dedication Line — A Free Banana for Kale", "radio/segment-dedication.mp3"],
    ["Mr. Crumb's Haunted Real Estate", "radio/segment-crumb-realestate.mp3"],
    ["Chadwick Advertisement", "radio/segment-chadwick-ad.mp3"],
    ["Plungie PSA", "radio/segment-plungie-psa.mp3"],
    ["Hank the Hairdryer Alarm", "radio/segment-hank-alarm.mp3"],
    ["Recovery Minute", "radio/segment-recovery-minute.mp3"],
    ["Coloring Studio Calm", "radio/segment-coloring-calm.mp3"],
    ["Cathedral Candle Minute", "radio/segment-cathedral-candle.mp3"],
    ["Produce Aisle Traffic", "radio/segment-produce-traffic-02.mp3"],
    ["The Maximus Minute 02", "radio/segment-maximus-minute-02.mp3"],
    ["Nature Documentary — Maximus", "radio/segment-nature-doc-maximus.mp3"],
    ["Nature Documentary — Gizmo", "radio/segment-nature-doc-gizmo.mp3"],
    ["Station Promo", "radio/segment-station-promo.mp3"],
    ["Dottie's Corner", "radio/segment-dotties-corner.mp3"],
    ["Wrench's Workshop", "radio/segment-wrench-workshop.mp3"],
    ["To Anyone — with Cinder", "radio/segment-cinder-letters.mp3"],
    ["Sheriff Biscuit & Mabel Morning Report", "radio/segment-sheriff-mabel.mp3"],
    ["Norman's Cape Report", "radio/segment-norman-cape.mp3"],
    ["Sir Reginald Slow News", "radio/segment-reginald-news.mp3"],
    ["Pixel's Maintenance Minute", "radio/segment-pixel-maintenance.mp3"],
    ["Madame Soufflé's Kitchen", "radio/segment-madame-kitchen.mp3"],
    ["Professor Hush Reads Aloud", "radio/segment-hush-reading.mp3"],
    ["Snackatron Diner", "radio/segment-snackatron-diner.mp3"],
    ["Vice Admiral Pinch Navy Report", "radio/segment-pinch-navy.mp3"],
    ["Dottie Doorway Announcement", "radio/segment-dottie-doorway.mp3"]
  ];
  function buildPrograms() {
    var daily = { kind: "music", title: "Daily Programming — Announcements & New Releases", label: "Studio programming", url: "radio/daily-programming.mp3" };
    var universe1 = { kind: "music", title: "Thanatos Universe — Episode 1: The Night the Station Went Live [real voices]", label: "Universe Story", url: "radio/universe-episode-01.mp3" };
    var universe2 = { kind: "music", title: "Thanatos Universe — Episode 2: The Idea That Walked In [real voices]", label: "Universe Story", url: "radio/universe-episode-02.mp3" };
    var universe3 = { kind: "music", title: "Thanatos Universe — Episode 3: Thirty Minutes to Air [real voices]", label: "Universe Story", url: "radio/universe-episode-03.mp3" };
    var ep68 = { kind: "music", title: "Concentrated Conversations — Episode 68: Right This Way (Everybody, Again) [real voices]", label: "Studio programming", url: "radio/episode-68.mp3" };
    var interview1 = { kind: "music", title: "Interview 01 — Terrence's Bathroom Crew [real voices]", label: "Interviews", url: "radio/interview-01-terrence.mp3" };
    var ids = [1, 2, 3].map(function (n) {
      return { kind: "music", title: "Station ID — Thanatos Radio", label: "Station ID", url: "radio/station-id-0" + n + ".mp3" };
    });
    var shows = SHOWS.map(function (m) { return { kind: "music", title: m[0], label: m[2], url: m[1] }; });
    var segs = SEGMENTS.map(function (m) { return { kind: "music", title: m[0], label: "Segments", url: m[1] }; });
    var eps = EPISODES.filter(function (e) { return e[1].indexOf("episode-68") === -1; })
      .map(function (e) { return e[2] ? { kind: "music", title: e[0] + " [real voices]", label: "Studio programming", url: e[2] } : { kind: "episode", title: e[0], label: "Studio programming", file: e[1] }; });
    var mus = MUSIC.map(function (m) { return { kind: "music", title: m[0], label: m[2] || "Music — Shattered Cycle", url: m[1] }; });
    var list;
    if (mode === "podcast") {
      list = [daily, universe1, universe2, universe3, ep68, interview1].concat(shows).concat(eps);
    } else {
      // Broadcast day: song -> segment -> show -> song -> segment ...
      list = [daily, ids[0], universe1, universe2, universe3, ep68];
      var pools = [mus, segs, shows, eps];
      var pattern = [0, 1, 2, 0, 1, 3]; // song, segment, show, song, segment, episode
      var idxs = pools.map(function () { return 0; });
      var remaining = mus.length + segs.length + shows.length + eps.length;
      var turn = 0, idn = 1;
      while (remaining > 0) {
        var p = pattern[turn % pattern.length];
        if (idxs[p] < pools[p].length) {
          list.push(pools[p][idxs[p]++]); remaining--;
          if (turn % 6 === 5) list.push(ids[idn++ % ids.length]);
        }
        turn++;
        if (turn > 500) break;
      }
      list.push(interview1);
    }
    if (includeStories) {
      list = list.concat(STORIES.map(function (e) {
        return { kind: "episode", title: e[0], label: "Story readings (optional)", file: e[1] };
      }));
    }
    return list;
  }
  var PROGRAMS = buildPrograms();

  // ---- voice lookup -------------------------------------------------------
  var byAlias = {};
  (window.TEU_VOICES || []).forEach(function (v) {
    (v.aliases || []).forEach(function (a) { byAlias[a.toUpperCase()] = v; });
    byAlias[v.name.toUpperCase()] = v;
  });
  var ANNOUNCER = byAlias["NYX"] || { name: "Nyx", pitch: 1.0, rate: 0.95, status: "proposed" };
  // Bare "VESPER" means Keep Me's Vesper in Season 4, but the green-jacket
  // Vesper in Episode 68 — override per file so the two are never merged.
  var FILE_OVERRIDES = {
    "read-concentrated-conversations-episode-68.html": { "VESPER": "VESPER IN THE GREEN JACKET" }
  };

  var systemVoices = [];
  function refreshVoices() {
    if (!("speechSynthesis" in window)) return;
    var all = window.speechSynthesis.getVoices() || [];
    systemVoices = all.filter(function (v) { return /^en/i.test(v.lang || ""); });
    if (!systemVoices.length) systemVoices = all;
  }
  if ("speechSynthesis" in window) {
    refreshVoices();
    if (window.speechSynthesis.addEventListener) {
      window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    }
  }
  function pickVoice(entry) {
    if (!systemVoices.length) return null;
    if (entry === ANNOUNCER) {
      var pref = systemVoices.filter(function (v) {
        return /female|zira|samantha|aria|jenny|google uk english female/i.test(v.name);
      })[0];
      if (pref) return pref;
    }
    var h = 0, s = entry.name || "";
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return systemVoices[h % systemVoices.length];
  }

  // ---- player UI ----------------------------------------------------------
  var style = document.createElement("style");
  style.textContent =
    "#thanatos-radio{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#050a05;color:#2bff6a;" +
    "border-top:2px solid #1d4d2a;font-family:system-ui,sans-serif;padding:8px 12px 10px;box-shadow:0 -4px 18px rgba(0,0,0,.7)}" +
    "#thanatos-radio .tr-title{font-weight:700;letter-spacing:1px;font-size:14px}" +
    "#thanatos-radio .tr-sub{color:#9dffb8;font-size:12px}" +
    "#thanatos-radio .tr-now{font-size:14px;margin:2px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    "#thanatos-radio .tr-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:4px}" +
    "#thanatos-radio button{background:#0a0f0a;color:#2bff6a;border:1px solid #1d4d2a;border-radius:8px;" +
    "padding:8px 12px;font-size:15px;cursor:pointer}" +
    "#thanatos-radio button:active{background:#123d1e}" +
    "#thanatos-radio select{background:#0a0f0a;color:#2bff6a;border:1px solid #1d4d2a;border-radius:8px;" +
    "padding:8px;font-size:14px;max-width:100%;flex:1 1 220px}" +
    "#thanatos-radio input[type=range]{accent-color:#2bff6a;width:90px}" +
    "#thanatos-radio .tr-note{color:#9dffb8;font-size:11px;margin-top:4px}" +
    "#thanatos-radio.tr-min .tr-body{display:none}";
  document.head.appendChild(style);

  var bar = document.createElement("div");
  bar.id = "thanatos-radio";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Thanatos Radio player");
  bar.innerHTML =
    '<div class="tr-row" style="margin-top:0;justify-content:space-between">' +
      '<span class="tr-title">📻 THANATOS RADIO</span>' +
      '<span class="tr-sub">Concentrated Conversations · The official TEU broadcast</span>' +
      '<button type="button" id="tr-min" aria-label="Expand or minimize player">▴ Expand</button>' +
    "</div>" +
    '<div class="tr-body">' +
      '<div class="tr-now"><span id="tr-now-label">Now playing</span> · <span id="tr-now">Studio programming</span></div>' +
      '<div class="tr-row">' +
        '<button type="button" id="tr-prev" aria-label="Previous program">⏮</button>' +
        '<button type="button" id="tr-play" aria-label="Play or pause">▶ Play</button>' +
        '<button type="button" id="tr-stop" aria-label="Stop">⏹</button>' +
        '<button type="button" id="tr-next" aria-label="Next program">⏭</button>' +
        '<label class="tr-sub">Volume <input type="range" id="tr-vol" min="0" max="100" value="90" aria-label="Volume"></label>' +
        '<button type="button" id="tr-test" aria-label="Sound check">🔊 Sound check</button>' +
      "</div>" +
      '<div class="tr-row">' +
        '<label class="tr-sub">Mode <select id="tr-mode" aria-label="Radio or podcast mode">' +
        '<option value="radio">📻 Radio station</option><option value="podcast">🎙️ Podcast</option></select></label>' +
        '<label class="tr-sub"><input type="checkbox" id="tr-stories"> 📖 Story readings (optional)</label>' +
      "</div>" +
      '<div class="tr-row"><select id="tr-select" aria-label="Choose a program"></select></div>' +
      '<div class="tr-note">Illustrative player concept, not a live broadcast. Background listening: ' +
      "keeps playing while you switch hub tabs. Opening a separate reader page pauses it. " +
      'Voices: <a href="voice-catalog.html" style="color:#2bff6a">TEU Voice Catalog</a>.</div>' +
    "</div>";
  bar.classList.add("tr-min"); // starts small; visitor expands it
  document.body.appendChild(bar);
  document.body.style.paddingBottom = "64px";

  var el = {
    now: bar.querySelector("#tr-now"),
    nowLabel: bar.querySelector("#tr-now-label"),
    play: bar.querySelector("#tr-play"),
    select: bar.querySelector("#tr-select"),
    vol: bar.querySelector("#tr-vol"),
    modeSel: bar.querySelector("#tr-mode"),
    storiesChk: bar.querySelector("#tr-stories")
  };
  function refillSelect() {
    el.select.innerHTML = "";
    PROGRAMS.forEach(function (p, i) {
      var o = document.createElement("option");
      o.value = String(i);
      o.textContent = (p.kind === "music" ? "🎵 " : "🎙️ ") + p.title;
      el.select.appendChild(o);
    });
  }
  refillSelect();
  bar.querySelector("#tr-min").addEventListener("click", function () {
    bar.classList.toggle("tr-min");
    document.body.style.paddingBottom = bar.classList.contains("tr-min") ? "64px" : "190px";
    this.textContent = bar.classList.contains("tr-min") ? "▴ Expand" : "▾ Minimize";
  });

  // ---- playback state -----------------------------------------------------
  var idx = 0;
  var playing = false;       // user intent: currently playing (not paused)
  var started = false;       // current program has been started at least once
  var generation = 0;        // invalidates stale speech queues on stop/switch
  var queue = [];
  var audio = new Audio();
  audio.preload = "none";
  var audioCtx = null;
  var keepalive = null;

  function volume() { return Number(el.vol.value) / 100; }
  el.vol.addEventListener("input", function () { audio.volume = volume(); });
  audio.volume = volume();

  function setNow() {
    var p = PROGRAMS[idx];
    el.now.textContent = p.title;
    el.nowLabel.textContent = "Now playing · " + p.label;
    el.select.value = String(idx);
    el.play.textContent = playing ? "⏸ Pause" : "▶ Play";
    try {
      if ("mediaSession" in navigator && window.MediaMetadata) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: p.title, artist: "Thanatos Radio — Concentrated Conversations",
          album: "Thanatos Entertainment Universe"
        });
        navigator.mediaSession.playbackState = playing ? "playing" : "paused";
      }
    } catch (e) { /* Media Session is a nice-to-have */ }
  }

  function stopKeepalive() { if (keepalive) { clearInterval(keepalive); keepalive = null; } }
  function startKeepalive() {
    stopKeepalive();
    // Chrome long-utterance bug: speech can stall; sentence chunking is the
    // main fix, this periodic resume is the belt to its suspenders.
    keepalive = setInterval(function () {
      if (playing && "speechSynthesis" in window && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }, 10000);
  }

  function haltAll() {
    generation++;
    queue = [];
    stopKeepalive();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    audio.pause();
  }

  function playSound(kind, done) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { setTimeout(done, 400); return; }
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var t = audioCtx.currentTime;
      var gain = audioCtx.createGain(); gain.gain.value = 0.0001;
      gain.connect(audioCtx.destination);
      var dur = 1.1;
      if (kind === "static") {
        dur = 0.9;
        var len = audioCtx.sampleRate * dur;
        var buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        var d = buf.getChannelData(0);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.6;
        var src = audioCtx.createBufferSource(); src.buffer = buf;
        var f = audioCtx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2400;
        src.connect(f); f.connect(gain);
        gain.gain.setValueAtTime(0.1 * volume(), t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        src.start(t); src.stop(t + dur + 0.05);
      } else if (kind === "breath") {
        dur = 1.5;
        var blen = audioCtx.sampleRate * dur;
        var bbuf = audioCtx.createBuffer(1, blen, audioCtx.sampleRate);
        var bd = bbuf.getChannelData(0);
        for (var j = 0; j < blen; j++) bd[j] = Math.random() * 2 - 1;
        var bsrc = audioCtx.createBufferSource(); bsrc.buffer = bbuf;
        var bf = audioCtx.createBiquadFilter(); bf.type = "lowpass"; bf.frequency.value = 420;
        bsrc.connect(bf); bf.connect(gain);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.exponentialRampToValueAtTime(0.2 * volume(), t + 0.55);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        bsrc.start(t); bsrc.stop(t + dur + 0.05);
      } else if (kind === "drip") { // Shirley: judging drips
        [0, 0.45, 0.95].forEach(function (off, i) {
          var o = audioCtx.createOscillator(), g = audioCtx.createGain();
          o.type = "sine"; o.frequency.setValueAtTime(1400 - i * 250, audioCtx.currentTime + off);
          o.frequency.exponentialRampToValueAtTime(500, audioCtx.currentTime + off + 0.12);
          g.gain.setValueAtTime(0.0001, audioCtx.currentTime + off);
          g.gain.exponentialRampToValueAtTime(0.18, audioCtx.currentTime + off + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + off + 0.16);
          o.connect(g); g.connect(audioCtx.destination);
          o.start(audioCtx.currentTime + off); o.stop(audioCtx.currentTime + off + 0.2);
        });
      } else if (kind === "squish") { // Barry: one long squiiiish
        var o2 = audioCtx.createOscillator(), g2 = audioCtx.createGain(), f2 = audioCtx.createBiquadFilter();
        o2.type = "sawtooth";
        o2.frequency.setValueAtTime(220, audioCtx.currentTime);
        o2.frequency.exponentialRampToValueAtTime(70, audioCtx.currentTime + 0.9);
        f2.type = "lowpass"; f2.frequency.value = 420;
        g2.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        g2.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.25);
        g2.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.0);
        o2.connect(f2); f2.connect(g2); g2.connect(audioCtx.destination);
        o2.start(); o2.stop(audioCtx.currentTime + 1.05);
      } else if (kind === "bing") { // The Toaster: BING only, Gizmo translates
        var ob = audioCtx.createOscillator(), gb = audioCtx.createGain();
        ob.type = "sine"; ob.frequency.value = 1568;
        gb.gain.setValueAtTime(0.0001, audioCtx.currentTime);
        gb.gain.exponentialRampToValueAtTime(0.22, audioCtx.currentTime + 0.015);
        gb.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.7);
        ob.connect(gb); gb.connect(audioCtx.destination);
        ob.start(); ob.stop(audioCtx.currentTime + 0.75);
      } else { // gurgle
        var osc = audioCtx.createOscillator(); osc.type = "sine";
        osc.frequency.setValueAtTime(180, t);
        for (var k = 0; k < 5; k++) {
          osc.frequency.exponentialRampToValueAtTime(90 + Math.random() * 60, t + 0.18 * (k + 1));
          osc.frequency.exponentialRampToValueAtTime(220, t + 0.18 * (k + 1) + 0.09);
        }
        osc.connect(gain);
        gain.gain.setValueAtTime(0.13 * volume(), t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.start(t); osc.stop(t + dur + 0.05);
      }
      setTimeout(done, dur * 1000 + 80);
    } catch (e) { setTimeout(done, 400); }
  }

  function chunkSentences(text) {
    var parts = text.replace(/\s+/g, " ").trim().match(/[^.!?…]+[.!?…]+["”']?\s*|[^.!?…]+$/g) || [text];
    var out = [], cur = "";
    parts.forEach(function (p) {
      if ((cur + p).length > 180 && cur) { out.push(cur.trim()); cur = p; }
      else cur += p;
      while (cur.length > 220) { // very long sentence: split on commas/spaces
        var cut = cur.lastIndexOf(", ", 200);
        if (cut < 60) cut = cur.lastIndexOf(" ", 200);
        if (cut < 60) break;
        out.push(cur.slice(0, cut + 1).trim());
        cur = cur.slice(cut + 1);
      }
    });
    if (cur.trim()) out.push(cur.trim());
    return out.filter(Boolean);
  }

  function speakQueue(gen) {
    if (gen !== generation || !playing) return;
    var item = queue.shift();
    if (!item) { advance(true); return; }
    if (item.sound) {
      playSound(item.sound, function () { speakQueue(gen); });
      return;
    }
    var u = new SpeechSynthesisUtterance(item.text);
    u.pitch = item.voice.pitch;
    u.rate = item.voice.rate;
    u.volume = volume();
    u.lang = "en-US";
    var done = false;
    function next() { if (!done) { done = true; speakQueue(gen); } }
    u.onend = next;
    u.onerror = function (e) {
      if (e && e.error && e.error !== "interrupted" && e.error !== "canceled") {
        el.now.textContent = PROGRAMS[idx].title + " (voice error: " + e.error + " — tap Play again)";
      }
      next();
    };
    window.speechSynthesis.speak(u);
  }

  function queueSpeech(segments) { // [{voice, text}] or [{sound}]
    queue = [];
    segments.forEach(function (s) {
      if (s.sound) { queue.push(s); return; }
      chunkSentences(s.text).forEach(function (c) { queue.push({ voice: s.voice, text: c }); });
    });
    startKeepalive();
    var gen = generation;
    if ("speechSynthesis" in window) window.speechSynthesis.resume();
    setTimeout(function () { speakQueue(gen); }, 300);
  }

  function soundKindFor(entry) {
    if (/static/i.test(entry.name)) return "static";
    if (/brute/i.test(entry.name)) return "breath";
    if (/shirley/i.test(entry.name)) return "drip";
    if (/bath mat/i.test(entry.name)) return "squish";
    if (/toaster/i.test(entry.name)) return "bing";
    return "gurgle";
  }

  // Parse a reader page into spoken segments, split by "NAME:" speaker labels.
  function parseEpisode(html, file) {
    var doc = new DOMParser().parseFromString(html, "text/html");
    doc.querySelectorAll("script,style").forEach(function (n) { n.remove(); });
    var text = (doc.body ? doc.body.textContent : "") || "";
    var lines = text.split(/\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    var overrides = FILE_OVERRIDES[file] || {};
    var segments = [];
    var current = ANNOUNCER;
    var buf = "";
    function flush() {
      var clean = buf.replace(/\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim();
      buf = "";
      if (!clean) return;
      if (current.status === "sound-only") segments.push({ sound: soundKindFor(current) });
      else segments.push({ voice: current, text: clean });
    }
    lines.forEach(function (line) {
      if (/^←?\s*back to the hub/i.test(line)) return;
      var m = line.match(/^([A-Z][A-Z0-9 '\-&\.]{1,40}):\s*(.*)$/);
      var label = m ? m[1].trim().toUpperCase() : null;
      var entry = label ? byAlias[overrides[label] || label] : null;
      if (entry) {
        flush();
        current = entry;
        buf = m[2] || "";
      } else if (label) {
        // Episode/segment headings and any uncatalogued label: announcer reads it.
        flush();
        current = ANNOUNCER;
        buf = line;
      } else {
        buf += (buf ? " " : "") + line;
      }
    });
    flush();
    return segments;
  }

  function startProgram() {
    var p = PROGRAMS[idx];
    haltAll();
    started = true;
    playing = true;
    setNow();
    var gen = generation;
    if (p.kind === "music") {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      audio.src = p.url;
      audio.volume = volume();
      audio.play().catch(function (e) {
        el.now.textContent = p.title + " (music couldn't start: " + (e && e.name ? e.name : "blocked") + " — tap Play again)";
      });
    } else if (!("speechSynthesis" in window)) {
      playing = false; setNow();
      el.now.textContent = p.title + " (speech not supported on this device — try the music programs)";
    } else if (p.kind === "speech") {
      audio.pause();
      queueSpeech([{ voice: ANNOUNCER, text: p.text() }]);
    } else { // episode: fetch same-origin reader page and speak it
      audio.pause();
      el.now.textContent = "Loading " + p.title + "…";
      fetch(p.file).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.text();
      }).then(function (html) {
        if (gen !== generation || !playing) return;
        setNow();
        var segments = [{ voice: ANNOUNCER, text: "Thanatos Radio presents. " + p.title + "." }]
          .concat(parseEpisode(html, p.file));
        queueSpeech(segments);
      }).catch(function () {
        if (gen !== generation) return;
        playing = false; started = false; setNow();
        el.now.textContent = p.title + " (couldn't load the episode text — check connection and press play)";
      });
    }
  }

  function advance(auto) {
    idx = (idx + 1) % PROGRAMS.length;
    if (playing || auto) startProgram();
    else { started = false; setNow(); }
  }

  audio.addEventListener("ended", function () { if (playing) advance(true); });

  el.play.addEventListener("click", function () {
    var p = PROGRAMS[idx];
    if (!started) { startProgram(); return; }
    if (playing) {
      playing = false;
      if (p.kind === "music") audio.pause();
      else if ("speechSynthesis" in window) window.speechSynthesis.pause();
    } else {
      playing = true;
      if (p.kind === "music") audio.play().catch(function () {});
      else if ("speechSynthesis" in window) {
        window.speechSynthesis.resume();
        // If the queue stalled while paused (some browsers drop it), restart cleanly.
        if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending && queue.length) {
          speakQueue(generation);
        }
      }
    }
    setNow();
  });
  bar.querySelector("#tr-stop").addEventListener("click", function () {
    haltAll();
    playing = false; started = false;
    audio.removeAttribute("src"); audio.load();
    setNow();
  });
  bar.querySelector("#tr-next").addEventListener("click", function () {
    var was = playing; idx = (idx + 1) % PROGRAMS.length;
    if (was) startProgram(); else { haltAll(); started = false; setNow(); }
  });
  bar.querySelector("#tr-prev").addEventListener("click", function () {
    var was = playing; idx = (idx - 1 + PROGRAMS.length) % PROGRAMS.length;
    if (was) startProgram(); else { haltAll(); started = false; setNow(); }
  });
  function rebuild() {
    haltAll(); playing = false; started = false; idx = 0;
    PROGRAMS = buildPrograms(); refillSelect(); setNow();
  }
  bar.querySelector("#tr-test").addEventListener("click", function () {
    haltAll(); playing = false; started = false; setNow();
    el.now.textContent = "Sound check: BING, then a voice. If you hear neither, check media volume / silent mode.";
    playSound("bing", function () {
      if (!("speechSynthesis" in window)) { el.now.textContent = "Sound check: this device has no speech voice."; return; }
      window.speechSynthesis.resume();
      var u = new SpeechSynthesisUtterance("Thanatos Radio sound check. Build. Learn. Create. Recover.");
      u.lang = "en-US";
      u.volume = volume();
      var vc = (window.speechSynthesis.getVoices() || []).length;
      el.now.textContent = "Sound check: speaking… (" + vc + " device voices found)";
      u.onend = function () { el.now.textContent = "Sound check done — voice works. Press Play."; };
      u.onerror = function (e) { el.now.textContent = "Sound check voice error: " + (e && e.error ? e.error : "unknown"); };
      setTimeout(function () { window.speechSynthesis.speak(u); }, 250);
    });
  });
  el.modeSel.addEventListener("change", function () { mode = el.modeSel.value; rebuild(); });
  el.storiesChk.addEventListener("change", function () { includeStories = el.storiesChk.checked; rebuild(); });
  el.select.addEventListener("change", function () {
    idx = Number(el.select.value);
    if (playing) startProgram();
    else { haltAll(); started = false; setNow(); }
  });

  try {
    if ("mediaSession" in navigator) {
      navigator.mediaSession.setActionHandler("play", function () { if (!playing) el.play.click(); });
      navigator.mediaSession.setActionHandler("pause", function () { if (playing) el.play.click(); });
      navigator.mediaSession.setActionHandler("nexttrack", function () { bar.querySelector("#tr-next").click(); });
      navigator.mediaSession.setActionHandler("previoustrack", function () { bar.querySelector("#tr-prev").click(); });
    }
  } catch (e) { /* optional */ }

  setNow();
})();
