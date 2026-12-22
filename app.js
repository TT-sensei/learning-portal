"use strict";
/* 教材データ（ITEMS / CARD_IMAGE_OVERRIDES）は data.js を読み込む */
var PORTAL_BASE = "./";
var NAVI_BASE = "https://tt-sensei.github.io/navi-character-/assets/web/characters/";

/* テーマ棚の並び（公開版ポータルの GROUP_THEME_ORDER と同じ） */
var THEME_ORDER = {
  "国語": ["漢字・もじ・ローマ字", "読む・音読", "ことば", "書く・話す"],
  "算数": ["計算", "小数", "分数", "割合と比", "図形", "量と単位", "数としくみ"],
  "社会": ["歴史", "地理・地域", "産業", "公民・くらし"],
  "教科をこえて": ["自学・記録", "考える・クエスト", "学級・くらし"]
};

/* 教科の担当（そら国語・かい算数・さく理科・つき社会・なみ探究・りく総合案内） */
var GUIDES = {
  "国語": { id:"sora", name:"そら", color:"#c65d7b", tint:"#fbeef2",
    catch:"読む・書く・言葉", face:"02-happy", pose:"greeting",
    line:"言葉のしくみや物語を、じっくり味わっていこう。" },
  "算数": { id:"kai", name:"かい", color:"#3a7bd5", tint:"#eaf1fc",
    catch:"計算・図形・考える", face:"10-confident", pose:"pointing",
    line:"「なぜそうなるか」が見えてくると面白いよ。どこから進める？" },
  "理科": { id:"saku", name:"さく", color:"#35936b", tint:"#e9f5ef",
    catch:"実験・観察・自然", face:"02-happy", pose:"soft-wave",
    line:"予想してから確かめると、気づきが増えるよ。気になる単元をどうぞ。" },
  "社会": { id:"tsuki", name:"つき", color:"#cf8438", tint:"#fdf1e3",
    catch:"歴史・地理・くらし", face:"02-happy", pose:"hands-on-hips",
    line:"時代や場所をたどりながら、くらしのしくみをのぞいてみよう。" },
  "教科をこえて": { id:"nami", name:"なみ", color:"#7a68c9", tint:"#efecfa",
    catch:"教科をこえて考える・調べる・つくる", face:"01-normal-smile", pose:"reaching-out",
    line:"ひとつの教科におさまらない問いを、自分のやり方で追いかけてみよう。" }
};
var RIKU = { id:"riku", name:"りく", color:"#2b4c7e", tint:"#e8eef7", face:"02-happy", pose:"reaching-out" };

/* 学年の担当（男女交互：1年りく・2年さく・3年そら・4年つき・5年かい・6年なみ） */
var GRADE_GUIDES = [
  { grade:"1", id:"riku",  name:"りく", color:"#2b4c7e", tint:"#e8eef7", face:"02-happy",       pose:"reaching-out",  celebrate:"correct",      role:"総合案内・新着", line:"1ねんせいの へやへ ようこそ。きになる ものから ひらいてみてね。" },
  { grade:"2", id:"saku",  name:"さく", color:"#35936b", tint:"#e9f5ef", face:"02-happy",       pose:"soft-wave",     celebrate:"heart-hands",  role:"理科の案内",     line:"2ねんせいの 教材を まとめたよ。どれから ためしてみようか。" },
  { grade:"3", id:"sora",  name:"そら", color:"#c65d7b", tint:"#fbeef2", face:"02-happy",       pose:"greeting",      celebrate:"jumping",      role:"国語の案内",     line:"3年生の棚だよ。ことばや発見を、ゆっくり広げていこう。" },
  { grade:"4", id:"tsuki", name:"つき", color:"#cf8438", tint:"#fdf1e3", face:"02-happy",       pose:"hands-on-hips", celebrate:"peace-sign",   role:"社会の案内",     line:"4年生の教材はこちら。身の回りから世界へ、目が広がるよ。" },
  { grade:"5", id:"kai",   name:"かい", color:"#3a7bd5", tint:"#eaf1fc", face:"10-confident",   pose:"pointing",      celebrate:"quiet-victory", role:"算数の案内",    line:"5年生は考えごたえがあるね。ひとつずつ確かめていけば大丈夫。" },
  { grade:"6", id:"nami",  name:"なみ", color:"#7a68c9", tint:"#efecfa", face:"01-normal-smile", pose:"reaching-out", celebrate:"waving",       role:"探究の案内",     line:"6年生のまとめと探究の棚だよ。自分で調べて考える教材もどうぞ。" }
];
/* 教科の入口は全部同じ大きさで、この並び */
var SUBJECT_ORDER = ["国語", "算数", "理科", "社会", "生活科", "英語", "音楽", "図工", "体育", "家庭科", "教科をこえて"];
var SUBJECT_INFO = {
  "生活科": { icon:"https://tt-sensei.github.io/navi-character-/assets/web/items/mushimegane.webp", zoom:true, mark:"生", color:"#58a6d6", tint:"#e8f3fb", catch:"まち・自然・くらし", line:"まちや しぜんに 目をむけて、たくさんの 発見を あつめよう。" },
  "英語":   { icon:"https://tt-sensei.github.io/navi-character-/assets/web/items/chikyugi.webp", mark:"英", color:"#5b8dd9", tint:"#ebf1fc", catch:"英語にチャレンジ", line:"まずは音や言い回しから。少しずつ慣れていこう。" },
  "音楽":   { icon:"https://tt-sensei.github.io/navi-character-/assets/web/items/tambourine.webp", mark:"音", color:"#8a6fc9", tint:"#f1ecfb", catch:"リズムと音を楽しむ", line:"耳をすませて、リズムや音色を感じてみよう。" },
  "図工":   { icon:"https://tt-sensei.github.io/navi-character-/assets/web/items/enogu.webp", zoom:true, mark:"図", color:"#c96a9e", tint:"#fbeef5", catch:"つくる・表す", line:"手を動かしながら、思いついた形を試してみよう。" },
  "体育":   { icon:"https://tt-sensei.github.io/navi-character-/assets/web/items/soccer-ball.webp", mark:"体", color:"#4f9e57", tint:"#eaf5ec", catch:"体を動かす", line:"コツをつかみながら、自分のペースで体を動かそう。" },
  "家庭科": { icon:"https://tt-sensei.github.io/navi-character-/assets/web/items/apron.webp", mark:"家", color:"#d97b4f", tint:"#fdf0e7", catch:"料理・くらしの工夫", line:"毎日のくらしにそのまま生きる工夫を、見つけていこう。" },
  "その他": { mark:"他", color:"#7186a0", tint:"#edf1f6", catch:"先生向け・素材", line:"先生向けの道具と素材はこちら。" }
};

