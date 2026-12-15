(() => {
  const form = document.getElementById("reservation-message-form");
  if (!form) return;

  const messageBox = document.getElementById("reservation-message");
  const preview = document.getElementById("reservation-message-preview");
  const smsLink = document.getElementById("reservation-sms-link");
  const whatsappLink = document.getElementById("reservation-whatsapp-link");
  const recipient = "33786108335";

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const details = String(values.get("details") || "").trim();
    const lines = [
      "Bonjour Stéphanie, je souhaite prendre rendez-vous.",
      "",
      `Nom : ${String(values.get("lastName") || "").trim()}`,
      `Prénom : ${String(values.get("firstName") || "").trim()}`,
      `Adresse : ${String(values.get("address") || "").trim()}, ${String(values.get("city") || "").trim()}`,
      `Téléphone : ${String(values.get("phone") || "").trim()}`,
      `Prestation souhaitée : ${String(values.get("service") || "").trim()}`,
      `Disponibilités : ${String(values.get("availability") || "").trim()}`
    ];
    if (details) lines.push(`Détail : ${details}`);
    lines.push("", "Merci, à bientôt !");

    const message = lines.join("\n");
    const encodedMessage = encodeURIComponent(message);
    preview.textContent = message;
    smsLink.href = `sms:+${recipient}?&body=${encodedMessage}`;
    whatsappLink.href = `https://wa.me/${recipient}?text=${encodedMessage}`;
    messageBox.hidden = false;
    smsLink.hidden = false;
    whatsappLink.hidden = false;
    messageBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
})();
