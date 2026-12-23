import scrollToSection from '../../scrollToSection';
import './Featured.css';

const Featured = () => (
  <section className="hero">
    <div className="hero_content">
      <h1>Gooblicraft</h1>
      <p>Explore my collection of Minecraft Bedrock addons, resource packs and projects. All for free !</p>
      <button type="button" className="hero_btn" onClick={() => scrollToSection('get-started')}>Get Started</button>
    </div>
  </section>
);

export default Featured;
