/* ==========================================================================
   Portfolio behavior
   1. Mobile menu closes after a link is chosen
   2. Contact form (validation + sending through FormSubmit)
   ========================================================================== */
(function () {
  "use strict";

  /* 1. Mobile menu ----------------------------------------------------------- */
  function initNav() {
    var menu = document.getElementById("siteNav");
    if (!menu || !window.bootstrap) return;
    var collapse = window.bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
    menu.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-link")) return;
      if (menu.classList.contains("collapsing")) {
        // Tapped while the menu was still opening: close it once it finishes.
        menu.addEventListener("shown.bs.collapse", function () { collapse.hide(); }, { once: true });
      } else if (menu.classList.contains("show")) {
        collapse.hide();
      }
    });
  }

  /* 2. Contact form -----------------------------------------------------------
     GitHub Pages can't run server code, so the form posts to FormSubmit
     (formsubmit.co), which forwards each message to the address in the form's
     data-email attribute. The first message triggers a one-time activation
     email from FormSubmit; click the link in it and the form is live.      */
  var SENT = "Message sent. Thanks for reaching out.";

  function initForm() {
    var form = document.getElementById("contactForm");
    if (!form) return;
    var status = form.querySelector("[data-status]");
    var button = form.querySelector("[data-submit]");
    var toEmail = (form.dataset.email || "").trim();

    function setStatus(state, html) {
      status.dataset.state = state;
      status.innerHTML = html;
    }

    function escapeHtml(s) {
      return s.replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }

    function mailtoFallback(data) {
      var subject = encodeURIComponent("Portfolio message from " + data.name);
      var body = encodeURIComponent(data.message + "\n\n" + data.name + "\n" + data.email);
      return "mailto:" + toEmail + "?subject=" + subject + "&body=" + body;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      form.classList.add("was-validated");

      if (!form.checkValidity()) {
        setStatus("error", "Fix the highlighted fields, then send again.");
        var firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var data = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        message: form.message.value.trim()
      };

      // Bots fill the hidden field; quietly pretend success.
      if (form._honey.value) {
        form.reset();
        form.classList.remove("was-validated");
        setStatus("success", SENT);
        return;
      }

      if (!toEmail) {
        setStatus("error", "This form isn't connected to an inbox yet, so your message wasn't sent.");
        return;
      }

      button.disabled = true;
      button.textContent = "Sending…";
      setStatus("pending", "");

      fetch("https://formsubmit.co/ajax/" + encodeURIComponent(toEmail), {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          _subject: "Portfolio message from " + data.name,
          _replyto: data.email,
          _template: "table"
        })
      })
        .then(function (res) {
          return res.json().then(function (json) {
            if (!res.ok || String(json.success) !== "true") throw new Error(json.message || "Send failed");
            return json;
          });
        })
        .then(function () {
          form.reset();
          form.classList.remove("was-validated");
          setStatus("success", SENT);
        })
        .catch(function () {
          setStatus("error", 'Your message didn\'t send. <a href="' + escapeHtml(mailtoFallback(data)) +
            '">Send it by email</a> instead; your text is already filled in.');
        })
        .then(function () {
          button.disabled = false;
          button.textContent = "Send message";
        });
    });
  }

  initNav();
  initForm();
})();