/* おすすめ入口（学習の目的から探す）。keys は repo|path */
var PURPOSES = [
  { id:"kiso-keisan", title:"基礎計算をれんしゅう", catch:"たし算から筆算まで", guide:"算数",
    quote:"まちがえたら、とっくんで取り返そう。",
    line:"計算の基礎を集めたよ。まちがえたら、とっくんで取り返そう。",
    keys:["tashi-hiki|","kuku-battle-|","tashizan-hissan|","hikizan-hissan|","magical-kakezan|",
          "warizanland|","warizanbattle|","hyakumasu|","keisan-fantasy|","core-numberbattle|"] },
  { id:"yomu", title:"読む力をつける", catch:"文章から答えを見つける", guide:"国語",
    quote:"根拠になる文を探してみてね。",
    line:"読む力をつける教材だよ。根拠になる文を探してみてね。",
    keys:["yomu-tanken|","yomitoku-kaidan|","ondoku|","setsuzokushi|","LIAR-EYE|","kotorabo|"] },
  { id:"jikken", title:"実験・観察をたのしむ", catch:"理科ラボと顕微鏡", guide:"理科",
    quote:"予想して、ためして、確かめよう。",
    line:"実験と観察の教材だよ。予想して、ためして、確かめよう。",
    keys:["rika3nen|","rika4nen|","rika5nen|","rika6nen|","kenbikyo|"] },
  { id:"tanken", title:"社会をたんけんする", catch:"まち・産業・都道府県", guide:"社会",
    quote:"人のくらしとつながっているよ。",
    line:"社会をたんけんする教材だよ。人のくらしとつながっているよ。",
    keys:["seikatumatitanken|","3nensyakai|","chizu-tanken|","todoufuken|",
          "shizukuchan|","gomishorijyo|","rekisijinbutu|"] },
  { id:"kanji", title:"漢字・もじをおぼえる", catch:"漢字・かな・ローマ字", guide:"国語",
    quote:"パーツと読みから集めていこう。",
    line:"漢字ともじの教材だよ。パーツと読みから集めていこう。",
    keys:["kanji-shikumi-lab|","kanjiapp|","kanjirensyu|","jyukugo-sort|","hiraganakatakana|","typing|"] },
  { id:"tsukuru", title:"考えて、つくる", catch:"思考ツール・制作・プログラミング", guide:"教科をこえて",
    quote:"図にしたり、作ったりしてみてね。",
    line:"考えて、つくる教材だよ。図にしたり、作ったりしてみてね。",
    keys:["THINK-LAB|","code-quest|","1mon-1tou|","moyo-maker|","pixel-art-maker|","rhythm-uchi-land|"] }
];

/* 先生の道具箱の棚分け */
var TOOLBOX_SHELVES = [
  { title:"授業・教室で使う", note:"授業の進行と、教室運営の道具",
    repos:["digital-textbook-launcher", "gakkatu", "furikaeri", "THINK-LAB", "wakuwaku-shimei", "kyushoku-timer", "checker"] },
  { title:"先生の事務", note:"週案・勤務・目標など、事務まわり",
    repos:["jisukakuninkun", "kinmukanri", "kangomokuhyo"] },
  { title:"教材をつくる", note:"プリント・問題・シール・ファイルの作成",
    repos:["print-maker", "wordpuzzles-", "pdf-kit", "navi-sticker-maker", "shojo-maker", "calendar-maker"] },
  { title:"素材を探す", note:"そのまま使える画像・音・バッジ",
    repos:["navi-character-", "edu-assets", "sounds-recipe-"] },
  { title:"教材制作の共通基盤", note:"教材の土台になる部品と仕組み",
    repos:["edu-kit", "edu-components", "edu-effects"] }
];

/* ===== 保存（公開版ポータルと同じキー・形式） ===== */
var GRADE_KEY = "edu:learning-portal:mygrade";
var FAVORITES_KEY = "tt-sensei-learning-portal-favorites-v2";
var RECENT_KEY = "learningPortal.recent.v1";

function loadJSON(key, fallback) {
  try { var v = JSON.parse(localStorage.getItem(key)); return v === null ? fallback : v; }
  catch (e) { return fallback; }
}
function saveJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }

var grade = loadJSON(GRADE_KEY, "all");
if (["all","1","2","3","4","5","6"].indexOf(grade) === -1) grade = "all";

function itemKey(item) { return item.repo + "|" + (item.path || ""); }
function itemByKey(key) {
  return ITEMS.find(function (it) { return itemKey(it) === key; });
}
/* お気に入りは教材単位（repo|path）。
   旧形式（repoのみ）の保存値は、そのrepoの全教材として解釈して移行する（登録を消さない）。 */
var favoritesCache = null;
function getFavorites() {
  if (favoritesCache) return favoritesCache;
  var raw = loadJSON(FAVORITES_KEY, []);
  var set = new Set();
  (Array.isArray(raw) ? raw : []).forEach(function (v) {
    if (typeof v !== "string" || !v) return;
    if (v.indexOf("|") !== -1) {
      if (itemByKey(v)) set.add(v);
    } else {
      ITEMS.forEach(function (it) { if (it.repo === v) set.add(itemKey(it)); });
    }
  });
  favoritesCache = set;
  var migrated = Array.from(set);
  if (JSON.stringify(raw) !== JSON.stringify(migrated)) saveJSON(FAVORITES_KEY, migrated);
  return set;
}
function toggleFavorite(key) {
  var favs = getFavorites();
  if (favs.has(key)) favs.delete(key); else favs.add(key);
  saveJSON(FAVORITES_KEY, Array.from(favs));
  return favs.has(key);
}
function getRecents() {
  var v = loadJSON(RECENT_KEY, []);
  if (!Array.isArray(v)) return [];
  return v.map(itemByKey).filter(Boolean);
}
function recordRecent(item) {
  var k = itemKey(item);
  var arr = loadJSON(RECENT_KEY, []);
  if (!Array.isArray(arr)) arr = [];
  arr = arr.filter(function (x) { return x !== k; });
  arr.unshift(k);
  saveJSON(RECENT_KEY, arr.slice(0, 8));
  renderHomeSections();
}

