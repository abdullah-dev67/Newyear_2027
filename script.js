/* ================================================================
   PERSONALIZATION — edit this section to make the story your own.
   The letter, captions, wishes, reasons and filenames live here.
   ================================================================ */
const CONFIG = {
  name: "Abdullah",
  belovedName: "Eshal",
  dedication: "My Eshuuu",
  year: 2027,
  timezone: "Asia/Karachi",
  letterPasscode: "2027", // Casual privacy only; not strong security.
  homeGreeting: "Happy New Year, My Best Part Of Life! 🥹💗",
  homeDedication: "For Eshal, with all my heart.",
  homeMessage: "My Eshuuu, may this new year bring us gentle days, answered duas and a thousand little reasons to smile. This little story begins with you.",
  media: {
    homePhotos: [
      "assets/images/home-01.jpg",
      "assets/images/home-02.jpg",
      "assets/images/home-03.jpg",
      "assets/images/home-04.jpg"
    ],
    memoryPhotos: [
      "assets/images/memory-01.jpg",
      "assets/images/memory-02.jpg",
      "assets/images/memory-03.jpg",
      "assets/images/memory-04.jpg",
      "assets/images/memory-05.jpg",
      "assets/images/memory-06.jpg"
    ],
    surprisePhoto: "assets/images/surprise-photo.jpg",
    gifs: {
      welcome: "assets/gifs/welcome.gif",
      memorySpecial: "assets/gifs/memory-special.gif",
      surprise: "assets/gifs/surprise.gif"
    },
    musicFile: "assets/music/our-song.mp3",
    musicTitle: "Our song"
  },
  memories: [
    { caption: "Every little moment becomes special with you. 💗", date: "", description: "" },
    { caption: "A memory I wish I could relive again. 🥹", date: "", description: "" },
    { caption: "My favourite moments have you in them. 🫂", date: "", description: "" },
    { caption: "One more beautiful page in our story. ♾️", date: "", description: "" },
    { caption: "Some memories are too beautiful to forget. 🌷", date: "", description: "" },
    { caption: "My favourite person, my favourite memories. ❤️", date: "", description: "" }
  ],
  reasons: [
    "🥹🫂 Apki Kamiyon Ko Samajhna: Kyun ke koi bhi insan perfect nahi hota, apko har haal mein apnana hi sachha pyar hai. 💞",
    "⏳💗 Apko Waqt Dena: Busy hone ke bawajood apke liye waqt nikalna. 🫶🏻",
    "🌷✨ Apke Khwabon Ki Support Karna: Sirf apne nahi, apke sapnon ko bhi ahmiyat dena. 💝",
    "🥺🤍 Gusse Mein Bhi Apki Izzat Karna: Narazgi ho sakti hai, lekin apko apne alfaaz se takleef na dena. 🫂",
    "🏡❤️ Apka Bharosa Banna: Aisa insan banna jiske saath ap apni har baat bina dare share kar saken. 🥹",
    "🤲🏻🌙 Allah Se Apke Liye Dua Karna: Apki khushi, kamyabi, sehat aur sukoon ke liye dua karna. ❤️",
    "♾️💍 Apka Sath Nibhana: Sirf achhe waqt mein nahi, mushkil waqt mein bhi apka saath dena. 🫶🏻"
  ],
  wishes: [
    "୨ৎ More smiles together 🥹",
    "୨ৎ More unforgettable moments 📸",
    "୨ৎ More answered duas 🤲🏻",
    "୨ৎ More happiness & barakah 🌷",
    "୨ৎ More beautiful dreams coming true 💗"
  ],
  surpriseMessage: "No matter what the new year brings, I will always be grateful that you are part of my story. Happy New Year, My Eshuuu. 🥹❤️",
  promiseText: "",
  milestones: [],
  closing: {
    main: "ME & YOU — ANOTHER BEAUTIFUL YEAR ❤️",
    favourite: "FOREVER MY FAVOURITE! 🧸",
    signature: "Created with Love by Abdullah ❤️",
    dedication: "Dedicated to My Eshal — My First Wish of 2027."
  },
  letterHTML: `
    <p class="letter-ornament">╭┈─────── ༺♡༻ ───────┈╮</p>
    <p class="letter-title">🎀 𝑴𝒀 𝑭𝑰𝑹𝑺𝑻 𝑾𝑰𝑺𝑯 𝑶𝑭 𝟐𝟎𝟐𝟕 🎀</p>
    <p class="letter-ornament">╰┈─────── ༺♡༻ ───────┈╯</p>
    <p>₊˚⊹♡ 𝑯𝒂𝒑𝒑𝒚 𝑵𝒆𝒘 𝒀𝒆𝒂𝒓, 𝑴𝒚 𝑩𝒆𝒔𝒕 𝑷𝒂𝒓𝒕 𝑶𝒇 𝑳𝒊𝒇𝒆! 🥹💗</p>
    <p>My loveeee! Here comes another year, another twelve months, another beautiful opportunity to love, laugh, grow and make thousands of memories together. I wish this year brings a different kind of happiness into our lives, the kind we have prayed for, dreamed about and waited for. I want our little world to become more beautiful with every passing day. I want to celebrate your smallest achievements, listen to your endless stories, share every silly moment and make even ordinary days feel special. You deserve all the happiness this universe can offer, and I pray Allah makes every step of your journey beautiful. 🦢🤍</p>
    <p class="letter-subtitle">𓂃 ࣪˖ ִֶָ𐀔 𝑨 𝑵𝑶𝑻𝑬 𝑭𝑹𝑶𝑴 𝑴𝒀 𝑯𝑬𝑨𝑹𝑻 𐀔 ִֶָ˖ ࣪𓂃</p>
    <p>I don't want a thousand new people, a thousand new stories or a thousand new beginnings. I want beautiful beginnings with the same favourite person. I want our bond to become stronger, our understanding deeper and our happiness bigger. Let the world change, let the calendar turn its pages, but let our beautiful memories keep growing. 🫀💍</p>
    <p class="letter-wishlist-title">꒰ঌ 𝟐𝟎𝟐𝟕 𝑳𝑰𝑻𝑻𝑳𝑬 𝑾𝑰𝑺𝑯𝑳𝑰𝑺𝑻 ໒꒱</p>
    <div class="letter-wishlist">
      <p>୨ৎ More smiles together 🥹</p>
      <p>୨ৎ More unforgettable moments 📸</p>
      <p>୨ৎ More answered duas 🤲🏻</p>
      <p>୨ৎ More happiness &amp; barakah 🌷</p>
      <p>୨ৎ More beautiful dreams coming true 💗</p>
    </div>
    <p class="letter-ornament">𓆩♡𓆪</p>
    <div class="letter-signoff">
      <p>𝑨𝒏𝒅 𝒇𝒊𝒏𝒂𝒍𝒍𝒚...</p>
      <p>𝑰𝒇 𝑰 𝒈𝒆𝒕 𝒕𝒐 𝒘𝒓𝒊𝒕𝒆 𝒎𝒚 𝒐𝒘𝒏 𝟐𝟎𝟐𝟕 𝒔𝒕𝒐𝒓𝒚, 𝑰 𝒘𝒐𝒖𝒍𝒅 𝒕𝒊𝒕𝒍𝒆 𝒊𝒕...</p>
      <p>♡ 𝐌𝐄 &amp; 𝐘𝐎𝐔 — 𝐀𝐍𝐎𝐓𝐇𝐄𝐑 𝐁𝐄𝐀𝐔𝐓𝐈𝐅𝐔𝐋 𝐘𝐄𝐀𝐑 ♡</p>
      <p>𝑭𝑶𝑹𝑬𝑽𝑬𝑹 𝑴𝒀 𝑭𝑨𝑽𝑶𝑼𝑹𝑰𝑻𝑬! 🧸</p>
    </div>`
};

