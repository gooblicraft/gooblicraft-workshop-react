import { Link } from 'react-router-dom';
import title from '../../assets/start/title.png';
import download from '../../assets/start/download.png';
import workspace from '../../assets/start/workspace.png';
import commissioning from '../../assets/start/commissioning.png';
import store from '../../assets/start/store.png';
import './GetStarted.css';

const ACTIONS = [
  { to: '/downloadpacks', image: download, label: 'Download Addons' },
  { to: '/workspace', image: workspace, label: 'Workspace Tool' },
  { to: '/contact', image: commissioning, label: 'Commissioning' },
];

const GetStarted = () => (
  <section className="start" id="get-started">
    <h2><img src={title} alt="Lets get started!" /></h2>
    <div className="start_grid">
      <nav className="start_actions">
        {ACTIONS.map(({ to, image, label }) => (
          <Link key={to} to={to}>
            <img src={image} alt={label} />
          </Link>
        ))}
      </nav>
      <img className="start_image" src={store} alt="Goobli Store built in Minecraft" />
    </div>
  </section>
);

export default GetStarted;