/* ===== データの見方 ===== */
function siteUrl(item) {
  var base = "https://tt-sensei.github.io/" + item.repo + "/";
  return item.path ? base + item.path : base;
}
function cardImageSrc(item) {
  var key = item.repo + ":" + (item.path || "");
  if (CARD_IMAGE_OVERRIDES[key]) return PORTAL_BASE + CARD_IMAGE_OVERRIDES[key];
  if (CARD_IMAGE_OVERRIDES[item.repo]) return PORTAL_BASE + CARD_IMAGE_OVERRIDES[item.repo];
  return PORTAL_BASE + "assets/" + item.repo + ".jpg";
}
function isStudentItem(item) {
  return (item.category === "教材" || item.student) && !item.foundation &&
    !(/先生向け/.test(item.grade) && !item.student);
}
function roomItems(subject) {
  return ITEMS.filter(function (it) { return it.subject === subject && isStudentItem(it); });
}
function gradeMatches(item, selected) {
  if (selected === "all") return true;
  var label = String(item.grade || "");
  if (/小学生/.test(label) && !/先生向け・共通素材/.test(label)) return true;
  var grades = {};
  var rest = label.replace(/(\d+)\s*[〜～-]\s*(\d+)\s*年生/g, function (m, a, b) {
    for (var g = Number(a); g <= Number(b); g++) grades[g] = true;
    return " ";
  });
  var single;
  var re = /(\d+)\s*年生/g;
  while ((single = re.exec(rest)) !== null) grades[Number(single[1])] = true;
  return !!grades[Number(selected)];
}
function esc(s) {
  return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
    .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
}
function faceSrc(id, face) { return NAVI_BASE + id + "/expressions/" + face + ".webp"; }
function poseSrc(id, pose) { return NAVI_BASE + id + "/fullbody/" + pose + ".webp"; }
function subjLabel(subject) { return subject === "教科をこえて" ? "探究・総合" : subject; }
function subjectStyle(subject) {
  var g = GUIDES[subject];
  if (g) return { color:g.color, tint:g.tint };
  var info = SUBJECT_INFO[subject] || SUBJECT_INFO["その他"];
  return { color:info.color, tint:info.tint };
}
/* カードの代替表示や案内に使う担当キャラ */
function guideForItem(item) {
  var g = GUIDES[item.subject];
  if (g) return { id:g.id, name:g.name, color:g.color, tint:g.tint, img:faceSrc(g.id, g.face) };
  if (!isStudentItem(item)) {
    return { id:"shin", name:"しん", color:"#4a7a5b", tint:"#e9f0e9", img:poseSrc("shin", "standing") };
  }
  return { id:RIKU.id, name:RIKU.name, color:RIKU.color, tint:RIKU.tint, img:faceSrc(RIKU.id, RIKU.face) };
}

/* ナビキャラ画像が読めないときは、壊れたアイコンやalt文字を残さず、
   名前の頭文字の丸に置き換える（教材カード画像はカード側の代替表示が受け持つ）。 */
document.addEventListener("error", function (e) {
  var img = e.target;
  if (!img || img.tagName !== "IMG") return;
  if (img.classList.contains("card-img")) return;
  if (img.classList.contains("subj-icon")) { img.remove(); return; }
  if (img.classList.contains("hero-art-img")) {
    var fig = document.getElementById("heroArt");
    if (fig) fig.classList.add("art-fallback");
    img.remove();
    return;
  }
  var label = img.getAttribute("data-fallback-label") ||
    (img.getAttribute("alt") || "").trim().charAt(0) || "・";
  var span = document.createElement("span");
  span.className = img.className + " navi-fallback";
  span.textContent = label;
  span.setAttribute("aria-hidden", "true");
  img.replaceWith(span);
}, true);

/* ===== カード ===== */
var HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8Z"/></svg>';
var EXTERNAL_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>';
function cardHtml(item) {
  var key = itemKey(item);
  var fav = getFavorites().has(key);
  var style = subjectStyle(item.subject);
  var guide = guideForItem(item);
  var label = subjLabel(item.subject);
  var favLabel = "「" + item.name + "」を" + (fav ? "お気に入りから外す" : "お気に入りに入れる");
  return '<article class="card" style="--c:' + style.color + ';--tint:' + style.tint + '">' +
    '<a class="card-link" href="' + esc(siteUrl(item)) + '" target="_blank" rel="noopener" data-recent="' + esc(key) + '">' +
      '<span class="card-thumb">' +
        '<span class="thumb-fallback" aria-hidden="true">' +
          '<img class="fallback-face" src="' + esc(guide.img) + '" alt="" loading="lazy" decoding="async" ' +
            'data-fallback-label="' + esc(guide.name.charAt(0)) + '" style="--c:' + guide.color + ';--tint:' + guide.tint + '">' +
          '<span class="fallback-name">' + esc(item.name) + '</span>' +
          '<span class="fallback-subj">' + esc(label) + (item.theme ? "・" + esc(item.theme) : "") + '</span>' +
        '</span>' +
        (item.new ? '<span class="new-badge">NEW</span>' : "") +
        /* 教材名はすぐ下のテキストで読めるので、画像altは空にして重複を避ける */
        '<img class="card-img" src="' + esc(cardImageSrc(item)) + '" alt="" ' +
          'loading="lazy" decoding="async" onerror="this.remove()">' +
      '</span>' +
      '<span class="card-body">' +
        '<span class="card-name">' + esc(item.name) + '</span>' +
        '<span class="card-meta"><span class="grade-tag">' + esc(item.grade) + '</span>' +
        '<span class="subj-tag">' + esc(label) + (item.theme ? "・" + esc(item.theme) : "") + '</span></span>' +
        '<span class="card-desc">' + esc(item.desc) + '</span>' +
        '<span class="sr-only">（新しいタブで開きます）</span>' +
      '</span>' +
    '</a>' +
    '<div class="card-foot">' +
      '<button class="heart-btn" type="button" data-fav="' + esc(key) + '" aria-pressed="' + fav + '" ' +
        'aria-label="' + esc(favLabel) + '" title="' + esc(favLabel) + '">' + HEART_SVG + '</button>' +
      '<a class="open-mark" href="' + esc(siteUrl(item)) + '" target="_blank" rel="noopener" ' +
        'data-recent="' + esc(key) + '" aria-hidden="true" tabindex="-1">' +
        '<span class="open-long">新しいタブで開く</span><span class="open-short">新しいタブ</span>' + EXTERNAL_SVG + '</a>' +
    '</div></article>';
}
function gridHtml(list) {
  return '<div class="card-grid">' + list.map(cardHtml).join("") + "</div>";
}
function emptyNoteHtml(faceId, face, name, text, extra) {
  return '<div class="empty-note"><img src="' + faceSrc(faceId, face) + '" alt="' + esc(name) + '">' +
    "<span>" + text + "</span>" + (extra || "") + "</div>";
}

