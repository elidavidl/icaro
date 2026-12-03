/* =========================================================
   ICARO — funciones de la página
   Menú móvil · contador · filtros · carrito → pedido por WhatsApp
   ========================================================= */
(function () {
  "use strict";
  var CFG = window.ICARO || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (n) { return (CFG.moneda || "S/") + " " + Number(n).toFixed(2); };

  /* ---------- menú móvil ---------- */
  var menuBtn = $("[data-menu-toggle]"), menu = $("[data-menu]");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", function () { menu.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); });
    });
  }

  /* ---------- video de portada: horizontal en computadora, vertical en celular ---------- */
  var hv = $(".hero__video");
  if (hv) {
    var movil = window.matchMedia("(max-width: 767px)").matches;
    hv.poster = hv.getAttribute(movil ? "data-poster-movil" : "data-poster");
    hv.src = hv.getAttribute(movil ? "data-src-movil" : "data-src");
    var p = hv.play && hv.play(); if (p && p.catch) p.catch(function () {});
  }

  /* ---------- contador del drop ---------- */
  var cd = $("[data-countdown]");
  if (cd) {
    var end = new Date(cd.getAttribute("data-countdown")).getTime();
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var tick = function () {
      var diff = end - Date.now();
      if (isNaN(end) || diff <= 0) { cd.hidden = true; return false; }
      var s = Math.floor(diff / 1000);
      $("[data-d]", cd).textContent = pad(Math.floor(s / 86400));
      $("[data-h]", cd).textContent = pad(Math.floor(s % 86400 / 3600));
      $("[data-m]", cd).textContent = pad(Math.floor(s % 3600 / 60));
      $("[data-s]", cd).textContent = pad(s % 60);
      return true;
    };
    if (tick()) { var timer = setInterval(function () { if (!tick()) clearInterval(timer); }, 1000); }
  }

  /* ---------- filtros de la tienda ---------- */
  var cards = $$(".card"), chips = $$("[data-filtro]"), emptyMsg = $("[data-empty]");
  function filtrar(id) {
    var visibles = 0;
    chips.forEach(function (c) { c.classList.toggle("is-active", c.getAttribute("data-filtro") === id); });
    cards.forEach(function (card) {
      var show = id === "todos" || card.getAttribute("data-coleccion") === id;
      card.hidden = !show;
      if (show) visibles++;
    });
    if (emptyMsg) emptyMsg.hidden = visibles > 0;
  }
  chips.forEach(function (c) { c.addEventListener("click", function () { filtrar(c.getAttribute("data-filtro")); }); });
  $$("[data-filtro-link]").forEach(function (a) {
    a.addEventListener("click", function () { filtrar(a.getAttribute("data-filtro-link")); });
  });

  /* ---------- pestañas de tallas ---------- */
  var tabs = $("[data-tabs]");
  if (tabs) {
    $$("[data-tab]", tabs).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("[data-tab]", tabs).forEach(function (x) { x.classList.toggle("is-active", x === b); });
        $$("[data-panel]").forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== b.getAttribute("data-tab"); });
      });
    });
  }

  /* ---------- ver espalda (toque en móvil) ---------- */
  $$("[data-flip]").forEach(function (m) {
    var flip = function () { m.classList.toggle("is-back"); };
    m.addEventListener("click", flip);
    m.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  });

  /* ---------- tallas ---------- */
  $$(".sizes").forEach(function (group) {
    $$(".size", group).forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".size", group).forEach(function (x) { x.setAttribute("aria-checked", String(x === b)); });
        group.classList.remove("is-error");
      });
    });
  });

  /* ---------- carrito ---------- */
  var KEY = "icaro_carrito";
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };

  var drawer = $("[data-drawer]"), list = $("[data-cart-items]"), emptyCart = $("[data-cart-empty]"),
      form = $("[data-checkout]"), totalEl = $("[data-cart-total]"), countEl = $("[data-cart-count]"),
      toastEl = $("[data-toast]"), toastTimer;

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg; toastEl.classList.add("is-on");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2200);
  }
  function total() { return cart.reduce(function (t, i) { return t + i.precio * i.cant; }, 0); }

  function render() {
    var n = cart.reduce(function (t, i) { return t + i.cant; }, 0);
    if (countEl) { countEl.textContent = n; if (n) countEl.removeAttribute("data-zero"); else countEl.setAttribute("data-zero", ""); }
    if (!list) return;
    list.innerHTML = "";
    cart.forEach(function (it, idx) {
      var li = document.createElement("li");
      li.className = "item";
      li.innerHTML =
        '<img alt="" src="' + it.img + '" onerror="icaroPh(this)">' +
        '<div><p class="item__name"></p><p class="item__meta">Talla ' + it.talla + '</p>' +
        '<div class="qty"><button aria-label="Quitar uno" data-q="-1">−</button><span>' + it.cant + '</span><button aria-label="Agregar uno" data-q="1">+</button></div></div>' +
        '<div><p class="item__price">' + money(it.precio * it.cant) + '</p><button class="item__del" data-del>Quitar</button></div>';
      li.querySelector(".item__name").textContent = it.nombre;
      $$("[data-q]", li).forEach(function (b) {
        b.addEventListener("click", function () {
          it.cant += Number(b.getAttribute("data-q"));
          if (it.cant <= 0) cart.splice(idx, 1);
          save(); render();
        });
      });
      li.querySelector("[data-del]").addEventListener("click", function () { cart.splice(idx, 1); save(); render(); });
      list.appendChild(li);
    });
    var vacio = cart.length === 0;
    if (emptyCart) emptyCart.hidden = !vacio;
    if (form) form.hidden = vacio;
    if (totalEl) totalEl.textContent = money(total());
  }

  function openCart() { if (drawer) { drawer.hidden = false; document.body.style.overflow = "hidden"; } }
  function closeCart() { if (drawer) { drawer.hidden = true; document.body.style.overflow = ""; } }
  $$("[data-cart-open]").forEach(function (b) { b.addEventListener("click", openCart); });
  $$("[data-cart-close]").forEach(function (b) { b.addEventListener("click", closeCart); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });

  $$("[data-add]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".card"), sizes = $(".sizes", card), sel = $('.size[aria-checked="true"]', card);
      if (!sel) { sizes.classList.add("is-error"); toast("Elige tu talla primero"); return; }
      var id = card.getAttribute("data-id"), talla = sel.getAttribute("data-talla");
      var found = cart.filter(function (i) { return i.id === id && i.talla === talla; })[0];
      if (found) found.cant++;
      else cart.push({
        id: id, talla: talla, cant: 1,
        nombre: card.getAttribute("data-nombre"),
        precio: parseFloat(card.getAttribute("data-precio")) || 0,
        img: card.getAttribute("data-img")
      });
      save(); render(); toast("Agregado al carrito"); openCart();
    });
  });

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!cart.length) return;
      var d = new FormData(form);
      var lines = ["Hola ICARO, quiero hacer este pedido:", ""];
      cart.forEach(function (i) { lines.push("• " + i.cant + " x " + i.nombre + " — talla " + i.talla + " — " + money(i.precio * i.cant)); });
      lines.push("", "Total: " + money(total()), "", "Nombre: " + d.get("nombre"), "Distrito: " + d.get("distrito"), "Pago: " + d.get("pago"));
      window.open("https://wa.me/" + CFG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  }

  render();
})();
