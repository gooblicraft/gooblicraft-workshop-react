import { Link } from 'react-router-dom';
import './Featured.css';

const Featured = () => (
  <section className="hero">
    <div className="hero_content">
      <h1>Gooblicraft</h1>
      <p>Explore my collection of Minecraft Bedrock addons, resource packs and projects. All for free !</p>
      <Link className="hero_btn" to="/downloadpacks">Get Started</Link>
    </div>
  </section>
);

export default Featured;
