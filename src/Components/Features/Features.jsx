import React, { useState } from "react";
import { useAuth } from "../../AuthContext";
import Premiumpage from "../Premium Page/Premiumpage";
import "./Features.css";

const Features = () => {

  const { isPremium, upgradePremium } = useAuth();

  const [showPremium, setShowPremium] = useState(false);
  const [activeFeature, setActiveFeature] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // FEATURE DETAILS
  const features = [
    {
      id: "design",
      title: "AI Design Assistant",
      icon: "✨",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
      description: "Get personalized interior design ideas and recommendations.",
      placeholder: "Describe your dream interior..."
    },
    {
      id: "budget",
      title: "Smart Budget Planner",
      icon: "💰",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
      description: "Plan expenses and get affordable furniture recommendations.",
      placeholder: "Describe your budget and requirements..."
    },
    {
      id: "colour",
      title: "AI Colour Suggestions",
      icon: "🎨",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
      description: "Discover beautiful personalized colour combinations.",
      placeholder: "Describe your room and colour preferences..."
    }
  ];

  // OPEN FEATURE
  const openFeature = (id) => {

    if (!isPremium) {
      setShowPremium(true);
      return;
    }

    setActiveFeature(id);
    setPrompt("");
    setReply("");
    setError("");
  };

  // CLOSE AI
  const closeAI = () => {
    setActiveFeature(null);
    setPrompt("");
    setReply("");
    setError("");
  };

  // GENERATE AI RESPONSE
  const generateAIResponse = async () => {

    if (!prompt.trim()) {
      setError("Please enter your requirements.");
      return;
    }

    setLoading(true);
    setReply("");
    setError("");

    try {

      const instructions = {
        design: "Act as an interior designer. Suggest designs, furniture, layouts, lighting and decorations.",
        budget: "Act as a budget planner. Provide estimated expenses, cost breakdown and money-saving tips.",
        colour: "Act as a colour expert. Suggest colour combinations for walls, furniture and decorations."
      };

      const response = await fetch(
        "http://localhost:5000/api/ai/assistant",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            prompt: `${instructions[activeFeature]}

            Follow the user's preferences without restricting
            room types, styles or budgets.

            User requirements: ${prompt}`,
            feature: activeFeature
          })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "AI service failed.");
      }

      setReply(data.reply);

    } catch (err) {

      console.error(err);
      setError(err.message || "Something went wrong.");

    } finally {
      setLoading(false);
    }
  };

  const selectedFeature = features.find(
    (feature) => feature.id === activeFeature
  );

  return (
    <>
      <section className="features-page">

        {/* HEADER */}
        <div className="features-header">
          <span className="features-tag">✦ NESTORA PREMIUM</span>
          <h1>Design Smarter with AI</h1>
          <p>
            Powerful AI tools to help you create your perfect space.
          </p>
        </div>

        {/* FEATURE CARDS */}
        <div className="features-container">

          {features.map((feature) => (
            <div
              className="feature-card"
              key={feature.id}
              style={{ backgroundImage: `url('${feature.image}')` }}
            >

              <div className="feature-overlay"></div>

              <div className="feature-content">

                <div className="feature-icon">{feature.icon}</div>

                <h2>{feature.title}</h2>
                <p>{feature.description}</p>

                <span className="premium-label">✦ PREMIUM</span>

                <button
                  className="feature-open-btn"
                  onClick={() => openFeature(feature.id)}
                >
                  {isPremium ? "Open Feature" : "🔒 Unlock Feature"}
                </button>

              </div>
            </div>
          ))}

        </div>

        {/* PREMIUM SECTION */}
        <div className="premium-action">

          {!isPremium ? (
            <>
              <p>Unlock all three AI-powered design tools.</p>

              <button
                className="main-premium-btn"
                onClick={() => setShowPremium(true)}
              >
                ✦ Unlock Nestora Premium
              </button>
            </>
          ) : (
            <>
              <div className="premium-active">
                ✓ Nestora Premium Active
              </div>

              <p>All AI tools are unlocked!</p>
            </>
          )}

        </div>

        {/* FLOATING AI BUTTON */}
        <button
          className="floating-ai-btn"
          onClick={() =>
            activeFeature ? closeAI() : openFeature("design")
          }
        >
          ✨ {activeFeature ? "Close Assistant" : "Ask Nestora AI"}
        </button>

        {/* AI PANEL */}
        {activeFeature && selectedFeature && (

          <div className="ai-assistant-container">

            <button className="ai-close-btn" onClick={closeAI}>
              ✕
            </button>

            <div className="ai-assistant-header">

              <span className="ai-main-icon">
                {selectedFeature.icon}
              </span>

              <h2>{selectedFeature.title}</h2>
              <p>{selectedFeature.description}</p>

            </div>

            {/* USER INPUT */}
            <div className="ai-input-area">

              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={selectedFeature.placeholder}
                rows="5"
              />

              <button
                className="ai-generate-btn"
                onClick={generateAIResponse}
                disabled={loading}
              >
                {loading
                  ? "Generating..."
                  : "✨ Generate with Nestora AI"}
              </button>

            </div>

            {/* ERROR */}
            {error && (
              <div className="ai-error">{error}</div>
            )}

            {/* RESPONSE */}
            {reply && (
              <div className="ai-response">

                <h3>✨ Nestora AI Recommendations</h3>

                <div className="ai-response-text">
                  {reply}
                </div>

              </div>
            )}

          </div>
        )}

      </section>

      {/* PREMIUM POPUP */}
      <Premiumpage
        isVisible={showPremium}
        onClose={() => setShowPremium(false)}
        onUpgrade={() => {

          upgradePremium();

          setShowPremium(false);

          alert("🎉 Welcome to Nestora Premium!");

        }}
      />

    </>
  );
};

export default Features;