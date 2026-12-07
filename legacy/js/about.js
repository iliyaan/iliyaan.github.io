// Renders about.md into the home page as an "activation map" sentence.
// The text before the first heading is the sentence. Every word is tinted
// like a token in an activation heatmap; a link such as
// [building small things](#what-i-build) becomes a strongly activated
// phrase that opens the "# What I build" section below when clicked.
// A list whose items start with an image becomes a card grid, and a
// paragraph of only images becomes a photo row.
(function () {
  var root = document.getElementById("about");
  if (!root) return;

  function slugify(s) {
    return s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  // A stable pseudo-random value in [0, 1) per word, so the shading
  // looks organic but never changes between visits.
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 1000) / 1000;
  }

  function wordSpans(text, strong) {
    var frag = document.createDocumentFragment();
    text.split(/(\s+)/).forEach(function (part) {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
        return;
      }
      var h = hash(part);
      var a = strong ? 0.14 + 0.26 * h : (h < 0.45 ? 0 : 0.02 + 0.08 * h);
      var span = document.createElement("span");
      span.className = "tok";
      span.style.setProperty("--a", a.toFixed(2));
      span.textContent = part;
      frag.appendChild(span);
    });
    return frag;
  }

  function onlyImages(el) {
    return el.querySelector("img") && el.textContent.trim() === "" &&
      Array.prototype.every.call(el.children, function (c) { return c.tagName === "IMG"; });
  }

  function toCards(ul) {
    var items = Array.prototype.slice.call(ul.children);
    if (!items.length || !items.every(function (li) {
      return li.innerHTML.trim().indexOf("<img") === 0;
    })) return;
    ul.className = "card-grid";
    items.forEach(function (li) {
      var img = li.firstElementChild;
      li.removeChild(img);
      var text = document.createElement("div");
      text.className = "card-text";
      // The bold title sits on its own line, so drop the ": " after it.
      text.innerHTML = li.innerHTML.trim().replace(/<\/strong>\s*:\s*/, "</strong>");
      li.innerHTML = "";
      li.appendChild(img);
      li.appendChild(text);
    });
  }

  fetch("about.md", { cache: "no-cache" })
    .then(function (res) { return res.text(); })
    .then(function (raw) {
      var tmp = document.createElement("div");
      tmp.innerHTML = parseMarkdown(raw).html;

      var intro = [];
      var sections = {};
      var current = null;
      Array.prototype.slice.call(tmp.children).forEach(function (el) {
        if (el.tagName === "H2") {
          current = { title: el.textContent.trim(), body: document.createElement("div") };
          sections[slugify(current.title)] = current;
          return;
        }
        if (el.tagName === "UL") toCards(el);
        if (el.tagName === "P" && onlyImages(el)) el.className = "photo-row";
        if (current) current.body.appendChild(el);
        else intro.push(el);
      });

      var sentence = document.createElement("p");
      sentence.className = "act-sentence";
      var phrases = [];
      intro.forEach(function (p, i) {
        if (i) sentence.appendChild(document.createTextNode(" "));
        Array.prototype.slice.call(p.childNodes).forEach(function (node) {
          var key = node.tagName === "A" && node.getAttribute("href").charAt(0) === "#"
            ? node.getAttribute("href").slice(1) : null;
          if (key && sections[key]) {
            var phrase = document.createElement("span");
            phrase.className = "act-phrase";
            phrase.tabIndex = 0;
            phrase.setAttribute("role", "button");
            phrase.setAttribute("aria-controls", "act-panel");
            phrase.appendChild(wordSpans(node.textContent, true));
            phrase.addEventListener("click", function () { show(key); });
            phrase.addEventListener("keydown", function (e) {
              if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(key); }
            });
            phrases.push({ key: key, el: phrase });
            sentence.appendChild(phrase);
          } else {
            sentence.appendChild(wordSpans(node.textContent, false));
          }
        });
      });

      var scale = document.createElement("div");
      scale.className = "act-scale";
      scale.innerHTML = '<span>activation</span><span class="act-bar"></span><span>click the bright bits</span>';

      var panel = document.createElement("div");
      panel.className = "act-panel";
      panel.id = "act-panel";
      panel.setAttribute("aria-live", "polite");

      root.appendChild(sentence);
      root.appendChild(scale);
      root.appendChild(panel);

      function show(key) {
        phrases.forEach(function (p) {
          p.el.classList.toggle("active", p.key === key);
          p.el.setAttribute("aria-pressed", p.key === key ? "true" : "false");
        });
        panel.innerHTML = '<h2 class="act-title"></h2>';
        panel.firstChild.textContent = sections[key].title;
        panel.appendChild(sections[key].body);
        panel.classList.remove("shown");
        void panel.offsetWidth; // restart the fade-in
        panel.classList.add("shown");
      }

      if (phrases.length) show(phrases[0].key);
    });
})();
