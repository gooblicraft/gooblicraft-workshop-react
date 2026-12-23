import { FaDiscord, FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import goobliIcon from './assets/goobli_icon.png';
import './Footer.css';

// Replace each "#" with your real link.
const DISCORD_URL = '#';
const SOCIALS = [
  { name: 'YouTube', url: '#', Icon: FaYoutube },
  { name: 'Instagram', url: '#', Icon: FaInstagram },
  { name: 'X', url: '#', Icon: FaXTwitter },
  { name: 'TikTok', url: '#', Icon: FaTiktok },
];

const Footer = () => (
  <footer className="footer">
    <div className="footer_brand">
      <img src={goobliIcon} alt="" />
      <span>Goobli’s Site</span>
    </div>
    <div className="footer_text">
      <h2>Want more content from Gooblicraft?</h2>
      <p>You can follow my social accounts or join at my discord for early access, suggestions and interact with players.</p>
      <small>© 2025 Gooblicraft. All rights reserved.</small>
    </div>
    <div className="footer_links">
      <a className="discord" href={DISCORD_URL} aria-label="Discord"><FaDiscord /></a>
      <div>
        {SOCIALS.map(({ name, url, Icon }) => (
          <a key={name} href={url} aria-label={name}><Icon /></a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
