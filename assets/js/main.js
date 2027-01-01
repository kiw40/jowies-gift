(function () {
  document.documentElement.classList.add("js");
  var cfg = window.JOWIE || {};
  var media = window.JOWIE_MEDIA || [];

  function waLink(message) {
    var text = message || "Hello Jowie's, I would like to place an order.";
    return "https://wa.me/" + (cfg.whatsappNumber || "256706324949") + "?text=" + encodeURIComponent(text);
  }

  function applyConfig() {
    document.querySelectorAll("[data-location]").forEach(function (el) {
      el.textContent = cfg.location || "Opposite Christina Guest House, Kasana, Luweero";
    });
    document.querySelectorAll("[data-phone-display]").forEach(function (el) {
      el.textContent = cfg.phoneDisplay || "0706 324 949";
    });
    document.querySelectorAll("[data-logo]").forEach(function (img) {
      if (cfg.logo) img.src = cfg.logo;
    });
    document.querySelectorAll("a[data-wa]").forEach(function (a) {
      a.href = waLink(a.getAttribute("data-wa"));
    });
    document.querySelectorAll("a[data-tel]").forEach(function (a) {
      a.href = "tel:" + (cfg.phoneTel || "+256706324949");
    });
  }

  function setupNav() {
    var btn = document.querySelector(".menu-btn");
    var nav = document.querySelector(".nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  function setupReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function pauseOthers(current) {
    document.querySelectorAll("video").forEach(function (v) {
      if (v !== current) v.pause();
    });
  }

  function renderGallery() {
    var root = document.querySelector("[data-gallery]");
    if (!root) return;
    var grid = root.querySelector(".gallery-grid");
    var buttons = root.querySelectorAll(".filter-btn");

    function draw(filter) {
      grid.innerHTML = "";
      media.filter(function (item) {
        return filter === "all" || item.category === filter || (filter === "videos" && item.type === "video") || (filter === "photos" && item.type === "photo");
      }).forEach(function (item) {
        var fig = document.createElement("figure");
        fig.className = "gallery-item";
        fig.dataset.category = item.category;
        var badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = item.type === "video" ? "Video" : "Photo";
        fig.appendChild(badge);

        if (item.type === "photo") {
          var open = document.createElement("button");
          open.type = "button";
          open.className = "media-open";
          open.setAttribute("aria-label", "View photo: " + item.caption);
          var img = document.createElement("img");
          img.src = item.src;
          img.alt = item.alt;
          img.loading = "lazy";
          img.decoding = "async";
          img.onerror = function () { if (item.fallback) img.src = item.fallback; };
          open.appendChild(img);
          open.addEventListener("click", function () { openLightbox(item); });
          fig.appendChild(open);
        } else {
          var video = document.createElement("video");
          video.src = item.src;
          video.poster = item.poster || "";
          video.controls = true;
          video.playsInline = true;
          video.preload = "none";
          video.setAttribute("aria-label", item.alt);
          video.addEventListener("play", function () { pauseOthers(video); });
          fig.appendChild(video);
        }

        var cap = document.createElement("figcaption");
        cap.textContent = item.caption;
        fig.appendChild(cap);
        grid.appendChild(fig);
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        draw(btn.getAttribute("data-filter"));
      });
    });
    draw("all");
  }

  function openLightbox(item) {
    var box = document.querySelector(".lightbox");
    if (!box) return;
    var stage = box.querySelector("[data-stage]");
    var caption = box.querySelector("[data-caption]");
    stage.innerHTML = "";
    var img = document.createElement("img");
    img.src = item.fallback || item.src;
    img.alt = item.alt;
    stage.appendChild(img);
    caption.textContent = item.caption;
    box.classList.add("open");
    box.querySelector(".close").focus();
  }

  function setupLightbox() {
    var box = document.querySelector(".lightbox");
    if (!box) return;
    function close() {
      box.classList.remove("open");
      box.querySelector("[data-stage]").innerHTML = "";
    }
    box.querySelector(".close").addEventListener("click", close);
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  function setupForm() {
    var form = document.querySelector("#order-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var service = form.service.value;
      var detail = form.detail.value.trim();
      var parts = ["Hello Jowie's, I would like to place an order."];
      if (name) parts.push("My name is " + name + ".");
      if (service) parts.push("Service: " + service + ".");
      if (detail) parts.push(detail);
      window.open(waLink(parts.join(" ")), "_blank", "noopener");
    });
  }

  function setupVideos() {
    document.querySelectorAll("video[data-pause-others]").forEach(function (video) {
      video.addEventListener("play", function () { pauseOthers(video); });
    });
  }

  applyConfig();
  setupNav();
  setupReveal();
  renderGallery();
  setupLightbox();
  setupForm();
  setupVideos();
})();
