(function () {
  var yearEls = document.querySelectorAll("[data-year]");
  var currentYear = String(new Date().getFullYear());
  yearEls.forEach(function (el) {
    el.textContent = currentYear;
  });

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    };

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) {
        return;
      }
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 920) {
        setOpen(false);
      }
    });
  }

  var form = document.getElementById("consulta-form");
  if (form) {
    var status = document.getElementById("form-status");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.reportValidity()) {
        return;
      }

      var data = new FormData(form);
      var nombre = String(data.get("nombre") || "").trim();
      var organizacion = String(data.get("organizacion") || "").trim();
      var tipo = String(data.get("tipo") || "").trim();
      var fechaRaw = String(data.get("fecha") || "").trim();
      var mensaje = String(data.get("mensaje") || "").trim();

      var lines = ["Hola, soy " + nombre + "."];

      if (organizacion) {
        lines.push("Escribo de " + organizacion + ".");
      }

      lines.push("Consulta: " + tipo + ".");

      if (fechaRaw) {
        var partes = fechaRaw.split("-").map(Number);
        if (partes.length === 3) {
          var fecha = new Date(partes[0], partes[1] - 1, partes[2]);
          var formato = new Intl.DateTimeFormat("es-AR", { dateStyle: "long" });
          lines.push("Fecha del evento: " + formato.format(fecha) + ".");
        }
      }

      if (mensaje) {
        lines.push("Detalle: " + mensaje);
      }

      lines.push("Enviado desde la web de LAS.");

      var url = "https://wa.me/5491144180158?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");

      if (status) {
        status.textContent =
          "Se abrió WhatsApp en una pestaña nueva con tu mensaje listo para enviar.";
      }
    });
  }
})();
