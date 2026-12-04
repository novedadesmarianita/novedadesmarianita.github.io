(function () {
  "use strict";

  const productos = window.PRODUCTOS || [];
  const categorias = window.CATEGORIAS || [];
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (sel) => document.querySelector(sel);
  const el = (tag, props = {}, hijos = []) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k === "html") n.innerHTML = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const h of [].concat(hijos)) if (h) n.append(h);
    return n;
  };

  const formatoPrecio = (p) => {
    const txt = Number.isInteger(p) ? String(p) : p.toFixed(2);
    return `<sup>$</sup>${txt}`;
  };

  const enlaceWhatsApp = (producto, busqueda) => {
    const msg = producto
      ? `Hola, Marianita 👋 Me interesa el *${producto.nombre}* ($${producto.precio}) del catálogo navideño. ¿Está disponible?`
      : busqueda
        ? `Hola, Marianita 👋 Estoy buscando *${busqueda}*. ¿Lo tienes?`
        : "Hola, Marianita 👋 Vi el catálogo navideño y quisiera hacer un pedido.";
    const numero = (window.WHATSAPP || "").replace(/\D/g, "");
    return `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;
  };

  const normalizar = (t) =>
    String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const cuenta = (n) => `${n} ${n === 1 ? "producto" : "productos"}`;

  const icono = (id) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${id}"/></svg>`;

  // ---------- Videos que se reproducen solo cuando se ven ----------
  const observador = "IntersectionObserver" in window
    ? new IntersectionObserver((entradas) => {
        for (const e of entradas) {
          const v = e.target;
          if (e.isIntersecting && !sinMovimiento) {
            if (v.preload === "none") v.preload = "auto";
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        }
      }, { threshold: 0.45 })
    : null;

  const crearMedia = (p, { claseExtra = "", soloImagen = false } = {}) => {
    const caja = el("div", { class: `media ${p.foto ? "es-foto" : ""} ${claseExtra}`.trim() });
    if (p.portada) {
      caja.append(el("img", { src: p.portada, alt: p.nombre, loading: "lazy", decoding: "async" }));
    } else if (p.video && !soloImagen) {
      const v = el("video", {
        poster: p.imagen,
        muted: "", loop: "", playsinline: "", preload: "none",
        "aria-label": p.nombre,
      });
      v.muted = true;
      v.src = p.video;
      caja.append(v);
      if (observador) observador.observe(v);
    } else {
      caja.append(el("img", { src: p.imagen, alt: p.nombre, loading: "lazy", decoding: "async" }));
    }
    return caja;
  };

  // ---------- Vitrina de la portada ----------
  const vitrina = $("#vitrina");
  productos.filter((p) => p.video && p.categoria === "luz-musica").forEach((p) => {
    vitrina.append(
      el("button", { class: "vitrina-item", type: "button", onclick: () => abrirFicha(p) }, [
        crearMedia(p, { soloImagen: true }),
        el("p", { html: `${p.nombre} · <b>$${p.precio}</b>` }),
      ])
    );
  });

  // ---------- Filtros y secciones ----------
  const filtros = $("#filtros");
  const secciones = $("#secciones");

  const botonesFiltro = [];
  const crearFiltro = (id, nombre) => {
    const b = el("button", {
      class: "filtro", type: "button", "aria-pressed": id === "todos" ? "true" : "false",
      text: nombre, onclick: () => filtrar(id),
    });
    b.dataset.id = id;
    botonesFiltro.push(b);
    filtros.append(b);
  };
  crearFiltro("todos", "Todos");
  categorias.forEach((c) => crearFiltro(c.id, c.nombre));

  const crearTarjeta = (p) => {
    const etiquetas = el("div", { class: "etiquetas" });
    if (p.video) etiquetas.append(el("span", { class: "etiqueta", text: "▶ Video" }));
    if (p.musica) etiquetas.append(el("span", { class: "etiqueta oro", text: "♪ Música" }));

    const media = crearMedia(p);
    media.append(etiquetas);

    const tarjeta = el("article", { class: "tarjeta" }, [
      el("button", { class: "tarjeta-abrir", type: "button", onclick: () => abrirFicha(p), "aria-label": `Ver ${p.nombre}` }, [
        media,
        el("div", { class: "tarjeta-cuerpo" }, [
          el("h3", { text: p.nombre }),
          el("p", { class: "tarjeta-desc", text: p.descripcion }),
        ]),
      ]),
      el("div", { class: "tarjeta-pie" }, [
        el("p", { class: "precio", html: formatoPrecio(p.precio) }),
        el("a", {
          class: "pedir", href: enlaceWhatsApp(p), target: "_blank", rel: "noopener",
          "aria-label": `Pedir ${p.nombre} por WhatsApp`,
          html: `${icono("ico-wa")}Pedir`,
        }),
      ]),
    ]);
    const cat = categorias.find((c) => c.id === p.categoria);
    tarjeta.dataset.buscar = normalizar(
      [p.nombre, p.descripcion, p.detalle, cat && cat.nombre, cat && cat.titulo].join(" ")
    );
    return tarjeta;
  };

  categorias.forEach((c) => {
    const lista = productos.filter((p) => p.categoria === c.id);
    if (!lista.length) return;
    const sec = el("section", { class: "seccion", id: `cat-${c.id}` }, [
      el("h2", { class: "seccion-titulo", html: `${c.titulo} <small>${cuenta(lista.length)}</small>` }),
      el("div", { class: "rejilla" }, lista.map(crearTarjeta)),
    ]);
    sec.dataset.cat = c.id;
    secciones.append(sec);
  });

  let categoriaActual = "todos";
  function filtrar(id) {
    categoriaActual = id;
    botonesFiltro.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
    aplicar();
    $("#catalogo").scrollIntoView({ behavior: sinMovimiento ? "auto" : "smooth" });
  }

  // ---------- Buscador ----------
  // Sin tildes ni mayúsculas; cada palabra tiene que aparecer (en singular o plural).
  // Algunas palabras comunes se buscan también por su sinónimo.
  const SINONIMOS = {
    bola: "esfera", bolas: "esfera", esfera: "bola", foco: "luz", focos: "luces", luces: "luz", luz: "luces",
    navidad: "navide", navideno: "navide", navidena: "navide",
    papanoel: "papa noel", santa: "papa noel", reno: "ren", renos: "ren",
    vela: "luz", adorno: "adorno", juguete: "tren", nino: "nino", mascota: "mascota",
    perro: "mascota", gato: "mascota", mesa: "mesa", cocina: "delantal",
  };
  const buscar = $("#buscar");
  const borrar = $("#buscar-borrar");
  const sinResultados = $("#sin-resultados");

  const variantes = (t) => {
    const v = new Set([t]);
    if (t.length > 3 && t.endsWith("es")) v.add(t.slice(0, -2));
    if (t.length > 3 && t.endsWith("s")) v.add(t.slice(0, -1));
    if (SINONIMOS[t]) v.add(SINONIMOS[t]);
    return [...v];
  };

  function aplicar() {
    const consulta = normalizar(buscar.value).trim();
    const terminos = consulta.split(/\s+/).filter(Boolean).map(variantes);
    let total = 0;
    secciones.querySelectorAll(".seccion").forEach((s) => {
      let visibles = 0;
      s.querySelectorAll(".tarjeta").forEach((t) => {
        const ok = terminos.every((vs) => vs.some((v) => t.dataset.buscar.includes(v)));
        t.hidden = !ok;
        if (ok) visibles++;
      });
      const enCategoria = categoriaActual === "todos" || s.dataset.cat === categoriaActual;
      s.hidden = !enCategoria || visibles === 0;
      s.querySelector(".seccion-titulo small").textContent = cuenta(visibles);
      if (!s.hidden) total += visibles;
    });
    borrar.hidden = !buscar.value;
    sinResultados.hidden = total > 0;
    if (total === 0) {
      $("#sin-resultados-texto").textContent = buscar.value.trim() || "esta categoría";
      $("#sin-resultados-wa").href = enlaceWhatsApp(null, buscar.value.trim());
    }
  }

  buscar.addEventListener("input", aplicar);
  buscar.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); buscar.blur(); }
    if (e.key === "Escape") { buscar.value = ""; aplicar(); }
  });
  // al empezar a escribir, si hay una categoría elegida se vuelve a "Todos" para buscar en todo
  buscar.addEventListener("focus", () => {
    if (categoriaActual !== "todos") {
      categoriaActual = "todos";
      botonesFiltro.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === "todos")));
      aplicar();
    }
  });
  borrar.addEventListener("click", () => { buscar.value = ""; aplicar(); buscar.focus(); });

  $("#barra-wa").href = enlaceWhatsApp(null);

  // ---------- Ficha de producto ----------
  const ficha = $("#ficha");
  const fichaMedia = $("#ficha-media");
  let abiertaDesdeHistorial = false;

  function abrirFicha(p) {
    const piezas = [];
    if (p.video) piezas.push({ tipo: "video", src: p.video, mini: p.imagen });
    else piezas.push({ tipo: "foto", src: p.imagen, mini: p.imagen });
    (p.fotos || []).forEach((f) => piezas.push({ tipo: "foto", src: f, mini: f }));
    mostrarPieza(p, piezas[0]);
    const minis = $("#ficha-minis");
    minis.innerHTML = "";
    minis.hidden = piezas.length < 2;
    if (piezas.length > 1) {
      piezas.forEach((pz, i) => {
        const b = el("button", {
          class: "mini", type: "button", "aria-pressed": String(i === 0),
          "aria-label": pz.tipo === "video" ? "Ver video" : `Ver foto ${i}`,
          onclick: () => {
            minis.querySelectorAll(".mini").forEach((m) => m.setAttribute("aria-pressed", String(m === b)));
            mostrarPieza(p, pz);
          },
        }, [el("img", { src: pz.mini, alt: "" })]);
        if (pz.tipo === "video") b.append(el("span", { class: "mini-play", text: "▶" }));
        minis.append(b);
      });
    }
    rellenarFicha(p);
  }

  function mostrarPieza(p, pz) {
    const previo = fichaMedia.querySelector("video");
    if (previo) { previo.pause(); previo.removeAttribute("src"); previo.load(); }
    fichaMedia.innerHTML = "";
    fichaMedia.classList.toggle("es-foto", pz.tipo === "foto" && !!p.foto);
    if (pz.tipo === "video") {
      const v = el("video", { poster: p.imagen, loop: "", playsinline: "", autoplay: "", "aria-label": p.nombre });
      v.muted = true;
      v.src = pz.src;
      const sonido = el("button", { class: "sonido", type: "button" });
      const pintarSonido = () => {
        sonido.innerHTML = v.muted ? `${icono("ico-mudo")}Activar sonido` : `${icono("ico-sonido")}Silenciar`;
      };
      sonido.addEventListener("click", () => { v.muted = !v.muted; v.play().catch(() => {}); pintarSonido(); });
      pintarSonido();
      fichaMedia.append(v, sonido);
      v.play().catch(() => {});
    } else {
      fichaMedia.append(el("img", { src: pz.src, alt: p.nombre }));
    }
  }

  function rellenarFicha(p) {
    const cat = categorias.find((c) => c.id === p.categoria);
    $("#ficha-cat").textContent = cat ? cat.titulo : "";
    $("#ficha-nombre").textContent = p.nombre;
    $("#ficha-desc").textContent = p.descripcion;
    $("#ficha-detalle").textContent = p.detalle || "";
    $("#ficha-precio").innerHTML = formatoPrecio(p.precio);
    $("#ficha-wa").href = enlaceWhatsApp(p);

    document.querySelectorAll(".media video").forEach((v) => v.pause());
    if (!ficha.open) {
      ficha.showModal();
      history.pushState({ ficha: p.id }, "", `#${p.id}`);
      abiertaDesdeHistorial = true;
    }
    ficha.querySelector(".ficha-caja").scrollTop = 0;
  }

  function limpiarFicha() {
    const v = fichaMedia.querySelector("video");
    if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
    // Reanudar los videos visibles
    if (observador) document.querySelectorAll(".media video").forEach((v) => { observador.unobserve(v); observador.observe(v); });
  }

  function cerrarFicha() {
    if (abiertaDesdeHistorial) { history.back(); return; }
    if (ficha.open) ficha.close();
  }

  $("#ficha-cerrar").addEventListener("click", cerrarFicha);
  ficha.addEventListener("click", (e) => { if (e.target === ficha) cerrarFicha(); });
  ficha.addEventListener("cancel", (e) => { e.preventDefault(); cerrarFicha(); });
  ficha.addEventListener("close", limpiarFicha);
  window.addEventListener("popstate", () => {
    abiertaDesdeHistorial = false;
    if (ficha.open) ficha.close();
  });

  // Enlace directo a un producto (ej. compartido: ...#radio-navideno)
  const inicial = productos.find((p) => `#${p.id}` === location.hash);
  if (inicial) {
    history.replaceState(null, "", location.pathname);
    abrirFicha(inicial);
  }

  // ---------- Nieve ----------
  const lienzo = $("#nieve");
  if (!sinMovimiento && lienzo.getContext) {
    const ctx = lienzo.getContext("2d");
    let copos = [];
    let ancho = 0, alto = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ajustar = () => {
      ancho = window.innerWidth; alto = window.innerHeight;
      lienzo.width = ancho * dpr; lienzo.height = alto * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cantidad = Math.round(Math.min(70, ancho / 9));
      copos = Array.from({ length: cantidad }, () => ({
        x: Math.random() * ancho, y: Math.random() * alto,
        r: 0.8 + Math.random() * 2.2, v: 0.25 + Math.random() * 0.7,
        d: Math.random() * Math.PI * 2,
      }));
    };
    ajustar();
    window.addEventListener("resize", ajustar);
    const portada = $(".portada");
    const dibujar = () => {
      ctx.clearRect(0, 0, ancho, alto);
      // La nieve solo cae sobre la portada (fondo verde), donde se ve
      const limite = Math.max(0, portada.getBoundingClientRect().bottom);
      if (limite > 0) {
        ctx.save();
        ctx.beginPath(); ctx.rect(0, 0, ancho, limite); ctx.clip();
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        for (const c of copos) {
          c.y += c.v; c.d += 0.01; c.x += Math.sin(c.d) * 0.35;
          if (c.y > alto) { c.y = -4; c.x = Math.random() * ancho; }
          ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      requestAnimationFrame(dibujar);
    };
    requestAnimationFrame(dibujar);
  }
})();
