
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function HardwareCard({ title, status, children }) {
  return (
    <article className="hardware-card">
      <div className="hardware-card-heading">
        <h3>{title}</h3>
        <span className="card-status">
          {status === "success" ? "Available" : "Unavailable"}
        </span>
      </div>

      {status === "success" ? (
        <div className="hardware-card-content">{children}</div>
      ) : (
        <p className="error-message">
          Hardware information is currently unavailable.
        </p>
      )}
    </article>
  );
}

function MarkdownAnswer({ content }) {
  return (
    <div className="markdown-content">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  );
}

function App() {
  const [hardware, setHardware] = useState(null);
  const [hardwareLoading, setHardwareLoading] = useState(true);
  const [hardwareError, setHardwareError] = useState("");

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState("");

  const [recommendations, setRecommendations] = useState("");
  const [recommendationLoading, setRecommendationLoading] =
    useState(false);
  const [recommendationError, setRecommendationError] = useState("");

  async function fetchHardware() {
    try {
      setHardwareLoading(true);
      setHardwareError("");

      const response = await fetch(`${API_URL}/api/hardware`);
      const result = await response.json();

      if (!response.ok || !result.data) {
        throw new Error(
          result.message || "Unable to fetch hardware information."
        );
      }

      setHardware(result.data);
    } catch (error) {
      setHardwareError(error.message);
    } finally {
      setHardwareLoading(false);
    }
  }

  async function fetchRecommendations() {
    try {
      setRecommendationLoading(true);
      setRecommendationError("");
      setRecommendations("");

      const response = await fetch(
        `${API_URL}/api/ai/recommendations`
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to generate recommendations."
        );
      }

      setRecommendations(result.data.recommendations);
    } catch (error) {
      setRecommendationError(error.message);
    } finally {
      setRecommendationLoading(false);
    }
  }

  async function handleAskQuestion(event) {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion) return;

    try {
      setChatLoading(true);
      setChatError("");
      setAnswer("");

      const response = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: trimmedQuestion,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to get an AI response."
        );
      }

      setAnswer(result.data.answer);
    } catch (error) {
      setChatError(error.message);
    } finally {
      setChatLoading(false);
    }
  }

  useEffect(() => {
    fetchHardware();
  }, []);

  const cpu = hardware?.cpu;
  const ram = hardware?.ram;
  const gpu = hardware?.gpu;
  const storage = hardware?.storage;
  const system = hardware?.system;

  const ramData = ram?.data;

  const ramPercentage =
    ram?.status === "success" &&
    Number(ramData?.totalGB) > 0
      ? Math.min(
          100,
          Math.max(
            0,
            (Number(ramData.usedGB) / Number(ramData.totalGB)) * 100
          )
        )
      : 0;

  const ramUsageClass =
    ramPercentage >= 85
      ? "usage-high"
      : ramPercentage >= 70
        ? "usage-medium"
        : "usage-low";

  function getHealthClass(health) {
    const value = String(health || "").toLowerCase();

    if (value === "healthy" || value === "ok") {
      return "health-healthy";
    }

    if (
      value.includes("warning") ||
      value.includes("degraded") ||
      value.includes("unhealthy")
    ) {
      return "health-warning";
    }

    return "health-unknown";
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <p className="brand-label">WINDOWS EDITION</p>
            <h1>AI Hardware Assistant</h1>
            <p className="header-description">
              Your personal AI-powered laptop hardware monitor
            </p>
          </div>

          <div className="header-developer">
            <span className="status-dot"></span>
            <span>
              Developed by <strong>Prakash</strong>
            </span>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="welcome">
          <p className="eyebrow">SYSTEM OVERVIEW</p>
          <h2>Understand Your Laptop Better</h2>
          <p>
            Monitor your hardware, check system health and get
            intelligent AI recommendations.
          </p>
        </section>

        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Hardware Overview</h2>
              <p>Live information from your Windows laptop</p>
            </div>

            <button
              className="secondary-button"
              onClick={fetchHardware}
              disabled={hardwareLoading}
            >
              {hardwareLoading ? "Refreshing..." : "Refresh Hardware"}
            </button>
          </div>

          {hardwareLoading && (
            <div className="message-panel">
              Detecting your laptop hardware...
            </div>
          )}

          {hardwareError && (
            <div className="error-panel">
              <p>{hardwareError}</p>
              <button
                className="secondary-button"
                onClick={fetchHardware}
              >
                Try Again
              </button>
            </div>
          )}

          {hardware && !hardwareLoading && (
            <div className="hardware-grid">
              <HardwareCard title="Processor" status={cpu?.status}>
                {cpu?.data && (
                  <>
                    <p className="hardware-primary">
                      {cpu.data.name}
                    </p>

                    <div className="data-row">
                      <span>Physical cores</span>
                      <strong>{cpu.data.cores}</strong>
                    </div>

                    <div className="data-row">
                      <span>Logical processors</span>
                      <strong>{cpu.data.logicalProcessors}</strong>
                    </div>

                    <div className="data-row">
                      <span>Maximum clock speed</span>
                      <strong>{cpu.data.maxClockSpeedMHz} MHz</strong>
                    </div>
                  </>
                )}
              </HardwareCard>

              <HardwareCard title="Memory" status={ram?.status}>
                {ramData && (
                  <>
                    <div className="memory-summary">
                      <div>
                        <span className="metric-label">
                          Total memory
                        </span>
                        <strong className="metric-value">
                          {ramData.totalGB} GB
                        </strong>
                      </div>

                      <div className="memory-percentage">
                        {ramPercentage.toFixed(1)}%
                      </div>
                    </div>

                    <div
                      className="progress-track"
                      role="progressbar"
                      aria-label="Memory usage"
                      aria-valuenow={Math.round(ramPercentage)}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    >
                      <div
                        className={`progress-fill ${ramUsageClass}`}
                        style={{ width: `${ramPercentage}%` }}
                      />
                    </div>

                    <div className="data-row">
                      <span>Used memory</span>
                      <strong>{ramData.usedGB} GB</strong>
                    </div>

                    <div className="data-row">
                      <span>Available memory</span>
                      <strong>{ramData.availableGB} GB</strong>
                    </div>

                    <p className="helper-text">
                      Usage is based on the latest Windows memory reading.
                    </p>
                  </>
                )}
              </HardwareCard>

              <HardwareCard title="Graphics" status={gpu?.status}>
                {Array.isArray(gpu?.data) && gpu.data.length > 0 ? (
                  gpu.data.map((item, index) => (
                    <div key={`${item.name}-${index}`}>
                      <p className="hardware-primary">{item.name}</p>

                      <div className="data-row">
                        <span>Driver version</span>
                        <strong>{item.driverVersion}</strong>
                      </div>

                      <div className="data-row">
                        <span>Video processor</span>
                        <strong>{item.videoProcessor}</strong>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="helper-text">
                    No graphics details available.
                  </p>
                )}
              </HardwareCard>

              <HardwareCard title="Storage" status={storage?.status}>
                {Array.isArray(storage?.data) &&
                storage.data.length > 0 ? (
                  storage.data.map((item, index) => (
                    <div key={`${item.name}-${index}`}>
                      <p className="hardware-primary">{item.name}</p>

                      <div className="data-row">
                        <span>Drive type</span>
                        <strong>{item.mediaType}</strong>
                      </div>

                      <div className="data-row">
                        <span>Connection</span>
                        <strong>{item.busType}</strong>
                      </div>

                      <div className="data-row">
                        <span>Capacity</span>
                        <strong>{item.sizeGB} GB</strong>
                      </div>

                      <div className="storage-health">
                        <span>Drive health</span>
                        <span
                          className={`health-badge ${getHealthClass(
                            item.healthStatus
                          )}`}
                        >
                          {item.healthStatus || "Unknown"}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="helper-text">
                    No storage details available.
                  </p>
                )}
              </HardwareCard>

              <HardwareCard
                title="System Information"
                status={system?.status}
              >
                {system?.data && (
                  <>
                    <p className="hardware-primary">
                      {system.data.operatingSystem}
                    </p>

                    <div className="data-row">
                      <span>Windows version</span>
                      <strong>{system.data.version}</strong>
                    </div>

                    <div className="data-row">
                      <span>Architecture</span>
                      <strong>{system.data.osArchitecture}</strong>
                    </div>

                    <div className="data-row">
                      <span>Device name</span>
                      <strong>{system.data.hostname}</strong>
                    </div>
                  </>
                )}
              </HardwareCard>
            </div>
          )}
        </section>

        <section className="feature-section">
          <div className="feature-heading">
            <p className="eyebrow">AI ANALYSIS</p>
            <h2>AI Hardware Recommendations</h2>
            <p>
              Get practical suggestions based on your actual laptop
              specifications.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={fetchRecommendations}
            disabled={recommendationLoading}
          >
            {recommendationLoading
              ? "Analyzing Your Hardware..."
              : "Generate AI Recommendations"}
          </button>

          {recommendationError && (
            <div className="error-panel">
            <h3>AI Analysis Temporarily Unavailable</h3>
            <p>
              We're experiencing a temporary issue.
              Please try again in a few moments.
            </p>
           </div>
          )}

          {recommendations && (
            <div className="answer-panel">
              <h3>Recommendation Report</h3>
              <MarkdownAnswer content={recommendations} />
            </div>
          )}
        </section>

        <section className="feature-section chat-section">
          <div className="feature-heading">
            <p className="eyebrow">AI ASSISTANT</p>
            <h2>Ask AI Hardware Assistant</h2>
            <p>
              Ask questions about your laptop, software development
              and AI capabilities.
            </p>
          </div>

          <form onSubmit={handleAskQuestion} className="chat-form">
            <label htmlFor="hardware-question">
              Your question
            </label>

            <textarea
              id="hardware-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Example: Can my laptop handle MERN stack development?"
              rows={4}
              maxLength={1000}
            />

            <div className="chat-form-footer">
              <span>{question.length}/1000 characters</span>

              <button
                className="primary-button"
                type="submit"
                disabled={chatLoading || !question.trim()}
              >
                {chatLoading ? "Getting Answer..." : "Ask AI"}
              </button>
            </div>
          </form>

          
    {chatError && (
      <div className="error-message">
        <h3>AI Service Temporarily Unavailable</h3>
        <p>
          Our AI assistant is currently busy. Please try again shortly.
            Thank you for your patience.
         </p>
      </div>
    )}


          {answer && (
            <div className="answer-panel">
              <h3>AI Answer</h3>
              <MarkdownAnswer content={answer} />
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <h3>Developed by Prakash</h3>
        <p>AI Hardware Assistant - Windows Edition</p>

        <div className="footer-links">
          <a
            href="https://github.com/prakash-v181"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://prakash-v181.github.io/resume-prakash/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Portfolio
          </a>
        </div>

        <p className="copyright">
          Copyright {new Date().getFullYear()} Prakash. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
