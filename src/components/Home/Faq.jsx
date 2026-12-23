import './Sections.css';

// Add a question by adding a line here.
const FAQS = [
  ['Does it support survival mode?', 'The community wants more items rather than survival support. But maybe in the future.'],
  ['Is it available for Java?', 'No, I made it for Bedrock Edition.'],
  ['Why is nothing showing up?', 'You must use the required version for it to work, and activate “GoobliTool” on top of the addon.'],
];

const Faq = () => (
  <section className="home_section faq">
    <h2 className="faq_title">Frequently Asked Questions :</h2>
    {FAQS.map(([question, answer]) => (
      <article className="faq_item" key={question}>
        <h3>{question}</h3>
        <p>{answer}</p>
      </article>
    ))}
  </section>
);

export default Faq;
