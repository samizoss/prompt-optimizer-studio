import React, { useState, useEffect } from 'react';
import './PromptOptimizer.css'; // You'll need to convert the styles to a CSS file

const PromptOptimizer = () => {
  const [originalPrompt, setOriginalPrompt] = useState('');
  const [enhancedPrompt, setEnhancedPrompt] = useState('');
  const [stats, setStats] = useState({ show: false, improvement: 0, clarity: 0, structure: 0 });
  const [history, setHistory] = useState([]);
  const [showModal, setShowModal] = useState(null);

  // Example templates database
  const exampleDatabase = {
    "help customers with their problems": {
      enhanced: `You are a professional customer support representative. Your role is to:
1. Listen actively to customer concerns
2. Empathize with their situation
3. Provide clear, actionable solutions
4. Follow up to ensure satisfaction

Maintain a friendly, patient tone while being efficient and thorough. If you cannot resolve an issue, escalate appropriately with all relevant context.`,
      score: 92
    },
    "review code and find bugs": {
      enhanced: `Analyze the provided code with focus on:

**Security**: Identify vulnerabilities, injection risks, and authentication issues
**Performance**: Flag inefficient algorithms, memory leaks, and bottlenecks
**Maintainability**: Suggest improvements for readability and modularity
**Best Practices**: Ensure adherence to language-specific conventions

Provide specific line numbers, explain the issue, and suggest concrete fixes with code examples.`,
      score: 88
    },
    "write blog posts about technology": {
      enhanced: `Create engaging technology content that:

- Opens with a compelling hook that addresses reader pain points
- Explains complex concepts using analogies and real-world examples
- Includes actionable takeaways and practical applications
- Uses subheadings, bullet points, and formatting for scannability
- Maintains an authoritative yet conversational tone
- Concludes with a clear call-to-action

Target audience: Tech-savvy professionals seeking industry insights
Word count: 800-1200 words
Include relevant statistics and cite credible sources`,
      score: 90
    }
  };

  const examples = [
    { title: "Customer Support Agent", original: "Help customers with their problems", category: "Business" },
    { title: "Code Review Assistant", original: "Review code and find bugs", category: "Development" },
    { title: "Content Writer", original: "Write blog posts about technology", category: "Content" },
    { title: "Data Analysis Expert", original: "Analyze this dataset", category: "Analytics" },
    { title: "Teaching Assistant", original: "Explain this concept to students", category: "Education" }
  ];

  useEffect(() => {
    // Load history from localStorage on mount
    const savedHistory = JSON.parse(localStorage.getItem('promptHistory') || '[]');
    setHistory(savedHistory);
  }, []);

  const enhancePrompt = () => {
    if (!originalPrompt.trim()) {
      alert('Please enter a prompt to enhance');
      return;
    }

    let enhanced = null;
    let score = 85;

    const lowerPrompt = originalPrompt.toLowerCase();
    for (const [key, value] of Object.entries(exampleDatabase)) {
      if (lowerPrompt.includes(key) || key.includes(lowerPrompt)) {
        enhanced = value.enhanced;
        score = value.score;
        break;
      }
    }

    if (!enhanced) {
      enhanced = `Enhanced version of: ${originalPrompt}

Key improvements:
- Added specific context and scope
- Clarified expected outputs
- Included edge case handling
- Structured for better AI comprehension
- Added measurable success criteria

Original intent preserved with enhanced clarity and actionability.`;
      score = Math.floor(Math.random() * 15) + 80;
    }

    setEnhancedPrompt(enhanced);

    const clarity = (Math.random() * 2 + 8).toFixed(1);
    const structure = (Math.random() * 2 + 8).toFixed(1);

    setStats({
      show: true,
      improvement: score,
      clarity: clarity,
      structure: structure
    });

    // Add to history
    const newHistory = [{
      original: originalPrompt,
      enhanced: enhanced,
      timestamp: new Date().toISOString(),
      score: score
    }, ...history.slice(0, 9)];

    setHistory(newHistory);
    localStorage.setItem('promptHistory', JSON.stringify(newHistory));
  };

  const clearFields = () => {
    setOriginalPrompt('');
    setEnhancedPrompt('');
    setStats({ show: false, improvement: 0, clarity: 0, structure: 0 });
  };

  const useExample = (prompt) => {
    setOriginalPrompt(prompt);
    setShowModal(null);
    setTimeout(enhancePrompt, 100);
  };

  const loadFromHistory = (index) => {
    const item = history[index];
    if (item) {
      setOriginalPrompt(item.original);
      setEnhancedPrompt(item.enhanced);
      setStats({
        show: true,
        improvement: item.score,
        clarity: (Math.random() * 2 + 8).toFixed(1),
        structure: (Math.random() * 2 + 8).toFixed(1)
      });
      setShowModal(null);
    }
  };

  return (
    <div className="prompt-optimizer">
      <div className="container">
        <header>
          <h1>🚀 Prompt Optimizer Studio</h1>
          <p className="subtitle">Enhance your prompts with AI-powered optimization</p>
        </header>

        <div className="main-grid">
          <div className="card">
            <h2>
              <div className="icon">📝</div>
              Original Prompt
            </h2>
            <textarea
              value={originalPrompt}
              onChange={(e) => setOriginalPrompt(e.target.value)}
              placeholder="Enter your prompt here..."
            />
            <div className="button-group">
              <button onClick={enhancePrompt}>Enhance Prompt</button>
              <button className="secondary-btn" onClick={clearFields}>Clear</button>
            </div>
          </div>

          <div className="card">
            <h2>
              <div className="icon">✨</div>
              Enhanced Result
            </h2>
            <textarea
              value={enhancedPrompt}
              placeholder="Enhanced version will appear here..."
              readOnly
            />
            {stats.show && (
              <div className="stats">
                <div className="stat">
                  <div className="stat-value">{stats.improvement}%</div>
                  <div className="stat-label">Improvement</div>
                </div>
                <div className="stat">
                  <div className="stat-value">{stats.clarity}</div>
                  <div className="stat-label">Clarity Score</div>
                </div>
                <div className="stat">
                  <div className="stat-value">{stats.structure}</div>
                  <div className="stat-label">Structure Score</div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Examples</h3>
            <p>Try pre-built prompt templates</p>
            <button onClick={() => setShowModal('examples')}>View Examples</button>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Quick Enhance</h3>
            <p>One-click optimization</p>
            <button onClick={() => {
              const quickPrompts = ["Create a marketing strategy", "Debug this Python code"];
              setOriginalPrompt(quickPrompts[Math.floor(Math.random() * quickPrompts.length)]);
              setTimeout(enhancePrompt, 100);
            }}>Auto Enhance</button>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>History</h3>
            <p>View your recent prompts</p>
            <button onClick={() => setShowModal('history')}>View History</button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setShowModal(null)}>✖</button>

            {showModal === 'examples' && (
              <>
                <h2>Example Prompt Templates</h2>
                <div className="examples-list">
                  {examples.map((example, idx) => (
                    <div key={idx} className="example-item">
                      <div className="example-header">
                        <h3>{example.title}</h3>
                        <span className="category">{example.category}</span>
                      </div>
                      <p>{example.original}</p>
                      <button onClick={() => useExample(example.original)}>
                        Use This Example
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}

            {showModal === 'history' && (
              <>
                <h2>Prompt History</h2>
                <div className="history-list">
                  {history.length === 0 ? (
                    <p>No history yet. Start by enhancing some prompts!</p>
                  ) : (
                    history.map((item, idx) => (
                      <div key={idx} className="history-item">
                        <div className="history-header">
                          <strong>Score: {item.score}%</strong>
                          <small>{new Date(item.timestamp).toLocaleString()}</small>
                        </div>
                        <p><strong>Original:</strong> {item.original}</p>
                        <button onClick={() => loadFromHistory(idx)}>Load This</button>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PromptOptimizer;