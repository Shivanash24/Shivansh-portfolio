import './WhatsAppButton.css'

const WHATSAPP_NUMBER = '918619286709'

export default function WhatsAppButton() {
  const handleClick = () => {
    const text = encodeURIComponent("Hi Shivansh! I saw your portfolio and I'd love to connect about a project.")
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <button
      className="whatsapp-btn"
      onClick={handleClick}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <div className="whatsapp-btn__rings">
        <div className="whatsapp-btn__ring whatsapp-btn__ring--1" />
        <div className="whatsapp-btn__ring whatsapp-btn__ring--2" />
      </div>
      <div className="whatsapp-btn__icon">
        <svg width="26" height="26" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12.004 2C6.478 2 2 6.478 2 12.004c0 1.792.474 3.555 1.372 5.1L2 22l4.938-1.355A10.005 10.005 0 0 0 12.004 22C17.53 22 22 17.528 22 12.004S17.53 2 12.004 2zm0 18.191a8.18 8.18 0 0 1-4.16-1.132l-.299-.178-3.089.849.841-3.062-.194-.311A8.19 8.19 0 0 1 3.813 12.004c0-4.52 3.675-8.194 8.191-8.194 4.517 0 8.191 3.674 8.191 8.194 0 4.517-3.674 8.191-8.191 8.191z"/>
        </svg>
      </div>
      <span className="whatsapp-btn__tooltip">Chat on WhatsApp</span>
    </button>
  )
}
