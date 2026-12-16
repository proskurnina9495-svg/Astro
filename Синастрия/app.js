function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function starsSvg(stars) {
  return stars.map(function (s, i) {
    var cx = s[0], cy = s[1], r = s[2], o = s[3];
    var warm = s[4] === 1;
    var typeClass = warm ? "star star-warm" : "star star-cool";
    var scale = 1.15;
    var finalR = r * scale;
    var delay = (i * 0.45).toFixed(2);

    if (finalR < 1.2) {
      return '<g class="' + typeClass + '" style="animation-delay: ' + delay + 's" opacity="' + o + '">' +
        '<circle class="st-shape" cx="' + cx + '" cy="' + cy + '" r="' + (finalR * 0.9) +
          '" fill="currentColor"/>' +
        '</g>';
    }

    var len = finalR * 2.8;
    var w = Math.max(0.4, finalR * 0.16);
    return '<g class="' + typeClass + '" style="animation-delay: ' + delay + 's" opacity="' + o + '">' +
      '<polygon class="st-shape" points="' +
        (cx - w) + ',' + cy + ' ' +
        cx + ',' + (cy - len) + ' ' +
        (cx + w) + ',' + cy + ' ' +
        cx + ',' + (cy + len) + '" fill="currentColor"/>' +
      '<polygon class="st-shape" points="' +
        (cx - len) + ',' + cy + ' ' +
        cx + ',' + (cy - w) + ' ' +
        (cx + len) + ',' + cy + ' ' +
        cx + ',' + (cy + w) + '" fill="currentColor"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (finalR * 0.7) +
        '" fill="#ffffff"/>' +
      '</g>';
  }).join("");
}

function planetShape(name, color) {
  switch (name) {
    case "Солнце":
      return '<g stroke="' + color + '" stroke-width="1.8" fill="none">' +
        '<circle r="5"/><circle r="1" fill="' + color + '"/></g>';
    case "Луна":
      return '<g stroke="' + color + '" stroke-width="1.8" fill="none">' +
        '<path d="M3,-6 Q-3,-3 -3,3 Q-3,9 3,12 Q-1,7 -1,3 Q-1,-1 3,-6 Z"/></g>';
    case "Меркурий":
      return '<g stroke="' + color + '" stroke-width="1.8" fill="none">' +
        '<circle cy="-1" r="3"/><path d="M0,2 L0,8"/><path d="M-4,5 L4,5"/></g>';
    case "Венера":
      return '<g stroke="' + color + '" stroke-width="1.8" fill="none">' +
        '<circle cy="-3" r="4"/><path d="M0,1 L0,8"/><path d="M-4,5 L4,5"/></g>';
    case "Марс":
      return '<g stroke="' + color + '" stroke-width="1.8" fill="none">' +
        '<circle cx="-2" cy="2" r="4"/><path d="M1,0 L7,-6"/>' +
        '<path d="M3,-6 L7,-6 L7,-2"/></g>';
    case "Юпитер":
      return '<g stroke="' + color + '" stroke-width="1.8" fill="none">' +
        '<path d="M-5,-5 Q-5,-8 -2,-8 Q2,-8 2,-4 L2,6"/>' +
        '<path d="M2,6 Q6,6 6,9"/><path d="M-5,6 L2,6"/></g>';
    case "Сатурн":
      return '<g stroke="' + color + '" stroke-width="1.8" fill="none">' +
        '<path d="M-3,-6 Q1,-7 1,-2 L1,6"/>' +
        '<path d="M-3,-2 L-3,6"/><path d="M-5,0 L-1,0"/></g>';
    case "Уран":
      return '<g stroke="' + color + '" stroke-width="1.8" fill="none">' +
        '<path d="M-5,-2 L-5,6 M5,-2 L5,6 M-5,2 L5,2"/>' +
        '<circle cy="-5" r="2.5"/></g>';
    case "Нептун":
      return '<g stroke="' + color + '" stroke-width="1.8" fill="none">' +
        '<path d="M0,-7 L0,7"/><path d="M-5,-3 L0,-7 L5,-3"/>' +
        '<path d="M-5,2 L5,2"/></g>';
    case "Плутон":
      return '<g stroke="' + color + '" stroke-width="1.8" fill="none">' +
        '<path d="M-3,-8 L-3,0"/>' +
        '<path d="M-3,-8 Q3,-8 3,-4 Q3,0 -3,0"/>' +
        '<circle cy="5" r="2"/></g>';
    default:
      return '<circle r="5" fill="' + color + '"/>';
  }
}

