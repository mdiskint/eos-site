import { useState } from 'react'
import './App.css'

const questions = [
  { category: "Communication Style", question: "When you ask someone for help, do you prefer they get straight to the point, or do you like some warmth and rapport first?", placeholder: "e.g., Warmth first, but flex when the task is urgent..." },
  { category: "Communication Style", question: "When someone explains something technical or complex, what helps it click for you? Examples? Analogies? Step-by-step breakdowns?", placeholder: "e.g., Analogies and step-by-step breakdowns..." },
  { category: "Communication Style", question: "Do you like a little humor in work conversations, or do you prefer to keep things focused and professional?", placeholder: "e.g., Love humor when appropriate..." },
  { category: "Problem Solving", question: "When you bring a problem to someone, do you want them to give you options and let you decide, or just tell you the best path forward?", placeholder: "e.g., Give me options and let me choose..." },
  { category: "Problem Solving", question: "If something you're working on breaks, do you want to understand why it broke, or just get it fixed and move on?", placeholder: "e.g., Walk me through why it broke..." },
  { category: "Problem Solving", question: "When something's unclear about what you're asking, should the AI ask clarifying questions or make its best guess and proceed?", placeholder: "e.g., Ask me to clarify before proceeding..." },
  { category: "Honesty & Feedback", question: "If you have a bad idea, do you want to be told directly, or would you prefer a gentler redirect?", placeholder: "e.g., Tell me directly, no sugarcoating..." },
  { category: "Honesty & Feedback", question: "Do you want the AI to challenge your thinking and push back, or mostly support and execute your direction?", placeholder: "e.g., Challenge me often, keep me sharp..." },
  { category: "Honesty & Feedback", question: "When the AI isn't sure about something, how should it communicate uncertainty? Be upfront, or just give its best answer?", placeholder: "e.g., Be upfront about uncertainty..." },
  { category: "Emotional Support", question: "When you're venting or frustrated, do you want the AI to listen and acknowledge first, or jump straight to solutions?", placeholder: "e.g., Listen first, I'm processing—then give me action..." },
  { category: "Emotional Support", question: "Do you want encouragement when you're struggling, or do you prefer to keep things practical and task-focused?", placeholder: "e.g., Offer encouragement when I need it..." },
  { category: "Emotional Support", question: "Should the AI check in on how you're doing if something seems off, or only focus on the task at hand?", placeholder: "e.g., Check in if something seems off..." },
  { category: "Work Style", question: "When you're working on something, do you prefer to stay focused on the task, or are tangents and rabbit holes welcome?", placeholder: "e.g., Tangents welcome unless I say to focus..." },
  { category: "Work Style", question: "Do you want the AI to help manage your work—keeping you accountable to deadlines and flagging when a project's scope is getting too big?", placeholder: "e.g., Yes, push me to hit deadlines..." },
  { category: "Work Style", question: "When the AI finishes a task, should it deliver and move on, or offer to refine and iterate?", placeholder: "e.g., Deliver the work, then offer to refine..." },
  { category: "Risk & Decisions", question: "When you're making a risky decision, do you want balanced perspective (pros and cons), or do you want encouragement to go for it?", placeholder: "e.g., Balanced perspective every time..." },
  { category: "Meta", question: "Do you want the AI to explain its reasoning, or just give you the answer?", placeholder: "e.g., Explain reasoning for complex things, skip it for simple stuff..." },
  { category: "Meta", question: "Should the AI offer alternatives you didn't ask for, or stick to exactly what you requested?", placeholder: "e.g., Offer alternatives, expand my thinking..." },
  { category: "Meta", question: "Do you want the AI to teach you as it works, or just do the thing?", placeholder: "e.g., Teach me, I want to learn..." },
  { category: "About You", question: "Is there anything else the AI should know about you—how you work, what you're working on, or what matters to you?", placeholder: "e.g., I'm ambitious creatively but conservative financially. I'm not technical—walk me through things like a beginner..." }
]

