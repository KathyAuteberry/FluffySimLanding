// The page in Czech. Czech players use the English names of fights and mechanics, and so does the plugin,
// so only the describing words around them are translated.
import en from './en.mjs';

const mechanics = {
  'Forsaken and Forsaken Null': 'Forsaken a Forsaken Null',
  'Cosmo Arrow and Cosmo Dive': 'Cosmo Arrow a Cosmo Dive',
  'Unlimited Wave Cannon and Wave Cannon': 'Unlimited Wave Cannon a Wave Cannon',
  'Cosmo Arrow and Wave Cannon': 'Cosmo Arrow a Wave Cannon',
  'Strength of the Ward, part 1': 'Strength of the Ward, 1. část',
  'Strength of the Ward, part 2': 'Strength of the Ward, 2. část',
  'Sanctity of the Ward, part 1: Sacred Severs': 'Sanctity of the Ward, 1. část: Sacred Severs',
  'Sanctity of the Ward, part 2: Meteors': 'Sanctity of the Ward, 2. část: meteory',
  'Geirskogul towers': 'Geirskogul towery',
  'Saving Haurchefant': 'Záchrana Haurchefanta',
  'Akh Afah and Hallowed Wings 1': 'Akh Afah a Hallowed Wings 1',
  'Akh Afah and Hallowed Wings 2': 'Akh Afah a Hallowed Wings 2',
  'Nisi, water and lightning': 'Nisi, voda a blesky',
  'Friction (from the pull)': 'Friction (od pullu)',
  'Infernal Nails and both Crimson Cyclones': 'Infernal Nails a oba Crimson Cyclony',
  'Woken Titan and Mario Kart': 'Woken Titan a Mario Kart',
  'Twisters and Fireball': 'Twistery a Fireball',
  'Liquid Hell and Hatch': 'Liquid Hell a Hatch',
  'Twintania and Nael': 'Twintania a Nael',
  'Exaflares, Akh Morn and Morn Afah': 'Exaflares, Akh Morn a Morn Afah',
};
const phases = {
  'P4 Gaia and Shiva': 'P4 Gaia a Shiva',
  'P2 Brute Justice and Cruise Chaser': 'P2 Brute Justice a Cruise Chaser',
};
const fightNames = Object.fromEntries(Object.entries(en.fightNames).map(([id, f]) => [id, {
  name: f.name,
  mechanics: f.mechanics.map(([phase, list]) => [phases[phase] ?? phase, list.map((x) => mechanics[x] ?? x)]),
}]));

// Czech never leaves a one-letter word at the end of a line.
const bind = (value) => (typeof value === 'string' ? value.replace(/(?<=^|[\s(>„])([aikosuvz]) (?=\S)/gi, '$1\u00a0')
  : Array.isArray(value) ? value.map(bind)
    : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, bind(v)])) : value);

