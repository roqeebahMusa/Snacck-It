
import { useState } from "react";
import Navbar from "./Navbar";
import "./FAQ.css";

const faqItems = [
  {
    question: "How do I place an order?",
    answer:
      "Browse our shop, choose your favourite snacks, select your quantities, add them to your cart and proceed to checkout. Complete your delivery details to place your order.",
  },
  {
    question: "Do I need an account to order?",
    answer:
      "You can browse our snacks without an account. We'll provide account options as part of the ordering experience.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "Payment arrangements will be communicated during the order process. Available payment methods will be confirmed before your order is completed.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Delivery time depends on your location and order arrangements. We'll communicate the expected delivery time when your order is reviewed.",
  },
  {
    question: "Can I change or cancel my order?",
    answer:
      "Please contact us as soon as possible if you need to change or cancel an order. Changes may depend on whether your order has already been prepared.",
  },
  {
    question: "Can I order more than one snack?",
    answer:
      "Absolutely! You can add different snacks and adjust their quantities in your shopping cart before checkout.",
  },
  {
    question: "How can I contact Snackk It?",
    answer:
      "You can reach us through the Contact page on our website. Send us a message and we'll be happy to assist you.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <Navbar />

      <main className="faq-page">
        <section className="faq-hero">
          <p className="faq-label">WE'RE HERE TO HELP</p>
          <h1>Frequently Asked <span>Questions</span></h1>
          <p>
            Got questions? We've got answers. Find helpful information
            about shopping and ordering with Snackk It.
          </p>
        </section>

        <section className="faq-content">
          <div className="faq-heading">
            <p className="faq-label">NEED SOME HELP?</p>
            <h2>How Can We Help You?</h2>
          </div>

          <div className="faq-list">
            {faqItems.map((item, index) => (
              <div className="faq-item" key={index}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openIndex === index}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>

                {openIndex === index && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="faq-contact">
            <h2>Still Have Questions?</h2>
            <p>
              Can't find the answer you're looking for?
              We'd love to help.
            </p>
            <a href="/contact">Contact Us</a>
          </div>
        </section>
      </main>
    </>
  );
}

export default FAQ;