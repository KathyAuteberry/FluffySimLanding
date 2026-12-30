// The page in Japanese. The plugin's own screens are English, so its buttons keep their names, and each
// fight and mechanic shows the plugin's name for it in small print after the Japanese one.
const m = (japanese, inMenu) => `${japanese} <small lang="en">${inMenu}</small>`;

export default {
  lang: 'ja',
  languageName: '日本語',
  title: 'FluffySim：FF14の絶コンテンツを練習できるシミュレーター',
  description:
    'ファイナルファンタジーXIVの絶コンテンツのギミックを、ひとりでもフレンドとでも練習できます。空いた枠はボットが担当。Dalamud プラグイン版とブラウザ版があります。',
  skip: '本文へ移動',

  nav: { label: 'ページ内メニュー', languages: '言語', play: '遊び方', fights: '対応コンテンツ', install: '導入方法', friends: 'フレンドと練習' },

  hero: {
    title: '絶の練習を、<wbr>ひとりでも<wbr>フレンドとでも',
    lead: 'FluffySim は、FF14の絶コンテンツを練習するためのシミュレーターです。ギミックをひとつ選び、自分のロールで好きなだけ繰り返せます。フレンドで埋まらない枠は、すべてボットが担当します。',
    plugin: 'プラグインを導入する',
    web: 'ブラウザで遊ぶ',
    needs: 'どちらも無料で、パソコンが必要です。',
    send: 'このページをパソコンに送る',
    sent: 'リンクをコピーしました',
  },
  arena: {
    pick: '自分の枠',
    note: '1枠を自分が、残りの7枠をボットが担当します。ご安心ください、ボットは予習済みです。',
    picture: 'フィールドを上から見た図。中央にボスがいて、8人のプレイヤーがその周りの散開位置に立っています。',
    you: 'あなた',
  },

  play: {
    title: '選べる2つの遊び方',
    facts: ['対応', '必要なもの', '初回の準備'],
    plugin: {
      safe: 'アカウントは安全？',
      name: 'プラグイン版',
      where: 'ゲーム内で動き、FluffySim のすべての機能が使えます',
      facts: ['7つの絶コンテンツすべて', 'Dalamud を有効にした XIVLauncher', 'ゲーム内で4つの短い手順'],
      points: [
        '自分のキャラクターで、本物のフィールドに立って練習できます',
        'HUDも設定もほかのプラグインも、いつものまま',
        '宿屋の個室から、またはログインせずにタイトル画面から始められます',
        'トイレ休憩も、修理も、攻略法の変更も言い出さない7体のボット',
      ],
      action: '導入方法を見る',
    },
    web: {
      name: 'FluffySim Web',
      where: 'ブラウザで動き、プラグインの導入はいりません',
      soon: '公開中。日本語に対応し、マルチプレイもできます',
      start: 'ブラウザで遊ぶ',
      facts: ['今のところ2つ：絶もうひとつの未来（絶エデン）と絶妖星乱舞', 'FF14をインストール済みのパソコンと、Chrome や Edge など Chromium 系のブラウザ', '高速なパソコンで約3分、容量は約450 MB'],
      points: [
        'ギミックもボットも、プラグイン版と同じように動きます',
        'ゲームのファイルはブラウザの中で読み込むだけで、アップロードはしません',
        'ゲームには何も入れないので、吉田Pに言い訳する必要もありません',
      ],
      action: 'ゲームが必要な理由',
    },
    together: {
      title: 'プラグイン版とブラウザ版で、<wbr>一緒に遊べます',
      text: '1人はゲームの中、もう1人はブラウザ。それでも同じギミックで一緒にワイプできます。ホストは誰でもよく、ほかの人はコードで参加し、空いた枠はボットが担当します。',
      needs: 'ブラウザ版の人がいるときに選べるのは、絶もうひとつの未来（絶エデン）と絶妖星乱舞です。プラグインは最新版にしておいてください。',
      action: '一緒に遊ぶ方法',
    },
  },

  modes: {
    title: 'ギミックを覚える<wbr>4つのステップ',
    lead: 'FluffySim にはボタンがたくさんありますが、初日に知っておきたいのはこの4つです。',
    steps: [
      ['まずは見る', '<b>JESUS TAKE THE WHEEL</b> を選びます。ボットが自分のロールを動かし、カメラがそれを追うので、どこに立てばいいのかを見て確認できます。'],
      ['ガイドつきで動く', '<b>Learn</b> を選びます。自分で動きながら、行き先は地面のリング、進む方向は矢印、やることはパネルで確認できます。多くのギミックで使えますが、すべてではありません。'],
      ['練習する', '<b>Practice</b> を選びます。ガイドはなく、担当もたいてい毎回変わります。<b>Restart</b> を押せば、リキャストが戻った状態でギミックの最初からやり直せます。ボイスチャットでため息をつく人もいません。'],
      ['フレンドを呼ぶ', '<b>Multiplayer</b> を選びます。フレンドは最大7人までコードで参加でき、空いた枠はボットが担当します。'],
    ],
    moreTitle: '慣れてきたら使いたい設定',
    more: [
      ['God Mode', '本来なら戦闘不能になるミスをしても、練習が続きます。ただし、パーティが全滅するはずの場合は終了します。'],
      ['Pause', '練習を一時停止して、全員の立ち位置を確認できます。'],
      ['ボットの Easy と Hard', '変わるのはボットの動き方で、攻略法は同じです。'],
      ['パーティを非表示', '自分で考えず、ボットについて行っていただけだと気づき始めたときに。'],
      ['担当を指定', 'コンテンツによっては、デバフやマーカー、攻略法での役割を指定できます。'],
      ['スローモーション', 'Learn Mode では、動く必要がある場面の前後を半分の速度まで遅くできます。'],
    ],
  },

  fights: {
    title: '対応コンテンツ',
    lead: '攻略法は、日本で使われているエレメンタルとマナのものです。コンテンツ名を開くと、すべてのギミックが見られます。',
    key: '印ひとつがギミックひとつです。',
    state: { v: '検証済み', p: 'プレイ可能', a: 'アルファ', '-': '未対応' },
    stateHelp: {
      v: '実際のコンテンツの記録と照合済み',
      p: '完成し、テストプレイも済んでいますが、記録との照合はまだです',
      a: '最初から最後までプレイできますが、タイミングやボットの位置などの細部は変わる可能性があります',
    },
    strategy: { elemental: 'エレメンタル', mana: 'マナ' },
    summary: (done, all) => `${done} / ${all}`,
    none: '未対応',
    phase: 'フェーズ',
    mechanic: 'ギミック',
    learn: 'Learn Mode',
    webSoon: 'ブラウザ版にも対応',
    other: 'FluffySim の土台になった AnoMech のシナリオもメニューにあり、その一部は北米や欧州の攻略法です。',
    otherLink: 'すべての一覧を見る',
  },
  fightNames: {
    fru: {
      name: m('絶もうひとつの未来', 'Futures Rewritten'),
      mechanics: [
        ['P1 フェイトブレイカー', [m('シンソイルセヴァー', 'Fall of Faith')]],
        ['P2 シヴァ・ミトロン', [m('ダイアモンドダスト', 'Diamond Dust'), m('鏡の国', 'Mirror, Mirror'), m('光の暴走', 'Light Rampant')]],
        ['P3 闇の巫女', [m('時間圧縮・絶', 'Ultimate Relativity'), m('アポカリプス', 'Apocalypse')]],
        ['P4 シヴァ・ミトロン＆闇の巫女', [m('光と闇の竜詩', 'Darklit Dragonsong'), m('時間結晶', 'Crystallize Time')]],
        ['P5 パンドラ・ミトロン', [m('光塵の剣', 'Fulgent Blade'), m('パラダイスリゲインド', 'Paradise Regained'), m('星霊の剣', 'Polarizing Strikes'), m('パンドラの櫃（時間切れ）', 'Pandora’s Box (enrage)')]],
      ],
    },
    dmu: {
      name: m('絶妖星乱舞', 'Dancing Mad'),
      mechanics: [
        ['P1', [m('神々の像（1回目）', 'Graven Image 1'), m('神々の像（2回目）', 'Graven Image 2'), m('神々の像（3回目）', 'Graven Image 3')]],
        ['P2', [m('ミッシング', 'Forsaken'), m('トライン', 'Trine')]],
        ['P3', [m('バウル・オブ・アゴニー', 'Elements'), m('アルテマブラスター（サイコロ）', 'Limit Cut'), m('ブラックホール', 'Black Hole')]],
        ['P4', [m('グランドクロス〜マジックアウト', 'Kefka Says')]],
        ['P5', [m('連続アルテマ', 'Ultima Repeater'), m('フラッド', 'Flood'), m('狂気のオーケストラ', 'Maddening Orchestra'), m('スリースターズ', 'Celestriad'), m('混沌の終末（エクサフレア）', 'Exaflares'), m('ミッシングとミッシング・ゼロ', 'Forsaken and Forsaken Null')]],
      ],
    },
    top: {
      name: m('絶オメガ検証戦', 'The Omega Protocol'),
      mechanics: [
        ['P1 オメガ', [m('サークルプログラム', 'Program Loop'), m('パントクラトル', 'Pantokrator')]],
        ['P2 オメガM/F', [m('連携プログラムPT', 'Party Synergy'), m('連携プログラムLB', 'Limitless Synergy')]],
        ['P3 ファイナルオメガ', [m('コロッサスブロー', 'Transition'), m('ハロー・ワールド', 'Hello, World'), m('検知式波動砲', 'Oversampled Wave Cannon')]],
        ['P4 ブルースクリーン', [m('ブルースクリーン', 'Blue Screen')]],
        ['P5 コード：デュナミス', [m('デルタ', 'Delta'), m('シグマ', 'Sigma'), m('オメガ', 'Omega')]],
        ['P6 アルファオメガ', [m('コスモメモリー', 'Cosmo Memory'), m('コスモアローとコスモダイブ', 'Cosmo Arrow and Cosmo Dive'), m('波動砲：リミッターカットと波動砲', 'Unlimited Wave Cannon and Wave Cannon'), m('コスモアローと波動砲', 'Cosmo Arrow and Wave Cannon'), m('コスモメテオ', 'Cosmo Meteor'), m('マジックナンバー', 'Magic Number')]],
      ],
    },
    dsr: {
      name: m('絶竜詩戦争', 'Dragonsong’s Reprise'),
      mechanics: [
        ['P1 アデルフェル・グリノー・シャリベル', [m('ハイパーディメンション', 'Hyperdimensional Slash'), m('プレステ', 'Playstation'), m('ピュア・オブ・ハート', 'Pure of Heart')]],
        ['P2 騎神トールダン', [m('蒼天の陣：雷槍（前半）', 'Strength of the Ward, part 1'), m('蒼天の陣：雷槍（後半）', 'Strength of the Ward, part 2'), m('蒼天の陣：聖杖（前半）セイクリッドカット', 'Sanctity of the Ward, part 1: Sacred Severs'), m('蒼天の陣：聖杖（後半）隕石', 'Sanctity of the Ward, part 2: Meteors')]],
        ['P3 ニーズヘッグ', [m('堕天のドラゴンダイブ', 'Dive from Grace'), m('ゲイルスコグルと4塔', 'Geirskogul towers')]],
        ['P4 邪眼', [m('邪竜の右眼・左眼', 'Eyes'), m('オルシュファン救出', 'Saving Haurchefant')]],
        ['P5 偽典トールダン', [m('至天の陣：風槍', 'Wrath of the Heavens'), m('至天の陣：死刻', 'Death of the Heavens')]],
        ['P6 二天竜', [m('竜の息吹（1回目）', 'Wyrmsbreath 1'), m('アク・アファーとホーリーウィング（1回目）', 'Akh Afah and Hallowed Wings 1'), m('邪念の炎', 'Wroth Flames'), m('アク・アファーとホーリーウィング（2回目）', 'Akh Afah and Hallowed Wings 2'), m('竜の息吹（2回目）', 'Wyrmsbreath 2'), m('カータライズ', 'Cauterize')]],
        ['P7 騎竜神トールダン', [m('騎竜剣エクサフレア', 'Exaflare’s Edge'), m('騎竜剣アク・モーン', 'Akh Morn’s Edge'), m('騎竜剣ギガフレア', 'Gigaflare’s Edge'), m('騎竜剣モーン・アファー', 'Morn Afah’s Edge')]],
      ],
    },
    tea: {
      name: m('絶アレキサンダー討滅戦', 'The Epic of Alexander'),
      mechanics: [
        ['P1 リビングリキッド', [m('ヤークトドール', 'Jagd Dolls'), m('プロティアンウェイブ', 'Protean Waves')]],
        ['中間フェーズ1', [m('リミッターカット', 'Limit Cut')]],
        ['P2 ブルートジャスティス＆クルーズチェイサー', [m('ナイサイと水・雷', 'Nisi, water and lightning')]],
        ['中間フェーズ2', [m('時間停止', 'Temporal Stasis')]],
        ['P3 アレキサンダー・プライム', [m('時空潜行のマーチ', 'Inception Formation'), m('次元断絶のマーチ', 'Wormhole Formation')]],
        ['P4 パーフェクト・アレキサンダー', [m('確定判決', 'Forced March (Final Word)'), m('未来確定α', 'Fate Calibration α'), m('未来確定β', 'Fate Calibration β'), m('聖なる大審判', 'Exatrines'), m('時の牢獄', 'Temporal Prison')]],
      ],
    },
    uwu: {
      name: m('絶アルテマウェポン破壊作戦', 'The Weapon’s Refrain'),
      mechanics: [
        ['P1 ガルーダ', [m('ウィンドブレード（開幕から）', 'Friction (from the pull)'), m('ガルーダ中盤', 'Midruda'), m('ガルーダの覚醒', 'Waking Garuda')]],
        ['中間フェーズ1', [m('イフリートの突進', 'Ifrit Dash')]],
        ['P2 イフリート', [m('炎獄の楔とクリムゾンサイクロン（2回とも）', 'Infernal Nails and both Crimson Cyclones')]],
        ['P3 タイタン', [m('タイタンの覚醒', 'Waking Titan'), m('覚醒後のタイタン', 'Woken Titan and Mario Kart')]],
        ['P4 アルテマウェポン', [m('追撃の究極幻想', 'Ultimate Predation'), m('爆撃の究極幻想', 'Ultimate Annihilation'), m('乱撃の究極幻想', 'Ultimate Suppression'), m('3蛮神フェーズ', 'Primal Roulette')]],
      ],
    },
    ucob: {
      name: m('絶バハムート討滅戦', 'The Unending Coil of Bahamut'),
      mechanics: [
        ['P1 ツインタニア', [m('ツイスターとファイアボール', 'Twisters and Fireball'), m('ヘルリキッドと魔力錬成', 'Liquid Hell and Hatch'), m('天地崩壊', 'Heavensfall')]],
        ['P2 ネール・デウス・ダーナス', [m('セリフ', 'Quotes'), m('龍神の加護', 'Bahamut’s Favor'), m('カータライズ', 'Divebombs'), m('第七霊災', 'Seventh Umbral Era')]],
        ['P3 バハムート・プライム', [m('進軍の三重奏', 'Quickmarch Trio'), m('黒炎の三重奏', 'Blackfire Trio'), m('厄災の三重奏', 'Fellruin Trio'), m('天地の三重奏', 'Heavensfall Trio'), m('連撃の三重奏', 'Tenstrike Trio'), m('群竜の八重奏', 'Grand Octet')]],
        ['P4 2体フェーズ', [m('ツインタニアとネール', 'Twintania and Nael')]],
        ['P5 金バハムート', [m('エクサフレア、アク・モーン、モーン・アファー', 'Exaflares, Akh Morn and Morn Afah')]],
      ],
    },
  },

  install: {
    title: 'プラグインの導入方法',
    before: 'Dalamud を有効にした <a href="https://goatcorp.github.io/">XIVLauncher</a> が必要です。',
    anomech: 'FluffySim の土台になった AnoMech を使っている場合は、先に無効にしてください。この2つは絶対に同時に動かさないでください。<a href="#anomech">乗り換え方</a>',
    steps: [
      'XIVLauncher からゲームを起動し、チャット欄に <code>/xlsettings</code> と入力します。',
      '<b>Experimental</b> を開き、<b>Custom Plugin Repositories</b> を探します。次のアドレスを追加し、有効になっていることを確認して保存します。',
      '<code>/xlplugins</code> と入力し、<b>FluffySim</b> を検索して <b>Install</b> を押します。',
      '宿屋の個室に入り、<code>/fluffysim</code> と入力します。コンテンツ、自分のロール、攻略法を選んで <b>Start</b> を押します。',
    ],
    copy: 'コピー',
    copied: 'コピーしました',
    copyFailed: 'Ctrl+C でコピー',
    leave: '終わるときは <b>Return to inn</b> か <b>Leave</b> を押し、宿屋に戻るまで待ってください。ウィンドウを閉じるだけでは終了しません。',
    guide: '詳しいガイドを読む',
  },

  friends: {
    title: 'フレンドと練習する',
    lead: 'サーバーの準備はいりません。全員が同じバージョンの FluffySim を使います。プラグイン版の人は宿屋の個室に入り、ブラウザ版の人はページを開くだけです。',
    steps: [
      ['ホストする', '1人が <code>/fluffysim</code> を開いて <b>Multiplayer</b> を選ぶか、ブラウザ版で <b>Play together</b> を開きます。<b>Host</b> を押して、表示されたコードをほかの人に送ります。'],
      ['参加する', 'ほかの人もプラグインかブラウザで同じところを開き、コードを入力して <b>Join</b> を押します。'],
      ['始める', 'ホストがコンテンツと攻略法を選びます。空いた枠はボットが担当し、次の挑戦もそのまま同じメンバーで続けられます。'],
    ],
    limits: 'マルチプレイは新しい機能で、まだ対応していないコンテンツもあります（グレー表示になります）。Pause、Learn Mode、JESUS TAKE THE WHEEL はひとりで練習するときだけ使えます。サーバーは日本にあります。',
    own: '自分でサーバーを立てる',
  },

  questions: {
    title: 'よくある質問',
    items: [
      ['web-files', 'ブラウザ版に、自分のゲームが必要なのはなぜ？',
        'フィールド、ボス、エフェクト、音楽はスクウェア・エニックスのものなので、FluffySim Web には含まれていません。自分のFF14のフォルダーを選ぶと、そのコンテンツに必要なファイルをページが読み込みます。読み込んだファイルはブラウザの中に保存されるので、次からは早く始められます。ゲームのデータがアップロードされることは一切ありません。Chrome などのブラウザでは、フォルダーを「アップロード」するかどうか聞かれることがありますが、これはページに読み込みを許可するという意味の、ブラウザ側の表現です。'],
      ['web-needs', 'ブラウザ版はどんな環境で動く？',
        'FF14をインストール済みのパソコンで動きます。スマートフォンやタブレットには、読み込むゲームのフォルダーがありません。最初のコンテンツの準備には、高速なパソコンで約3分かかり、約350 MBの空き容量を使います。これとは別に、初回だけ100 MB強のダウンロードがあります。今のところ、動作を試したのは Chrome や Edge と同じ Chromium 系のブラウザだけです。'],
      ['server', 'プラグインを使ってもアカウントは安全？',
        '戦闘は自分のパソコンの中で動きます。FluffySim は、シミュレーションの内容がゲームのサーバーに届かないように作られています。ただし、これは保護のための仕組みで、使ってもリスクがまったくないと約束するものではありません。シミュレーション中は、パーティの変更やレディチェックなど、通常のオンラインの動きの一部が、退出するまで表示されないことがあります。'],
      ['real', '本物とまったく同じ？',
        'すべてが同じではありません。「検証済み」のギミックは、タイミング、位置、担当の割り当てを実際のコンテンツの記録と照合しています。ダメージやタイミングの一部はまだおおよそのもので、使えるアクションもギミックに関係するものだけです。スキル回し全体の練習はできません。'],
      ['offline', 'ログインせずに練習できる？',
        'できます。プラグインを読み込んだ状態でタイトル画面までログアウトし、10秒待ってから <b>FluffySim offline mode</b> を選びます。初めて使う前にキャラクター設定をバックアップし、<a href="https://github.com/KathyAuteberry/FluffySim/blob/master/docs/user-guide/ja/README.md#タイトル画面からのオフライン練習">オフラインモードの仕組み</a>を読んでおいてください。'],
      ['anomech', 'AnoMech を使っています。乗り換えられる？',
        'できます。FluffySim を導入する前に AnoMech を無効にしてください。設定は初回起動時に引き継がれます。詳しくは<a href="https://github.com/KathyAuteberry/FluffySim/blob/master/docs/user-guide/ja/INSTALLATION.md#anomech-からの移行">移行の手順</a>をご覧ください。'],
      ['help', '不具合を見つけたとき、コンテンツが足りないときは？',
        '<a href="https://github.com/KathyAuteberry/FluffySim/issues">GitHub</a> で、コンテンツ、自分のロール、攻略法を添えて報告してください。まだ対応していないコンテンツについては、<a href="https://github.com/KathyAuteberry/FluffySim/blob/master/CONTRIBUTING.ja.md">協力の方法</a>をご覧ください。'],
    ],
  },

  closing: {
    title: '7体のボットが<wbr>待っています',
    text: 'いつまででも待てます。ボットなので。',
  },

  shots: {
    todo: 'スクリーンショット準備中',
    enlarge: '原寸で表示',
    close: '閉じる',
    learn: ['プラグイン版の Learn Mode', 'ゲーム内の Learn Mode。地面のリングと矢印、次の動きを示すパネルが表示されています。'],
    window: ['宿屋の個室で開いた FluffySim のウィンドウ', '宿屋の個室で開いた FluffySim のウィンドウ。絶妖星乱舞の「Forsaken」と攻略法が選ばれています。'],
    web: ['ブラウザで動く絶もうひとつの未来', 'ブラウザで絶もうひとつの未来を動かしている FluffySim Web。'],
  },

  footer: {
    credit: 'FluffySim は Kathy Auteberry と協力者が制作しています。<a href="https://github.com/anomek/AnoMech">Anomek と協力者による AnoMech</a> を土台に、<a href="https://github.com/Evernow/AnoMech">Evernow のフォーク</a>と <a href="https://github.com/Asunnya/AsuMech">AsuMech</a> の成果を取り入れています。',
    licence: '<a href="https://github.com/KathyAuteberry/FluffySim">ソースコード</a>は <a href="https://github.com/KathyAuteberry/FluffySim/blob/master/docs/legal/LICENSE.md">AGPL-3.0-or-later</a> ライセンスで公開しています。<a href="https://github.com/KathyAuteberry/FluffySim/blob/master/docs/legal/THIRD-PARTY-NOTICES.md">第三者の著作物に関する表示</a>もご覧ください。',
    legal: 'スクウェア・エニックスとは関係のない、独立したコミュニティのプロジェクトです。FINAL FANTASY XIV とそのゲーム素材の権利は、それぞれの権利者に帰属します。',
    privacy: 'このページはトラッカーを使わず、ほかのサイトから何も読み込みません。',
  },
};