(() => {
  "use strict";

  const PAGE_ORDER = ["home", "memories", "letter", "reasons", "wishes", "surprise", "forever"];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const getStored = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (_) {
      return fallback;
    }
  };
  const setStored = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  };
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const safeText = (value) => String(value == null ? "" : value);

  function applyPersonalization() {
    document.title = `MY FIRST WISH OF ${CONFIG.year} 🎀 — for ${CONFIG.belovedName}`;
    const greeting = $(".hero-copy h1");
    if (greeting) {
      const em = greeting.querySelector("em");
      const emoji = greeting.querySelector(".heading-emoji");
      const parts = CONFIG.homeGreeting.replace(/ 🥹💗$/, "").split(", ");
      greeting.firstChild.textContent = `${parts[0]},\n`;
      if (em && parts[1]) em.textContent = parts[1];
      if (emoji) emoji.textContent = "🥹💗";
    }
    const ribbon = $(".ribbon-heading");
    if (ribbon) ribbon.textContent = `🎀 MY FIRST WISH OF ${CONFIG.year} 🎀`;
    const dedication = $(".hero-dedication");
    if (dedication) dedication.textContent = CONFIG.homeDedication.replace("Eshal", CONFIG.belovedName);
    const intro = $(".hero-intro");
    if (intro) intro.textContent = CONFIG.homeMessage.replace("My Eshuuu", CONFIG.dedication);
    const brand = $(".brand-title");
    if (brand) brand.innerHTML = `${escapeHTML(CONFIG.name)} <span>×</span> ${escapeHTML(CONFIG.belovedName)}`;
    const finalNames = $(".forever-names");
    if (finalNames) finalNames.innerHTML = `${escapeHTML(CONFIG.name.toUpperCase())} <span>♡</span> ${escapeHTML(CONFIG.belovedName.toUpperCase())}`;
    const finalMain = $(".forever-opening h2");
    if (finalMain) {
      const words = CONFIG.closing.main.replace(" ❤️", "").split(" — ");
      finalMain.innerHTML = `${escapeHTML(words[0])} —<br><em>${escapeHTML(words[1] || "ANOTHER BEAUTIFUL YEAR")}</em> <span aria-hidden="true">❤️</span>`;
    }
    const favourite = $(".forever-favourite");
    if (favourite) favourite.textContent = CONFIG.closing.favourite;
    const signature = $(".closing-line");
    if (signature) signature.textContent = CONFIG.closing.signature;
    const finalDedication = $(".forever-closing > p:not(.closing-line)");
    if (finalDedication) finalDedication.textContent = CONFIG.closing.dedication.replace("Eshal", CONFIG.belovedName);
    const countdownNote = $(".countdown-note");
    if (countdownNote) countdownNote.textContent = `Counting down to 12:00 AM · ${CONFIG.timezone}`;
  }

  function setupTextReveals() {
    $$(".hero-copy h1, .page-heading h2, .forever-opening h2").forEach((heading) => {
      if (heading.dataset.wordsPrepared) return;
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.parentElement && node.parentElement.closest('[aria-hidden="true"]')) continue;
        nodes.push(node);
      }
      let index = 0;
      nodes.forEach((node) => {
        const fragment = document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/u).forEach((part) => {
          if (!part) return;
          if (/^\s+$/u.test(part)) {
            fragment.append(document.createTextNode(part));
            return;
          }
          const word = make("span", "text-word", part);
          word.style.setProperty("--word-delay", `${Math.min(index * 38, 380)}ms`);
          fragment.append(word);
          index += 1;
        });
        node.replaceWith(fragment);
      });
      heading.dataset.wordsPrepared = "true";
    });
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function navigate(pageName, updateHistory = true) {
    const name = PAGE_ORDER.includes(pageName) ? pageName : "home";
    const index = PAGE_ORDER.indexOf(name);
    $$("[data-page]").forEach((page) => {
      const active = page.dataset.page === name;
      page.hidden = !active;
      page.classList.toggle("is-current", active);
      if (active) page.setAttribute("aria-current", "page");
      else page.removeAttribute("aria-current");
    });
    $$(".nav-item").forEach((button) => {
      const active = button.dataset.go === name;
      button.classList.toggle("is-active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    const shell = $("#site-shell");
    if (shell) shell.dataset.view = name;
    const fill = $("#journey-track-fill");
    if (fill) fill.style.width = `${((index + 1) / PAGE_ORDER.length) * 100}%`;
    const count = $("#chapter-count");
    if (count) count.innerHTML = `${String(index + 1).padStart(2, "0")} <span>/</span> ${String(PAGE_ORDER.length).padStart(2, "0")}`;
    const previous = $("#previous-page");
    const next = $("#next-page");
    if (previous) previous.disabled = index === 0;
    if (next) next.disabled = index === PAGE_ORDER.length - 1;
    if (updateHistory && window.location.hash !== `#${name}`) {
      window.history.pushState({ page: name }, "", `#${name}`);
    }
    if (window.matchMedia("(max-width: 640px)").matches) {
      const activeNav = $(`.nav-item[data-go="${name}"]`);
      if (activeNav) activeNav.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest", inline: "center" });
    }
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  function setupNavigation() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-go]");
      if (button) navigate(button.dataset.go);
    });
    $("#previous-page").addEventListener("click", () => {
      const current = PAGE_ORDER.indexOf($("#site-shell").dataset.view);
      if (current > 0) navigate(PAGE_ORDER[current - 1]);
    });
    $("#next-page").addEventListener("click", () => {
      const current = PAGE_ORDER.indexOf($("#site-shell").dataset.view);
      if (current < PAGE_ORDER.length - 1) navigate(PAGE_ORDER[current + 1]);
    });
    window.addEventListener("popstate", () => navigate(window.location.hash.slice(1), false));
    window.addEventListener("hashchange", () => navigate(window.location.hash.slice(1), false));
    const requested = window.location.hash.slice(1);
    navigate(PAGE_ORDER.includes(requested) ? requested : "home", false);
  }

  function karachiMidnightUTC(year, timeZone) {
    const targetLocalAsUTC = Date.UTC(year, 0, 1, 0, 0, 0);
    let estimate = targetLocalAsUTC;
    try {
      const formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone,
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
      });
      for (let attempt = 0; attempt < 4; attempt += 1) {
        const parts = Object.fromEntries(formatter.formatToParts(new Date(estimate)).map((part) => [part.type, part.value]));
        const localViewAsUTC = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day), Number(parts.hour), Number(parts.minute), Number(parts.second));
        const offset = localViewAsUTC - estimate;
        const adjusted = targetLocalAsUTC - offset;
        if (adjusted === estimate) break;
        estimate = adjusted;
      }
      return estimate;
    } catch (_) {
      return targetLocalAsUTC - (5 * 60 * 60 * 1000);
    }
  }

  function setupCountdown() {
    const countdown = $("#countdown");
    const grid = countdown;
    const note = $(".countdown-note", countdown.parentElement);
    const newYear = $("#new-year-message");
    const values = Object.fromEntries($$("[data-unit]", countdown).map((element) => [element.dataset.unit, element]));
    const target = karachiMidnightUTC(CONFIG.year, CONFIG.timezone);
    let previousValues = {};
    let timer = null;
    const celebrate = () => {
      if (timer) window.clearInterval(timer);
      grid.hidden = true;
      if (note) note.hidden = true;
      newYear.hidden = false;
      newYear.textContent = `Happy New Year, ${CONFIG.dedication}! Here’s to another beautiful chapter. ♡`;
    };
    const tick = () => {
      const remaining = target - Date.now();
      if (remaining <= 0) {
        celebrate();
        return;
      }
      const totalSeconds = Math.floor(remaining / 1000);
      const nextValues = {
        days: String(Math.floor(totalSeconds / 86400)).padStart(3, "0"),
        hours: String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0"),
        minutes: String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0"),
        seconds: String(totalSeconds % 60).padStart(2, "0")
      };
      Object.entries(nextValues).forEach(([unit, value]) => {
        if (value !== previousValues[unit]) {
          const element = values[unit];
          element.classList.add("is-changing");
          window.setTimeout(() => {
            element.textContent = value;
            element.classList.remove("is-changing");
          }, 90);
          previousValues[unit] = value;
        }
      });
    };
    tick();
    if (target > Date.now()) timer = window.setInterval(tick, 1000);
  }

  function setImage(image, path, onSuccess, onFailure) {
    image.alt = image.alt || "Personal photograph";
    image.addEventListener("load", () => {
      image.dataset.loaded = "true";
      if (onSuccess) onSuccess();
    }, { once: true });
    image.addEventListener("error", () => {
      image.dataset.loaded = "false";
      image.hidden = true;
      if (onFailure) onFailure();
    }, { once: true });
    image.src = path;
    if (image.complete && image.naturalWidth > 0) {
      image.dataset.loaded = "true";
      if (onSuccess) onSuccess();
    }
  }

  function setupHomePhotos() {
    $$(".home-photo img").forEach((image, index) => {
      const path = CONFIG.media.homePhotos[index];
      const figure = image.closest(".home-photo");
      setImage(image, path, () => figure.classList.add("has-image"));
    });
  }

  function addOptionalGif(containerId, imageId, path) {
    const wrap = $(containerId);
    const image = $(imageId);
    if (!wrap || !image || !path) return;
    image.addEventListener("load", () => { wrap.hidden = false; }, { once: true });
    image.addEventListener("error", () => { wrap.hidden = true; }, { once: true });
    image.src = path;
  }

  function setupMemories() {
    const gallery = $("#memory-gallery");
    const timeline = $("#memory-timeline");
    const dialog = $("#memory-lightbox");
    const lightboxImageWrap = $("#lightbox-image-wrap");
    const lightboxDate = $("#lightbox-date");
    const lightboxCaption = $("#lightbox-caption");
    const lightboxDescription = $("#lightbox-description");

    CONFIG.memories.forEach((memory, index) => {
      const figure = make("figure", "memory-tile reveal");
      const button = make("button", "memory-open");
      button.type = "button";
      button.setAttribute("aria-label", `Open memory ${index + 1}: ${memory.caption}`);
      const image = make("img");
      image.alt = `Personal memory photo ${index + 1}`;
      image.loading = "lazy";
      image.decoding = "async";
      const placeholder = make("span", "memory-placeholder");
      const placeholderInner = make("span", "", "Add your photo");
      const placeholderMark = make("b", "", "♡");
      placeholder.append(placeholderMark, placeholderInner);
      const number = make("span", "memory-number", String(index + 1).padStart(2, "0"));
      button.append(image, placeholder, number);
      const caption = make("figcaption", "memory-caption", memory.caption);
      figure.append(button, caption);
      if (memory.date) figure.append(make("p", "memory-date-small", memory.date));
      gallery.append(figure);
      setImage(image, CONFIG.media.memoryPhotos[index], () => button.classList.add("has-image"));
      button.addEventListener("click", () => {
        lightboxImageWrap.replaceChildren();
        if (image.dataset.loaded === "true") {
          const enlarged = make("img");
          enlarged.src = image.currentSrc || image.src;
          enlarged.alt = image.alt;
          lightboxImageWrap.append(enlarged);
        } else {
          const fallback = make("div", "lightbox-placeholder", "Your memory photograph will appear here.");
          lightboxImageWrap.append(fallback);
        }
        lightboxDate.textContent = memory.date || "";
        lightboxDate.hidden = !memory.date;
        lightboxCaption.textContent = memory.caption;
        lightboxDescription.textContent = memory.description || "";
        lightboxDescription.hidden = !memory.description;
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      });
      const entry = make("li");
      if (memory.date) {
        const date = make("time", "", memory.date);
        entry.append(date);
      }
      entry.append(make("span", "", memory.description || memory.caption));
      timeline.append(entry);
    });
    $("#lightbox-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    addOptionalGif("#memory-gif-wrap", "#memory-gif", CONFIG.media.gifs.memorySpecial);
  }

  function setupLetter() {
    const scene = $("#envelope-scene");
    const gate = $("#password-gate");
    const form = $("#passcode-form");
    const input = $("#letter-passcode");
    const keypad = $("#letter-keypad");
    const dots = $("#passcode-dots");
    const hint = $("#passcode-hint");
    const feedback = $("#passcode-feedback");
    const paper = $("#letter-paper");
    const content = $("#letter-content");
    const passcodeLength = Math.max(1, String(CONFIG.letterPasscode).length);
    input.maxLength = passcodeLength;
    dots.replaceChildren(...Array.from({ length: passcodeLength }, () => make("span", "passcode-dot", "♡")));
    const updateReadout = () => {
      const entered = input.value.length;
      [...dots.children].forEach((dot, index) => dot.classList.toggle("is-filled", index < entered));
      hint.textContent = entered ? `${entered} of ${passcodeLength} digits entered.` : "Tap the little keyboard below.";
    };
    let opened = false;
    $("#open-envelope").addEventListener("click", () => {
      if (opened) return;
      opened = true;
      scene.classList.add("is-opening");
      window.setTimeout(() => {
        scene.hidden = true;
        gate.hidden = false;
        keypad.querySelector('[data-key="1"]').focus();
      }, 520);
    });
    keypad.addEventListener("click", (event) => {
      const button = event.target.closest("[data-key]");
      if (!button) return;
      const key = button.dataset.key;
      if (key === "clear") input.value = "";
      else if (key === "backspace") input.value = input.value.slice(0, -1);
      else if (/^\d$/.test(key) && input.value.length < passcodeLength) input.value += key;
      feedback.textContent = "";
      updateReadout();
    });
    $("#close-gate").addEventListener("click", () => {
      gate.hidden = true;
      scene.hidden = false;
      scene.classList.remove("is-opening");
      opened = false;
      input.value = "";
      updateReadout();
      feedback.textContent = "";
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!input.value) {
        feedback.textContent = "Tap the numbers on the little keyboard first. ♡";
        return;
      }
      if (input.value === String(CONFIG.letterPasscode)) {
        content.innerHTML = CONFIG.letterHTML;
        gate.hidden = true;
        paper.hidden = false;
        feedback.textContent = "";
        $("#close-letter").focus();
      } else {
        feedback.textContent = "That key doesn't quite fit. Try again, my love. ♡";
        input.value = "";
        updateReadout();
        keypad.querySelector('[data-key="1"]').focus();
      }
    });
    $("#close-letter").addEventListener("click", () => {
      paper.hidden = true;
      scene.hidden = false;
      scene.classList.remove("is-opening");
      opened = false;
      input.value = "";
      updateReadout();
      $("#open-envelope").focus();
    });
  }

  function setupReasons() {
    const grid = $("#reasons-grid");
    const visited = new Set();
    const progress = $("#reason-progress");
    const fill = $("#reason-progress-fill");
    const progressText = $("#reason-progress-text");
    const finale = $("#reason-finale");
    const total = CONFIG.reasons.length;
    progress.setAttribute("aria-valuemax", String(total));
    CONFIG.reasons.forEach((reason, index) => {
      const card = make("article", "reason-card reveal");
      const button = make("button", "reason-card-button");
      button.type = "button";
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", `Show reason ${index + 1}`);
      const inner = make("span", "reason-card-inner");
      const front = make("span", "reason-face reason-front");
      front.append(make("span", "", String(index + 1)), make("span", "", "Turn this little card"));
      const back = make("span", "reason-face reason-back");
      back.append(make("span", "reason-number", `No. ${String(index + 1).padStart(2, "0")}`));
      back.append(make("span", "reason-copy", reason));
      inner.append(front, back);
      button.append(inner);
      const markExplored = () => {
        if (visited.has(index)) return;
        visited.add(index);
        card.classList.add("is-explored");
        const amount = visited.size;
        progressText.textContent = `${amount} of ${total}`;
        progress.setAttribute("aria-valuenow", String(amount));
        fill.style.width = `${(amount / total) * 100}%`;
        if (amount === total) finale.hidden = false;
      };
      const setFlipped = (flipped) => {
        card.classList.toggle("is-flipped", flipped);
        button.setAttribute("aria-expanded", String(flipped));
        button.setAttribute("aria-label", `${flipped ? "Hide" : "Show"} reason ${index + 1}`);
        if (flipped) markExplored();
      };
      button.addEventListener("click", () => {
        setFlipped(!card.classList.contains("is-flipped"));
      });
      button.addEventListener("pointerenter", () => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          markExplored();
          button.setAttribute("aria-expanded", "true");
        }
      });
      button.addEventListener("pointerleave", () => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          button.setAttribute("aria-expanded", String(card.classList.contains("is-flipped")));
        }
      });
      card.append(button);
      grid.append(card);
    });
  }

  function setupWishes() {
    const key = "my-first-wish-2027-wishes";
    const list = $("#wish-list");
    const form = $("#add-wish-form");
    const input = $("#new-wish");
    const progress = $("#wish-progress");
    const progressFill = $("#wish-progress-fill");
    const progressText = $("#wish-progress-text");
    let wishes = getStored(key, CONFIG.wishes.map((text, index) => ({ id: `wish-${index + 1}`, text, complete: false })));

    const persist = () => setStored(key, wishes);
    const render = () => {
      list.replaceChildren();
      wishes.forEach((wish) => {
        const item = make("li", `wish-item${wish.complete ? " is-complete" : ""}`);
        item.dataset.id = wish.id;
        const checkbox = make("input", "wish-check");
        checkbox.type = "checkbox";
        checkbox.checked = Boolean(wish.complete);
        checkbox.setAttribute("aria-label", `Mark ${wish.text} complete`);
        const text = make("span", "wish-text", wish.text);
        item.append(checkbox, text);
        list.append(item);
      });
      const complete = wishes.filter((wish) => wish.complete).length;
      progressText.textContent = `${complete} of ${wishes.length} wishes kept`;
      const percent = wishes.length ? (complete / wishes.length) * 100 : 0;
      progress.setAttribute("aria-valuenow", String(Math.round(percent)));
      progressFill.style.width = `${percent}%`;
    };
    list.addEventListener("change", (event) => {
      if (!event.target.matches(".wish-check")) return;
      const item = event.target.closest(".wish-item");
      const wish = wishes.find((entry) => entry.id === item.dataset.id);
      if (!wish) return;
      wish.complete = event.target.checked;
      persist();
      render();
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      wishes.push({ id: `wish-${Date.now()}`, text, complete: false });
      persist();
      render();
      input.value = "";
      input.focus();
    });
    render();

    const promise = $("#promise-text");
    const promiseStatus = $("#promise-save-status");
    promise.value = getStored("my-first-wish-2027-promise", CONFIG.promiseText);
    let saveTimer = null;
    promise.addEventListener("input", () => {
      promiseStatus.textContent = "Saving…";
      window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(() => {
        promiseStatus.textContent = setStored("my-first-wish-2027-promise", promise.value) ? "Saved in this browser." : "Browser storage is unavailable.";
      }, 250);
    });
  }

  function setupSurprise() {
    const img = $("#surprise-under-image");
    const placeholder = $("#surprise-photo-placeholder");
    const frame = $("#scratch-frame");
    const canvas = $("#scratch-canvas");
    const sparkle = $("#scratch-sparkle");
    const instruction = $("#scratch-instruction");
    const complete = $("#scratch-complete");
    const message = $("#scratch-complete p");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const celebrator = $("#celebration-layer");
    let scratching = false;
    let lastPoint = null;
    let revealed = false;
    let strokes = 0;
    let lastCheck = 0;

    setImage(img, CONFIG.media.surprisePhoto, () => {
      img.classList.add("has-image");
      placeholder.hidden = true;
    }, () => {
      img.classList.remove("has-image");
      placeholder.hidden = false;
    });

    const drawCover = () => {
      if (!ctx) return;
      const rect = frame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      gradient.addColorStop(0, "#d8b6ad");
      gradient.addColorStop(.5, "#e0bfb8");
      gradient.addColorStop(1, "#cda8a0");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.strokeStyle = "rgba(255,249,250,.45)";
      ctx.lineWidth = 1;
      for (let x = 14; x < rect.width; x += 23) {
        for (let y = 13; y < rect.height; y += 23) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(41,21,34,.72)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `11px Trebuchet MS, Arial, sans-serif`;
      ctx.fillText("A little surprise is waiting", rect.width / 2, rect.height / 2 - 2);
      ctx.font = "18px Georgia, serif";
      ctx.fillText("✧", rect.width / 2, rect.height / 2 + 23);
      ctx.globalCompositeOperation = "destination-out";
      strokes = 0;
      lastPoint = null;
      scratching = false;
      frame.classList.remove("is-scratching");
      revealed = false;
      complete.hidden = true;
      instruction.hidden = false;
      canvas.style.pointerEvents = "auto";
    };
    const pointFromEvent = (event) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const eraseAt = (point) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const radius = Math.max(19, Math.min(27, canvas.clientWidth * .055));
      if (sparkle) {
        sparkle.style.setProperty("--scratch-x", `${point.x - 9}px`);
        sparkle.style.setProperty("--scratch-y", `${point.y - 9}px`);
      }
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = radius * 2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      if (lastPoint) {
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(point.x, point.y);
      } else {
        ctx.moveTo(point.x, point.y);
        ctx.lineTo(point.x + .1, point.y + .1);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
      ctx.fill();
      lastPoint = point;
      strokes += 1;
      const now = performance.now();
      if (strokes % 5 === 0 && now - lastCheck > 260) {
        lastCheck = now;
        checkCoverage();
      }
      void dpr;
    };
    const checkCoverage = () => {
      if (!ctx || revealed) return;
      const width = canvas.width;
      const height = canvas.height;
      const pixels = ctx.getImageData(0, 0, width, height).data;
      const stepX = Math.max(8, Math.floor(width / 90));
      const stepY = Math.max(8, Math.floor(height / 60));
      let total = 0;
      let clear = 0;
      for (let y = stepY >> 1; y < height; y += stepY) {
        for (let x = stepX >> 1; x < width; x += stepX) {
          const alpha = pixels[(y * width + x) * 4 + 3];
          total += 1;
          if (alpha < 24) clear += 1;
        }
      }
      if (total && clear / total >= .43) finishReveal();
    };
    const addCelebration = () => {
      celebrator.replaceChildren();
      const count = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 24;
      for (let i = 0; i < count; i += 1) {
        const piece = make("span", i % 7 === 0 ? "confetti-piece celebration-heart" : "confetti-piece");
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.setProperty("--fall-time", `${2.1 + Math.random() * 1.5}s`);
        piece.style.setProperty("--drift", `${Math.round(Math.random() * 90 - 45)}px`);
        if (i % 7 === 0) piece.textContent = "♡";
        celebrator.append(piece);
      }
      for (let i = 0; i < 3 && count; i += 1) {
        const burst = make("span", "firework-burst");
        burst.style.left = `${20 + i * 29}%`;
        burst.style.top = `${28 + (i % 2) * 17}%`;
        burst.style.animationDelay = `${i * .22}s`;
        celebrator.append(burst);
      }
      window.setTimeout(() => celebrator.replaceChildren(), 4300);
    };
    const finishReveal = () => {
      if (revealed) return;
      revealed = true;
      frame.classList.remove("is-scratching");
      ctx.globalCompositeOperation = "destination-out";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.pointerEvents = "none";
      instruction.hidden = true;
      message.textContent = CONFIG.surpriseMessage;
      complete.hidden = false;
      addCelebration();
    };
    canvas.addEventListener("pointerdown", (event) => {
      if (revealed || !ctx) return;
      event.preventDefault();
      scratching = true;
      frame.classList.add("is-scratching");
      canvas.focus({ preventScroll: true });
      if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
      eraseAt(pointFromEvent(event));
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!scratching || revealed) return;
      event.preventDefault();
      eraseAt(pointFromEvent(event));
    });
    const stopScratching = (event) => {
      if (!scratching) return;
      scratching = false;
      frame.classList.remove("is-scratching");
      lastPoint = null;
      if (event && canvas.hasPointerCapture && canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    };
    canvas.addEventListener("pointerup", stopScratching);
    canvas.addEventListener("pointercancel", stopScratching);
    canvas.addEventListener("lostpointercapture", stopScratching);
    canvas.addEventListener("keydown", (event) => {
      if ((event.key === "Enter" || event.key === " ") && !revealed) {
        event.preventDefault();
        finishReveal();
      }
    });
    $("#reset-scratch").addEventListener("click", () => {
      complete.hidden = true;
      instruction.hidden = false;
      celebrator.replaceChildren();
      drawCover();
    });
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(() => drawCover());
      observer.observe(frame);
    } else {
      window.addEventListener("resize", drawCover, { passive: true });
    }
    drawCover();
    addOptionalGif("#surprise-gif-wrap", "#surprise-gif", CONFIG.media.gifs.surprise);
  }

  function setupMusic() {
    const audio = $("#site-audio");
    const playButton = $("#music-toggle");
    const icon = $("#music-icon");
    const muteButton = $("#music-mute");
    const volume = $("#music-volume");
    const title = $("#music-title");
    const status = $("#music-status");
    title.textContent = CONFIG.media.musicTitle;
    audio.preload = "none";
    audio.src = CONFIG.media.musicFile;
    audio.volume = Number(volume.value);
    audio.addEventListener("play", () => {
      icon.textContent = "Ⅱ";
      playButton.setAttribute("aria-label", "Pause music");
      playButton.title = "Pause music";
      playButton.closest(".music-player").classList.add("is-playing");
      status.textContent = "Now playing";
    });
    audio.addEventListener("pause", () => {
      icon.textContent = "▶";
      playButton.setAttribute("aria-label", "Play music");
      playButton.title = "Play music";
      playButton.closest(".music-player").classList.remove("is-playing");
      if (!audio.error) status.textContent = "Paused";
    });
    audio.addEventListener("ended", () => {
      playButton.closest(".music-player").classList.remove("is-playing");
      status.textContent = "Song finished";
    });
    audio.addEventListener("error", () => {
      playButton.disabled = true;
      muteButton.disabled = true;
      volume.disabled = true;
      status.textContent = "Add your song file";
    });
    playButton.disabled = false;
    muteButton.disabled = false;
    volume.disabled = false;
    playButton.addEventListener("click", async () => {
      if (audio.paused) {
        try {
          await audio.play();
        } catch (_) {
          status.textContent = "Add your-song.mp3 to play";
          playButton.disabled = true;
        }
      } else audio.pause();
    });
    volume.addEventListener("input", () => {
      audio.volume = Number(volume.value);
      if (audio.volume > 0 && audio.muted) {
        audio.muted = false;
        muteButton.setAttribute("aria-label", "Mute music");
      }
    });
    muteButton.addEventListener("click", () => {
      audio.muted = !audio.muted;
      muteButton.textContent = audio.muted ? "×" : "♪";
      muteButton.setAttribute("aria-label", audio.muted ? "Unmute music" : "Mute music");
      status.textContent = audio.muted ? "Muted" : (audio.paused ? "Ready to play" : "Now playing");
    });
    audio.addEventListener("canplay", () => {
      if (audio.paused && !audio.error) status.textContent = "Ready to play";
    }, { once: true });
    fetch(CONFIG.media.musicFile, { method: "HEAD", cache: "no-store" }).then((response) => {
      if (!response.ok) throw new Error("Audio file missing");
      status.textContent = "Ready when you are";
    }).catch(() => {
      status.textContent = "Add your song file";
      playButton.disabled = true;
      muteButton.disabled = true;
      volume.disabled = true;
    });
  }

  function setupMilestones() {
    const key = "my-first-wish-2027-milestones";
    const list = $("#journey-list");
    const form = $("#milestone-form");
    const titleInput = $("#milestone-title");
    const dateInput = $("#milestone-date");
    let milestones = getStored(key, CONFIG.milestones.slice());
    const save = () => setStored(key, milestones);
    const render = () => {
      list.replaceChildren();
      milestones.forEach((entry) => {
        const item = make("li", "journey-item");
        const symbol = make("span", "", "♡");
        const words = make("div");
        words.append(make("h4", "", entry.title));
        if (entry.date) {
          const time = make("time", "", entry.date);
          words.append(time);
        }
        const actions = make("span", "journey-actions");
        const remove = make("button", "wish-action", "×");
        remove.type = "button";
        remove.setAttribute("aria-label", `Remove milestone ${entry.title}`);
        remove.addEventListener("click", () => {
          milestones = milestones.filter((milestone) => milestone.id !== entry.id);
          save();
          render();
        });
        actions.append(remove);
        item.append(symbol, words, actions);
        list.append(item);
      });
    };
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const title = titleInput.value.trim();
      if (!title) return;
      milestones.push({ id: `chapter-${Date.now()}`, title, date: dateInput.value.trim() });
      save();
      render();
      form.reset();
      titleInput.focus();
    });
    render();
  }

  function setupAtmosphere() {
    const home = $("#home");
    const atmosphere = make("div", "home-atmosphere");
    atmosphere.setAttribute("aria-hidden", "true");
    ["✦", "♡", "✧", "·", "♡", "✦", "·"].forEach((symbol, index) => {
      const particle = make("span", `home-particle home-particle-${index + 1}`, symbol);
      atmosphere.append(particle);
    });
    home.prepend(atmosphere);
    addOptionalGif("#welcome-gif-wrap", "#welcome-gif", CONFIG.media.gifs.welcome);
  }

  function setupParallax() {
    const gallery = $(".home-gallery");
    const supportsMotion = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!gallery || !supportsMotion || reducedMotion) return;
    const photos = $$(".home-photo", gallery);
    const depth = [-1, .82, .68, -.9];
    let frame = 0;
    let position = null;
    const reset = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      photos.forEach((photo) => photo.style.removeProperty("translate"));
    };
    gallery.addEventListener("pointermove", (event) => {
      const bounds = gallery.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      position = {
        x: (event.clientX - bounds.left) / bounds.width - .5,
        y: (event.clientY - bounds.top) / bounds.height - .5
      };
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        photos.forEach((photo, index) => {
          const x = (position.x * depth[index] * 6).toFixed(1);
          const y = (position.y * depth[index] * 6).toFixed(1);
          photo.style.translate = `${x}px ${y}px`;
        });
      });
    }, { passive: true });
    gallery.addEventListener("pointerleave", reset, { passive: true });
    gallery.addEventListener("pointercancel", reset, { passive: true });
    document.addEventListener("visibilitychange", () => { if (document.hidden) reset(); });
    window.addEventListener("blur", reset);
  }

  function setupVisibilityMotion() {
    const update = () => document.documentElement.classList.toggle("document-hidden", document.hidden);
    document.addEventListener("visibilitychange", update);
    update();
  }

  function setupReveals() {
    const items = $$(".reveal");
    const showAll = () => items.forEach((item) => item.classList.add("is-visible"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      showAll();
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -18px 0px" });
    items.forEach((item) => observer.observe(item));
  }

  function init() {
    applyPersonalization();
    setupTextReveals();
    setupNavigation();
    setupCountdown();
    setupHomePhotos();
    setupAtmosphere();
    setupParallax();
    setupMemories();
    setupLetter();
    setupReasons();
    setupWishes();
    setupSurprise();
    setupMusic();
    setupMilestones();
    setupVisibilityMotion();
    setupReveals();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
