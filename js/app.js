/* Quant portfolio behaviour: language, theme, roles, demos. No external requests. */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const STR = window.STRINGS;
  const root = document.documentElement;
  const main = document.getElementById("main");
  const pathOptions = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000];

  let lang = root.dataset.lang === "id" ? "id" : "en";
  let role = "dev";
  let soonTimer = null;
  let soonRunning = false;
  let soonDisplay = { key: "verdictPending", vars: null };
  const openProjects = new Set();
  const bookState = {
    asks: [],
    bids: [],
    seq: 0,
    last: { type: "initial" }
  };
  const mcState = {
    pathIndex: 3,
    volatility: 20,
    result: null
  };
  let resizeTimer = null;

  /* ---------- helpers ---------- */
  function t(key, vars) {
    let value = (STR[lang] && STR[lang][key]) || STR.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        value = value.split("{" + name + "}").join(String(vars[name]));
      });
    }
    return value;
  }

  function L(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[lang] != null ? value[lang] : (value.en != null ? value.en : "");
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[ch];
    });
  }

  function readStore(key) {
    try {
      return localStorage.getItem(key);
    } catch (err) {
      return null;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (err) {
      /* storage unavailable: session-only preference */
    }
  }

  function fmtInt(number) {
    return new Intl.NumberFormat(lang === "id" ? "id-ID" : "en-US").format(number);
  }

  function fmtDate(isoDate) {
    const date = new Date(isoDate + "T00:00:00Z");
    return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    }).format(date);
  }

  /* ---------- theme ---------- */
  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateThemeButton() {
    const button = document.getElementById("theme-toggle");
    if (!button) return;
    const dark = currentTheme() === "dark";
    button.textContent = t(dark ? "themeDark" : "themeLight");
    button.setAttribute("aria-label", t(dark ? "themeAriaDark" : "themeAriaLight"));
  }

  function applyTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    updateThemeButton();
  }

  /* ---------- language chrome ---------- */
  function setLink(id, href, text, ariaKey, external) {
    const el = document.getElementById(id);
    if (!el) return;
    el.setAttribute("href", href);
    el.textContent = text;
    if (ariaKey) el.setAttribute("aria-label", t(ariaKey));
    if (external) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  }

  function updateMeta() {
    document.title = t("pageTitle");
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t("metaDescription"));
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", t("pageTitle"));
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", t("metaDescription"));
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", t("ogLocale"));
  }

  function updateChrome() {
    root.lang = lang;
    root.setAttribute("data-lang", lang);
    updateMeta();

    const skip = document.getElementById("skip-link");
    if (skip) skip.textContent = t("skip");

    const controls = document.querySelector(".controls");
    if (controls) controls.setAttribute("aria-label", t("controlsLabel"));

    updateThemeButton();

    const langToggle = document.getElementById("lang-toggle");
    if (langToggle) {
      langToggle.textContent = t("langVisible");
      langToggle.setAttribute("aria-label", t("langAria"));
    }

    const name = document.getElementById("person-name");
    if (name) name.textContent = DATA.name;

    const position = document.getElementById("position");
    if (position) position.textContent = t("position");

    const contactRow = document.getElementById("contact-row");
    if (contactRow) contactRow.setAttribute("aria-label", t("contactLabel"));
    setLink("contact-email", DATA.links.email, DATA.links.emailText, "contactEmailAria", false);
    setLink("contact-github", DATA.links.github, t("contactGithub"), "contactGithubAria", true);
    setLink("contact-cv", DATA.links.cv, t("contactCv"), "contactCvAria", false);
    setLink("contact-whatsapp", DATA.links.whatsapp, t("contactWhatsapp"), "contactWhatsappAria", true);
    setLink("contact-linkedin", DATA.links.linkedin, t("contactLinkedin"), "contactLinkedinAria", true);
    setLink("contact-dicoding", DATA.links.dicoding, t("contactDicoding"), "contactDicodingAria", true);

    const readingAs = document.getElementById("reading-as");
    if (readingAs) readingAs.textContent = t("readingAs");

    const roleGroup = document.querySelector(".role-group");
    if (roleGroup) roleGroup.setAttribute("aria-label", t("roleGroup"));
    setRoleButtonLabels();

    const footer = document.getElementById("site-footer");
    if (footer) footer.textContent = t("footer");
  }

  function setRoleButtonLabels() {
    document.querySelectorAll("[data-role]").forEach(function (button) {
      const key = button.getAttribute("data-role") === "cp" ? "roleCp" : "roleDev";
      button.textContent = t(key);
    });
  }

  function updateRoleFocus() {
    const focus = document.getElementById("role-focus");
    if (focus) focus.textContent = t(role === "cp" ? "focusCp" : "focusDev");
    document.querySelectorAll("[data-role]").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-role") === role ? "true" : "false");
    });
  }

  function applyOrder() {
    const order = (DATA.roles[role] && DATA.roles[role].order) || DATA.roles.dev.order;
    order.forEach(function (id) {
      const node = document.getElementById(id);
      if (node && node.parentNode === main) main.appendChild(node);
    });
  }

  function setRole(next) {
    role = next === "cp" ? "cp" : "dev";
    updateRoleFocus();
    applyOrder();
  }

  /* ---------- achievements ---------- */
  function clearSoonTimer() {
    if (soonTimer) {
      clearInterval(soonTimer);
      soonTimer = null;
    }
    soonRunning = false;
    if (soonDisplay.key === "submitQueue" || soonDisplay.key === "submitRunning") {
      soonDisplay = { key: "verdictPending", vars: null };
    }
  }

  function soonStatusText() {
    return t(soonDisplay.key, soonDisplay.vars);
  }

  function renderAchievements() {
    const section = document.getElementById("achievements");
    if (!section) return;
    const queued = DATA.achievements.filter(function (item) { return item.state === "queued"; });
    const recorded = DATA.achievements.filter(function (item) { return item.state === "recorded"; });

    const slots = queued.map(function (item) {
      return (
        '<div class="soon-slot">' +
          '<div class="soon-info">' +
            '<strong class="soon-name">' + esc(item.title) + "</strong>" +
            '<span class="meta">' + esc(t("targetLabel")) + " " + esc(L(item.target)) + "</span>" +
            '<span class="meta">' + esc(t("deadlineLabel")) + " " + esc(L(item.deadline)) + "</span>" +
            '<span class="meta">' + esc(t("statusLabel")) + " " + esc(L(item.status)) + "</span>" +
          "</div>" +
          '<span class="soon" aria-label="' + esc(t("soon")) + '">' + esc(t("soon")) +
            '<span class="soon-cursor" aria-hidden="true">_</span></span>' +
        "</div>"
      );
    }).join("");

    const facts = recorded.map(function (item) {
      const verify = item.url
        ? ' <a href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' +
          esc(t("verifyAria", { title: item.title })) + '">' + esc(t("verify")) + "</a>"
        : "";
      return (
        '<li class="cred-item">' +
          '<span class="cred-title">' + esc(item.title) + "</span>" +
          '<span class="cred-meta meta">' +
            "<span>" + esc(item.issuer) + "</span>" +
            "<span>" + esc(fmtDate(item.date)) + "</span>" +
            "<span>" + esc(t("credentialIdLabel")) + " " + esc(item.credentialId) + "</span>" +
            verify +
          "</span>" +
        "</li>"
      );
    }).join("");

    const liveText = soonDisplay.key === "submitFinal" ? t("submitFinalAria") : "";

    section.innerHTML =
      '<h2 id="achievements-title">' + esc(t("achTitle")) + "</h2>" +
      '<p class="subtitle">' + esc(t("achSubtitle")) + "</p>" +
      '<div class="soon-list">' + slots + "</div>" +
      '<div class="row submit-row">' +
        '<button type="button" class="btn" id="submit-btn">' + esc(t("submit")) + "</button>" +
        '<span class="mono status-text" id="submit-status" aria-hidden="true">' + esc(soonStatusText()) + "</span>" +
      "</div>" +
      '<p class="sr-only" id="submit-live" aria-live="polite" aria-atomic="true">' + esc(liveText) + "</p>" +
      '<h3 class="subsection-heading">' + esc(t("recordedFacts")) + "</h3>" +
      '<ul class="cred-list">' + facts + "</ul>";

    const submit = document.getElementById("submit-btn");
    const visual = document.getElementById("submit-status");
    const live = document.getElementById("submit-live");

    function paintSoon() {
      if (visual) visual.textContent = soonStatusText();
    }

    if (submit) {
      submit.addEventListener("click", function () {
        if (soonRunning) return;
        soonRunning = true;
        submit.disabled = true;
        if (live) live.textContent = "";
        soonDisplay = { key: "submitQueue", vars: null };
        paintSoon();

        let step = 0;
        soonTimer = setInterval(function () {
          step += 1;
          if (step <= 4) {
            soonDisplay = { key: "submitRunning", vars: { n: step } };
            paintSoon();
          } else {
            clearInterval(soonTimer);
            soonTimer = null;
            soonRunning = false;
            soonDisplay = { key: "submitFinal", vars: null };
            paintSoon();
            if (submit) submit.disabled = false;
            if (live) live.textContent = t("submitFinalAria");
          }
        }, 450);
      });
    }
  }

  /* ---------- education, experience, projects, skills ---------- */
  function renderEducation() {
    const section = document.getElementById("education");
    if (!section) return;
    const edu = DATA.education;
    section.innerHTML =
      '<h2 id="education-title">' + esc(t("eduTitle")) + "</h2>" +
      '<div class="edu-entry">' +
        '<h3 class="edu-institution">' + esc(edu.institution) + "</h3>" +
        '<p class="meta edu-meta">' +
          "<span>" + esc(L(edu.level)) + "</span>" +
          "<span>" + esc(L(edu.major)) + "</span>" +
          "<span>" + esc(t("eduStatus", { status: L(edu.status) })) + "</span>" +
        "</p>" +
        "<p>" + esc(L(edu.description)) + "</p>" +
      "</div>";
  }

  function renderExperience() {
    const section = document.getElementById("experience");
    if (!section) return;
    const entries = DATA.experience.entries || [];
    let body = "";
    if (entries.length) {
      body = entries.map(function (entry) {
        return '<div class="edu-entry"><h3>' + esc(L(entry.role)) + "</h3>" +
          '<p class="meta">' + esc(L(entry.period)) + "</p>" +
          "<p>" + esc(L(entry.contribution)) + "</p></div>";
      }).join("");
    } else {
      body = '<p class="note">' + esc(L(DATA.experience.empty)) + "</p>" +
        '<p><a href="#projects">' + esc(t("viewProjects")) + "</a></p>";
    }
    section.innerHTML = '<h2 id="experience-title">' + esc(t("expTitle")) + "</h2>" + body;
  }

  function renderProjects() {
    const section = document.getElementById("projects");
    if (!section) return;

    const articles = DATA.projects.map(function (project, index) {
      const rows = [];
      rows.push([t("problem"), L(project.problem)]);
      if (project.method) rows.push([t("method"), L(project.method)]);
      if (project.data) rows.push([t("data"), L(project.data)]);
      if (project.result) rows.push([t("projectResult"), L(project.result)]);
      if (project.limits) rows.push([t("projectLimits"), L(project.limits)]);
      if (project.repo) {
        rows.push([
          t("code"),
          '<a href="' + esc(project.repo) + '" target="_blank" rel="noopener noreferrer">' +
            esc(project.repo.replace(/^https?:\/\//, "")) + "</a>"
        ]);
      }

      const isOpen = index === 0 || openProjects.has(project.id);
      const toggle = index === 0 ? "" :
        '<button type="button" class="btn toggle" data-toggle-project="' + esc(project.id) +
          '" aria-expanded="' + (isOpen ? "true" : "false") +
          '" aria-controls="project-body-' + esc(project.id) +
          '" aria-label="' + esc(t(isOpen ? "hideDetailsAria" : "showDetailsAria", { title: project.title })) +
          '">' + esc(t(isOpen ? "hideDetails" : "showDetails")) + "</button>";

      const dl = rows.map(function (row) {
        const value = row[1].indexOf("<a ") === 0 ? row[1] : esc(row[1]);
        return "<dt>" + esc(row[0]) + "</dt><dd>" + value + "</dd>";
      }).join("");

      return (
        '<article class="project" id="project-' + esc(project.id) + '">' +
          '<div class="project-head">' +
            "<div>" +
              '<p class="meta project-category">' + esc(L(project.category)) + "</p>" +
              "<h3>" + esc(project.title) + "</h3>" +
              '<p class="meta project-tags">' + esc(project.tags.join(", ")) + "</p>" +
            "</div>" +
            toggle +
          "</div>" +
          '<div class="project-body" id="project-body-' + esc(project.id) + '"' +
            (isOpen ? "" : " hidden") + ">" +
            "<dl>" + dl + "</dl>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    section.innerHTML =
      '<h2 id="projects-title">' + esc(t("projectsTitle")) + "</h2>" +
      '<p class="note">' + esc(t("projectsNote")) + "</p>" +
      '<div class="project-list">' + articles + "</div>";

    section.querySelectorAll("[data-toggle-project]").forEach(function (button) {
      button.addEventListener("click", function () {
        const id = button.getAttribute("data-toggle-project");
        const project = DATA.projects.find(function (item) { return item.id === id; });
        const body = document.getElementById("project-body-" + id);
        if (!project || !body) return;
        const willOpen = body.hasAttribute("hidden");
        if (willOpen) {
          openProjects.add(id);
          body.removeAttribute("hidden");
        } else {
          openProjects.delete(id);
          body.setAttribute("hidden", "");
        }
        button.setAttribute("aria-expanded", willOpen ? "true" : "false");
        button.textContent = t(willOpen ? "hideDetails" : "showDetails");
        button.setAttribute("aria-label", t(willOpen ? "hideDetailsAria" : "showDetailsAria", { title: project.title }));
      });
    });
  }

  function renderSkills() {
    const section = document.getElementById("skills");
    if (!section) return;
    const groups = DATA.stack.map(function (group) {
      const items = group.items.map(function (item) {
        return (
          '<li class="skill-item">' +
            '<span class="skill-name">' + esc(item.name) + "</span>" +
            '<span class="skill-context">' + esc(L(item.context)) + "</span>" +
          "</li>"
        );
      }).join("");
      return (
        '<div class="skill-group">' +
          "<h3>" + esc(L(group.group)) + "</h3>" +
          '<ul class="skill-list">' + items + "</ul>" +
        "</div>"
      );
    }).join("");
    section.innerHTML =
      '<h2 id="skills-title">' + esc(t("skillsTitle")) + "</h2>" + groups;
  }

  /* ---------- limit order book ---------- */
  function resetBook() {
    bookState.asks = [
      { price: 100.5, qty: 15, seq: 1 },
      { price: 101, qty: 25, seq: 2 },
      { price: 101.5, qty: 40, seq: 3 }
    ];
    bookState.bids = [
      { price: 99.5, qty: 20, seq: 4 },
      { price: 99, qty: 30, seq: 5 },
      { price: 98.5, qty: 45, seq: 6 }
    ];
    bookState.seq = 6;
    bookState.last = { type: "initial" };
  }

  function midPrice() {
    if (!bookState.asks.length || !bookState.bids.length) return null;
    const bestAsk = bookState.asks.reduce(function (best, order) {
      return order.price < best.price ? order : best;
    });
    const bestBid = bookState.bids.reduce(function (best, order) {
      return order.price > best.price ? order : best;
    });
    return (bestAsk.price + bestBid.price) / 2;
  }

  function resultFromMatch(filled, cost, mid, isBuy, unfilled, restingQty) {
    const avg = filled ? cost / filled : null;
    let slip = null;
    if (avg != null && mid != null) slip = isBuy ? avg - mid : mid - avg;
    return { type: "result", filled: filled, unfilled: unfilled, restingQty: restingQty || 0, avg: avg, mid: mid, slip: slip };
  }

  function marketOrder(isBuy, qty) {
    const side = isBuy ? bookState.asks : bookState.bids;
    if (!side.length) {
      bookState.last = { type: "empty", side: isBuy ? "ask" : "bid" };
      return;
    }
    const mid = midPrice();
    side.sort(function (a, b) {
      if (a.price !== b.price) return isBuy ? a.price - b.price : b.price - a.price;
      return a.seq - b.seq;
    });
    let remaining = qty;
    let filled = 0;
    let cost = 0;
    let index = 0;
    while (remaining > 0 && index < side.length) {
      const order = side[index];
      const take = Math.min(remaining, order.qty);
      filled += take;
      cost += take * order.price;
      remaining -= take;
      order.qty -= take;
      if (order.qty <= 0) side.splice(index, 1);
      else index += 1;
    }
    bookState.last = resultFromMatch(filled, cost, mid, isBuy, remaining, 0);
  }

  function limitBuy(price, qty) {
    const mid = midPrice();
    bookState.asks.sort(function (a, b) {
      return a.price !== b.price ? a.price - b.price : a.seq - b.seq;
    });
    let remaining = qty;
    let filled = 0;
    let cost = 0;
    while (remaining > 0 && bookState.asks.length && bookState.asks[0].price <= price) {
      const order = bookState.asks[0];
      const take = Math.min(remaining, order.qty);
      filled += take;
      cost += take * order.price;
      remaining -= take;
      order.qty -= take;
      if (order.qty <= 0) bookState.asks.shift();
    }
    if (remaining > 0) {
      bookState.seq += 1;
      bookState.bids.push({ price: price, qty: remaining, seq: bookState.seq });
    }
    if (filled > 0) {
      bookState.last = resultFromMatch(filled, cost, mid, true, 0, remaining);
    } else if (remaining > 0) {
      bookState.last = { type: "resting", qty: remaining, price: price };
    }
  }

  function aggregateLevels(orders, side) {
    const map = new Map();
    orders.forEach(function (order) {
      const prev = map.get(order.price) || 0;
      map.set(order.price, prev + order.qty);
    });
    const levels = [];
    map.forEach(function (qty, price) {
      if (qty > 0) levels.push({ price: price, qty: qty });
    });
    levels.sort(function (a, b) {
      return b.price - a.price;
    });
    return levels;
  }

  function bookOutputText() {
    const last = bookState.last;
    if (!last || last.type === "initial") return t("bookInitial");
    if (last.type === "resting") return t("bookResting");
    if (last.type === "empty") return t(last.side === "ask" ? "bookEmptyAsk" : "bookEmptyBid");
    const parts = [
      t("bookFilled") + " " + last.filled,
      t("bookAvg") + " " + (last.avg == null ? t("bookNA") : last.avg.toFixed(3)),
      t("bookMid") + " " + (last.mid == null ? t("bookNA") : last.mid.toFixed(2)),
      t("bookSlip") + " " + (last.slip == null ? t("bookNA") : last.slip.toFixed(3))
    ];
    if (last.unfilled > 0) parts.push(t("bookUnfilled") + " " + last.unfilled);
    if (last.restingQty > 0) parts.push(t("bookResting"));
    return parts.join("  ");
  }

  function updateBookView() {
    const body = document.getElementById("book-body");
    const output = document.getElementById("book-output");
    if (!body || !output) return;

    const asks = aggregateLevels(bookState.asks, "ask");
    const bids = aggregateLevels(bookState.bids, "bid");
    const maxQty = Math.max.apply(null, [1].concat(asks.map(function (l) { return l.qty; }), bids.map(function (l) { return l.qty; })));

    function row(level, side) {
      const pct = Math.max(2, Math.round((level.qty / maxQty) * 100));
      return (
        '<tr class="' + side + '-row">' +
          '<td><span class="side-tag ' + side + '">' + esc(t(side)) + "</span></td>" +
          '<td class="num">' + level.price.toFixed(1) + "</td>" +
          '<td class="num">' + level.qty + "</td>" +
          '<td class="depth-cell"><div class="depth-bar ' + side + '" style="width:' + pct + '%"></div></td>' +
        "</tr>"
      );
    }

    const rows = asks.map(function (level) { return row(level, "ask"); })
      .concat(bids.map(function (level) { return row(level, "bid"); }))
      .join("");
    body.innerHTML = rows || '<tr><td colspan="4" class="meta">' + esc(t("bookEmptyBook")) + "</td></tr>";
    output.textContent = bookOutputText();
  }

  function renderDemos() {
    const section = document.getElementById("demos");
    if (!section) return;

    section.innerHTML =
      '<h2 id="demos-title">' + esc(t("demosTitle")) + "</h2>" +
      '<p class="note">' + esc(t("demosNote")) + "</p>" +
      '<div class="demo-block" id="order-book">' +
        "<h3>" + esc(t("bookTitle")) + "</h3>" +
        "<p>" + esc(t("bookPlain")) + "</p>" +
        "<p>" + esc(t("bookTechnical")) + "</p>" +
        '<div class="row demo-controls">' +
          '<button type="button" class="btn" data-book="buy">' + esc(t("bookBuy")) + "</button>" +
          '<button type="button" class="btn" data-book="sell">' + esc(t("bookSell")) + "</button>" +
          '<button type="button" class="btn" data-book="limit">' + esc(t("bookLimit")) + "</button>" +
          '<button type="button" class="btn" data-book="reset">' + esc(t("bookReset")) + "</button>" +
        "</div>" +
        '<div class="table-wrap">' +
          '<table class="order-book">' +
            "<caption>" + esc(t("bookTableCaption")) + "</caption>" +
            "<thead><tr>" +
              '<th scope="col">' + esc(t("bookSide")) + "</th>" +
              '<th scope="col" class="num">' + esc(t("bookPrice")) + "</th>" +
              '<th scope="col" class="num">' + esc(t("bookQty")) + "</th>" +
              '<th scope="col">' + esc(t("bookDepth")) + "</th>" +
            "</tr></thead>" +
            '<tbody id="book-body"></tbody>' +
          "</table>" +
        "</div>" +
        '<div class="out mono" id="book-output" role="status" aria-live="polite" aria-atomic="true" aria-label="' +
          esc(t("bookResultAria")) + '">' + esc(t("bookInitial")) + "</div>" +
      "</div>" +
      '<div class="demo-block" id="monte-carlo">' +
        "<h3>" + esc(t("mcTitle")) + "</h3>" +
        "<p>" + esc(t("mcPlain")) + "</p>" +
        "<p>" + esc(t("mcTechnical")) + "</p>" +
        '<div class="range-field">' +
          '<div class="range-head"><label for="mc-paths">' + esc(t("mcPaths")) + "</label>" +
            '<output id="paths-value" for="mc-paths"></output></div>' +
          '<input type="range" id="mc-paths" min="0" max="' + (pathOptions.length - 1) + '" step="1" value="' + mcState.pathIndex + '">' +
        "</div>" +
        '<div class="range-field">' +
          '<div class="range-head"><label for="mc-vol">' + esc(t("mcVolatility")) + "</label>" +
            '<output id="vol-value" for="mc-vol"></output></div>' +
          '<input type="range" id="mc-vol" min="5" max="60" step="1" value="' + mcState.volatility + '">' +
        "</div>" +
        '<p class="meta">' + esc(t("mcSeed")) + "</p>" +
        '<figure class="mc-figure">' +
          '<svg id="mc-chart" class="chart" role="img" aria-label=""></svg>' +
        "</figure>" +
        '<div class="out mono" id="mc-result" role="group" aria-label="' + esc(t("mcResultAria")) + '"></div>' +
      "</div>";

    section.querySelectorAll("[data-book]").forEach(function (button) {
      button.addEventListener("click", function () {
        const action = button.getAttribute("data-book");
        if (action === "reset") resetBook();
        else if (action === "buy") marketOrder(true, 30);
        else if (action === "sell") marketOrder(false, 30);
        else if (action === "limit") limitBuy(99.5, 10);
        updateBookView();
      });
    });

    const paths = document.getElementById("mc-paths");
    const vol = document.getElementById("mc-vol");
    if (paths) paths.addEventListener("input", function () {
      mcState.pathIndex = Number(paths.value);
      updateMonteCarlo();
    });
    if (vol) vol.addEventListener("input", function () {
      mcState.volatility = Number(vol.value);
      updateMonteCarlo();
    });

    updateBookView();
    updateMonteCarlo();
  }

  /* ---------- Monte Carlo vs Black-Scholes ---------- */
  function normCdf(x) {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const p = 0.3989422804014327 * Math.exp(-x * x / 2) * t *
      (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x >= 0 ? 1 - p : p;
  }

  function blackScholesCall(spot, strike, rate, time, vol) {
    if (vol <= 0) return Math.max(spot - strike * Math.exp(-rate * time), 0);
    const d1 = (Math.log(spot / strike) + (rate + 0.5 * vol * vol) * time) / (vol * Math.sqrt(time));
    const d2 = d1 - vol * Math.sqrt(time);
    return spot * normCdf(d1) - strike * Math.exp(-rate * time) * normCdf(d2);
  }

  function simulateCall(numPaths, vol) {
    const spot = 100;
    const strike = 100;
    const rate = 0.05;
    const time = 1;
    const sigma = vol / 100;
    let seed = 12345;
    function rnd() {
      seed = (seed * 48271) % 2147483647;
      return seed / 2147483647;
    }
    const drift = (rate - 0.5 * sigma * sigma) * time;
    const diffusion = sigma * Math.sqrt(time);
    const discount = Math.exp(-rate * time);
    let sum = 0;
    let sumSq = 0;
    const samples = [];
    const every = Math.max(1, Math.floor(numPaths / 160));
    for (let i = 1; i <= numPaths; i += 1) {
      const u1 = Math.max(rnd(), 1e-12);
      const u2 = rnd();
      const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      const terminal = spot * Math.exp(drift + diffusion * z);
      const payoff = discount * Math.max(terminal - strike, 0);
      sum += payoff;
      sumSq += payoff * payoff;
      if (i === numPaths || i % every === 0 || i < 6) {
        samples.push({ n: i, mean: sum / i });
      }
    }
    const mean = sum / numPaths;
    const variance = Math.max(0, sumSq / numPaths - mean * mean);
    const se = Math.sqrt(variance / numPaths);
    const bs = blackScholesCall(spot, strike, rate, time, sigma);
    return { mean: mean, bs: bs, ci: 1.96 * se, samples: samples, numPaths: numPaths };
  }

  function updateMonteCarlo() {
    const paths = document.getElementById("mc-paths");
    const volInput = document.getElementById("mc-vol");
    const pathsOut = document.getElementById("paths-value");
    const volOut = document.getElementById("vol-value");
    const resultEl = document.getElementById("mc-result");
    const chart = document.getElementById("mc-chart");
    if (!paths || !volInput || !pathsOut || !volOut || !resultEl || !chart) return;

    const numPaths = pathOptions[mcState.pathIndex];
    const vol = mcState.volatility;
    paths.value = String(mcState.pathIndex);
    volInput.value = String(vol);
    pathsOut.textContent = fmtInt(numPaths);
    volOut.textContent = vol + "%";
    paths.setAttribute("aria-valuetext", t("mcPathsAria", { n: fmtInt(numPaths) }));
    volInput.setAttribute("aria-valuetext", t("mcVolAria", { n: vol }));

    const result = simulateCall(numPaths, vol);
    mcState.result = result;
    const exactLabel = "Black-Scholes";
    const mcLabel = "Monte Carlo";
    const width = 14;
    function line(label, value) {
      const gap = Math.max(1, width - label.length);
      return label + " ".repeat(gap) + value;
    }
    resultEl.textContent = [
      line(mcLabel, result.mean.toFixed(4)),
      line(exactLabel, result.bs.toFixed(4)),
      line(t("mcError"), (result.mean - result.bs).toFixed(4)),
      line(t("mcCILabel"), "±" + result.ci.toFixed(4))
    ].join("\n");
    chart.setAttribute("aria-label", t("mcChartAria", { mc: result.mean.toFixed(4), bs: result.bs.toFixed(4) }));
    drawChart(result);
  }

  function drawChart(result) {
    const svg = document.getElementById("mc-chart");
    if (!svg || !result) return;
    const width = Math.max(260, Math.round(svg.getBoundingClientRect().width || 300));
    const height = 232;
    const margin = { top: 64, right: 10, bottom: 40, left: 46 };
    const plotW = width - margin.left - margin.right;
    const plotH = height - margin.top - margin.bottom;

    svg.setAttribute("viewBox", "0 0 " + width + " " + height);
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));

    let yMin = result.bs;
    let yMax = result.bs;
    result.samples.forEach(function (sample) {
      if (sample.mean < yMin) yMin = sample.mean;
      if (sample.mean > yMax) yMax = sample.mean;
    });
    const spread = yMax - yMin;
    const pad = spread > 0 ? spread * 0.12 : 1;
    yMin = Math.max(0, yMin - pad);
    yMax = yMax + pad;
    if (yMax - yMin < 1) yMax = yMin + 1;

    function xPos(n) {
      return margin.left + (n / result.numPaths) * plotW;
    }
    function yPos(value) {
      return margin.top + plotH - ((value - yMin) / (yMax - yMin)) * plotH;
    }

    const yDecimals = (yMax - yMin) < 2 ? 2 : 1;
    const tickCount = 4;
    let grid = "";
    for (let i = 0; i <= tickCount; i += 1) {
      const value = yMin + ((yMax - yMin) * i) / tickCount;
      const y = yPos(value);
      grid += '<line class="chart-grid" x1="' + margin.left + '" y1="' + y.toFixed(2) +
        '" x2="' + (margin.left + plotW) + '" y2="' + y.toFixed(2) + '"/>';
      grid += '<text class="chart-tick" x="' + (margin.left - 6) + '" y="' + (y + 3).toFixed(2) +
        '" text-anchor="end">' + value.toFixed(yDecimals) + "</text>";
    }

    const xTicks = [
      { n: 0, anchor: "start" },
      { n: Math.round(result.numPaths / 2), anchor: "middle" },
      { n: result.numPaths, anchor: "end" }
    ];
    let xAxisText = "";
    xTicks.forEach(function (tick) {
      xAxisText += '<text class="chart-tick" x="' + xPos(tick.n).toFixed(2) + '" y="' + (margin.top + plotH + 16) +
        '" text-anchor="' + tick.anchor + '">' + esc(fmtInt(tick.n)) + "</text>";
    });

    const points = result.samples.map(function (sample) {
      return xPos(sample.n).toFixed(2) + "," + yPos(sample.mean).toFixed(2);
    }).join(" ");
    const exactY = yPos(result.bs);

    svg.innerHTML =
      '<text class="chart-label" x="' + margin.left + '" y="14">' + esc(t("mcAxisY")) + "</text>" +
      '<line class="chart-swatch exact" x1="' + margin.left + '" y1="31" x2="' + (margin.left + 24) + '" y2="31"/>' +
      '<text class="chart-legend" x="' + (margin.left + 30) + '" y="34">' + esc(t("mcLegendExact")) + "</text>" +
      '<line class="chart-swatch mc" x1="' + margin.left + '" y1="47" x2="' + (margin.left + 24) + '" y2="47"/>' +
      '<text class="chart-legend" x="' + (margin.left + 30) + '" y="50">' + esc(t("mcLegendMC")) + "</text>" +
      grid +
      '<line class="chart-axis" x1="' + margin.left + '" y1="' + margin.top + '" x2="' + margin.left + '" y2="' + (margin.top + plotH) + '"/>' +
      '<line class="chart-axis" x1="' + margin.left + '" y1="' + (margin.top + plotH) + '" x2="' + (margin.left + plotW) + '" y2="' + (margin.top + plotH) + '"/>' +
      '<line class="chart-exact" x1="' + margin.left + '" y1="' + exactY.toFixed(2) + '" x2="' + (margin.left + plotW) + '" y2="' + exactY.toFixed(2) + '"/>' +
      '<polyline class="chart-mc" points="' + points + '"/>' +
      xAxisText +
      '<text class="chart-label" x="' + (margin.left + plotW / 2) + '" y="' + (height - 6) + '" text-anchor="middle">' + esc(t("mcAxisX")) + "</text>";
  }

  /* ---------- language switch ---------- */
  function updateUrlLang() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (err) {
      /* history API unavailable */
    }
  }

  function renderAll() {
    clearSoonTimer();
    renderAchievements();
    renderEducation();
    renderExperience();
    renderProjects();
    renderDemos();
    renderSkills();
    applyOrder();
    updateRoleFocus();
  }

  function setLanguage(next, save) {
    if (next !== "en" && next !== "id") return;
    lang = next;
    if (save) {
      writeStore("lang", lang);
      updateUrlLang();
    }
    updateChrome();
    renderAll();
  }

  /* ---------- init ---------- */
  function determineLanguage() {
    const queryLang = new URLSearchParams(window.location.search).get("lang");
    if (queryLang === "en" || queryLang === "id") return queryLang;
    const saved = readStore("lang");
    if (saved === "en" || saved === "id") return saved;
    const languages = (navigator.languages && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || "en"];
    for (let i = 0; i < languages.length; i += 1) {
      if (/^(id|in)\b/i.test(languages[i])) return "id";
    }
    return "en";
  }

  function ensureTheme() {
    const existing = root.getAttribute("data-theme");
    if (existing === "dark" || existing === "light") return existing;
    const saved = readStore("theme");
    if (saved === "dark" || saved === "light") {
      root.setAttribute("data-theme", saved);
      return saved;
    }
    const dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = dark ? "dark" : "light";
    root.setAttribute("data-theme", theme);
    return theme;
  }

  function init() {
    resetBook();
    lang = determineLanguage();
    ensureTheme();

    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        const next = currentTheme() === "dark" ? "light" : "dark";
        writeStore("theme", next);
        applyTheme(next);
      });
    }

    const langToggle = document.getElementById("lang-toggle");
    if (langToggle) {
      langToggle.addEventListener("click", function () {
        setLanguage(lang === "en" ? "id" : "en", true);
      });
    }

    document.querySelectorAll("[data-role]").forEach(function (button) {
      button.addEventListener("click", function () {
        setRole(button.getAttribute("data-role"));
      });
    });

    if (window.matchMedia) {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      const handleSystemChange = function (event) {
        const saved = readStore("theme");
        if (saved === "light" || saved === "dark") return;
        applyTheme(event.matches ? "dark" : "light");
      };
      if (typeof media.addEventListener === "function") media.addEventListener("change", handleSystemChange);
      else if (typeof media.addListener === "function") media.addListener(handleSystemChange);
    }

    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (mcState.result) drawChart(mcState.result);
      }, 100);
    });

    updateChrome();
    renderAll();
    setRole("dev");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