/* ===== トップ ===== */
function renderHeroStats() {
  var newCount = ITEMS.filter(function (i) { return i.new; }).length;
  document.getElementById("heroStats").innerHTML =
    '<span class="stat-chip">教材・ツール <b>' + ITEMS.length + '</b> 件</span>' +
    '<span class="stat-chip">案内役 <b>6</b> 人</span>' +
    '<span class="stat-chip">新着 <b>' + newCount + '</b> 件</span>';
  document.getElementById("footCount").textContent = ITEMS.length;
  document.getElementById("allBannerTitle").textContent = ITEMS.length + "件を見渡す";
}
/* 学年を選ぶと、担当が前に出て反応する */
function renderHeroGuide() {
  var el = document.getElementById("heroGuide");
  if (grade === "all") {
    el.innerHTML =
      '<img class="guide-face" src="' + faceSrc("riku", "02-happy") + '" alt="りく" width="54" height="54">' +
      '<p class="bubble" style="margin:0">まずは自分の学年を選んでみてね。あう教材を見つけやすくなるよ。</p>';
    return;
  }
  var g = GRADE_GUIDES.filter(function (x) { return x.grade === grade; })[0];
  el.innerHTML =
    '<img class="guide-face" src="' + faceSrc(g.id, "08-celebrating") + '" alt="' + esc(g.name) + '" width="54" height="54" ' +
      'style="--c:' + g.color + ';--tint:' + g.tint + '">' +
    '<p class="bubble" style="margin:0">' + grade + '年生だね。担当は' + esc(g.name) + 'だよ。' +
    '<a href="#/grade/' + grade + '">' + grade + '年生の教材を見る →</a></p>';
}
function gradeItems(g) {
  return ITEMS.filter(function (it) { return isStudentItem(it) && gradeMatches(it, g); });
}
function renderGradeEntrances() {
  document.getElementById("gradeEntrances").innerHTML = GRADE_GUIDES.map(function (g) {
    var n = gradeItems(g.grade).length;
    var selected = grade === g.grade;
    var img = selected
      ? '<img class="pose-img" src="' + poseSrc(g.id, g.celebrate) + '" alt="' + esc(g.name) + '">'
      : '<img src="' + faceSrc(g.id, g.face) + '" alt="' + esc(g.name) + '" width="88" height="96">';
    return '<button class="grade-entrance" type="button" data-grade-entrance="' + g.grade + '" aria-pressed="' + selected + '" ' +
      'style="--c:' + g.color + ';--tint:' + g.tint + '" ' +
      'aria-label="' + g.grade + '年生のページへ（担当 ' + esc(g.name) + '、' + n + ' 件）">' +
      (selected ? '<span class="selected-badge">えらんだ学年</span>' : "") +
      '<span class="face-wrap">' + img + '</span>' +
      '<span class="grade-name">' + g.grade + '年生</span>' +
      '<span class="who">' + esc(g.name) + '</span>' +
      '<span class="room-count">' + n + ' 件</span>' +
      '<span class="role">' + esc(g.role) + '</span>' +
      '<span class="grade-go"><span class="grade-go-full">' + g.grade + '年生のページへ →</span>' +
        '<span class="grade-go-short">ページへ →</span></span>' +
    "</button>";
  }).join("");
  document.getElementById("gradeSelectedNote").innerHTML = grade !== "all"
    ? '<button class="text-btn" type="button" data-grade-all="1">ぜんぶ見る</button>' : "";
}
function purposeItems(p) {
  return p.keys.map(itemByKey).filter(Boolean);
}
function renderPurposeEntrances() {
  document.getElementById("purposeEntrances").innerHTML = PURPOSES.map(function (p) {
    var g = GUIDES[p.guide];
    var list = purposeItems(p).filter(function (it) { return gradeMatches(it, grade); });
    return '<button class="purpose-entrance" type="button" data-purpose="' + p.id + '" ' +
      'style="--c:' + g.color + ';--tint:' + g.tint + '" ' +
      'aria-label="おすすめ「' + esc(p.title) + '」を見る（' + list.length + ' 件、案内 ' + esc(g.name) + '）">' +
      '<span class="subj-top">' +
        '<img class="subj-face" src="' + faceSrc(g.id, g.face) + '" alt="" width="44" height="44" data-fallback-label="' + esc(g.name.charAt(0)) + '">' +
        '<span class="subj-count">' + list.length + ' 件</span></span>' +
      '<span class="purpose-title">' + esc(p.title) + '</span>' +
      '<span class="purpose-catch">' + esc(p.catch) + '</span>' +
      '<span class="purpose-quote"><b>' + esc(g.name) + '：</b>' + esc(p.quote) + '</span>' +
    "</button>";
  }).join("");
}
function renderSubjectEntrances() {
  var html = SUBJECT_ORDER.map(function (subject) {
    var g = GUIDES[subject];
    var info = SUBJECT_INFO[subject];
    var style = subjectStyle(subject);
    var n = roomItems(subject).filter(function (it) { return gradeMatches(it, grade); }).length;
    var catchText = g ? g.catch : info.catch;
    var top = g
      ? '<img class="subj-face" src="' + faceSrc(g.id, g.face) + '" alt="" width="44" height="44" data-fallback-label="' + esc(g.name.charAt(0)) + '">'
      : '<span class="subj-mark" aria-hidden="true">' + esc(info.mark) +
        (info.icon ? '<img class="subj-icon' + (info.zoom ? " zoom" : "") + '" src="' + info.icon + '" alt="" width="44" height="44" loading="lazy">' : "") +
        "</span>";
    return '<button class="subject-entrance" type="button" data-room="' + esc(subject) + '" ' +
      'style="--c:' + style.color + ';--tint:' + style.tint + '" ' +
      'aria-label="' + esc(subjLabel(subject)) + 'の部屋へ（' + n + ' 件' + (g ? "、担当 " + esc(g.name) : "") + '）">' +
      '<span class="subj-top">' + top + '<span class="subj-count">' + n + ' 件</span></span>' +
      '<span class="subj-name">' + esc(subjLabel(subject)) + "</span>" +
      '<span class="subj-catch">' + esc(catchText) + "</span>" +
      '<span class="subj-guide">部屋へ →</span>' +
    "</button>";
  }).join("");
  var newCount = ITEMS.filter(function (i) { return i.new; }).length;
  html += '<button class="subject-entrance" type="button" data-goto-new="1" style="--c:#2b4c7e;--tint:#e8eef7" ' +
    'aria-label="新着教材へ（担当 りく）">' +
    '<span class="subj-top"><img class="subj-face" src="' + faceSrc("riku", "04-idea") + '" alt="" width="44" height="44" data-fallback-label="り">' +
    '<span class="subj-count">新着 ' + newCount + ' 件</span></span>' +
    '<span class="subj-name">新着・総合案内</span>' +
    '<span class="subj-catch">入口と新着の案内</span>' +
    '<span class="subj-guide">新着へ →</span></button>';
  document.getElementById("subjectEntrances").innerHTML = html;
}
function renderEntrances() {
  renderHeroGuide();
  renderGradeEntrances();
  renderPurposeEntrances();
  renderSubjectEntrances();
}
var HOME_LIMIT = 6;
var homeExpanded = { fav: false, new: false };
function limitedGrid(list, key, label) {
  var shown = homeExpanded[key] ? list : list.slice(0, HOME_LIMIT);
  var html = gridHtml(shown);
  if (!homeExpanded[key] && list.length > HOME_LIMIT) {
    html += '<div class="more-row"><button class="more-btn" type="button" data-expand="' + key + '">' +
      label + '（全 ' + list.length + ' 件）</button></div>';
  }
  return html;
}
function renderHomeSections() {
  var recents = getRecents().slice(0, HOME_LIMIT);
  document.getElementById("recentCount").textContent = recents.length ? recents.length + " 件" : "";
  document.getElementById("recentClear").hidden = !recents.length;
  document.getElementById("recentBody").innerHTML = recents.length
    ? gridHtml(recents)
    : emptyNoteHtml("riku", "01-normal-smile", "りく",
        "まだ履歴がありません。教材を開くと、ここに並びます。");

  var favKeys = getFavorites();
  var favs = ITEMS.filter(function (it) { return favKeys.has(itemKey(it)); });
  document.getElementById("favCount").textContent = favs.length ? favs.length + " 件" : "";
  document.getElementById("favBody").innerHTML = favs.length
    ? limitedGrid(favs, "fav", "お気に入りをぜんぶ見る")
    : emptyNoteHtml("nami", "01-normal-smile", "なみ",
        "カードのハートを押すと、お気に入りがここに集まります。");

  var news = ITEMS.filter(function (it) { return it.new; });
  document.getElementById("newCount").textContent = news.length + " 件";
  var examples = news.slice(0, 2).map(function (it) { return "「" + it.name + "」"; }).join("や");
  document.getElementById("newGuide").innerHTML =
    '<img src="' + faceSrc("riku", "04-idea") + '" alt="りく">' +
    '<span class="bubble">' + esc(examples) + 'など、新しく仲間入りした' + news.length +
    '件だよ。気になるものから開いてみて。</span>';
  document.getElementById("newGrid").innerHTML = limitedGrid(news, "new", "新着をぜんぶ見る");
}

