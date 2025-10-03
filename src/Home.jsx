import React, { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const getQuote = async () => {
      setLoading(true);
      try {
        const res = await axios.get("https://api.chucknorris.io/jokes/random", {
          signal: controller.signal,
        });
        setQuote(res.data.value);
      } catch (err) {
        console.error("Error fetching joke:", err);
      } finally {
        setLoading(false);
      }
    };

    getQuote();

    return () => controller.abort();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1 style={{ fontSize: "2.5rem" }}>👋 Welcome, Ullas</h1>
      <p style={{ marginTop: "10px", fontSize: "1.2rem" }}>
        Manage your incidents easily with <strong>Add</strong>, <strong>View</strong>, <strong>Update</strong>, and <strong>Delete</strong>.
      </p>

      <h2 style={{ marginTop: "40px" }}>😂 Today’s Random Joke</h2>
      {loading ? (
        <p style={{ fontStyle: "italic" }}>Loading...</p>
      ) : (
        <blockquote
          style={{
            fontStyle: "italic",
            color: "#14b8a6",
            fontSize: "1.5rem",
            marginTop: "20px",
            padding: "15px",
            borderRadius: "8px",
            background: "#ecfeff",
            display: "inline-block",
          }}
        >
          {quote}
        </blockquote>
      )}
    </div>
  );
};

export default Home;
