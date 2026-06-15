import { useState } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import FAQList from "../components/FAQList";
import ServiceCards from "../components/ServiceCards";
import faqData from "../data/faqData";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFaqs = faqData.filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Navbar />

      <div
        style={{
          textAlign: "center",
          padding: "60px",
          backgroundColor: "#e8f0fe"
        }}
      >
        <h1>College Helpdesk Portal</h1>

        <p>
          A smart platform to assist students with academic,
          attendance, fee, placement and examination related queries.
        </p>

        <button
          style={{
            padding: "12px 20px",
            border: "none",
            cursor: "pointer"
          }}
        >
          Get Started
        </button>
      </div>

      <div style={{ padding: "30px" }}>
        <h2 style={{ textAlign: "center" }}>
          Available Services
        </h2>

        <ServiceCards />

        <h2 style={{ marginTop: "40px" }}>
          Search Frequently Asked Questions
        </h2>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <FAQList faqs={filteredFaqs} />
      </div>
    </div>
  );
}

export default Home;