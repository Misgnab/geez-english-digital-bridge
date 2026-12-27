import { Facebook, Instagram, Linkedin, MapPin, Music2, Send } from "lucide-react";

const channels = [
  { name: "Telegram", icon: Send },
  { name: "Facebook", icon: Facebook },
  { name: "TikTok", icon: Music2 },
  { name: "Instagram", icon: Instagram },
  { name: "LinkedIn", icon: Linkedin },
];

export function VisitSection() {
  return (
    <section className="visit-section container" id="visit" aria-labelledby="visit-title">
      <div className="section-heading">
        <div><span className="eyebrow">LET’S STAY CONNECTED</span><h2 id="visit-title">Find us. Follow your curiosity.</h2></div>
        <p>Our location and official social channels,<br className="desktop-break" /> all in one easy-to-find place.</p>
      </div>
      <div className="visit-grid">
        <div className="location-card">
          <span className="location-icon"><MapPin size={30} strokeWidth={1.5} /></span>
          <div><h3>Visit our learning space</h3><p>Our exact address and GPS location will appear here once confirmed.</p></div>
          <div className="location-status"><MapPin size={17} /><span>Directions not available yet</span></div>
          <p className="location-footnote">Please wait for the confirmed location before planning a visit.</p>
        </div>
        <div className="social-card">
          <h3>Follow Selam Learning</h3>
          <p>Official profiles will be linked as soon as they’re confirmed. We won’t send you to unverified accounts.</p>
          <ul className="social-list" aria-label="Social channel availability">
            {channels.map(channel => <li key={channel.name}><span className="social-name"><channel.icon size={19} /><span>{channel.name}</span></span><span className="channel-status">Link coming soon</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}