/* ===== 部屋などの共通部品 ===== */
function backBtnHtml() {
  return '<button class="back-btn" type="button" data-home="1">← トップへ戻る</button>';
}
function gradeFilterNoteHtml(shown, total) {
  if (grade === "all") return "";
  return '<div class="filter-note"><span>学年「' + grade + '年生」で絞っています（' +
    shown + " / " + total + ' 件）。</span>' +
    '<button type="button" data-grade-all="1">ぜんぶ見る</button></div>';
}
function roomHeroHtml(opts) {
  return '<div class="room-hero" style="--tint:' + opts.tint + '">' + opts.imgs +
    "<div><h1>" + esc(opts.title) + "</h1>" +
    '<p class="room-sub">' + opts.sub + "</p>" + opts.bubbles + "</div></div>";
}
function guideImgHtml(id, pose, name, pair) {
  return '<img class="guide-img' + (pair ? " pair" : "") + '" src="' + poseSrc(id, pose) +
    '" alt="' + esc(name) + '">';
}
function filteredSubText(guideName, total, shown) {
  return "案内：" + esc(guideName) + " ／ 全 " + total + " 件" +
    (grade !== "all" ? "（" + grade + "年生向け " + shown + " 件を表示中）" : "");
}

/* ===== 教科の部屋 ===== */
function roomHtml(subject) {
  var all = roomItems(subject);
  var list = all.filter(function (it) { return gradeMatches(it, grade); });
  var g = GUIDES[subject];
  var style = subjectStyle(subject);
  var label = subjLabel(subject);
  var hero;
  if (g) {
    hero = roomHeroHtml({
      tint: style.tint, imgs: guideImgHtml(g.id, g.pose, g.name),
      title: label + "の部屋",
      sub: filteredSubText(g.name, all.length, list.length),
      bubbles: '<p class="bubble" style="margin:0">' + esc(g.line) + "</p>"
    });
  } else {
    hero = roomHeroHtml({
      tint: style.tint, imgs: guideImgHtml("riku", "reaching-out", "りく"),
      title: label + "の部屋",
      sub: filteredSubText("りく（総合）", all.length, list.length),
      bubbles: '<p class="bubble" style="margin:0">' +
        esc((SUBJECT_INFO[subject] || {}).line || "こっちだよ。気になるものから開いてみて。") + "</p>"
    });
  }
  var themes = (THEME_ORDER[subject] || []).slice();
  list.forEach(function (it) {
    if (it.theme && themes.indexOf(it.theme) === -1) themes.push(it.theme);
  });
  var shelves = "";
  if (!list.length) {
    shelves = '<div style="margin-top:28px">' + emptyNoteHtml("riku", "03-thinking", "りく",
      "この学年向けの教材はまだありません。「ぜんぶ見る」で全学年分を表示できます。") + "</div>";
  } else if (themes.length > 1) {
    themes.forEach(function (theme) {
      var inTheme = list.filter(function (it) { return it.theme === theme; });
      if (!inTheme.length) return;
      shelves += '<section class="shelf" style="--c:' + style.color + '">' +
        '<div class="shelf-head"><h3>' + esc(theme) + '</h3><span class="count">' + inTheme.length + ' 件</span></div>' +
        gridHtml(inTheme) + "</section>";
    });
    var noTheme = list.filter(function (it) { return !it.theme; });
    if (noTheme.length) {
      shelves += '<section class="shelf" style="--c:' + style.color + '">' +
        '<div class="shelf-head"><h3>そのほか</h3><span class="count">' + noTheme.length + ' 件</span></div>' +
        gridHtml(noTheme) + "</section>";
    }
  } else {
    shelves = '<section class="shelf" style="--c:' + style.color + '">' + gridHtml(list) + "</section>";
  }
  return backBtnHtml() + hero + gradeFilterNoteHtml(list.length, all.length) + shelves;
}

