/* Accessible Form Validation & Genuine Inquiry Dispatch Helper (No Simulated Fake Metrics) */
(function () {
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
  }

  function isValidUrl(val) {
    const trimmed = val.trim();
    if (!trimmed) return false;
    try {
      const url = new URL(trimmed.startsWith("http") ? trimmed : "https://" + trimmed);
      return url.hostname.includes(".");
    } catch {
      return false;
    }
  }

  function wireForm(form) {
    const status = form.querySelector(".form-status");
    if (!status) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.classList.remove("is-visible", "form-status--success", "form-status--error");

      const data = new FormData(form);
      const name = (data.get("fname") || "").toString().trim();
      const email = (data.get("email") || "").toString().trim();
      const website = (data.get("website") || "").toString().trim();
      const phone = (data.get("phone") || "").toString().trim();
      const subject = (data.get("subject") || form.dataset.defaultSubject || "Project Inquiry").toString().trim();
      const message = (data.get("message") || "").toString().trim();
      const requiresWebsite = form.dataset.requireWebsite === "true";

      const errors = [];
      if (name.length < 2) errors.push("Please enter your full name.");
      if (!isValidEmail(email)) errors.push("Please provide a valid business email address.");
      if (requiresWebsite && !isValidUrl(website)) errors.push("Please enter a valid website URL (e.g., https://example.com).");
      if (message.length < 10) errors.push("Please include brief project details (at least 10 characters).");

      if (errors.length) {
        status.classList.add("is-visible", "form-status--error");
        status.innerHTML = `<strong>Please check the form:</strong><br>${errors.join("<br>")}`;
        status.focus?.();
        return;
      }

      const recipient = "info@nettechnocrats.com";
      const bodyLines = [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : "",
        website ? `Website: ${website}` : "",
        `Topic: ${subject}`,
        "",
        `Details:\n${message}`
      ].filter(Boolean);

      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent("[Website Inquiry] " + subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      status.classList.add("is-visible", "form-status--success");
      status.innerHTML = `
        <strong>Inquiry prepared for Nettechnocrats (${recipient}).</strong>
        <p style="margin:0.45rem 0 0.75rem;">This static preview does not auto-transmit test leads to live client servers. Use the button below to send directly from your email client, or call Sales at <a href="tel:+919711411002" style="text-decoration:underline;font-weight:700;">+91-9711411002</a>.</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
          <a href="${mailtoUrl}" class="btn btn--blue" style="padding:0.55rem 1rem;">Open in Email Client</a>
          <button type="button" class="btn" id="copy-brief-btn" style="border:1px solid rgba(20,35,48,0.2);background:#fff;padding:0.55rem 1rem;">Copy Brief</button>
        </div>
      `;

      const copyBtn = status.querySelector("#copy-brief-btn");
      if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener("click", () => {
          navigator.clipboard.writeText(bodyLines.join("\n")).then(() => {
            copyBtn.textContent = "Copied!";
          });
        });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("form[data-nettech-form]").forEach(wireForm);
  });
})();
