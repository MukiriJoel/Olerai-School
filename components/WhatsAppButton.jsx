import { WHATSAPP_URL } from "@/lib/site";

export default function WhatsAppButton() {
  return (
    <section id="floating-buttons">
      <a id="whatsapp-link" className="floatlink" href={WHATSAPP_URL} title="Chat with us on Whatsapp" target="_blank" rel="noreferrer">
        <i className="fab fa-whatsapp fa-2x"></i>
      </a>
    </section>
  );
}
