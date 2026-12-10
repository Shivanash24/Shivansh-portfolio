import { MessageCircle } from 'lucide-react'
import { SITE_META } from '../data/portfolioData'
import './WhatsAppButton.css'

export default function WhatsAppButton() {
  const handleClick = () => {
    const text = encodeURIComponent(
      "Hi Shivansh! I visited your portfolio and I'd love to discuss a project."
    )
    window.open(
      `https://wa.me/${SITE_META.whatsappNumber}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <button
      type="button"
      className="lux-whatsapp-btn"
      onClick={handleClick}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={17} strokeWidth={2} />
      <span className="lux-whatsapp-btn__label">WhatsApp</span>
    </button>
  )
}