/* ===== 学年のページ ===== */
function gradeHtml(g) {
  var guide = GRADE_GUIDES.filter(function (x) { return x.grade === g; })[0];
  var list = gradeItems(g);
  var hero = roomHeroHtml({
    tint: guide.tint, imgs: guideImgHtml(guide.id, guide.celebrate, guide.name),
    title: g + "年生の教材",
    sub: "案内：" + esc(guide.name) + " ／ " + g + "年生向け " + list.length + " 件（教科ごとに並んでいます）",
    bubbles: '<p class="bubble" style="margin:0">' + esc(guide.line) + "</p>"
  });
  var shelves = SUBJECT_ORDER.map(function (subject) {
    var inSubject = list.filter(function (it) { return it.subject === subject; });
    if (!inSubject.length) return "";
    var style = subjectStyle(subject);
    return '<section class="shelf" style="--c:' + style.color + '">' +
      '<div class="shelf-head"><h3>' + esc(subjLabel(subject)) + '</h3><span class="count">' + inSubject.length + ' 件</span>' +
      '<button class="text-btn" type="button" data-room="' + esc(subject) + '" aria-label="' + esc(subjLabel(subject)) + 'の部屋へ">' +
      esc(subjLabel(subject)) + 'の部屋へ →</button></div>' +
      gridHtml(inSubject) + "</section>";
  }).join("");
  return backBtnHtml() + hero + shelves;
}

/* ===== おすすめのページ ===== */
function purposeHtml(id) {
  var p = PURPOSES.filter(function (x) { return x.id === id; })[0];
  if (!p) return backBtnHtml() + emptyNoteHtml("riku", "03-thinking", "りく", "そのおすすめは見つかりませんでした。");
  var g = GUIDES[p.guide];
  var all = purposeItems(p);
  var list = all.filter(function (it) { return gradeMatches(it, grade); });
  var hero = roomHeroHtml({
    tint: g.tint, imgs: guideImgHtml(g.id, g.pose, g.name),
    title: p.title,
    sub: filteredSubText(g.name, all.length, list.length),
    bubbles: '<p class="bubble" style="margin:0">' + esc(p.line) + "</p>"
  });
  var body = list.length
    ? '<section class="shelf" style="--c:' + g.color + '">' + gridHtml(list) + "</section>"
    : '<div style="margin-top:28px">' + emptyNoteHtml("riku", "03-thinking", "りく",
        "この学年向けの教材はまだありません。「ぜんぶ見る」で全学年分を表示できます。") + "</div>";
  return backBtnHtml() + hero + gradeFilterNoteHtml(list.length, all.length) + body;
}

/* ===== 先生の道具箱 ===== */
function teacherHtml() {
  var hero = roomHeroHtml({
    tint: "#e9f0e9",
    imgs: guideImgHtml("shin", "standing", "しん先生", true) + guideImgHtml("rin", "standing", "りん先生", true),
    title: "先生の道具箱",
    sub: "授業・教室・教材づくりの道具と、制作向け素材",
    bubbles: '<div class="bubble-stack">' +
      '<p class="bubble" style="margin:0"><span class="speaker">しん先生：</span>授業の準備や進行に使える道具をまとめました。</p>' +
      '<p class="bubble" style="margin:0"><span class="speaker">りん先生：</span>教室運営やプリントづくりにもお役立てください。</p>' +
      "</div>"
  });
  var shelves = TOOLBOX_SHELVES.map(function (shelf) {
    var list = shelf.repos.map(function (repo) {
      return ITEMS.find(function (it) { return it.repo === repo; });
    }).filter(Boolean);
    return '<section class="shelf" style="--c:#4a7a5b">' +
      '<div class="shelf-head"><h3>' + esc(shelf.title) + '</h3><span class="count">' + list.length + ' 件</span>' +
      '<span class="shelf-note">' + esc(shelf.note) + "</span></div>" +
      gridHtml(list) + "</section>";
  }).join("");
  return backBtnHtml() + hero + shelves;
}

/* ===== 絞り込みバー（検索・一覧で共通） ===== */
function chipHtml(attrs, label, count, pressed) {
  return '<button class="filter-chip" type="button" ' + attrs + ' aria-pressed="' + pressed + '">' +
    esc(label) + (count === null ? "" : '<span class="chip-count">' + count + "</span>") + "</button>";
}
function gradeChipsHtml() {
  var defs = [["all", "ぜんぶ"], ["1", "1年"], ["2", "2年"], ["3", "3年"], ["4", "4年"], ["5", "5年"], ["6", "6年"]];
  return '<div class="filter-group" role="group" aria-label="学年で絞る"><span class="filter-label">学年</span>' +
    defs.map(function (d) {
      return chipHtml('data-grade="' + d[0] + '"', d[1], null, grade === d[0]);
    }).join("") + "</div>";
}
function subjectChipsHtml(baseList, selected, attr) {
  var subjects = SUBJECT_ORDER.concat(["その他"]);
  var chips = chipHtml(attr + '="all"', "すべて", baseList.length, selected === "all");
  subjects.forEach(function (subject) {
    var n = baseList.filter(function (it) { return it.subject === subject; }).length;
    if (!n && selected !== subject) return;
    chips += chipHtml(attr + '="' + esc(subject) + '"', subjLabel(subject), n, selected === subject);
  });
  return '<div class="filter-group" role="group" aria-label="教科で絞る"><span class="filter-label">教科</span>' +
    chips + "</div>";
}

