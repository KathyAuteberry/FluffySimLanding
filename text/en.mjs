// Every word on the page, in English. For another language, copy this file to text/<code>.mjs,
// translate the values and run `node build.mjs`; the page appears under site/<code>/.
// Values are HTML. Keep the tags and the command names.
export default {
  lang: 'en',
  languageName: 'English',
  title: 'FluffySim: practise FFXIV ultimates',
  description:
    'Practise FINAL FANTASY XIV ultimate mechanics alone or with friends, with bots filling the party. A Dalamud plugin, and a browser version.',
  skip: 'Skip to the page',

  nav: { label: 'On this page', languages: 'Language', play: 'Ways to play', fights: 'Fights', install: 'Install', friends: 'With friends' },

  hero: {
    title: 'Practise FFXIV ultimates, alone or with friends',
    lead: 'FluffySim is a practice simulator. Pick one mechanic, take your role and play it as often as you like. Bots fill every seat your friends don’t.',
    plugin: 'Install the plugin',
    web: 'Play in the browser',
    needs: 'Both are free, and both need a computer.',
    send: 'Send this page to my computer',
    sent: 'Link copied',
  },
  arena: {
    pick: 'Your seat',
    note: 'You take one seat, bots play the other seven. Don’t worry, they’ve read the guide.',
    picture: 'Drawing of an arena from above: a boss in the middle and eight players on their spread spots around it.',
    you: 'You',
  },

  play: {
    title: 'Two ways to play',
    facts: ['Fights', 'You need', 'First start'],
    plugin: {
      safe: 'Is it safe for my account?',
      name: 'The plugin',
      where: 'Inside the game, with everything FluffySim has',
      facts: ['All seven ultimates', 'XIVLauncher with Dalamud', 'Four short steps inside the game'],
      points: [
        'You play your own character, in the real arenas',
        'You keep your own HUD, your settings and your other plugins',
        'Runs in an inn room, or from the title screen without logging in',
        'Seven bots who never ask for a bio break, a repair or a strategy change',
      ],
      action: 'How to install it',
    },
    web: {
      name: 'FluffySim Web',
      where: 'In your browser, with no plugin to install',
      soon: 'Open now, multiplayer included',
      start: 'Play in the browser',
      facts: ['Two ultimates so far: Futures Rewritten and Dancing Mad', 'A computer with FFXIV installed, and Chrome, Edge or another Chromium browser', 'About 3 minutes on a fast computer, and about 450 MB'],
      points: [
        'The mechanics and the bots work as they do in the plugin',
        'Your game files are read in the browser and never uploaded',
        'Nothing to install in the game, so nothing to explain to Yoshi-P',
      ],
      action: 'Why it needs your game',
    },
    together: {
      title: 'Yes, plugin and browser play together',
      text: 'One of you is in the game, another in a browser, and you still wipe to the same mechanic. Anyone can host, the others join with a code, and bots take the empty seats.',
      needs: 'As soon as someone plays in the browser, you can choose between Futures Rewritten and Dancing Mad. The plugin has to be up to date.',
      action: 'How to play together',
    },
  },

  modes: {
    title: 'Learn a mechanic in four steps',
    lead: 'FluffySim has a lot of buttons. These are the four things worth knowing on your first day.',
    steps: [
      ['Watch it', 'Choose <b>JESUS TAKE THE WHEEL</b>. A bot plays your role and the camera follows it, so you can see where you will have to be.'],
      ['Be guided through it', 'Choose <b>Learn</b>. You move yourself, while a ring on the ground shows where to go, an arrow shows the way and a panel says what to do. Many mechanics have it, but not all.'],
      ['Practise it', 'Choose <b>Practice</b>. No help, and usually new assignments each run. Press <b>Restart</b> and you are back at the start of the mechanic with your cooldowns ready. Nobody sighs on voice chat.'],
      ['Bring your friends', 'Choose <b>Multiplayer</b>. Up to seven friends join with a code, and bots play the seats nobody takes.'],
    ],
    moreTitle: 'More settings, for later',
    more: [
      ['God Mode', 'Mistakes that would kill you don’t end the run, unless the whole party would be down.'],
      ['Pause', 'Freeze the run and look at where everyone stands.'],
      ['Easy and Hard bots', 'Changes how the bots move, not the strategy.'],
      ['Hide the party', 'For when it dawns on you that you’ve been following a bot instead of thinking for yourself.'],
      ['Pick your assignment', 'In some fights you can ask for a certain debuff, marker or job in the strategy.'],
      ['Slow motion', 'Learn Mode can slow the fight to half speed around the moments you have to move.'],
    ],
  },

  fights: {
    title: 'Which fights are in',
    lead: 'The strategies are the ones used in Japan: Elemental and Mana. Open a fight to see every mechanic.',
    key: 'Each mark is one mechanic.',
    state: { v: 'Verified', p: 'Playable', a: 'Alpha', '-': 'Not in yet' },
    stateHelp: {
      v: 'checked against recordings of the real fight',
      p: 'complete and playtested, not yet checked against a recording',
      a: 'playable from start to end, but timings, bot spots or details may still change',
    },
    strategy: { elemental: 'Elemental', mana: 'Mana' },
    summary: (done, all) => `${done} of ${all}`,
    none: 'not in yet',
    phase: 'Phase',
    mechanic: 'Mechanic',
    learn: 'Learn Mode',
    webSoon: 'Also in the browser',
    other: 'The menu also has the scenarios of AnoMech, the project FluffySim builds on, some of them with North American and European strategies.',
    otherLink: 'See the full list',
  },
  fightNames: {
    fru: {
      name: "Futures Rewritten",
      mechanics: [
        ["P1 Fatebreaker", ["Fall of Faith"]],
        ["P2 Usurper of Frost", ["Diamond Dust", "Mirror, Mirror", "Light Rampant"]],
        ["P3 Oracle of Darkness", ["Ultimate Relativity", "Apocalypse"]],
        ["P4 Gaia and Shiva", ["Darklit Dragonsong", "Crystallize Time"]],
        ["P5 Pandora", ["Fulgent Blade", "Paradise Regained", "Polarizing Strikes", "Pandora’s Box (enrage)"]],
      ],
    },
    dmu: {
      name: "Dancing Mad",
      mechanics: [
        ["P1", ["Graven Image 1", "Graven Image 2", "Graven Image 3"]],
        ["P2", ["Forsaken", "Trine"]],
        ["P3", ["Elements", "Limit Cut", "Black Hole"]],
        ["P4", ["Kefka Says"]],
        ["P5", ["Ultima Repeater", "Flood", "Maddening Orchestra", "Celestriad", "Exaflares", "Forsaken and Forsaken Null"]],
      ],
    },
    top: {
      name: "The Omega Protocol",
      mechanics: [
        ["P1 Omega", ["Program Loop", "Pantokrator"]],
        ["P2 Omega-M/F", ["Party Synergy", "Limitless Synergy"]],
        ["P3 Omega Reconfigured", ["Transition", "Hello, World", "Oversampled Wave Cannon"]],
        ["P4 Blue Screen", ["Blue Screen"]],
        ["P5 Run: Dynamis", ["Delta", "Sigma", "Omega"]],
        ["P6 Alpha Omega", ["Cosmo Memory", "Cosmo Arrow and Cosmo Dive", "Unlimited Wave Cannon and Wave Cannon", "Cosmo Arrow and Wave Cannon", "Cosmo Meteor", "Magic Number"]],
      ],
    },
    dsr: {
      name: "Dragonsong’s Reprise",
      mechanics: [
        ["P1 The Holy See", ["Hyperdimensional Slash", "Playstation", "Pure of Heart"]],
        ["P2 King Thordan", ["Strength of the Ward, part 1", "Strength of the Ward, part 2", "Sanctity of the Ward, part 1: Sacred Severs", "Sanctity of the Ward, part 2: Meteors"]],
        ["P3 Nidhogg", ["Dive from Grace", "Geirskogul towers"]],
        ["P4 Eyes", ["Eyes", "Saving Haurchefant"]],
        ["P5 Alternate Thordan", ["Wrath of the Heavens", "Death of the Heavens"]],
        ["P6 Double Dragons", ["Wyrmsbreath 1", "Akh Afah and Hallowed Wings 1", "Wroth Flames", "Akh Afah and Hallowed Wings 2", "Wyrmsbreath 2", "Cauterize"]],
        ["P7 Dragon-king Thordan", ["Exaflare’s Edge", "Akh Morn’s Edge", "Gigaflare’s Edge", "Morn Afah’s Edge"]],
      ],
    },
    tea: {
      name: "The Epic of Alexander",
      mechanics: [
        ["P1 Living Liquid", ["Jagd Dolls", "Protean Waves"]],
        ["Intermission 1", ["Limit Cut"]],
        ["P2 Brute Justice and Cruise Chaser", ["Nisi, water and lightning"]],
        ["Intermission 2", ["Temporal Stasis"]],
        ["P3 Alexander Prime", ["Inception Formation", "Wormhole Formation"]],
        ["P4 Perfect Alexander", ["Forced March (Final Word)", "Fate Calibration α", "Fate Calibration β", "Exatrines", "Temporal Prison"]],
      ],
    },
    uwu: {
      name: "The Weapon’s Refrain",
      mechanics: [
        ["P1 Garuda", ["Friction (from the pull)", "Midruda", "Waking Garuda"]],
        ["I1", ["Ifrit Dash"]],
        ["P2 Ifrit", ["Infernal Nails and both Crimson Cyclones"]],
        ["P3 Titan", ["Waking Titan", "Woken Titan and Mario Kart"]],
        ["P4 The Ultima Weapon", ["Ultimate Predation", "Ultimate Annihilation", "Ultimate Suppression", "Primal Roulette"]],
      ],
    },
    ucob: {
      name: "The Unending Coil of Bahamut",
      mechanics: [
        ["P1 Twintania", ["Twisters and Fireball", "Liquid Hell and Hatch", "Heavensfall"]],
        ["P2 Nael deus Darnus", ["Quotes", "Bahamut’s Favor", "Divebombs", "Seventh Umbral Era"]],
        ["P3 Bahamut Prime", ["Quickmarch Trio", "Blackfire Trio", "Fellruin Trio", "Heavensfall Trio", "Tenstrike Trio", "Grand Octet"]],
        ["P4 Adds", ["Twintania and Nael"]],
        ["P5 Golden Bahamut", ["Exaflares, Akh Morn and Morn Afah"]],
      ],
    },
  },

  install: {
    title: 'Install the plugin',
    before: 'You need <a href="https://goatcorp.github.io/">XIVLauncher</a> with Dalamud turned on.',
    anomech: 'Already using AnoMech, the project FluffySim builds on? Disable it first: the two must never run together. <a href="#anomech">How to switch</a>',
    steps: [
      'Start the game through XIVLauncher and type <code>/xlsettings</code> in the chat.',
      'Open <b>Experimental</b> and find <b>Custom Plugin Repositories</b>. Add this address, make sure it is enabled, and save:',
      'Type <code>/xlplugins</code>, search for <b>FluffySim</b> and press <b>Install</b>.',
      'Go into an inn room and type <code>/fluffysim</code>. Pick a fight, your role and a strategy, then press <b>Start</b>.',
    ],
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Press Ctrl+C',
    leave: 'When you are done, press <b>Return to inn</b> or <b>Leave</b> and wait until you are back in the inn. Closing the window does not end the run.',
    guide: 'Read the full guide',
  },

  friends: {
    title: 'Play with friends',
    lead: 'There is no server to set up. Everyone needs the same version of FluffySim. With the plugin you have to be in an inn room; in the browser you only open the page.',
    steps: [
      ['Host', 'One of you opens <code>/fluffysim</code> and picks <b>Multiplayer</b>, or opens <b>Play together</b> in the browser, then presses <b>Host</b> and sends the code to the others.'],
      ['Join', 'The others open the same place in their plugin or browser, type the code and press <b>Join</b>.'],
      ['Start', 'The host picks the fight and the strategy. Bots take the empty seats, and everyone stays together for the next try.'],
    ],
    limits: 'Multiplayer is new, and some fights don’t support it yet; those are greyed out. Pause, Learn Mode and JESUS TAKE THE WHEEL only work when you play alone. The server is in Japan.',
    own: 'Run your own server instead',
  },

  questions: {
    title: 'Good to know',
    items: [
      ['web-files', 'Why does the browser version need my own copy of the game?',
        'The arenas, bosses, effects and music belong to Square Enix, so FluffySim Web doesn’t come with them. You choose your FFXIV folder, and the page reads what your fight needs. It keeps those files in your browser, so the next visit starts faster. Nothing from your game is uploaded. Chrome and similar browsers may ask whether to “upload” the folder; that is only their word for letting a page read it.'],
      ['web-needs', 'What does the browser version run on?',
        'A computer with FFXIV installed; phones and tablets have no game folder to read. The first fight takes about 3 minutes to prepare on a fast computer and about 350 MB of space, on top of a first download of a little over 100 MB. So far it has only been tried in Chromium browsers, the family Chrome and Edge belong to.'],
      ['server', 'Is the plugin safe for my account?',
        'The fight runs on your own computer, and FluffySim is built to keep the simulated fight from reaching the game’s servers. That is a protection, not a promise that using it is free of risk. While you are in a simulation, some normal online events, such as party changes and ready checks, may not appear until you leave.'],
      ['real', 'Is it exactly like the real fight?',
        'Not always. Mechanics marked “Verified” have their timings, positions and assignments checked against recordings of the real fight. Some damage and timing is still approximate, and only the actions that matter for the mechanics work, not your whole rotation.'],
      ['offline', 'Can I practise without logging in?',
        'Yes. With the plugin loaded, log out to the title screen, wait ten seconds and choose <b>FluffySim offline mode</b>. Back up your character settings before the first time, and read <a href="https://github.com/KathyAuteberry/FluffySim/blob/master/docs/user-guide/README.md#title-screen-offline-practice">how offline mode works</a>.'],
      ['anomech', 'I already use AnoMech. Can I switch?',
        'Yes. Disable AnoMech before you install FluffySim, and your settings carry over on the first start. The <a href="https://github.com/KathyAuteberry/FluffySim/blob/master/docs/user-guide/INSTALLATION.md#upgrade-from-anomech">upgrade steps</a> cover the details.'],
      ['help', 'Something is wrong, or a fight is missing. How can I help?',
        'Report it on <a href="https://github.com/KathyAuteberry/FluffySim/issues">GitHub</a>, with the fight, your role and the strategy. <a href="https://github.com/KathyAuteberry/FluffySim/blob/master/CONTRIBUTING.md">Here is how to help</a> with fights that aren’t in yet.'],
    ],
  },

  closing: {
    title: 'Seven bots are waiting for you',
    text: 'They have all day. They are bots.',
  },

  shots: {
    todo: 'Screenshot to come',
    enlarge: 'Show at full size',
    close: 'Close',
    learn: ['Learn Mode in the plugin', 'Learn Mode in the game: the ring on the ground, the arrow and the panel with the next step.'],
    window: ['The FluffySim window in an inn room', 'The FluffySim window in an inn room, with Dancing Mad’s Forsaken and a strategy chosen.'],
    web: ['Futures Rewritten in the browser', 'FluffySim Web playing Futures Rewritten in a browser.'],
  },

  footer: {
    credit: 'FluffySim is made by Kathy Auteberry and contributors. It builds on <a href="https://github.com/anomek/AnoMech">AnoMech by Anomek and contributors</a>, with work from <a href="https://github.com/Evernow/AnoMech">Evernow’s fork</a> and <a href="https://github.com/Asunnya/AsuMech">AsuMech</a>.',
    licence: 'Its <a href="https://github.com/KathyAuteberry/FluffySim">source code</a> is open under the <a href="https://github.com/KathyAuteberry/FluffySim/blob/master/docs/legal/LICENSE.md">AGPL-3.0-or-later</a> licence. See also the <a href="https://github.com/KathyAuteberry/FluffySim/blob/master/docs/legal/THIRD-PARTY-NOTICES.md">third-party notices</a>.',
    legal: 'An independent community project, not affiliated with Square Enix. FINAL FANTASY XIV and its game assets belong to their respective owners.',
    privacy: 'This page has no trackers and loads nothing from other sites.',
  },
};