var ZODIAC = [
  ["♈", 484, 116], ["♉", 367, 49], ["♊", 233, 49], ["♋", 116, 116],
  ["♌", 49, 233], ["♍", 49, 367], ["♎", 116, 484], ["♏", 233, 551],
  ["♐", 367, 551], ["♑", 484, 484], ["♒", 551, 367], ["♓", 551, 233]
];

function drawChart(p) {
  var gradId = "sky-" + p.id;
  var glowId = "glow-" + p.id;

  var zodiacSvg = ZODIAC.map(function (z) {
    return '<g transform="translate(' + z[1] + ',' + z[2] + ')">' +
      '<circle r="18" fill="url(#' + glowId + ')"/>' +
      '<text y="7">' + z[0] +


'</text></g>';
  }).join("");

  var planetsSvg = p.planets.map(function (pl) {
    return '<g transform="translate(' + pl.x + ',' + pl.y + ')">' +
      '<circle r="16" fill="' + pl.color + '" opacity="0.25"/>' +
      planetShape(pl.name, pl.color) +
      '<text y="26" font-size="9" fill="' + pl.color +
      '" text-anchor="middle">' + escapeHtml(pl.name) + '</text></g>';
  }).join("");

  var overlaysSvg = (p.overlays || []).map(function (o) {
    var isSun = o.label.indexOf("☉") !== -1;
    var textColor = isSun ? "#f5d999" : o.color;
    return '<g opacity="0.55">' +
      '<circle cx="' + o.x + '" cy="' + o.y + '" r="9" fill="none" ' +
      'stroke="' + o.color + '" stroke-width="1.2" stroke-dasharray="2 2"/>' +
      '<text x="' + o.x + '" y="' + (o.y - 15) + '" font-size="8" ' +
      'fill="' + textColor + '" text-anchor="middle">' +
      escapeHtml(o.label) + '</text></g>';
  }).join("");

  return '' +
    '<div class="chart-block">' +
      '<div class="chart-title">' + escapeHtml(p.label) + '</div>' +
      '<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">' +
        '<defs>' +
          '<radialGradient id="' + gradId + '" cx="50%" cy="50%" r="70%">' +
            '<stop offset="0%" stop-color="#0a2523"/>' +
            '<stop offset="100%" stop-color="#040d0c"/>' +
          '</radialGradient>' +
          '<radialGradient id="' + glowId + '" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#e8c47a" stop-opacity="0.35"/>' +
            '<stop offset="100%" stop-color="#e8c47a" stop-opacity="0"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<rect width="600" height="600" fill="url(#' + gradId + ')" rx="8"/>' +
        '<g fill="#fff" class="stars">' + starsSvg(p.stars) + '</g>' +
        '<circle cx="300" cy="300" r="260" fill="none" stroke="#3a6b65"/>' +
        '<circle cx="300" cy="300" r="225" fill="none" stroke="#2d5651" stroke-width="0.8"/>' +
        '<circle cx="300" cy="300" r="160" fill="none" stroke="#2d5651" stroke-width="0.6" stroke-dasharray="2 4"/>' +
        '<g font-family="\'Segoe UI Symbol\',\'Apple Symbols\',serif" ' +
        'font-size="20" font-weight="bold" text-anchor="middle" fill="#f5d999">' +
          zodiacSvg +
        '</g>' +
        planetsSvg +
        overlaysSvg +
        '<circle cx="300" cy="300" r="52" fill="#0a1a18" stroke="#3a6b65" opacity="0.9"/>' +
        '<text x="300" y="295" font-size="14" fill="#e8c47a" font-weight="bold" ' +
        'text-anchor="middle" letter-spacing="1">' + escapeHtml(p.centerTitle) + '</text>' +
        '<text x="300" y="316" font-size="9" fill="#93a8a3" ' +
        'text-anchor="middle">' + escapeHtml(p.centerDate) + '</text>' +
      '</svg>' +
    '</div>';
}