/* ===== 検索 ===== */
var searchSubject = "all";
var currentSearchQuery = "";
function searchMatches(query) {
  var q = query.trim().toLowerCase();
  return ITEMS.filter(function (it) {
    return [it.name, it.desc, it.subject, subjLabel(it.subject), it.grade, it.category, it.theme || ""]
      .join(" ").toLowerCase().indexOf(q) !== -1;
  });
}
function searchHtml(query) {
  var base = searchMatches(query);
  var gradeFiltered = base.filter(function (it) { return gradeMatches(it, grade); });
  var list = searchSubject === "all" ? gradeFiltered
    : gradeFiltered.filter(function (it) { return it.subject === searchSubject; });
  var filtering = grade !== "all" || searchSubject !== "all";
  var head = '<div class="page-head"><h1>「' + esc(query.trim()) + '」の検索結果</h1>' +
    "<p>" + (filtering
      ? list.length + " 件を表示中です（検索結果は " + base.length + " 件）。"
      : list.length + " 件見つかりました。") +
    "検索はすべての教材・ツールが対象です。学年と教科で絞れます。</p></div>";
  var bar = '<div class="filter-bar">' + gradeChipsHtml() +
    subjectChipsHtml(gradeFiltered, searchSubject, "data-search-subject") +
    (filtering
      ? '<div class="filter-group"><button class="filter-clear" type="button" data-clear-filters="1">絞り込みを外す</button></div>'
      : "") +
    "</div>";
  if (!base.length) {
    return backBtnHtml() + head + bar +
      '<div style="margin-top:24px">' + emptyNoteHtml("riku", "03-thinking", "りく",
        "見つかりませんでした。言葉を短くして試してみてください（例：「とけい」「分数」）。") + "</div>";
  }
  if (!list.length) {
    return backBtnHtml() + head + bar +
      '<div style="margin-top:24px">' + emptyNoteHtml("riku", "03-thinking", "りく",
        "絞り込みの条件にあう教材がありません。条件を外すと、すべて表示できます。",
        '<button class="more-btn" type="button" data-clear-filters="1">絞り込みを外す</button>') + "</div>";
  }
  return backBtnHtml() + head + bar + '<section class="shelf">' + gridHtml(list) + "</section>";
}

/* ===== ぜんぶの一覧（横断一覧） ===== */
var allType = "all";
var allSubject = "all";
var allLimit = 60;
var ALL_TYPES = ["教材", "ツール", "素材"];
function allHtml() {
  var gradeFiltered = ITEMS.filter(function (it) { return gradeMatches(it, grade); });
  var typeBase = allSubject === "all" ? gradeFiltered
    : gradeFiltered.filter(function (it) { return it.subject === allSubject; });
  var subjectBase = allType === "all" ? gradeFiltered
    : gradeFiltered.filter(function (it) { return it.category === allType; });
  var list = subjectBase.filter(function (it) {
    return allSubject === "all" || it.subject === allSubject;
  });
  var filtering = grade !== "all" || allType !== "all" || allSubject !== "all";
  var typeChips = '<div class="filter-group" role="group" aria-label="種類で絞る"><span class="filter-label">種類</span>' +
    chipHtml('data-all-type="all"', "すべて", typeBase.length, allType === "all") +
    ALL_TYPES.map(function (t) {
      var n = typeBase.filter(function (it) { return it.category === t; }).length;
      return chipHtml('data-all-type="' + t + '"', t, n, allType === t);
    }).join("") + "</div>";
  var head = '<div class="page-head"><h1>ぜんぶの一覧</h1>' +
    "<p>教材・ツール・素材の全 " + ITEMS.length + " 件" +
    (filtering ? "のうち、" + list.length + " 件を表示中です。" : "です。") +
    "種類・学年・教科で絞れます。</p></div>";
  var bar = '<div class="filter-bar">' + typeChips + gradeChipsHtml() +
    subjectChipsHtml(subjectBase, allSubject, "data-all-subject") +
    (filtering
      ? '<div class="filter-group"><button class="filter-clear" type="button" data-clear-filters="1">絞り込みを外す</button></div>'
      : "") +
    "</div>";
  if (!list.length) {
    return backBtnHtml() + head + bar +
      '<div style="margin-top:24px">' + emptyNoteHtml("riku", "03-thinking", "りく",
        "絞り込みの条件にあうものがありません。条件を外すと、すべて表示できます。",
        '<button class="more-btn" type="button" data-clear-filters="1">絞り込みを外す</button>') + "</div>";
  }
  var shown = list.slice(0, allLimit);
  var more = list.length > allLimit
    ? '<div class="more-row"><button class="more-btn" type="button" data-all-more="1">' +
      "つづきを見る（残り " + (list.length - allLimit) + " 件）</button></div>"
    : "";
  return backBtnHtml() + head + bar +
    '<section class="shelf">' + gridHtml(shown) + more + "</section>";
}

