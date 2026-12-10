import { MessageCircle } from 'lucide-react'
import { SITE_META } from '../data/portfolioData'
import './WhatsAppButton.css'

export default function WhatsAppButton() {
  const handleClick = () => {
    const text = encodeURIComponent(
      "Hi Shivansh! I saw your portfolio and I'd love to discuss a project."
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
      className="studio-whatsapp-btn"
      onClick={handleClick}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={20} strokeWidth={2.2} />
      <span className="studio-whatsapp-btn__label">WhatsApp</span>
    </button>
  )
}
