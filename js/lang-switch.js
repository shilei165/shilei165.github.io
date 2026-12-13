(function () {
  var STORAGE_KEY = 'shishuo_lang';
  var TRANSLATE_CDN = 'https://res.zvo.cn/translate/translate.js';
  var SITE_ZH = '石说新语';
  var SITE_EN = "Shi\u2019s Musings";
  var originalCache = null;

  var UI_ZH = {
    'Machine Learning for Trading': '机器学习与量化交易',
    'Machine Learning': '机器学习',
    'Information Systems': '信息系统',
    'Deep Learning': '深度学习',
    'Cloud & Web': '云计算与网页开发',
    'Raspberry Pi & Arduino': '树莓派与 Arduino',
    'Database': '数据库',
    'Dr. Shi': 'Dr. Shi',
    'Machine Learning-Linear Regression with Multiple Variables': '机器学习学习笔记：04-多变量线性回归',
    'Machine Learning for Trading--1-1 Reading and Plotting Data': '机器学习交易——1-1 数据读取与绘图',
    'Machine Learning for Trading--1-2 Working with Multiple Stocks': '机器学习交易——1-2 处理多只股票数据',
    'Machine Learning for Trading--1-3 The Power of Numpy': '机器学习交易——1-3 NumPy 的强大之处',
    'Machine Learning for Trading--1-4 Statistical Analysis and Stock Basics': '机器学习交易——1-4 时间序列统计分析与股票基础',
    'Machine Learning for Trading--1-5 Incomplete Data': '机器学习交易——1-5 缺失数据的处理',
    'Machine Learning for Trading--1-6 Histograms and Scatter Plots': '机器学习交易——1-6 直方图与散点图',
    'Machine Learning for Trading--1-7 Sharpe Ratio and Other Portfolio Statistics': '机器学习交易——1-7 夏普比率与投资组合统计'
  };

  var UI_EN = {
    '石说新语': SITE_EN,
    '首页': 'Home',
    '章节索引': 'Chapters',
    '归档': 'Archives',
    '分类': 'Categories',
    '标签': 'Tags',
    '关于': 'About',
    '新书': 'Book',
    '目录': 'Contents',
    '哲学思考': 'Philosophy',
    '技术杂谈': 'Tech Notes',
    '随笔感想': 'Essays',
    '道德经': 'Dao De Jing',
    '金刚经': 'Diamond Sutra',
    '荀子·修身': 'Xunzi · Self-Cultivation',
    '经典章节索引': 'Chapter Index',
    '全站专栏与章节索引': 'All Columns & Chapters',
    'Electrical · AI · 慢思考': 'Electrical · AI · Slow Thinking',
    '石说新语 · Electrical · AI · 慢思考': SITE_EN + ' · Electrical · AI · Slow Thinking',
    '上一篇': 'Prev',
    '下一篇': 'Next',
    '搜索': 'Search',
    'Dr. Shi': 'Dr. Shi',
    '石博士': 'Dr. Shi'
  };

  var ABOUT_EN_HTML = [
    '<p>Welcome to <strong>Shi’s Musings</strong>.</p>',
    '<p>This space brings together my reflections on <strong>Chinese classics</strong> (such as the <em>Dao De Jing</em>, the <em>Diamond Sutra</em>, and <em>Xunzi</em>) alongside study notes on <strong>deep learning, machine learning, and engineering practice</strong>.</p>',
    '<ul>',
    '<li><strong>Columns &amp; Chapter Index</strong>: Both the <strong>Chinese Classics</strong> and <strong>Tech Columns</strong> can be browsed in chapter order and filtered by keyword via <a href="/chapters/">Chapters</a> in the top navigation bar.</li>',
    '<li><strong>Bilingual Ebook</strong>: My revised 81-chapter bilingual edition, <a href="/books/daodejing/"><em>Quiet Reflections on the Dao De Jing</em></a>, is now published on Amazon Kindle.</li>',
    '<li><strong>Categories &amp; Search</strong>: You can also explore topics through <a href="/categories/">Categories</a> or use the search icon in the top-right corner to search across the entire site.</li>',
    '<li><strong>Weekly Newsletter &amp; RSS</strong>: Subscribe to my Substack newsletter <a href="https://shismusings.substack.com" target="_blank" rel="noopener">Shi’s Musings</a> or follow updates via <a href="/atom.xml">RSS (/atom.xml)</a>.</li>',
    '<li><strong>Follow on X</strong>: Connect with me on X at <a href="https://x.com/shilei165" target="_blank" rel="noopener">@shilei165</a> for quick thoughts on philosophy, AI, and life.</li>',
    '</ul>'
  ].join('');

  var DDJ_AMAZON_URL = 'https://www.amazon.com/dp/B0HVFPJX7X';
  var DDJ_GUMROAD_ZH_URL = 'https://luckyshilei.gumroad.com/l/daodejing-zh';
  var DDJ_BOOK_PAGE = '/books/daodejing/';
  var DDJ_SUBTITLES = {"1": "The Nameless Source", "2": "The Harmony of Opposites", "3": "Keeping Hearts at Peace", "4": "Fathomless and Inexhaustible", "5": "The Bellows of Heaven and Earth", "6": "The Valley Spirit", "7": "Selflessness Endures", "8": "The Highest Good Is Like Water", "9": "Knowing When to Stop", "10": "Embracing the One", "11": "The Usefulness of Emptiness", "12": "Guarding Against Excess", "13": "Favor, Disgrace, and the Self", "14": "The Formless Thread", "15": "Subtle Mastery", "16": "Returning to Stillness", "17": "The Quiet Leader", "18": "When the Great Dao Fades", "19": "Embracing Simplicity", "20": "Nourished by the Mother", "21": "The Essence of the Dao", "22": "Yielding to Remain Whole", "23": "Few Words, Natural Rhythm", "24": "Standing on Tiptoe", "25": "The Four Greatnesses", "26": "Heaviness as the Root of Lightness", "27": "Leaving No Trace", "28": "Returning to the Uncarved Block", "29": "The Sacred Vessel", "30": "Restraint in Conflict", "31": "Weapons as Instruments of Sorrow", "32": "Rivers Flowing to the Sea", "33": "Knowing Oneself", "34": "Greatness Through Humility", "35": "Holding Fast to the Great Image", "36": "Subtle Clarity", "37": "Effortless Transformation", "38": "Highest Virtue", "39": "Attaining Oneness", "40": "Reversal and Yielding", "41": "The Hidden Path", "42": "Harmony of Yin and Yang", "43": "The Softest Overcomes the Hardest", "44": "Fame, Wealth, and Contentment", "45": "Great Perfection Seems Flawed", "46": "Knowing Enough", "47": "Seeing Without Stepping Outside", "48": "Learning vs. Cultivating the Dao", "49": "Taking the People's Heart as One's Own", "50": "Walking Safely Through Life", "51": "Profound Virtue", "52": "Returning to the Mother", "53": "The Broad Level Path", "54": "Well Planted, Never Uprooted", "55": "The Suppleness of an Infant", "56": "Softening the Sharpness", "57": "Governing with Ease", "58": "Quiet, Unhurried Order", "59": "Restraint and Deep Roots", "60": "Cooking a Small Fish", "61": "The Lowland of the World", "62": "The Sanctuary of All Things", "63": "Acting Before Trouble Arises", "64": "A Journey of a Thousand Miles", "65": "Simplicity Over Cunning", "66": "King of the Hundred Valleys", "67": "The Three Treasures", "68": "The Virtue of Non-Contention", "69": "Retreating a Foot", "70": "Coarse Clothes, Hidden Jade", "71": "Knowing What You Do Not Know", "72": "Reverence and Self-Respect", "73": "The Net of Heaven", "74": "The Master Carpenter's Axe", "75": "Lightening the Burden", "76": "Companions of Life", "77": "Drawing a Bow", "78": "Nothing Softer Than Water", "79": "Holding the Left Tally", "80": "A Small State with Few People", "81": "True Words and Non-Contention"};
  var DDJ_SAMPLE_PATHS = {
    '/2020/05/29/《道德经》-1/': true,
    '/2020/06/09/《道德经》-8/': true,
    '/2020/06/17/《道德经》-12/': true,
    '/2020/06/25/《道德经》-17-1/': true,
    '/2020/08/11/《道德经》-41-1/': true,
    '/2020/08/17/《道德经》-42/': true
  };

  var BOOK_EN_HTML = [
    '<div class="ddj-book-hero">',
    '  <div class="ddj-book-cover-wrap"><img src="/images/ddj-ebook-cover.jpg" alt="Quiet Reflections on the Dao De Jing Cover" /></div>',
    '  <div class="ddj-book-meta">',
    '    <h2 style="margin-top:0;">Quiet Reflections on the Dao De Jing</h2>',
    '    <p class="ddj-book-sub"><em>Everyday Wisdom from Laozi’s Classic (Bilingual Chinese–English Edition)</em></p>',
    '    <p>Substantially revised, re-translated, and expanded from years of essays on <em>Shi’s Musings</em>, this 81-chapter bilingual edition by <strong>Leilei Shi</strong> is published on Amazon Kindle.</p>',
    '    <ul>',
    '      <li><strong>Classical Chinese Text:</strong> Received Wang Bi textual tradition with key punctuation notes.</li>',
    '      <li><strong>Clear Modern English:</strong> Consistent terminology (<em>Dao</em>, <em>De</em>, <em>wuwei</em>) crafted for unhurried reading.</li>',
    '      <li><strong>81 Everyday Reflections:</strong> Grounded insights on family life, human nature, calm leadership, and inner peace.</li>',
    '      <li><strong>8 Minimalist Ink-Wash Illustrations:</strong> Custom artwork echoing key chapters.</li>',
    '    </ul>',
    '    <div class="ddj-btn-row">',
    '      <a class="ddj-btn-primary" href="' + DDJ_AMAZON_URL + '" target="_blank" rel="noopener" data-umami-event="click-amazon-book">Read on Amazon Kindle / KU</a>',
    '      <a class="ddj-btn-secondary" href="/chapters/">Browse Chapter Index</a>',
    '    </div>',
    '  </div>',
    '</div>',
    '<hr>',
    '<h3>Free Bilingual Sample Chapters (6 Selected Chapters · ~10% Preview)</h3>',
    '<p>In accordance with Amazon KDP Select exclusivity, six representative chapters remain open in full bilingual format here. The complete 81-chapter revised edition is available on Amazon Kindle.</p>',
    '<div class="ddj-sample-pills">',
    '  <a href="/2020/05/29/《道德经》-1/">Ch. 1 · The Nameless Source</a>',
    '  <a href="/2020/06/09/《道德经》-8/">Ch. 8 · Like Water</a>',
    '  <a href="/2020/06/17/《道德经》-12/">Ch. 12 · Guarding Against Excess</a>',
    '  <a href="/2020/06/25/《道德经》-17-1/">Ch. 17 · The Quiet Leader</a>',
    '  <a href="/2020/08/11/《道德经》-41-1/">Ch. 41 · The Hidden Path</a>',
    '  <a href="/2020/08/17/《道德经》-42/">Ch. 42 · Harmony</a>',
    '</div>'
  ].join('');

  function getTargetLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = params.get('lang');
      if (qLang === 'en' || qLang === 'zh') {
        localStorage.setItem(STORAGE_KEY, qLang);
        return qLang;
      }
    } catch (e) {}
    return localStorage.getItem(STORAGE_KEY) || 'zh';
  }

  function decodePathname(pathname) {
    try {
      var p = decodeURIComponent(pathname || window.location.pathname);
      if (!p.endsWith('/')) p += '/';
      return p;
    } catch (e) {
      return pathname || window.location.pathname;
    }
  }

  function isDdjPostPath(pathname) {
    var p = decodePathname(pathname);
    return p.indexOf('《道德经》') !== -1 || p.indexOf('道德经-') !== -1;
  }

  function isDdjSamplePath(pathname) {
    return !!DDJ_SAMPLE_PATHS[decodePathname(pathname)];
  }

  function getDdjChapterLabel(pathname) {
    var p = decodePathname(pathname);
    var m = p.match(/道德经[》\s-]*(\d+)(?:-(\d+))?/);
    if (!m) return 'Dao De Jing';
    return 'Dao De Jing · Chapter ' + m[1] + (m[2] ? ' (Part ' + m[2] + ')' : '');
  }

  function extractClassicalChinese(origHtml) {
    if (!origHtml) return '';
    var tmp = document.createElement('div');
    tmp.innerHTML = origHtml;
    var strongs = tmp.querySelectorAll('strong');
    for (var i = 0; i < strongs.length; i++) {
      var txt = (strongs[i].textContent || '').replace(/\s+/g, ' ').trim();
      if (txt && txt.indexOf('原文') === -1 && txt.length >= 6) {
        return txt;
      }
    }
    return '';
  }

  function extractZhPreviewHtml(origHtml) {
    if (!origHtml) return '';
    var tmp = document.createElement('div');
    tmp.innerHTML = origHtml;
    var paras = tmp.querySelectorAll('p, blockquote');
    var kept = [];
    var pastOrig = false;
    for (var i = 0; i < paras.length; i++) {
      var p = paras[i];
      var t = (p.textContent || '').trim();
      if (!t) continue;
      if (!pastOrig) {
        if (t.indexOf('原文') !== -1 || (p.querySelector('strong') && t.length >= 8 && kept.length === 0)) {
          if (t.indexOf('原文') === -1) pastOrig = true;
          continue;
        }
        pastOrig = true;
      }
      kept.push(p.outerHTML);
      if (kept.length >= 2) break;
    }
    return kept.join('');
  }

  function buildDdjGateHtml(origHtml, lang) {
    var classical = extractClassicalChinese(origHtml);
    if (lang === 'zh') {
      var classicalZhBlock = classical
        ? '<div class="ddj-kdp-classical"><p style="margin:0 0 0.35rem;font-size:0.8rem;letter-spacing:0.1em;color:#8b3328;font-weight:700;">经典原文</p><p style="margin:0;font-size:1.05rem;"><strong>' + classical + '</strong></p></div>'
        : '';
      var previewZh = extractZhPreviewHtml(origHtml);
      return [
        classicalZhBlock,
        previewZh ? '<div class="ddj-zh-preview">' + previewZh + '</div>' : '',
        '<div class="ddj-kdp-gate">',
        '  <h3 style="margin-top:0;">完整修订版白话译注与随笔已收录于《道德经·慢思考（简体中文版）》</h3>',
        '  <p>为配合电子书正式出版，本站仅开放 <strong>6 篇精选章节</strong> 完整试读。全本 81 章经全面勘误校订（含王弼本原文、分段白话译注、11 万余字随笔与 8 幅水墨插画，提供 <strong>EPUB 3 + 高清 PDF</strong> 双格式、无 DRM 限制），欢迎前往 Gumroad 获取。</p>',
        '  <p style="font-size:0.9rem;opacity:0.9;"><strong>中国大陆读者说明</strong>：如因网络或外币支付限制无法在 Gumroad 结账，欢迎发送邮件至 <strong>books@713728.xyz</strong>（标题注明“道德经电子书”），我会尽快回复具体获取方式。</p>',
        '  <div class="ddj-btn-row">',
        '    <a class="ddj-btn-primary" href="' + DDJ_GUMROAD_ZH_URL + '" target="_blank" rel="noopener" data-umami-event="click-gumroad-book">前往 Gumroad 获取简体中文版</a>',
        '    <a class="ddj-btn-secondary" href="' + DDJ_BOOK_PAGE + '">电子书专页与免费试读</a>',
        '  </div>',
        '  <p style="margin:1rem 0 0.4rem;font-size:0.88rem;opacity:0.85;">或免费阅读以下 6 篇精选试读章节：</p>',
        '  <div class="ddj-sample-pills" style="margin-bottom:0;">',
        '    <a href="/2020/05/29/《道德经》-1/">第 1 章 · 道可道</a>',
        '    <a href="/2020/06/09/《道德经》-8/">第 8 章 · 上善若水</a>',
        '    <a href="/2020/06/17/《道德经》-12/">第 12 章 · 去彼取此</a>',
        '    <a href="/2020/06/25/《道德经》-17-1/">第 17 章 · 下知有之</a>',
        '    <a href="/2020/08/11/《道德经》-41-1/">第 41 章 · 大器晚成</a>',
        '    <a href="/2020/08/17/《道德经》-42/">第 42 章 · 负阴抱阳</a>',
        '  </div>',
        '</div>'
      ].join('');
    }

    var classicalBlock = classical
      ? '<div class="ddj-kdp-classical"><p style="margin:0 0 0.35rem;font-size:0.78rem;letter-spacing:0.08em;text-transform:uppercase;color:#8b3328;font-weight:700;">Classical Chinese Text</p><p style="margin:0;font-size:1.05rem;"><strong>' + classical + '</strong></p></div>'
      : '';
    return [
      classicalBlock,
      '<div class="ddj-kdp-gate">',
      '  <h3 style="margin-top:0;">Full English Translation &amp; Commentary Available in the Kindle Edition</h3>',
      '  <p>This chapter’s revised English translation and commentary are published exclusively in <strong><em>Quiet Reflections on the Dao De Jing: Everyday Wisdom from Laozi’s Classic</em></strong> (Bilingual Chinese–English Edition by Leilei Shi) in accordance with Amazon KDP Select.</p>',
      '  <div class="ddj-btn-row">',
      '    <a class="ddj-btn-primary" href="' + DDJ_AMAZON_URL + '" target="_blank" rel="noopener" data-umami-event="click-amazon-book">Read on Amazon Kindle / KU</a>',
      '    <a class="ddj-btn-secondary" href="' + DDJ_BOOK_PAGE + '">About the Book &amp; Free Samples</a>',
      '  </div>',
      '  <p style="margin:1rem 0 0.4rem;font-size:0.88rem;opacity:0.85;">Or read one of our 6 free full-text bilingual sample chapters:</p>',
      '  <div class="ddj-sample-pills" style="margin-bottom:0;">',
      '    <a href="/2020/05/29/《道德经》-1/">Ch. 1 · Opening</a>',
      '    <a href="/2020/06/09/《道德经》-8/">Ch. 8 · Water</a>',
      '    <a href="/2020/06/17/《道德经》-12/">Ch. 12 · Excess</a>',
      '    <a href="/2020/06/25/《道德经》-17-1/">Ch. 17 · Leader</a>',
      '    <a href="/2020/08/11/《道德经》-41-1/">Ch. 41 · Path</a>',
      '    <a href="/2020/08/17/《道德经》-42/">Ch. 42 · Harmony</a>',
      '  </div>',
      '</div>'
    ].join('');
  }

  function buildDdjBannerHtml(lang) {
    if (lang === 'en') {
      return [
        '<div class="ddj-kdp-banner ignore notranslate">',
        '  <img src="/images/ddj-ebook-cover.jpg" alt="Quiet Reflections on the Dao De Jing Cover" />',
        '  <div class="ddj-kdp-banner-body">',
        '    <p><strong>Quiet Reflections on the Dao De Jing (Bilingual Edition)</strong></p>',
        '    <p>Enjoying this chapter? Read all 81 revised chapters with Classical Chinese, modern English, and 8 ink-wash illustrations on Amazon Kindle.</p>',
        '    <div class="ddj-btn-row" style="margin-top:0.5rem;">',
        '      <a class="ddj-btn-primary" href="' + DDJ_AMAZON_URL + '" target="_blank" rel="noopener" data-umami-event="click-amazon-book">Get on Amazon Kindle</a>',
        '      <a class="ddj-btn-secondary" href="' + DDJ_BOOK_PAGE + '">Book Details</a>',
        '    </div>',
        '  </div>',
        '</div>'
      ].join('');
    }
    return [
      '<div class="ddj-kdp-banner">',
      '  <img src="/images/ddj-ebook-cover.jpg" alt="《道德经·慢思考》封面" />',
      '  <div class="ddj-kdp-banner-body">',
      '    <p><strong>《道德经·慢思考》简体中文版已上架 Gumroad（EPUB + PDF）</strong></p>',
      '    <p>全 81 章王弼本原文、分段白话译注、11 万余字勘误精修随笔与 8 幅水墨插画，无 DRM 限制；亦提供 Amazon 中英双语版。</p>',
      '    <div class="ddj-btn-row" style="margin-top:0.5rem;">',
      '      <a class="ddj-btn-primary" href="' + DDJ_GUMROAD_ZH_URL + '" target="_blank" rel="noopener" data-umami-event="click-gumroad-book">获取简体中文版 (Gumroad)</a>',
      '      <a class="ddj-btn-secondary" href="' + DDJ_AMAZON_URL + '" target="_blank" rel="noopener" data-umami-event="click-amazon-book">中英双语版 (Amazon)</a>',
      '      <a class="ddj-btn-secondary" href="' + DDJ_BOOK_PAGE + '">新书介绍与试读</a>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');
  }

  function updateDdjLicenseNotice(lang) {
    if (!isDdjPostPath()) return;
    var licenseBox = document.querySelector('.license-box');
    if (!licenseBox) return;
    var existing = licenseBox.querySelector('.ddj-book-copyright-note');
    if (!existing) {
      existing = document.createElement('div');
      existing.className = 'ddj-book-copyright-note ignore notranslate';
      existing.style.cssText = 'margin-top:0.6rem;padding-top:0.55rem;border-top:1px dashed rgba(139,51,40,0.35);font-size:0.84rem;line-height:1.5;';
      licenseBox.appendChild(existing);
    }
    existing.innerHTML = lang === 'en'
      ? '<strong>Book Edition Notice:</strong> The revised &amp; expanded bilingual English–Chinese book edition (<em>Quiet Reflections on the Dao De Jing</em>) is © Leilei Shi, All Rights Reserved, published exclusively on Amazon Kindle.'
      : '<strong>双语电子书版权说明：</strong>本博文为早年中文随笔笔记；经大幅合并修订、重译与增补后的中英双语正式版《Quiet Reflections on the Dao De Jing》版权归 Leilei Shi 所有（All Rights Reserved），现已独家上架 Amazon Kindle。';
  }

  function getAiEntry(lang, pathname) {
    var p = decodePathname(pathname);
    if (p === '/about/' && lang === 'en') {
      return { title: 'About', html: ABOUT_EN_HTML };
    }
    if (p === DDJ_BOOK_PAGE && lang === 'en') {
      return { title: 'Quiet Reflections on the Dao De Jing', html: BOOK_EN_HTML };
    }
    var decMap = window.__DECRYPTED_TRANSLATIONS__;
    if (decMap && decMap[p] && decMap[p][lang]) {
      return decMap[p][lang];
    }
    var map = window.__AI_TRANSLATIONS__;
    if (!map) return null;
    var entry = map[p];
    return entry && entry[lang] ? entry[lang] : null;
  }

  function stripHtmlToExcerpt(html, maxLen) {
    var tmp = document.createElement('div');
    tmp.innerHTML = String(html || '').replace(/<img[^>]*>/gi, '');
    tmp.querySelectorAll('pre, code, script, style, figure, figcaption').forEach(function (el) { el.remove(); });
    var bq = tmp.querySelector('blockquote');
    var text = '';
    if (bq) {
      text = (bq.textContent || '').replace(/\s+/g, ' ').trim();
    } else {
      text = (tmp.textContent || '').replace(/\s+/g, ' ').trim();
    }
    return text.length > maxLen ? text.slice(0, maxLen) + '...' : text;
  }

  function formatDdjCardTitle(pathname) {
    var p = decodePathname(pathname);
    var m = p.match(/道德经[》\s-]*(\d+)(?:-(\d+))?/);
    if (!m) return null;
    var ch = m[1];
    var sub = DDJ_SUBTITLES[ch] ? (': ' + DDJ_SUBTITLES[ch]) : '';
    var part = m[2] ? (' (Part ' + m[2] + ')') : '';
    return 'Dao De Jing Ch. ' + ch + part + sub;
  }

  function typesetMath(el, retries) {
    if (!el) return;
    if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
      if (typeof window.MathJax.typesetClear === 'function') {
        window.MathJax.typesetClear([el]);
      }
      window.MathJax.typesetPromise([el]).catch(function () {});
    } else if ((retries || 0) < 12) {
      setTimeout(function () { typesetMath(el, (retries || 0) + 1); }, 350);
    }
  }

  function captureOriginals(forceBody) {
    if (originalCache && !forceBody) return;
    var body = document.querySelector('.markdown-body') || document.querySelector('.about-content');
    var subtitle = document.getElementById('subtitle');
    if (!originalCache) {
      originalCache = {
        docTitle: document.title,
        bodyHtml: body ? body.innerHTML : null,
        subtitleText: subtitle ? (subtitle.getAttribute('data-typed-text') || subtitle.textContent) : null
      };
    } else if (forceBody && body) {
      originalCache.bodyHtml = body.innerHTML;
    }
  }

  function applyIndexCards(lang) {
    document.querySelectorAll('.index-card').forEach(function (card) {
      var titleLink = card.querySelector('.index-header a');
      var excerptEl = card.querySelector('.index-excerpt > div') || card.querySelector('.index-excerpt');
      if (!titleLink) return;

      if (!titleLink.getAttribute('data-orig-title')) {
        titleLink.setAttribute('data-orig-title', titleLink.textContent.trim());
      }
      if (excerptEl && !excerptEl.getAttribute('data-orig-excerpt')) {
        excerptEl.setAttribute('data-orig-excerpt', excerptEl.textContent.trim());
      }

      var href = titleLink.getAttribute('href') || '';
      var ai = getAiEntry(lang, href);
      if (ai) {
        if (ai.title) {
          titleLink.textContent = ai.title;
          titleLink.classList.add('ignore', 'notranslate');
        }
        if (excerptEl && ai.html) {
          excerptEl.textContent = stripHtmlToExcerpt(ai.html, 150);
          excerptEl.classList.add('ignore', 'notranslate');
        }
      } else if (lang === 'en' && isDdjPostPath(href)) {
        var ddjTitle = formatDdjCardTitle(href);
        if (ddjTitle) {
          titleLink.textContent = ddjTitle;
          titleLink.classList.add('ignore', 'notranslate');
        }
        if (excerptEl) {
          excerptEl.textContent = 'Kindle Edition: Revised English translation and everyday commentary for this chapter are available in Quiet Reflections on the Dao De Jing on Amazon Kindle.';
          excerptEl.classList.add('ignore', 'notranslate');
        }
      } else {
        titleLink.textContent = titleLink.getAttribute('data-orig-title');
        titleLink.classList.remove('ignore', 'notranslate');
        if (excerptEl && excerptEl.getAttribute('data-orig-excerpt') !== null) {
          excerptEl.textContent = excerptEl.getAttribute('data-orig-excerpt');
          excerptEl.classList.remove('ignore', 'notranslate');
        }
      }
    });
  }

  function applyChapterCards(lang) {
    document.querySelectorAll('.chapter-card').forEach(function (card) {
      var href = card.tagName === 'A' ? card.getAttribute('href') : null;
      if (!href) {
        var firstChip = card.querySelector('.chapter-chips a[href]');
        href = firstChip ? firstChip.getAttribute('href') : null;
      }
      if (!href) return;

      var titleEl = card.querySelector('.chapter-title');
      var previewEl = card.querySelector('.chapter-preview');
      if (titleEl && !titleEl.getAttribute('data-orig-title')) {
        titleEl.setAttribute('data-orig-title', titleEl.textContent.trim());
      }
      if (previewEl && !previewEl.getAttribute('data-orig-preview')) {
        previewEl.setAttribute('data-orig-preview', previewEl.textContent.trim());
      }
      if (!card.getAttribute('data-orig-search')) {
        card.setAttribute('data-orig-search', card.getAttribute('data-search') || '');
      }

      var ai = getAiEntry(lang, href);
      if (ai) {
        if (titleEl && card.tagName === 'A' && ai.title) {
          titleEl.textContent = ai.title;
          titleEl.classList.add('ignore', 'notranslate');
        }
        if (previewEl && ai.html) {
          previewEl.textContent = stripHtmlToExcerpt(ai.html, 46);
          previewEl.classList.add('ignore', 'notranslate');
        }
        card.setAttribute('data-search', ((ai.title || '') + ' ' + (previewEl ? previewEl.textContent : '') + ' ' + card.getAttribute('data-orig-search')).toLowerCase());
      } else if (lang === 'en' && isDdjPostPath(href)) {
        var ddjChapTitle = formatDdjCardTitle(href);
        if (titleEl && ddjChapTitle) {
          titleEl.textContent = ddjChapTitle;
          titleEl.classList.add('ignore', 'notranslate');
        }
        if (previewEl) {
          previewEl.textContent = 'Kindle Edition · Classical Chinese & commentary';
          previewEl.classList.add('ignore', 'notranslate');
        }
        card.setAttribute('data-search', ((ddjChapTitle || '') + ' ' + card.getAttribute('data-orig-search')).toLowerCase());
      } else {
        if (titleEl && titleEl.getAttribute('data-orig-title') !== null) {
          var origTitle = titleEl.getAttribute('data-orig-title');
          titleEl.textContent = (lang === 'zh' && UI_ZH[origTitle]) ? UI_ZH[origTitle] : origTitle;
          titleEl.classList.remove('ignore', 'notranslate');
        }
        if (previewEl && previewEl.getAttribute('data-orig-preview') !== null) {
          previewEl.textContent = previewEl.getAttribute('data-orig-preview');
          previewEl.classList.remove('ignore', 'notranslate');
        }
        card.setAttribute('data-search', card.getAttribute('data-orig-search'));
      }
    });
  }

  function chineseNumToInt(str) {
    var map = { '零': 0, '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9 };
    if (!str) return 9999;
    if (str === '十') return 10;
    if (str.charAt(0) === '十') return 10 + (map[str.slice(1)] || 0);
    var idx = str.indexOf('十');
    if (idx !== -1) {
      return (map[str.slice(0, idx)] || 0) * 10 + (map[str.slice(idx + 1)] || 0);
    }
    return map[str] || 9999;
  }

  function getPostSortKey(title) {
    var t = (title || '').trim();
    if (t.indexOf('道德经') !== -1) {
      var m = t.match(/道德经[》\s-]*(\d+)(?:-(\d+))?/);
      return m ? [1, parseInt(m[1], 10), m[2] ? parseInt(m[2], 10) : 0, t] : [1, 9999, 0, t];
    }
    if (t.indexOf('金刚经') !== -1) {
      var mj = t.match(/第([一二三四五六七八九十]+)品/);
      var sub = (t.indexOf('（下）') !== -1 || t.indexOf('(下)') !== -1) ? 2 : 1;
      return [2, mj ? chineseNumToInt(mj[1]) : 9999, sub, t];
    }
    var mn = t.match(/(\d+)(?:[-_](\d+))?/);
    if (mn) {
      return [3, parseInt(mn[1], 10), mn[2] ? parseInt(mn[2], 10) : 0, t];
    }
    return [9, 9999, 0, t];
  }

  function sortCategorySidebar() {
    document.querySelectorAll('.category-post-list').forEach(function (list) {
      var links = Array.prototype.slice.call(list.children);
      if (links.length < 2) return;
      links.sort(function (a, b) {
        var ka = getPostSortKey(a.getAttribute('data-orig-title') || a.textContent);
        var kb = getPostSortKey(b.getAttribute('data-orig-title') || b.textContent);
        for (var i = 0; i < 3; i++) {
          if (ka[i] !== kb[i]) return ka[i] - kb[i];
        }
        return String(ka[3]).localeCompare(String(kb[3]), 'zh-CN', { numeric: true });
      });
      links.forEach(function (el) { list.appendChild(el); });
    });
  }

  function applyPostLinks(lang) {
    var selectors = [
      '.list-group-item[href]',
      '.category-post-list a[href]',
      '.post-prevnext a[href]'
    ];
    selectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (link) {
        var href = link.getAttribute('href') || '';
        if (!href || href.charAt(0) === '#') return;
        var target = link.querySelector('.list-group-item-title') || link.querySelector('.hidden-mobile') || link;
        if (!target.getAttribute('data-orig-title')) {
          target.setAttribute('data-orig-title', target.textContent.trim());
        }
        var ai = getAiEntry(lang, href);
        if (ai && ai.title) {
          target.textContent = ai.title;
          target.classList.add('ignore', 'notranslate');
        } else if (lang === 'en' && isDdjPostPath(href)) {
          var ddjLinkTitle = formatDdjCardTitle(href);
          if (ddjLinkTitle) {
            target.textContent = ddjLinkTitle;
            target.classList.add('ignore', 'notranslate');
          }
        } else {
          target.textContent = target.getAttribute('data-orig-title');
          target.classList.remove('ignore', 'notranslate');
        }
      });
    });
  }

  function applyUiChrome(lang) {
    var map = lang === 'en' ? UI_EN : UI_ZH;

    var brand = document.querySelector('.navbar-brand strong') || document.querySelector('.navbar-brand');
    if (brand) {
      if (!brand.getAttribute('data-orig-text')) {
        brand.setAttribute('data-orig-text', brand.textContent.trim());
      }
      brand.textContent = lang === 'en' ? SITE_EN : brand.getAttribute('data-orig-text');
      brand.classList.add('ignore', 'notranslate');
    }

    var selectors = [
      '#navbarSupportedContent .nav-link span',
      '#mobile-grid-menu .mobile-grid-item span',
      '.toc-header span',
      '.category-row a',
      '.post-meta .category-chains a',
      '.page-header .page-title',
      '.about-name',
      '.about-intro'
    ];
    selectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        if (el.id === 'lang-toggle-btn' || el.closest('.category-post-list')) return;
        if (!el.getAttribute('data-orig-text')) {
          el.setAttribute('data-orig-text', el.textContent.trim());
        }
        var orig = el.getAttribute('data-orig-text');
        if (map[orig]) {
          el.textContent = map[orig];
          el.classList.add('ignore', 'notranslate');
        } else if (lang === 'zh') {
          el.textContent = orig;
          el.classList.remove('ignore', 'notranslate');
        } else {
          el.classList.remove('ignore', 'notranslate');
        }
      });
    });

    // Keep X icon consistent with main account @shilei165
    document.querySelectorAll('.about-icons a[href*="x.com"]').forEach(function (xLink) {
      xLink.setAttribute('href', 'https://x.com/shilei165');
      xLink.setAttribute('title', 'X (@shilei165)');
      xLink.setAttribute('aria-label', 'X (@shilei165)');
      xLink.setAttribute('data-umami-event', 'click-x-profile');
    });

    var subtitle = document.getElementById('subtitle');
    if (subtitle) {
      var origSub = originalCache && originalCache.subtitleText ? originalCache.subtitleText : (subtitle.getAttribute('data-typed-text') || subtitle.textContent).trim();
      if (lang === 'en') {
        var aiEn = getAiEntry('en');
        if (aiEn && aiEn.title) {
          subtitle.textContent = aiEn.title;
          subtitle.setAttribute('data-typed-text', aiEn.title);
          subtitle.classList.add('ignore', 'notranslate');
        } else if (UI_EN[origSub] || origSub.indexOf('慢思考') !== -1) {
          var nextSub = UI_EN[origSub] || origSub.replace('慢思考', 'Slow Thinking');
          subtitle.textContent = nextSub;
          subtitle.setAttribute('data-typed-text', nextSub);
          subtitle.classList.add('ignore', 'notranslate');
        } else {
          subtitle.classList.remove('ignore', 'notranslate');
        }
      } else if (originalCache && originalCache.subtitleText !== null) {
        var aiZh = getAiEntry('zh');
        var zhSub = aiZh && aiZh.title ? aiZh.title : originalCache.subtitleText;
        subtitle.textContent = zhSub;
        subtitle.setAttribute('data-typed-text', zhSub);
        subtitle.classList.remove('ignore', 'notranslate');
      }
    }

    if (originalCache) {
      if (lang === 'en') {
        var aiTitle = getAiEntry('en');
        if (aiTitle && aiTitle.title) {
          document.title = aiTitle.title + ' - ' + SITE_EN;
        } else if (isDdjPostPath() && !isDdjSamplePath()) {
          document.title = getDdjChapterLabel() + ' - ' + SITE_EN;
        } else {
          var t = originalCache.docTitle.replace(SITE_ZH, SITE_EN);
          Object.keys(UI_EN).forEach(function (k) {
            if (t.indexOf(k) === 0) {
              t = UI_EN[k] + t.slice(k.length);
            }
          });
          document.title = t;
        }
      } else {
        var aiZhTitle = getAiEntry('zh');
        document.title = (aiZhTitle && aiZhTitle.title) ? (aiZhTitle.title + ' - ' + SITE_ZH) : originalCache.docTitle;
      }
    }
  }

  function applyAiTranslation(lang) {
    captureOriginals(false);
    var isLocked = !!document.querySelector('.hexo-encrypt-box');
    var isGatedDdj = !isLocked && isDdjPostPath() && !isDdjSamplePath();
    var ai = (isLocked || isGatedDdj) ? null : getAiEntry(lang);
    var body = document.querySelector('.markdown-body') || document.querySelector('.about-content');

    if (isLocked && body) {
      body.classList.add('ignore', 'notranslate');
    } else if (isGatedDdj && body) {
      body.innerHTML = buildDdjGateHtml(originalCache ? originalCache.bodyHtml : body.innerHTML, lang);
      body.classList.add('ignore', 'notranslate');
      if (window.tocbot && typeof window.tocbot.refresh === 'function') {
        window.tocbot.refresh();
      }
    } else if (ai && body) {
      body.innerHTML = ai.html;
      body.querySelectorAll('img').forEach(function (img) {
        var src = img.getAttribute('src') || '';
        if (/^(?:\.\.\/)*images\//.test(src)) {
          img.setAttribute('src', '/' + src.replace(/^(?:\.\.\/)+/, ''));
        }
      });
      body.classList.add('ignore', 'notranslate');
      typesetMath(body, 0);
      if (window.tocbot && typeof window.tocbot.refresh === 'function') {
        window.tocbot.refresh();
      }
    } else if (lang === 'zh' && originalCache && body && originalCache.bodyHtml !== null) {
      body.innerHTML = originalCache.bodyHtml;
      body.classList.remove('ignore', 'notranslate');
      typesetMath(body, 0);
      if (window.tocbot && typeof window.tocbot.refresh === 'function') {
        window.tocbot.refresh();
      }
    } else if (lang === 'en' && body && detectContentIsEnglish()) {
      body.classList.add('ignore', 'notranslate');
    }

    if (!isLocked && !isGatedDdj && isDdjPostPath() && body) {
      body.querySelectorAll('.ddj-kdp-banner').forEach(function (el) { el.remove(); });
      body.insertAdjacentHTML('beforeend', buildDdjBannerHtml(lang));
    }
    updateDdjLicenseNotice(lang);

    applyIndexCards(lang);
    applyChapterCards(lang);
    applyPostLinks(lang);
    applyUiChrome(lang);
    renderSubscribeCard(lang);
    renderFloatingBookWidget(lang);
    return !!(ai && body);
  }

  function renderFloatingBookWidget(lang) {
    var path = decodePathname();
    if (path === DDJ_BOOK_PAGE || path.indexOf('/admin/') === 0) return;
    if (sessionStorage.getItem('ddj_floating_closed') === '1') return;

    var widget = document.getElementById('ddj-floating-widget');
    if (!widget) {
      widget = document.createElement('aside');
      widget.id = 'ddj-floating-widget';
      widget.className = 'ddj-floating-widget ignore notranslate';
      document.body.appendChild(widget);
    }

    if (lang === 'en') {
      widget.innerHTML =
        '<button type="button" class="ddj-floating-close" aria-label="Close book promotion">&times;</button>' +
        '<a class="ddj-floating-main" href="' + DDJ_BOOK_PAGE + '?lang=en" data-umami-event="click-book-details">' +
          '<img src="/images/ddj-ebook-cover.jpg" alt="Quiet Reflections on the Dao De Jing" />' +
          '<div class="ddj-floating-info">' +
            '<span class="ddj-floating-badge">New Book</span>' +
            '<p class="ddj-floating-title">Quiet Reflections on the Dao De Jing</p>' +
          '</div>' +
        '</a>' +
        '<div class="ddj-floating-actions">' +
          '<a class="ddj-floating-buy" href="' + DDJ_AMAZON_URL + '" target="_blank" rel="noopener" data-umami-event="click-amazon-book">Kindle / KU</a>' +
          '<a class="ddj-floating-preview" href="' + DDJ_BOOK_PAGE + '?lang=en" data-umami-event="click-book-details">Preview</a>' +
        '</div>';
    } else {
      widget.innerHTML =
        '<button type="button" class="ddj-floating-close" aria-label="\u5173\u95ed\u65b0\u4e66\u63a8\u8350">&times;</button>' +
        '<a class="ddj-floating-main" href="' + DDJ_BOOK_PAGE + '" data-umami-event="click-book-details">' +
          '<img src="/images/ddj-ebook-cover.jpg" alt="\u300a\u9053\u5fb7\u7ecf\u00b7\u6162\u601d\u8003\u300b\u5c01\u9762" />' +
          '<div class="ddj-floating-info">' +
            '<span class="ddj-floating-badge">\u65b0\u4e66\u4e0a\u67b6</span>' +
            '<p class="ddj-floating-title">\u300a\u9053\u5fb7\u7ecf\u00b7\u6162\u601d\u8003\u300b\u7b80\u4f53\u4e2d\u6587\u7248</p>' +
          '</div>' +
        '</a>' +
        '<div class="ddj-floating-actions">' +
          '<a class="ddj-floating-buy" href="' + DDJ_GUMROAD_ZH_URL + '" target="_blank" rel="noopener" data-umami-event="click-gumroad-book">Gumroad</a>' +
          '<a class="ddj-floating-preview" href="' + DDJ_BOOK_PAGE + '" data-umami-event="click-book-details">\u8bd5\u8bfb\u4e0e\u8be6\u60c5</a>' +
        '</div>';
    }

    var closeBtn = widget.querySelector('.ddj-floating-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        sessionStorage.setItem('ddj_floating_closed', '1');
        widget.remove();
      });
    }
  }

  function renderSubscribeCard(lang) {
    var postBody = document.querySelector('.markdown-body');
    if (!postBody || document.querySelector('.chapter-index-wrap')) return;
    var existing = document.getElementById('shishuo-subscribe-card');
    if (!existing) {
      existing = document.createElement('div');
      existing.id = 'shishuo-subscribe-card';
      existing.className = 'subscribe-card ignore notranslate';
      postBody.parentNode.insertBefore(existing, postBody.nextSibling);
    }
    if (lang === 'en') {
      existing.innerHTML =
        '<div>' +
          '<p class="subscribe-card-title">Subscribe to Shi\u2019s Musings Weekly</p>' +
          '<p class="subscribe-card-desc">A weekly note on Chinese classics, AI &amp; engineering observations, and quiet reflections beyond the classroom.</p>' +
        '</div>' +
        '<div class="subscribe-embed"><iframe src="https://shismusings.substack.com/embed" width="100%" height="150" style="border:1px solid #EEE;border-radius:8px;background:white;" frameborder="0" scrolling="no" loading="lazy" title="Subscribe by email"></iframe></div>' +
        '<div class="subscribe-card-actions">' +
          '<a class="subscribe-btn-secondary" href="https://shismusings.substack.com" target="_blank" rel="noopener" data-umami-event="click-substack-subscribe">Open on Substack</a>' +
          '<a class="subscribe-btn-secondary" href="https://x.com/shilei165" target="_blank" rel="noopener" data-umami-event="click-x-profile">Follow on X (@shilei165)</a>' +
          '<a class="subscribe-btn-secondary" href="/atom.xml" target="_blank" rel="noopener" data-umami-event="click-rss-feed">RSS Feed</a>' +
        '</div>';
    } else {
      existing.innerHTML =
        '<div>' +
          '<p class="subscribe-card-title">\u8ba2\u9605\u300a\u77f3\u8bf4\u65b0\u8bed\u300b\u5468\u62a5</p>' +
          '<p class="subscribe-card-desc">\u6bcf\u5468\u5206\u4eab\u4e00\u53e5\u7ecf\u5178\u611f\u609f\u3001\u4e00\u4e2a AI \u6216\u5de5\u7a0b\u89c2\u5bdf\uff0c\u4ee5\u53ca\u8bb2\u53f0\u4e4b\u5916\u7684\u6162\u601d\u8003\u3002</p>' +
        '</div>' +
        '<div class="subscribe-embed"><iframe src="https://shismusings.substack.com/embed" width="100%" height="150" style="border:1px solid #EEE;border-radius:8px;background:white;" frameborder="0" scrolling="no" loading="lazy" title="\u90ae\u7bb1\u8ba2\u9605"></iframe></div>' +
        '<div class="subscribe-card-actions">' +
          '<a class="subscribe-btn-secondary" href="https://shismusings.substack.com" target="_blank" rel="noopener" data-umami-event="click-substack-subscribe">\u5728 Substack \u6253\u5f00</a>' +
          '<a class="subscribe-btn-secondary" href="https://x.com/shilei165" target="_blank" rel="noopener" data-umami-event="click-x-profile">\u5173\u6ce8 X (@shilei165)</a>' +
          '<a class="subscribe-btn-secondary" href="/atom.xml" target="_blank" rel="noopener" data-umami-event="click-rss-feed">RSS \u8ba2\u9605</a>' +
        '</div>';
    }
  }

  function detectContentIsEnglish() {
    var container = document.querySelector('.markdown-body') || document.querySelector('#board');
    if (!container) return false;
    var clone = container.cloneNode(true);
    var ignores = clone.querySelectorAll('pre, code, script, style, .highlight');
    ignores.forEach(function (el) { el.remove(); });
    var text = (clone.textContent || '').trim();
    if (!text) return false;
    var cjkMatches = text.match(/[\u4e00-\u9fff]/g) || [];
    var latinMatches = text.match(/[a-zA-Z]/g) || [];
    return latinMatches.length > cjkMatches.length * 3 && cjkMatches.length < 40;
  }

  function updateButtonLabel(btn, lang) {
    if (!btn) return;
    btn.textContent = lang === 'en' ? '中' : 'EN';
    btn.title = lang === 'en' ? '切换为简体中文' : 'Switch to English';
  }

  function syncAllToggleButtons(lang) {
    updateButtonLabel(document.getElementById('lang-toggle-btn'), lang);
    updateButtonLabel(document.getElementById('mobile-top-lang-btn'), lang);
    var mobileLabel = document.getElementById('mobile-lang-toggle-label');
    if (mobileLabel) {
      mobileLabel.textContent = lang === 'en' ? '简体中文' : 'English';
    }
  }

  function applyTranslate(lang) {
    applyAiTranslation(lang);

    if (!window.translate) return;
    var t = window.translate;
    t.selectLanguageTag.show = false;
    t.service.use('client.edge');
    if (t.ignore && Array.isArray(t.ignore.tag)) {
      ['pre', 'code', 'script', 'style', 'kbd', 'samp'].forEach(function (tag) {
        if (t.ignore.tag.indexOf(tag) === -1) t.ignore.tag.push(tag);
      });
    }
    if (t.ignore && Array.isArray(t.ignore.class)) {
      ['highlight', 'code-widget', 'MathJax', 'mjx-container', 'notranslate', 'ignore'].forEach(function (cls) {
        if (t.ignore.class.indexOf(cls) === -1) t.ignore.class.push(cls);
      });
    }

    if (lang === 'en') {
      t.language.setLocal('chinese_simplified');
      t.changeLanguage('english');
    } else {
      t.language.setLocal('english');
      t.changeLanguage('chinese_simplified');
    }
  }

  function loadTranslateScript(callback) {
    if (window.translate) {
      callback();
      return;
    }
    var script = document.createElement('script');
    script.src = TRANSLATE_CDN;
    script.async = true;
    script.onload = function () {
      if (window.translate) {
        callback();
      }
    };
    document.head.appendChild(script);
  }

  function handleLangToggle() {
    var nextLang = getTargetLang() === 'en' ? 'zh' : 'en';
    localStorage.setItem(STORAGE_KEY, nextLang);
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track('toggle-language', { target: nextLang });
    }
    syncAllToggleButtons(nextLang);
    applyAiTranslation(nextLang);
    loadTranslateScript(function () {
      applyTranslate(nextLang);
    });
  }

  function initLangSwitcher() {
    sortCategorySidebar();
    var navList = document.querySelector('#navbarSupportedContent .navbar-nav');
    if (navList && !document.getElementById('lang-toggle-btn')) {
      var li = document.createElement('li');
      li.className = 'nav-item';

      var a = document.createElement('a');
      a.className = 'nav-link ignore notranslate';
      a.id = 'lang-toggle-btn';
      a.href = 'javascript:;';
      a.setAttribute('aria-label', '切换中英文');
      a.style.fontWeight = '600';
      a.addEventListener('click', handleLangToggle);

      li.appendChild(a);
      navList.appendChild(li);
    }

    // Mobile top bar quick button (visible on < lg screens)
    var navContainer = document.querySelector('#navbar .container');
    var togglerBtn = document.getElementById('navbar-toggler-btn');
    if (navContainer && togglerBtn && !document.getElementById('mobile-top-lang-btn')) {
      var mBtn = document.createElement('a');
      mBtn.id = 'mobile-top-lang-btn';
      mBtn.className = 'nav-link d-lg-none ignore notranslate';
      mBtn.href = 'javascript:;';
      mBtn.setAttribute('aria-label', '切换中英文');
      mBtn.style.cssText = 'margin-left:auto;margin-right:0.5rem;font-weight:600;color:inherit;padding:0.25rem 0.5rem;';
      mBtn.addEventListener('click', handleLangToggle);
      navContainer.insertBefore(mBtn, togglerBtn);
    }

    // Mobile grid menu cell
    var mobileRow = document.querySelector('#mobile-grid-menu .row');
    if (mobileRow && !document.getElementById('mobile-lang-toggle-btn')) {
      var cell = document.createElement('div');
      cell.className = 'col-4 mobile-grid-cell ignore notranslate';
      cell.id = 'mobile-lang-toggle-btn';
      cell.innerHTML = '<a href="javascript:;" aria-label="切换中英文"><div class="mobile-grid-item"><span style="font-weight:700;font-size:1.1rem;line-height:1.4;">EN / 中</span><span id="mobile-lang-toggle-label">English</span></div></a>';
      cell.querySelector('a').addEventListener('click', function () {
        handleLangToggle();
        if (togglerBtn && document.getElementById('mobile-grid-menu').classList.contains('show')) {
          togglerBtn.click();
        }
      });
      mobileRow.appendChild(cell);
    }

    var currentLang = getTargetLang();
    syncAllToggleButtons(currentLang);
    renderSubscribeCard(currentLang);
    renderFloatingBookWidget(currentLang);

    var hasIndexCards = document.querySelectorAll('.index-card, .chapter-card, .list-group-item[href], .category-post-list a[href], .category-list a').length > 0;
    if (currentLang === 'en' || isDdjPostPath() || (currentLang === 'zh' && (detectContentIsEnglish() || hasIndexCards))) {
      applyAiTranslation(currentLang);
      setTimeout(function () { applyUiChrome(currentLang); }, 600);
      setTimeout(function () { applyUiChrome(currentLang); }, 1800);
      setTimeout(function () { applyUiChrome(currentLang); }, 3200);
      if (currentLang === 'en') {
        loadTranslateScript(function () {
          applyTranslate(currentLang);
        });
      }
    }
  }

  window.__applyLangAfterUnlock = function () {
    captureOriginals(true);
    applyAiTranslation(getTargetLang());
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLangSwitcher);
  } else {
    initLangSwitcher();
  }
})();