/* ===== 画面切り替え（ハッシュ） ===== */
var homeScrollY = 0;
var currentRoute = "home";
function showHome() {
  document.getElementById("view-home").hidden = false;
  document.getElementById("view-sub").hidden = true;
  currentRoute = "home";
  renderEntrances();
  renderHomeSections();
  window.scrollTo(0, homeScrollY);
}
function showSub(html, routeName, keepScroll) {
  if (currentRoute === "home") homeScrollY = window.scrollY;
  var y = window.scrollY;
  document.getElementById("view-home").hidden = true;
  var sub = document.getElementById("view-sub");
  sub.innerHTML = html;
  sub.hidden = false;
  currentRoute = routeName;
  window.scrollTo(0, keepScroll ? y : 0);
}
function renderCurrentSub(keepScroll) {
  if (currentRoute.indexOf("room:") === 0) {
    showSub(roomHtml(currentRoute.slice(5)), currentRoute, keepScroll);
  } else if (currentRoute.indexOf("purpose:") === 0) {
    showSub(purposeHtml(currentRoute.slice(8)), currentRoute, keepScroll);
  } else if (currentRoute === "search") {
    showSub(searchHtml(currentSearchQuery), "search", keepScroll);
  } else if (currentRoute === "all") {
    showSub(allHtml(), "all", keepScroll);
  } else if (currentRoute === "teacher") {
    showSub(teacherHtml(), "teacher", keepScroll);
  }
}
function route() {
  var hash = location.hash || "";
  var m;
  if ((m = hash.match(/^#\/grade\/([1-6])$/))) {
    if (grade !== m[1]) {
      grade = m[1];
      saveJSON(GRADE_KEY, grade);
      renderGradeChips();
      renderEntrances();
    }
    showSub(gradeHtml(m[1]), "grade:" + m[1]);
  } else if ((m = hash.match(/^#\/room\/(.+)$/))) {
    var subject = decodeURIComponent(m[1]);
    showSub(roomHtml(subject), "room:" + subject);
  } else if ((m = hash.match(/^#\/purpose\/([\w-]+)$/))) {
    showSub(purposeHtml(m[1]), "purpose:" + m[1]);
  } else if (hash === "#/teacher") {
    showSub(teacherHtml(), "teacher");
  } else if (hash === "#/all") {
    showSub(allHtml(), "all");
  } else if ((m = hash.match(/^#\/search\?q=(.*)$/))) {
    var q = decodeURIComponent(m[1]);
    currentSearchQuery = q;
    var input = document.getElementById("searchInput");
    if (input.value !== q) input.value = q;
    syncSearchBox();
    showSub(searchHtml(q), "search");
  } else {
    showHome();
  }
}
window.addEventListener("hashchange", route);

/* ===== 学年チップ ===== */
function renderGradeChips() {
  var defs = [["all", "ぜんぶ"], ["1", "1年"], ["2", "2年"], ["3", "3年"], ["4", "4年"], ["5", "5年"], ["6", "6年"]];
  document.getElementById("gradeChips").innerHTML = defs.map(function (d) {
    return '<button class="grade-chip" type="button" data-grade="' + d[0] + '" aria-pressed="' + (grade === d[0]) + '">' + d[1] + "</button>";
  }).join(" ");
}
function setGrade(next) {
  grade = next;
  saveJSON(GRADE_KEY, grade);
  renderGradeChips();
  renderEntrances();
  if (currentRoute.indexOf("grade:") === 0) {
    if (next === "all") location.hash = "#/";
    else if (next !== currentRoute.slice(6)) location.hash = "#/grade/" + next;
  } else if (currentRoute !== "home") {
    if (currentRoute === "all") allLimit = 60;
    renderCurrentSub(true);
  }
}

/* ===== 検索ボックス ===== */
var searchInput = document.getElementById("searchInput");
var searchTimer = null;
function syncSearchBox() {
  document.getElementById("searchbox").classList.toggle("has-q", !!searchInput.value);
}
searchInput.addEventListener("input", function () {
  syncSearchBox();
  clearTimeout(searchTimer);
  searchTimer = setTimeout(function () {
    var q = searchInput.value.trim();
    if (!q) {
      if (currentRoute === "search") location.hash = "#/";
      return;
    }
    currentSearchQuery = q;
    var target = "#/search?q=" + encodeURIComponent(q);
    if (currentRoute === "search") {
      history.replaceState(null, "", target);
      showSub(searchHtml(q), "search", true);
    } else {
      location.hash = target;
    }
  }, 180);
});
document.getElementById("searchClear").addEventListener("click", function () {
  searchInput.value = "";
  syncSearchBox();
  if (currentRoute === "search") location.hash = "#/";
  searchInput.focus();
});

/* ===== クリック全般 ===== */
document.addEventListener("click", function (e) {
  var favBtn = e.target.closest("[data-fav]");
  if (favBtn) {
    e.preventDefault();
    var key = favBtn.getAttribute("data-fav");
    var on = toggleFavorite(key);
    var item = itemByKey(key);
    document.querySelectorAll("[data-fav]").forEach(function (b) {
      if (b.getAttribute("data-fav") !== key) return;
      var label = "「" + (item ? item.name : "") + "」を" + (on ? "お気に入りから外す" : "お気に入りに入れる");
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-label", label);
      b.title = label;
    });
    if (currentRoute === "home") renderHomeSections();
    return;
  }
  var expandBtn = e.target.closest("[data-expand]");
  if (expandBtn) {
    homeExpanded[expandBtn.getAttribute("data-expand")] = true;
    renderHomeSections();
    return;
  }
  var gradeBtn = e.target.closest("[data-grade-entrance]");
  if (gradeBtn) {
    var gv = gradeBtn.getAttribute("data-grade-entrance");
    grade = gv;
    saveJSON(GRADE_KEY, grade);
    renderGradeChips();
    renderEntrances();
    if (location.hash === "#/grade/" + gv) route();
    else location.hash = "#/grade/" + gv;
    return;
  }
  var purposeBtn = e.target.closest("[data-purpose]");
  if (purposeBtn) {
    location.hash = "#/purpose/" + purposeBtn.getAttribute("data-purpose");
    return;
  }
  var roomBtn = e.target.closest("[data-room]");
  if (roomBtn) { location.hash = "#/room/" + encodeURIComponent(roomBtn.getAttribute("data-room")); return; }
  if (e.target.closest("[data-goto-new]")) {
    document.getElementById("newSection").scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (e.target.closest("[data-home]")) {
    searchInput.value = "";
    syncSearchBox();
    location.hash = "#/";
    return;
  }
  if (e.target.closest("[data-grade-all]")) { setGrade("all"); return; }
  var gradeChip = e.target.closest("[data-grade]");
  if (gradeChip) { setGrade(gradeChip.getAttribute("data-grade")); return; }
  var searchSubjectBtn = e.target.closest("[data-search-subject]");
  if (searchSubjectBtn) {
    searchSubject = searchSubjectBtn.getAttribute("data-search-subject");
    renderCurrentSub(true);
    return;
  }
  var allTypeBtn = e.target.closest("[data-all-type]");
  if (allTypeBtn) {
    allType = allTypeBtn.getAttribute("data-all-type");
    allLimit = 60;
    renderCurrentSub(true);
    return;
  }
  var allSubjectBtn = e.target.closest("[data-all-subject]");
  if (allSubjectBtn) {
    allSubject = allSubjectBtn.getAttribute("data-all-subject");
    allLimit = 60;
    renderCurrentSub(true);
    return;
  }
  if (e.target.closest("[data-all-more]")) {
    allLimit += 60;
    renderCurrentSub(true);
    return;
  }
  if (e.target.closest("[data-clear-filters]")) {
    searchSubject = "all";
    allType = "all";
    allSubject = "all";
    allLimit = 60;
    setGrade("all");
    return;
  }
  var link = e.target.closest("[data-recent]");
  if (link) {
    var item2 = itemByKey(link.getAttribute("data-recent"));
    if (item2) recordRecent(item2);
  }
});
document.getElementById("brandBtn").addEventListener("click", function () {
  searchInput.value = "";
  syncSearchBox();
  if (currentRoute === "home") { homeScrollY = 0; window.scrollTo({ top: 0, behavior: "smooth" }); }
  else location.hash = "#/";
});
document.getElementById("recentClear").addEventListener("click", function () {
  try { localStorage.removeItem(RECENT_KEY); } catch (err) {}
  renderHomeSections();
});

/* ===== 初期化 ===== */
getFavorites();
renderHeroStats();
renderEntrances();
renderGradeChips();
renderHomeSections();
route();
