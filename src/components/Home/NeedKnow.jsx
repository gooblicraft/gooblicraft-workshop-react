import './needKnow.css';
import getAddon from '../../assets/getAddon.svg';
import encounterSmt from '../../assets/encounterSmt.svg';
import createAddon from '../../assets/createAddon.svg';
import suggestSmt from '../../assets/suggestSmt.svg';

const CARDS = [
  { title: 'How to get the addons?', text: 'Just simply download the pack you want and apply it into your Minecraft App.', image: getAddon },
  { title: 'I encounter something !', text: 'You can report it on my discord server and file an report.', image: encounterSmt },
  { title: 'Create or port addon?', text: 'Click the workspace if you want to create your own project.', image: createAddon },
  { title: 'I want to suggest something!', text: 'Join in my discord server by going to contact page.', image: suggestSmt },
];

const NeedKnow = () => (
  <section className="need_know">
    {CARDS.map(({ title, text, image }) => (
      <div className="know_card" key={title}>
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <img src={image} alt="" />
      </div>
    ))}
  </section>
);

export default NeedKnow;