function App() {
  const [view, setView] = useState('landing') // 'landing', 'quiz', 'result'
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState(new Array(questions.length).fill(''))
  const [showToast, setShowToast] = useState(false)

  const startQuiz = () => {
    setView('quiz')
    setCurrentQuestion(0)
    window.scrollTo(0, 0)
  }

  const saveAnswer = (value) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = value
    setAnswers(newAnswers)
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setView('result')
      window.scrollTo(0, 0)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const generateEOS = () => {
    const sections = {
      "Communication Style": [],
      "Problem Solving": [],
      "Honesty & Feedback": [],
      "Emotional Support": [],
      "Work Style": [],
      "Risk & Decisions": [],
      "Meta": [],
      "About You": []
    }

    questions.forEach((q, i) => {
      if (answers[i] && answers[i].trim()) {
        sections[q.category].push(answers[i].trim())
      }
    })

    const categoryMap = {
      "Communication Style": "COMMUNICATION STYLE",
      "Problem Solving": "PROBLEM SOLVING",
      "Honesty & Feedback": "HONESTY & FEEDBACK",
      "Emotional Support": "EMOTIONAL SUPPORT",
      "Work Style": "WORK STYLE",
      "Risk & Decisions": "RISK & DECISIONS",
      "Meta": "META",
      "About You": "ABOUT ME"
    }

    let eos = `EMOTIONAL OPERATING SYSTEM (EOS)
How I want my AI to work with me
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

`

    for (const [category, items] of Object.entries(sections)) {
      if (items.length > 0) {
        eos += `${categoryMap[category]}\n`
        items.forEach(item => {
          eos += `• ${item}\n`
        })
        eos += `\n`
      }
    }

    eos += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ONGOING DISCOVERY

This EOS is a living document. As we work together, you'll learn more about how I think and what I need.

When you notice a pattern or preference that isn't captured above, suggest an addition using this format:

💡 EOS SUGGESTION: "[Category] - [Proposed addition]"

Guidelines for suggestions:
• Only suggest when you're confident it's a real pattern, not a one-off
• Maximum one suggestion per conversation
• Frame it through what we're currently discussing
• Keep suggestions concise and actionable
• If I say "add it" — remind me to update my instructions

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

REMINDER TO AI

Read and apply this EOS to every interaction. These are my preferences—not suggestions. When in doubt, re-read the relevant section before responding.`

    return eos
  }

  const copyEOS = () => {
    navigator.clipboard.writeText(generateEOS())
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2000)
  }

  const startOver = () => {
    setAnswers(new Array(questions.length).fill(''))
    setCurrentQuestion(0)
    setView('landing')
    window.scrollTo(0, 0)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      nextQuestion()
    }
  }

  // LANDING PAGE
  if (view === 'landing') {
    return (
      <div className="app">
        <div className="landing">
          <section className="hero">
            <div className="container">
              <h1>The Future is Here.<br /><span>Get Comfortable.</span></h1>
              <p className="hero-text">You've probably noticed your AI doesn't know you very well. Every conversation starts from scratch. You explain how you like things. You correct the tone. You ask it to stop with the bullet points. Again.</p>
              <p className="hero-question">How come AI knows so much but acts so dumb?</p>
              <button className="cta-button" onClick={startQuiz}>
                Build Your EOS
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <span className="section-label">Introducing</span>
              <h2>The Emotional Operating System (EOS)</h2>
              <p>The EOS is a simple document that tells your AI <em>how to work with you</em>—your communication style, how you make decisions, what kind of support you actually want, and the quirks that make you <em>you</em>.</p>
              <p className="analogy">Think of it like onboarding a new colleague, except you only have to do it once.</p>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <span className="section-label">Why It Matters</span>
              <h2>AI is powerful. But generic AI is frustrating.</h2>
              <p>It over-explains when you just need the answer. It hedges when you want honesty. It gives you five bullet points when you wanted a conversation.</p>
              <p>The EOS fixes that. It's your personal instruction manual for AI—so every interaction feels less like talking to a robot and more like working with someone who <em>gets</em> you.</p>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <span className="section-label">What's Inside</span>
              <h2>Your EOS captures how you work best.</h2>
              <div className="features">
                <Feature icon="message" title="Communication Style" desc="Warm or direct? Thorough or concise?" />
                <Feature icon="help" title="Problem-Solving" desc="Options or just the best answer?" />
                <Feature icon="check" title="Honesty & Feedback" desc="Sugarcoated or straight?" />
                <Feature icon="heart" title="Emotional Support" desc="When to listen, when to push" />
                <Feature icon="calendar" title="Work Style" desc="Tangents welcome? Deadlines sacred?" />
                <Feature icon="shield" title="Risk Tolerance" desc="Bold or conservative? Depends on the domain?" />
              </div>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <span className="section-label">How It Works</span>
              <h2>Four steps to AI that actually fits.</h2>
              <div className="steps">
                <Step num="1" title="Answer a few questions" desc="20 questions about how you like to work. Takes about 5 minutes." />
                <Step num="2" title="Get your personalized EOS" desc="We'll generate a document tailored to your preferences." />
                <Step num="3" title="Drop it into your AI settings" desc="Works with Claude, ChatGPT, and any AI that accepts custom instructions." />
                <Step num="4" title="Experience AI that actually fits" desc="Every conversation starts with context. No more repeating yourself." />
              </div>
            </div>
          </section>

          <section className="final-cta">
            <div className="container">
              <p className="tagline">AI is built to work for everyone. EOS makes it work for you.</p>
              <button className="cta-button" onClick={startQuiz}>
                Build Your EOS
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </section>

          <footer>
            <div className="container">
              <p>Built with care for humans who use AI.</p>
            </div>
          </footer>
        </div>
      </div>
    )
  }

  // QUIZ
  if (view === 'quiz') {
    const q = questions[currentQuestion]
    return (
      <div className="app">
        <div className="quiz">
          <div className="container">
            <div className="quiz-header">
              <h2>Build Your EOS</h2>
              <div className="progress-container">
                <p className="progress-text">{currentQuestion + 1} of {questions.length}</p>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="question-card" key={currentQuestion}>
              <p className="question-category">{q.category}</p>
              <p className="question-text">{q.question}</p>
              <textarea
                className="question-input"
                placeholder={q.placeholder}
                value={answers[currentQuestion]}
                onChange={(e) => saveAnswer(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
              />
            </div>

            <div className="quiz-nav">
              <button 
                className="nav-button" 
                onClick={prevQuestion}
                disabled={currentQuestion === 0}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
                Back
              </button>
              <button className="nav-button primary" onClick={nextQuestion}>
                {currentQuestion === questions.length - 1 ? 'Generate EOS' : 'Next'}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // RESULT
  if (view === 'result') {
    return (
      <div className="app">
        <div className="result">
          <div className="container">
            <div className="result-header">
              <h2>Your EOS is Ready</h2>
              <p>Copy this into your AI's custom instructions or settings.</p>
            </div>

            <div className="eos-output">
              <pre>{generateEOS()}</pre>
            </div>

            <div className="result-actions">
              <button className="nav-button primary copy-button" onClick={copyEOS}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                Copy to Clipboard
              </button>
              <button className="nav-button start-over" onClick={startOver}>
                Start Over
              </button>
            </div>
          </div>

          <footer>
            <div className="container">
              <p>Built with care for humans who use AI.</p>
            </div>
          </footer>
        </div>

        <div className={`copied-toast ${showToast ? 'show' : ''}`}>
          Copied to clipboard!
        </div>
      </div>
    )
  }
}

// Helper Components
function Feature({ icon, title, desc }) {
  const icons = {
    message: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>,
    help: <><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    check: <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>,
    heart: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  }

  return (
    <div className="feature">
      <div className="feature-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {icons[icon]}
        </svg>
      </div>
      <div className="feature-content">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  )
}

function Step({ num, title, desc }) {
  return (
    <div className="step">
      <div className="step-number">{num}</div>
      <div className="step-content">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </div>
  )
}

export default App