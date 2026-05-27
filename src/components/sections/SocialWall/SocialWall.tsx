
import Image from "next/image";

const logos = [
  {src:"/social/facebook.png", alt:"Facebook", className:"big"},
  {src:"/social/instagram.png", alt:"Instagram", className:"tall"},
  {src:"/social/whatsapp.png", alt:"WhatsApp", className:"wide"},
  {src:"/social/messenger.png", alt:"Messenger", className:"small"},
  {src:"/social/tiktok.jpg", alt:"TikTok", className:"big"},
];

export function SocialWall(){
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <div className="eyebrow">Social media i integracje</div>
          <h2>Połącz markę ze wszystkimi kanałami klientów</h2>
          <p className="lead">Nowoczesne strony firmowe muszą dobrze wyglądać również poza samą stroną WWW.</p>
        </div>

        <div className="social-wall">
          {logos.map((logo, i) => (
            <div key={i} className={`social-tile ${logo.className}`}>
              <Image src={logo.src} alt={logo.alt} fill style={{objectFit:"contain"}} />
            </div>
          ))}
          <div className="social-badge">Booksy</div>
          <div className="social-badge">YouTube</div>
          <div className="social-badge">LinkedIn</div>
          <div className="social-badge">Google Maps</div>
          <div className="social-badge">Pyszne.pl</div>
          <div className="social-badge">Uber Eats</div>
        </div>
      </div>
    </section>
  )
}