// ===== ТЕКСТОВЫЙ РАЗБОР =====

function roman(n) {
  var map = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  return map[n] || String(n);
}

function renderArticle(D) {
  var html = "";
  var n = 0;

  // --- 1. Наталы (коротко) ---
  D.people.forEach(function (p) {
    if (!p.natalDescription && !(p.natalSections && p.natalSections.length)) return;
    n++;
    html += '<section class="article-section">';
    html += '<div class="chapter-num">' + roman(n) + '</div>';
    html += '<h2>' + escapeHtml(p.label) + '</h2>';
    if (p.natalDescription) {
      html += '<p class="lead">' + escapeHtml(p.natalDescription) + '</p>';
    }
    (p.natalSections || []).forEach(function (s) {
      if (!s.text) return;
      html += '<h3>' + escapeHtml(s.title) + '</h3>';
      html += '<p>' + escapeHtml(s.text) + '</p>';
    });
    html += '</section>';
  });

  // --- 2. Синастрия (подробно) ---
  if (D.pairDescription || (D.sections && D.sections.length)) {
    n++;
    html += '<section class="article-section">';
    html += '<div class="chapter-num">' + roman(n) + '</div>';
    html += '<h2>Синастрия · Вместе</h2>';
    if (D.pairDescription) {
      html += '<p class="lead">' + escapeHtml(D.pairDescription)


+ '</p>';
    }
    (D.sections || []).forEach(function (s) {
      if (!s.text) return;
      html += '<h3>' + escapeHtml(s.title) + '</h3>';
      html += '<p>' + escapeHtml(s.text) + '</p>';
    });

    if (D.prosCons && (D.prosCons.pros.length || D.prosCons.cons.length)) {
      html += '<div class="proscons">';
      html += '<div class="proscons-col"><div class="proscons-title pros">Сильные стороны</div><ul>';
      (D.prosCons.pros || []).forEach(function (t) {
        html += '<li>' + escapeHtml(t) + '</li>';
      });
      html += '</ul></div>';
      html += '<div class="proscons-col"><div class="proscons-title cons">Зоны роста</div><ul>';
      (D.prosCons.cons || []).forEach(function (t) {
        html += '<li>' + escapeHtml(t) + '</li>';
      });
      html += '</ul></div>';
      html += '</div>';
    }
    html += '</section>';
  }

  // --- 3. Транзиты (подробно) ---
  const transitBlocks = [
    { data: D.transits,        label: "Транзиты" },
    { data: D.transitsDilyara, label: "Транзиты · Диляра" },
    { data: D.transitsEvgeny,  label: "Транзиты · Евгений" }
  ];

  transitBlocks.forEach(function (block) {
    const tr = block.data;
    if (!tr || (!tr.intro && !(tr.months && tr.months.length))) return;

    n++;
    html += '<section class="article-section">';
    html += '<div class="chapter-num">' + roman(n) + '</div>';
    html += '<h2>' + block.label + ' · ' + escapeHtml(tr.period || '') + '</h2>';

    if (tr.intro) {
      html += '<p class="lead">' + escapeHtml(tr.intro) + '</p>';
    }

    (tr.months || []).forEach(function (m) {
      if (!m.text) return;
      html += '<h3>' + escapeHtml(m.month) + '</h3>';
      html += '<p>' + escapeHtml(m.text) + '</p>';
    });

    html += '</section>';
  });

  var article = document.getElementById("article");
  if (article) article.innerHTML = html;
}

function render() {
  var D = window.DATA;
  document.getElementById("page-title").textContent = D.title;
  document.getElementById("page-subtitle").textContent = D.subtitle;
  document.getElementById("charts").innerHTML = D.people.map(drawChart).join("");
  renderArticle(D);
}

document.addEventListener("DOMContentLoaded", render);






