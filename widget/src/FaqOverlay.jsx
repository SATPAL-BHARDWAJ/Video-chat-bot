export default function FaqPanel({ pp, onTap }) {
  return (
    <div class="rvb-faq-panel">
      <p class="rvb-faq-panel-title">Got a question?</p>
      {pp.faqs.map((faq) => (
        <button
          key={faq.id}
          class="rvb-faq-btn"
          onClick={() => onTap(faq)}
        >
          {faq.question}
        </button>
      ))}
    </div>
  );
}
