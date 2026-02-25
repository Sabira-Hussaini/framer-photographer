import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What equipment do you use for your photoshoots?",
      answer:
        "I use professional full-frame cameras and high-quality prime lenses to ensure sharp, detailed images."
    },
    {
      question: "How long will it take to receive my photos?",
      answer:
        "Delivery time is usually 7–14 days depending on the project scope."
    },
    {
      question: "Do you travel for photoshoots?",
      answer:
        "Yes! I am available for travel worldwide."
    },
    {
      question: "How much does it cost?",
      answer:
        "Pricing depends on the type and duration of the shoot. Contact me for a custom quote."
    },
    {
      question: "Do I need hair and makeup services for my shoot?",
      answer:
        "It’s optional, but I can recommend trusted professionals if needed."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-section">
      {/* LEFT SIDE */}
      <div className="faq-left">
        <span className="faq-badge">FAQ</span>
        <h1>Got questions?</h1>
        <p>
          Here are the most common things clients ask before booking.
          If you need to know anything else, just reach out directly.
        </p>

        <div className="faq-video">
  <video
    src="/videos/faq-video.mp4"
    autoPlay
    muted
    loop
    playsInline
  />
</div>
      </div>

      {/* RIGHT SIDE */}
      <div className="faq-right">
        {faqs.map((item, index) => (
          <div
            key={index}
            className={`faq-item ${openIndex === index ? "active" : ""}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">
              <span>{item.question}</span>
              {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
            </div>

            {openIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}