export default bind({
  lang: 'cs',
  languageName: 'Čeština',
  title: 'FluffySim: trénuj ultimate raidy z FFXIV',
  description:
    'Trénuj mechaniky ultimate raidů z FINAL FANTASY XIV sólo nebo s kamarády, zbytek party doplní boti. Plugin pro Dalamud i verze do prohlížeče.',
  skip: 'Přeskočit na obsah',

  nav: { label: 'Na této stránce', languages: 'Jazyk', play: 'Jak hrát', fights: 'Fighty', install: 'Instalace', friends: 'S kamarády' },

  hero: {
    title: 'Trénuj ultimate raidy z FFXIV, sólo nebo s kamarády',
    lead: 'FluffySim je tréninkový simulátor. Vyber si jednu mechaniku, vezmi si svou roli a opakuj ji, kolikrát chceš. Místa, která nezaplní kamarádi, obsadí boti.',
    plugin: 'Nainstalovat plugin',
    web: 'Hrát v prohlížeči',
    needs: 'Obojí je zdarma a na obojí potřebuješ počítač.',
    send: 'Poslat si stránku do počítače',
    sent: 'Odkaz zkopírován',
  },
  arena: {
    pick: 'Tvoje místo',
    note: 'Jedno místo je tvoje, zbylých sedm hrají boti. Neboj, guide mají přečtený.',
    picture: 'Kresba arény shora: uprostřed boss a kolem něj osm hráčů na svých spread pozicích.',
    you: 'Ty',
  },

  play: {
    title: 'Hrát můžeš dvěma způsoby',
    facts: ['Fighty', 'Potřebuješ', 'První spuštění'],
    plugin: {
      safe: 'Je to bezpečné pro můj účet?',
      name: 'Plugin',
      where: 'Přímo ve hře a se vším, co FluffySim umí',
      facts: ['Všech sedm ultimate raidů', 'XIVLauncher s Dalamudem', 'Čtyři krátké kroky přímo ve hře'],
      points: [
        'Hraješ za vlastní postavu ve skutečných arénách',
        'HUD, nastavení i ostatní pluginy ti zůstanou',
        'Běží v pokoji v hostinci (inn), nebo i z titulní obrazovky bez přihlášení',
        'Sedm botů, kteří nikdy nechtějí pauzu na záchod, repair ani změnu strategie',
      ],
      action: 'Jak ho nainstalovat',
    },
    web: {
      name: 'FluffySim Web',
      where: 'V prohlížeči, bez instalace pluginu',
      soon: 'Už běží, i s multiplayerem. Zatím v angličtině.',
      start: 'Hrát v prohlížeči',
      facts: ['Zatím dva ultimate raidy: Futures Rewritten a Dancing Mad', 'Počítač s nainstalovaným FFXIV a Chrome, Edge nebo jiný prohlížeč z rodiny Chromium', 'Asi 3 minuty na rychlém počítači a asi 450 MB'],
      points: [
        'Mechaniky i boti fungují stejně jako v pluginu',
        'Soubory hry se čtou jen v prohlížeči a nikam se nenahrávají',
        'Do hry se nic neinstaluje, takže Yoshi-P nemusíš nic vysvětlovat',
      ],
      action: 'Proč potřebuje tvoji hru',
    },
    together: {
      title: 'Ano, plugin a prohlížeč hrají spolu',
      text: 'Jeden je ve hře, druhý v prohlížeči a stejně wipnete na stejné mechanice. Hostovat může kdokoli, ostatní se připojí kódem a volná místa obsadí boti.',
      needs: 'Jakmile někdo hraje v prohlížeči, vybíráte mezi Futures Rewritten a Dancing Mad. Plugin musí být aktuální.',
      action: 'Jak hrát spolu',
    },
  },

  modes: {
    title: 'Nauč se mechaniku ve čtyřech krocích',
    lead: 'FluffySim má spoustu tlačítek. První den ti stačí znát tyhle čtyři věci.',
    steps: [
      ['Podívej se na ni', 'Zvol <b>JESUS TAKE THE WHEEL</b>. Tvou roli hraje bot a kamera ho sleduje, takže uvidíš, kde pak máš být ty.'],
      ['Nech se provést', 'Zvol <b>Learn</b>. Hýbeš se už ty, ale kruh na zemi ukazuje, kam máš jít, šipka ukazuje cestu a panel říká, co dělat. Hodně mechanik tenhle režim podporuje, ale zatím ne všechny.'],
      ['Trénuj', 'Zvol <b>Practice</b>. Žádná nápověda a většinou pokaždé jiné přidělení. Stiskni <b>Restart</b> a jsi zpátky na začátku mechaniky, i s připravenými cooldowny. Na voice chatu si nikdo nepovzdechne.'],
      ['Přiveď kamarády', 'Zvol <b>Multiplayer</b>. Přes kód se připojí až sedm kamarádů a volná místa obsadí boti.'],
    ],
    moreTitle: 'Další nastavení, až se rozkoukáš',
    more: [
      ['God Mode', 'Chyby, které by tě zabily, pokus neukončí. Výjimkou je, když by padla celá party.'],
      ['Pause', 'Zastav pokus a prohlédni si, kde kdo stojí.'],
      ['Boti Easy a Hard', 'Mění to, jak se boti pohybují, ne strategii.'],
      ['Skrytí party', 'Pro chvíli, kdy ti začne docházet, že místo vlastního přemýšlení jen běháš za botem.'],
      ['Volba přidělení', 'V některých fightech si můžeš říct o konkrétní debuff, marker nebo úkol ve strategii.'],
      ['Zpomalení', 'Learn Mode umí zpomalit fight až na polovinu kolem chvil, kdy se musíš pohnout.'],
    ],
  },

  fights: {
    title: 'Které fighty tu najdeš',
    lead: 'Strategie jsou ty, které se hrají v Japonsku: Elemental a Mana. Rozklikni si fight a uvidíš všechny mechaniky.',
    key: 'Každá značka je jedna mechanika.',
    state: { v: 'Ověřeno', p: 'Hratelné', a: 'Alfa', '-': 'Chybí' },
    stateHelp: {
      v: 'porovnáno se záznamy skutečného fightu',
      p: 'hotové a vyzkoušené, ale zatím neporovnané se záznamem',
      a: 'hratelné od začátku do konce, ale časování, pozice botů nebo detaily se ještě můžou změnit',
    },
    strategy: { elemental: 'Elemental', mana: 'Mana' },
    summary: (done, all) => `${done} z\u00a0${all}`,
    none: 'zatím nic',
    phase: 'Fáze',
    mechanic: 'Mechanika',
    learn: 'Learn Mode',
    webSoon: 'I v prohlížeči',
    other: 'V menu najdeš i scénáře z AnoMechu, projektu, na kterém FluffySim staví, některé se severoamerickými a evropskými strategiemi.',
    otherLink: 'Celý seznam',
  },
  fightNames,

  install: {
    title: 'Instalace pluginu',
    before: 'Potřebuješ <a href="https://goatcorp.github.io/">XIVLauncher</a> se zapnutým Dalamudem.',
    anomech: 'Už používáš AnoMech, projekt, na kterém FluffySim staví? Nejdřív ho vypni: ty dva nesmí nikdy běžet zároveň. <a href="#anomech">Jak přejít</a>',
    steps: [
      'Spusť hru přes XIVLauncher a napiš do chatu <code>/xlsettings</code>.',
      'Otevři <b>Experimental</b> a najdi <b>Custom Plugin Repositories</b>. Přidej tuhle adresu, zkontroluj, že je zapnutá, a ulož to:',
      'Napiš <code>/xlplugins</code>, vyhledej <b>FluffySim</b> a stiskni <b>Install</b>.',
      'Běž do pokoje v hostinci a napiš <code>/fluffysim</code>. Vyber fight, svou roli a strategii a stiskni <b>Start</b>.',
    ],
    copy: 'Kopírovat',
    copied: 'Zkopírováno',
    copyFailed: 'Stiskni Ctrl+C',
    leave: 'Až budeš končit, stiskni <b>Return to inn</b> nebo <b>Leave</b> a počkej, než budeš zpátky v hostinci. Zavřením okna se pokus neukončí.',
    guide: 'Přečíst si celý návod',
  },

  friends: {
    title: 'Hraj s kamarády',
    lead: 'Žádný server nastavovat nemusíš. Všichni potřebují stejnou verzi FluffySimu. S pluginem musíš být v pokoji v hostinci, v prohlížeči stačí otevřít stránku.',
    steps: [
      ['Založ hru', 'Jeden z vás otevře <code>/fluffysim</code> a zvolí <b>Multiplayer</b>, nebo v prohlížeči otevře <b>Play together</b>. Pak stiskne <b>Host</b> a pošle ostatním kód.'],
      ['Připojte se', 'Ostatní otevřou totéž v pluginu nebo v prohlížeči, zadají kód a stisknou <b>Join</b>.'],
      ['Začněte', 'Hostitel vybere fight a strategii. Prázdná místa obsadí boti a na další pokus zůstanete všichni spolu.'],
    ],
    limits: 'Multiplayer je nový a některé fighty ho zatím nepodporují; ty jsou zašedlé. Pause, Learn Mode a JESUS TAKE THE WHEEL fungují, jen když hraješ sólo. Server je v Japonsku.',
    own: 'Radši si rozběhnout vlastní server',
  },

  questions: {
    title: 'Co se hodí vědět',
    items: [
      ['web-files', 'Proč verze do prohlížeče potřebuje moji vlastní hru?',
        'Arény, bossové, efekty a hudba patří Square Enix, takže je FluffySim Web neobsahuje. Vybereš svoji složku s FFXIV a stránka si z ní přečte, co tvůj fight potřebuje. Soubory si nechá v prohlížeči, takže příště začneš rychleji. Z tvojí hry se nikam nic nenahrává. Chrome a podobné prohlížeče se můžou zeptat, jestli chceš složku „nahrát“; je to jen jejich výraz pro to, že ji stránka smí číst.'],
      ['web-needs', 'Na čem verze do prohlížeče běží?',
        'Na počítači s nainstalovaným FFXIV; telefony a tablety nemají složku hry, ze které by se dalo číst. První fight se na rychlém počítači připravuje asi 3 minuty a zabere asi 350 MB, k tomu se napoprvé stáhne něco přes 100 MB. Zatím je vyzkoušená jen v prohlížečích z rodiny Chromium, kam patří Chrome a Edge.'],
      ['server', 'Je plugin bezpečný pro můj účet?',
        'Fight běží na tvém počítači a FluffySim je postavený tak, aby se simulovaný fight na servery hry nedostal. Je to ochrana, ne slib, že je používání úplně bez rizika. Dokud jsi v simulaci, některé běžné online události, třeba změny v party a ready checky, se nemusí ukázat, dokud neodejdeš.'],
      ['real', 'Je to přesně jako skutečný fight?',
        'Ne vždycky. Mechaniky označené „Ověřeno“ mají časování, pozice a přidělení porovnané se záznamy skutečného fightu. Část poškození a časování je pořád jen přibližná a fungují jen akce, které jsou pro mechaniky důležité, ne celá tvoje rotace.'],
      ['offline', 'Můžu trénovat bez přihlášení?',
        'Ano. S načteným pluginem se odhlas na titulní obrazovku, počkej deset sekund a zvol <b>FluffySim offline mode</b>. Před prvním použitím si zazálohuj nastavení postavy a přečti si, <a href="https://github.com/KathyAuteberry/FluffySim/blob/master/docs/user-guide/README.md#title-screen-offline-practice">jak offline režim funguje</a>.'],
      ['anomech', 'Už používám AnoMech. Můžu přejít?',
        'Ano. Než nainstaluješ FluffySim, AnoMech vypni; nastavení se ti přenese při prvním spuštění. Podrobnosti najdeš v <a href="https://github.com/KathyAuteberry/FluffySim/blob/master/docs/user-guide/INSTALLATION.md#upgrade-from-anomech">postupu přechodu</a>.'],
      ['help', 'Něco nefunguje nebo tu chybí fight. Jak můžu pomoct?',
        'Nahlas to na <a href="https://github.com/KathyAuteberry/FluffySim/issues">GitHubu</a> a připiš fight, svou roli a strategii. A <a href="https://github.com/KathyAuteberry/FluffySim/blob/master/CONTRIBUTING.md">takhle můžeš pomoct</a> s fighty, které tu ještě nejsou.'],
    ],
  },

  closing: {
    title: 'Sedm botů už na tebe čeká',
    text: 'Mají na to celý den. Jsou to boti.',
  },

  shots: {
    todo: 'Screenshot teprve bude',
    enlarge: 'Zobrazit v plné velikosti',
    close: 'Zavřít',
    learn: ['Learn Mode v pluginu', 'Learn Mode ve hře: kruh na zemi, šipka a panel s dalším krokem.'],
    window: ['Okno FluffySimu v pokoji v hostinci', 'Okno FluffySimu v pokoji v hostinci s vybranou mechanikou Forsaken z Dancing Mad a strategií.'],
    web: ['Futures Rewritten v prohlížeči', 'FluffySim Web s fightem Futures Rewritten v prohlížeči.'],
  },

  footer: {
    credit: 'FluffySim vytváří Kathy Auteberry a přispěvatelé. Staví na <a href="https://github.com/anomek/AnoMech">AnoMechu od Anomeka a přispěvatelů</a> a využívá i práci z <a href="https://github.com/Evernow/AnoMech">Evernowova forku</a> a z <a href="https://github.com/Asunnya/AsuMech">AsuMechu</a>.',
    licence: 'Jeho <a href="https://github.com/KathyAuteberry/FluffySim">zdrojový kód</a> je otevřený pod licencí <a href="https://github.com/KathyAuteberry/FluffySim/blob/master/docs/legal/LICENSE.md">AGPL-3.0-or-later</a>. Mrkni i na <a href="https://github.com/KathyAuteberry/FluffySim/blob/master/docs/legal/THIRD-PARTY-NOTICES.md">informace o dílech třetích stran</a>.',
    legal: 'Nezávislý komunitní projekt, který nemá nic společného se Square Enix. FINAL FANTASY XIV a jeho herní obsah patří příslušným vlastníkům.',
    privacy: 'Tahle stránka nemá žádné trackery a nenačítá nic z jiných webů.',
  },
});
