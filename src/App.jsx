import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import.meta.env.vite;


// --- Constants & Translation ---
// This part is unchanged
const translations = {
  en: {
    title: "SHAKTI-SETU",
    tagline: "Women's Legal Empowerment Platform",
    navHome: "Home",
    navRegister: "Register",
    navAssistant: "Legal Assistant",
    homeHeader: "Knowledge is Power. Know Your Rights.",
    homeIntro: "Shakti-Setu provides simple, accessible legal information to empower women across India. Understand your rights in a language you are comfortable with.",
    hearIntro: "Press the speaker icon to hear the introduction.",
    getStarted: "Get Started",
    footerCredits: "A platform for empowerment. Not a substitute for legal advice. © 2025 Shakti-Setu",
    registerTitle: "Create Your Account",
    registerIntro: "Register to get legal information tailored to your region and age.",
    registerName: "Full Name",
    registerAge: "Age",
    registerState: "State",
    registerPhone: "Phone Number",
    registerButton: "Register & Start",
    assistantTitle: "Shakti Legal Assistant",
    assistantWelcome: "Welcome to Shakti-Setu! How can I help you today? Ask any legal question, or about your rights, or for help with procedures like getting a Voter ID card.",
    assistantPrompt: "Ask your legal question...",
    assistantSend: "Send",
    assistantListening: "Listening...",
    assistantThinking: "Shakti-Setu is thinking...",
    errorAPI: "Sorry, I'm having trouble connecting. Please try again later.",
    source: "Sources",
    aboutTitle: "Our Mission: Empower through Knowledge",
    aboutText1: "Shakti-Setu is a platform dedicated to making legal information simple, accessible, and actionable for women across India. We believe that understanding your rights is the first step towards empowerment.",
    aboutText2: "Our AI-powered legal assistant is designed to provide information relevant to your questions and your region, helping you navigate complex legal topics with clarity. This is not legal advice, but a starting point for your journey.",
    contactTitle: "Get in Touch",
    contactText: "For questions about the platform or to partner with us, please reach out. Note: We do not provide legal advice through this channel.",
    contactEmail: "contact@shakti-setu.org",
    contactButton: "Email Us",
  },
  hi: {
    title: "शक्ती-सेतु",
    tagline: "महिला कानूनी सशक्तिकरण मंच",
    navHome: "होम",
    navRegister: "पंजीकरण",
    navAssistant: "कानूनी सहायक",
    homeHeader: "ज्ञान ही शक्ती है. अपने अधिकार जानें.",
    homeIntro: "शक्ति-Setu पूरे भारत में महिलाओं को सशक्त बनाने के लिए सरल, सुलभ कानूनी जानकारी प्रदान करता है। अपनी अधिकारों को उस भाषा में समझें जिसमें आप सहज हैं।",
    hearIntro: "परिचय सुनने के लिए स्पीकर आइकन दबाएं।",
    getStarted: "शुरू करें",
    footerCredits: "सशक्तिकरण के लिए एक मंच। कानूनी सलाह का विकल्प नहीं। © 2025 शक्ती-सेतु",
    registerTitle: "अपना खाता बनाएँ",
    registerIntro: "अपने क्षेत्र और उम्र के अनुरूप कानूनी जानकारी प्राप्त करने के लिए पंजीकरण करें।",
    registerName: "पूरा नाम",
    registerAge: "आयु",
    registerState: "राज्य",
    registerPhone: "फ़ोन नंबर",
    registerButton: "पंजीकरण करें और शुरू करें",
    assistantTitle: "शक्ति कानूनी सहायक",
    assistantWelcome: "शक्ति-सेतु में आपका स्वागत है! आज मैं आपकी क्या मदद कर सकती हूँ? कोई भी कानूनी प्रश्न पूछें, या अपने अधिकारों के बारे में, या वोटर आईडी कार्ड प्राप्त करने जैसी प्रक्रियाओं में मदद के लिए पूछें।",
    assistantPrompt: "अपना कानूनी प्रश्न पूछें...",
    assistantSend: "भेजें",
    assistantListening: "सुन रही हूँ...",
    assistantThinking: "शक्ती-सेतु सोच रही है...",
    errorAPI: "क्षक्षमा करें, मुझे कनेक्ट करने में समस्या आ रही है। कृपया बाद में पुनः प्रयास करें।",
    source: "स्रोत",
    aboutTitle: "हमारा लक्ष्य: ज्ञान के माध्यम से सशक्तिकरण",
    aboutText1: "शक्ति-सेतु एक ऐसा मंच है जो पूरे भारत में महिलाओं के लिए कानूनी जानकारी को सरल, सुलभ और कार्रवाई योग्य बनाने के लिए समर्पित है। हमारा मानना है कि अपने अधिकारों को समझना सशक्तिकरण की दिशा में पहला कदम है।",
    aboutText2: "हमारा एआई-संचालित कानूनी सहायक आपके प्रश्नों और आपके क्षेत्र के लिए प्रासंगिक जानकारी प्रदान करने के लिए डिज़ाइन किया गया है, जो आपको जटिल कानूनी विषयों को स्पष्टता के साथ समझने में मदद करता है। यह कानूनी सलाह नहीं है, बल्कि आपकी यात्रा के लिए एक प्रारंभिक बिंदु है।",
    contactTitle: "संपर्क करें",
    contactText: "मंच के बारे में प्रश्नों के लिए या हमारे साथ साझेदारी करने के लिए, कृपया संपर्क करें। ध्यान दें: हम इस चैनल के माध्यम से कानूनी सलाह प्रदान नहीं करते हैं।",
    contactEmail: "contact@shakti-setu.org",
    contactButton: "हमें ईमेल करें",
  }
};

// --- React Context ---
// This part is unchanged
const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [language, setLanguage] = useState('en'); // 'en' or 'hi'
  const [user, setUser] = useState(null); // Will store { name, age, state }
  const [page, setPage] = useState('home'); // 'home', 'register', 'assistant'

  const value = {
    language,
    setLanguage,
    user,
    setUser,
    page,
    setPage,
    t: translations[language], // 't' is the translation function
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// --- Utility Hooks ---
// These are unchanged
const useTTS = () => {
  const [voices, setVoices] = useState([]);
  
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      if (availableVoices.length > 0) {
        setVoices(availableVoices);
      }
    };
    window.speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices(); // Initial load
  }, []);

  const speak = (text, lang = 'hi-IN') => {
    if (!window.speechSynthesis) {
      console.error("Speech Synthesis not supported.");
      return;
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    const targetLang = lang.startsWith('hi') ? 'hi-IN' : 'en-US';
    
    let voice = voices.find(v => v.lang === targetLang);
    if (!voice && targetLang === 'hi-IN') {
      voice = voices.find(v => v.lang === 'hi-IN' || v.name.includes('Hindi'));
    }
    if (!voice && targetLang === 'en-US') {
       voice = voices.find(v => v.lang === 'en-US' || v.name.includes('Google US English'));
    }
    
    utterance.voice = voice;
    utterance.lang = targetLang;
    
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return { speak };
};

const useSpeechRecognition = (onResult) => {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const { language } = useContext(AppContext);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error("Speech Recognition not supported.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-US';
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };

    recognitionRef.current = recognition;
  }, [language, onResult]);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
      } catch(e) {
        console.error("Error starting recognition:", e);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  };

  return { isListening, startListening, stopListening };
};

// --- API Service ---
// This part is unchanged
const fetchGroundedResponse = async (userQuery, user, language) => {
  
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
  const targetLanguage = language === 'hi' ? 'Hindi' : 'English';

  const systemPrompt = `You are 'Shakti-Setu', a helpful legal assistant for women in India. Provide information based on Indian law. Your tone is supportive, clear, and empowering. 
  
  *** CRITICAL INSTRUCTION ***
  You MUST answer in ${targetLanguage}. The user's query may be in a different language, but your response must be in ${targetLanguage}.
  
  You are speaking to: ${user?.name || 'a user'}${user?.age ? `, aged ${user.age}` : ''}${user?.state ? `, from ${user.state}` : ''}.
  You MUST tailor your legal information to be relevant to their age and state (e.g., laws specific to ${user?.state || 'their state'}).
  
  The user may ask about their rights, how to do something (like get a voter ID card), or current affairs related to law.
  Use the provided Google Search tool to find relevant, up-to-date information and links to answer the query.
  If you find a relevant official link (like a government website for a voter ID card), YOU MUST include it in your response.
  
  IMPORTANT: You are providing legal INFORMATION, not legal ADVICE. 
  You MUST always conclude your answer by recommending that the user consults a qualified lawyer for advice specific to their situation.`;

  const payload = {
    contents: [{ parts: [{ text: userQuery }] }],
    tools: [{ "google_search": {} }],
    systemInstruction: {
      parts: [{ text: systemPrompt }]
    },
  };

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    const result = await response.json();
    const candidate = result.candidates?.[0];

    if (candidate && candidate.content?.parts?.[0]?.text) {
      const text = candidate.content.parts[0].text;
      
      let sources = [];
      const groundingMetadata = candidate.groundingMetadata;
      if (groundingMetadata && groundingMetadata.groundingAttributions) {
        sources = groundingMetadata.groundingAttributions
          .map(attr => attr.web)
          .filter(web => web && web.uri && web.title);
      }
      
      return { text, sources };
    } else {
      throw new Error("Invalid response structure from API.");
    }
  } catch (error) {
    console.error("Error fetching from Gemini:", error);
    throw error;
  }
};


// --- Glassmorphism Components (Refactored) ---

// 5. GlassCard
const GlassCard = ({ children, className = '', ...props }) => {
  // We combine the base class with any extra classes passed in
  const combinedClassName = `glass-card ${className}`;
  return (
    <div className={combinedClassName} {...props}>
      {children}
    </div>
  );
};

// 6. IconButton
const IconButton = ({ onClick, children, label, className = '' }) => {
  const combinedClassName = `icon-button ${className}`;
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={combinedClassName}
    >
      {children}
    </button>
  );
};

// 7. FormInput
const FormInput = ({ id, label, type, value, onChange, onSpeak }) => {
  const { language } = useContext(AppContext);
  const langCode = language === 'hi' ? 'hi-IN' : 'en-US';

  return (
    <div className="form-input-group">
      <div className="form-input-label-row">
        <label htmlFor={id} className="form-input-label">
          {label}
        </label>
        <IconButton onClick={() => onSpeak(label, langCode)} label={`Read ${label} label`} className="form-input-speaker">
          <SpeakerIcon className="icon-small" />
        </IconButton>
      </div>
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        className="form-input"
        required
      />
    </div>
  );
};

// 8. PrimaryButton
const PrimaryButton = ({ onClick, children, className = '', type = 'button' }) => {
  const combinedClassName = `primary-button ${className}`;
  return (
  <button
    type={type}
    onClick={onClick}
    className={combinedClassName}
  >
    {children}
  </button>
  );
};


// --- Page Components (Refactored) ---

// --- Header.jsx ---
// 9. Header Component
const Header = () => {
  const { language, setLanguage, setPage, t } = useContext(AppContext);

  const toggleLanguage = () => {
    setLanguage(lang => (lang === 'en' ? 'hi' : 'en'));
  };

  return (
    <header className="app-header">
      <nav className="header-nav">
        <div 
          className="header-title"
          onClick={() => setPage('home')}
        >
          {t.title} <span className="header-title-dot">.</span>
        </div>
        
        <div className="header-menu">
          <div className="header-desktop-nav">
            <button onClick={() => setPage('home')} className="header-nav-link">{t.navHome}</button>
            <button onClick={() => setPage('register')} className="header-nav-link">{t.navRegister}</button>
            <button onClick={() => setPage('assistant')} className="header-nav-link">{t.navAssistant}</button>
          </div>
          
          <button
            onClick={toggleLanguage}
            className="language-toggle"
            aria-label="Toggle language"
          >
            <span className={`toggle-label ${language === 'en' ? 'toggle-label-active' : ''}`}>EN</span>
            <span className={`toggle-label ${language === 'hi' ? 'toggle-label-active' : ''}`}>HI</span>
            <span
              className="language-toggle-knob"
              style={{ transform: language === 'hi' ? 'translateX(20px)' : 'translateX(0)' }}
            />
          </button>
        </div>
      </nav>
      
      <div className="mobile-nav">
          <div className="mobile-nav-bar">
              <IconButton onClick={() => setPage('home')} label={t.navHome}>
                  <HomeIcon />
              </IconButton>
              <IconButton onClick={() => setPage('register')} label={t.navRegister}>
                  <UserPlusIcon />
              </IconButton>
              <IconButton onClick={() => setPage('assistant')} label={t.navAssistant}>
                  <ChatIcon />
              </IconButton>
          </div>
      </div>
    </header>
  );
};

// --- Footer.jsx ---
// 10. Footer Component
const Footer = () => {
  const { t } = useContext(AppContext);
  return (
    <footer className="app-footer">
      {t.footerCredits}
    </footer>
  );
};

// --- HomePage.jsx ---
// 11. Homepage Component
const HomePage = () => {
  const { t, setPage, language } = useContext(AppContext);
  const { speak } = useTTS();

  const playIntro = () => {
    const introText = `${t.homeHeader} ${t.homeIntro}`;
    const langCode = language === 'hi' ? 'hi-IN' : 'en-US';
    speak(introText, langCode);
  };

  return (
    <div className="page-content">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <GlassCard className="home-hero-card">
          <h1 className="home-hero-title">
            {t.homeHeader}
          </h1>
          <p className="home-hero-intro">
            {t.homeIntro}
          </p>
          
          <div className="home-hero-tts">
            <IconButton onClick={playIntro} label="Play introduction">
              <SpeakerIcon />
            </IconButton>
            <p>{t.hearIntro}</p>
          </div>
          
          <PrimaryButton
            onClick={() => setPage('register')}
            className="home-hero-button"
          >
            {t.getStarted}
          </PrimaryButton>
        </GlassCard>
      </section>

      {/* 2. About Section */}
      <section id="about" className="home-section">
        <GlassCard>
          <h2 className="section-title">
            {t.aboutTitle}
          </h2>
          <p className="section-text">
            {t.aboutText1}
          </p>
          <p className="section-text">
            {t.aboutText2}
          </p>
        </GlassCard>
      </section>

      {/* 3. Contact Section */}
      <section id="contact" className="home-section">
        <GlassCard>
          <h2 className="section-title">
            {t.contactTitle}
          </h2>
          <p className="section-text">
            {t.contactText}
          </p>
          <a 
            href={`mailto:${t.contactEmail}`}
            className="contact-button-link"
          >
            <PrimaryButton className="home-contact-button">
              {t.contactButton}
            </PrimaryButton>
          </a>
        </GlassCard>
      </section>
    </div>
  );
};

// --- RegistrationPage.jsx ---
// 12. Registration Page Component
const RegistrationPage = () => {
  const { t, setUser, setPage } = useContext(AppContext);
  const { speak } = useTTS();
  const [formData, setFormData] = useState({ name: '', age: '', state: '', phone: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ name: formData.name, age: formData.age, state: formData.state });
    setPage('assistant');
  };

  return (
    <div className="page-center-container">
      <GlassCard className="register-card">
        <h1 className="section-title">{t.registerTitle}</h1>
        <p className="register-intro">{t.registerIntro}</p>
        <form onSubmit={handleSubmit}>
          <FormInput
            id="name"
            label={t.registerName}
            type="text"
            value={formData.name}
            onChange={handleChange}
            onSpeak={speak}
          />
          <FormInput
            id="age"
            label={t.registerAge}
            type="number"
            value={formData.age}
            onChange={handleChange}
            onSpeak={speak}
          />
          <FormInput
            id="state"
            label={t.registerState}
            type="text"
            value={formData.state}
            onChange={handleChange}
            onSpeak={speak}
          />
          <FormInput
            id="phone"
            label={t.registerPhone}
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            onSpeak={speak}
          />
          <PrimaryButton type="submit" className="register-button">
            {t.registerButton}
          </PrimaryButton>
        </form>
      </GlassCard>
    </div>
  );
};

// --- LegalAssistantPage.jsx ---
// 13. Legal Assistant Page Component
const LegalAssistantPage = () => {
  const { t, user, language } = useContext(AppContext);
  const { speak } = useTTS();
  const [chatHistory, setChatHistory] = useState([
    { role: 'model', text: t.assistantWelcome, sources: [] }
  ]); 
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const chatEndRef = useRef(null);

  const { isListening, startListening } = useSpeechRecognition((transcript) => {
    setInputValue(transcript);
  });

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;
    
    const userMessage = { role: 'user', text: inputValue };
    setChatHistory(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetchGroundedResponse(userMessage.text, user, language);
      const modelMessage = { 
        role: 'model', 
        text: response.text, 
        sources: response.sources || [] 
      };
      setChatHistory(prev => [...prev, modelMessage]);
    } catch (err) {
      // *** THIS IS THE FIXED LINE ***
      // We are now "using" the 'err' variable by logging it.
      console.error("Error sending message:", err);
      setError(t.errorAPI);
      setChatHistory(prev => [...prev, { role: 'model', text: t.errorAPI, sources: [] }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const readReply = (text) => {
    const lang = language === 'hi' ? 'hi-IN' : 'en-US';
    speak(text, lang);
  };

  return (
    <div className="chat-page-container">
      <GlassCard className="chat-card">
        <h1 className="chat-title">{t.assistantTitle}</h1>
        
        <div className="chat-history">
          {chatHistory.map((msg, index) => (
            <div key={index} className={`chat-message-wrapper ${msg.role === 'user' ? 'chat-message-user' : 'chat-message-model'}`}>
              <div className="chat-bubble">
                <p>{msg.text}</p>
                {msg.role === 'model' && msg.text !== t.assistantWelcome && (
                  <IconButton 
                    onClick={() => readReply(msg.text)} 
                    label="Read reply"
                    className="chat-bubble-speaker"
                  >
                    <SpeakerIcon className="icon-small" />
                  </IconButton>
                )}
              </div>
              {msg.sources && msg.sources.length > 0 && (
                <div className="chat-sources">
                  <p className="chat-sources-title">{t.source}:</p>
                  <div className="chat-sources-list">
                    {msg.sources.map((source, i) => (
                      <a 
                        key={i} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="chat-source-link"
                        title={source.title}
                      >
                        {source.title || (source.uri ? new URL(source.uri).hostname : 'Untitled Source')}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          
          {isLoading && (
            <div className="chat-message-wrapper chat-message-model">
              <div className="chat-bubble">
                <div className="loading-dots">
                  <span className="loading-dot"></span>
                  <span className="loading-dot"></span>
                  <span className="loading-dot"></span>
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
        
        <div className="chat-input-area">
          <div className="chat-input-bar">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? t.assistantListening : t.assistantPrompt}
              className="chat-input"
              disabled={isLoading}
            />
            <IconButton onClick={startListening} label="Use microphone">
              <MicIcon className={isListening ? 'mic-icon-listening' : 'mic-icon'} />
            </IconButton>
            <button
              onClick={handleSend}
              aria-label="Send message"
              disabled={isLoading || !inputValue.trim()}
              className="chat-send-button"
            >
              <SendIcon />
            </button>
          </div>
          {/* Display general error messages here if needed */}
          {error && <p className="chat-error-message">{error}</p>}
        </div>
      </GlassCard>
    </div>
  );
};


// --- Icon Components ---
// These are unchanged
const SpeakerIcon = ({ className = "icon-default" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
  </svg>
);

const SendIcon = ({ className = "icon-send" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
  </svg>
);

const MicIcon = ({ className = "icon-default" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
  </svg>
);

const HomeIcon = ({ className = "icon-default" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6-4a1 1 0 001-1v-1a1 1 0 10-2 0v1a1 1 0 001 1z" />
  </svg>
);

const UserPlusIcon = ({ className = "icon-default" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7zM20 8v6m-3-3h6" />
  </svg>
);

const ChatIcon = ({ className = "icon-default" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 21l1.652-3.746A9.957 9.957 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);


// --- App.jsx ---
// 15. Main App Component
export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}

// MainApp component contains the logic to consume context
const MainApp = () => {
  const { page } = useContext(AppContext);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage />;
      case 'register':
        return <RegistrationPage />;
      case 'assistant':
        return <LegalAssistantPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className={`app-container page-${page}`}>
      <div className="background-orb orb1"></div>
      <div className="background-orb orb2"></div>
      
      <Header />
      
      <main className="app-main">
        {renderPage()}
      </main>
      
      {page === 'home' && <Footer />}
      
      {/* This is the new CSS section. 
        All styling is now handled by this <style> block.
      */}
      <style>{`
        /* --- Global Styles & Resets --- */
        :root {
          --color-pink: #ec4899;
          --color-purple: #8b5cf6;
          --color-text-white: #ffffff;
          --color-text-dim: rgba(255, 255, 255, 0.8);
          --color-text-dimmer: rgba(255, 255, 255, 0.6);
          --color-bg-glass: rgba(255, 255, 255, 0.1);
          --color-border-glass: rgba(255, 255, 255, 0.2);
          --color-text-label: #f9a8d4; /* pink-300 */
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        html {
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
          color: var(--color-text-white);
          scroll-behavior: smooth;
        }
        
        button, input {
          font: inherit;
          color: inherit;
        }
        
        button {
          cursor: pointer;
          background: none;
          border: none;
        }
        
        a {
          color: inherit;
          text-decoration: none;
        }
        
        input {
          border: none;
          outline: none;
        }
        
        /* --- App Layout & Background --- */
        .app-container {
          position: relative;
          min-height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          padding-top: 5rem; /* 80px */
          padding-bottom: 2rem;
          background: linear-gradient(to bottom right, #111827, #3730a3, #be185d);
          overflow-x: hidden;
        }
        
        .app-main {
          display: flex;
          flex-direction: column;
          width: 100%;
          max-width: 64rem; /* 1024px */
          margin: 0 auto;
          padding: 0 1rem;
        }
        
        /* Page-specific main layout */
        .app-container.page-home .app-main {
          flex-grow: 0;
        }
        .app-container.page-register .app-main {
          flex-grow: 1;
        }
        .app-container.page-assistant .app-main {
          flex-grow: 1;
        }
        
        .background-orb {
          position: absolute;
          width: 24rem; /* 384px */
          height: 24rem;
          border-radius: 9999px;
          filter: blur(80px);
          opacity: 0.2;
          animation: pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .orb1 {
          top: 0;
          left: 0;
          background: var(--color-pink);
        }
        .orb2 {
          bottom: 0;
          right: 0;
          background: var(--color-purple);
          animation-delay: 3s;
        }
        
        @keyframes pulse {
          50% { opacity: 0.15; }
        }
        
        /* --- Reusable Components --- */
        
        /* 5. GlassCard */
        .glass-card {
          background: var(--color-bg-glass);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 1rem; /* rounded-2xl */
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          border: 1px solid var(--color-border-glass);
          padding: 1.5rem; /* p-6 */
          transition: all 0.5s ease;
        }
        .glass-card:hover {
          box-shadow: 0 20px 25px -5px rgba(236, 72, 153, 0.1), 0 10px 10px -5px rgba(236, 72, 153, 0.04);
        }
        @media (min-width: 640px) {
          .glass-card {
            padding: 2.5rem; /* sm:p-10 */
          }
        }
        
        /* 6. IconButton */
        .icon-button {
          padding: 0.5rem; /* p-2 */
          border-radius: 9999px;
          color: var(--color-text-dim);
          transition: all 0.3s ease;
        }
        .icon-button:hover {
          background: var(--color-bg-glass);
          color: var(--color-text-white);
        }
        
        /* 7. FormInput */
        .form-input-group {
          margin-bottom: 1.25rem; /* mb-5 */
        }
        .form-input-label-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.375rem; /* mb-1.5 */
        }
        .form-input-label {
          color: var(--color-text-label);
          font-size: 0.875rem; /* text-sm */
          font-weight: 500;
        }
        .form-input-speaker {
          color: var(--color-text-label);
        }
        .icon-small {
          width: 1rem; /* w-4 */
          height: 1rem; /* h-4 */
        }
        .form-input {
          width: 100%;
          padding: 0.75rem 1rem; /* px-4 py-3 */
          background: var(--color-bg-glass);
          border: 2px solid var(--color-border-glass);
          color: var(--color-text-white);
          border-radius: 0.5rem; /* rounded-lg */
          transition: all 0.3s ease;
        }
        .form-input:focus {
          border-color: var(--color-pink);
          background: rgba(255, 255, 255, 0.2);
        }
        
        /* 8. PrimaryButton */
        .primary-button {
          width: 100%;
          padding: 0.75rem 2rem; /* px-8 py-3 */
          background-image: linear-gradient(to right, var(--color-pink), var(--color-purple));
          color: var(--color-text-white);
          font-weight: 700;
          border-radius: 9999px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease;
        }
        .primary-button:hover {
          box-shadow: 0 10px 15px -3px rgba(236, 72, 153, 0.3);
          transform: scale(1.05);
        }
        .primary-button:focus {
          outline: none;
          box-shadow: 0 0 0 2px var(--color-bg-glass), 0 0 0 4px var(--color-text-label);
        }

        /* --- 9. Header --- */
        .app-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
        }
        .header-nav {
          max-width: 64rem; /* 1024px */
          margin: 0 auto;
          padding: 0 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 5rem; /* h-20 */
          background: rgba(0, 0, 0, 0.2);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 0 0 0.75rem 0.75rem; /* rounded-b-xl */
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          border-left: 1px solid var(--color-border-glass);
          border-right: 1px solid var(--color-border-glass);
          border-bottom: 1px solid var(--color-border-glass);
          padding: 0 1.5rem;
        }
        .header-title {
          font-size: 1.875rem; /* text-3xl */
          font-weight: 700;
          color: var(--color-text-white);
          cursor: pointer;
          transition: opacity 0.3s;
        }
        .header-title:hover {
          opacity: 0.8;
        }
        .header-title-dot {
          color: var(--color-pink);
        }
        .header-menu {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .header-desktop-nav {
          display: none; /* Hidden by default */
        }
        @media (min-width: 640px) {
          .header-desktop-nav {
            display: flex;
            align-items: center;
            gap: 1.5rem; /* space-x-6 */
          }
        }
        .header-nav-link {
          color: var(--color-text-dim);
          transition: color 0.3s;
        }
        .header-nav-link:hover {
          color: var(--color-text-white);
        }
        .language-toggle {
          position: relative;
          width: 3rem; /* w-12 */
          height: 1.75rem; /* h-7 */
          background: var(--color-bg-glass);
          border-radius: 9999px;
          display: flex;
          align-items: center;
          padding: 0 0.25rem;
          transition: all 0.3s;
        }
        .toggle-label {
          position: absolute;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--color-text-dimmer);
          transition: color 0.3s;
        }
        .toggle-label-active {
          color: var(--color-text-white);
        }
        .toggle-label:first-of-type { left: 6px; }
        .toggle-label:last-of-type { right: 6px; }
        
        .language-toggle-knob {
          width: 1.25rem; /* w-5 */
          height: 1.25rem; /* h-5 */
          background: var(--color-text-white);
          border-radius: 9999px;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }
        
        /* Mobile Nav */
        .mobile-nav {
          display: block;
          position: fixed;
          bottom: 1rem;
          left: 1rem;
          right: 1rem;
          z-index: 50;
        }
        @media (min-width: 640px) {
          .mobile-nav {
            display: none;
          }
        }
        .mobile-nav-bar {
          display: flex;
          justify-content: space-around;
          align-items: center;
          height: 4rem; /* h-16 */
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 1rem; /* rounded-2xl */
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          border: 1px solid var(--color-border-glass);
        }
        .icon-default {
          width: 1.5rem;
          height: 1.5rem;
        }
        
        /* --- 10. Footer --- */
        .app-footer {
          width: 100%;
          padding: 1rem;
          margin-top: 6rem;
          text-align: center;
          color: var(--color-text-dimmer);
          font-size: 0.875rem;
        }

        /* --- 11. HomePage --- */
        .page-content {
          width: 100%;
        }
        .hero-section {
          display: flex;
          min-height: 70vh;
          align-items: center;
          justify-content: center;
          padding: 4rem 0;
        }
        .home-hero-card {
          width: 91.666%; /* w-11/12 */
          max-width: 48rem; /* max-w-4xl */
          text-align: center;
        }
        .home-hero-title {
          font-size: 2.5rem; /* text-4xl */
          font-weight: 700;
          margin-bottom: 1.5rem;
          background: linear-gradient(to right, #f9a8d4, #c4b5fd);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .home-hero-intro {
          font-size: 1.125rem; /* text-lg */
          color: var(--color-text-dim);
          margin-bottom: 1.5rem;
          max-width: 36rem; /* max-w-2xl */
          margin-left: auto;
          margin-right: auto;
        }
        .home-hero-tts {
          background: var(--color-bg-glass);
          border-radius: 0.5rem;
          padding: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 2rem;
          max-width: 32rem; /* max-w-lg */
          margin-left: auto;
          margin-right: auto;
        }
        .home-hero-button {
          margin: 0 auto;
        }
        @media (min-width: 640px) {
          .home-hero-title {
            font-size: 3.75rem; /* sm:text-6xl */
          }
          .home-hero-intro {
            font-size: 1.25rem; /* sm:text-xl */
          }
          .home-hero-button {
            max-width: 20rem; /* sm:max-w-xs */
          }
        }
        .home-section {
          padding: 4rem 0;
        }
        .home-section .glass-card {
          width: 91.666%;
          max-width: 48rem;
          margin: 0 auto;
          text-align: center;
        }
        .section-title {
          font-size: 1.875rem; /* text-3xl */
          font-weight: 700;
          color: var(--color-text-white);
          margin-bottom: 1.5rem;
        }
        .section-text {
          font-size: 1.125rem; /* text-lg */
          color: var(--color-text-dim);
          margin-bottom: 1.5rem;
        }
        .section-text:last-of-type {
          margin-bottom: 0;
        }
        .contact-button-link {
          display: inline-block;
          width: 100%;
          margin-top: 2rem;
        }
        .home-contact-button {
          margin: 0 auto;
        }
        @media (min-width: 640px) {
          .section-title {
            font-size: 2.25rem; /* sm:text-4xl */
          }
          .contact-button-link {
            width: auto;
          }
          .home-contact-button {
            max-width: 20rem;
          }
        }
        
        /* --- 12. RegistrationPage --- */
        .page-center-container {
          flex-grow: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }
        .register-card {
          width: 91.666%;
          max-width: 28rem; /* max-w-md */
        }
        .register-card .section-title {
          text-align: center;
        }
        .register-intro {
          color: var(--color-text-dimmer);
          text-align: center;
          margin-bottom: 2rem;
        }
        .register-button {
          margin-top: 1rem;
        }
        
        /* --- 13. LegalAssistantPage --- */
        .chat-page-container {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          width: 100%;
        }
        .chat-card {
          width: 91.666%;
          max-width: 48rem; /* max-w-4xl */
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          margin: 0 auto;
          margin-bottom: 5rem; /* Space for mobile nav */
        }
        @media (min-width: 640px) {
          .chat-card {
            margin-bottom: 1rem;
          }
        }
        .chat-title {
          font-size: 1.5rem; /* text-2xl */
          font-weight: 700;
          text-align: center;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--color-border-glass);
        }
        
        .chat-history {
          flex-grow: 1;
          overflow-y: auto;
          padding-right: 0.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          /* Custom scrollbar */
          scrollbar-width: thin;
          scrollbar-color: var(--color-border-glass) transparent;
        }
        .chat-history::-webkit-scrollbar {
          width: 8px;
        }
        .chat-history::-webkit-scrollbar-track {
          background: transparent;
        }
        .chat-history::-webkit-scrollbar-thumb {
          background: var(--color-border-glass);
          border-radius: 4px;
        }
        .chat-history::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }
        
        .chat-message-wrapper {
          display: flex;
          flex-direction: column;
        }
        .chat-message-user {
          align-items: flex-end;
        }
        .chat-message-model {
          align-items: flex-start;
        }
        
        .chat-bubble {
          max-width: 80%;
          padding: 1rem;
          border-radius: 1rem;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
          word-wrap: break-word;
          white-space: pre-wrap;
        }
        .chat-message-user .chat-bubble {
          background: linear-gradient(to right, var(--color-pink), var(--color-purple));
          color: var(--color-text-white);
          border-bottom-right-radius: 0;
        }
        .chat-message-model .chat-bubble {
          background: var(--color-bg-glass);
          color: var(--color-text-white);
          border-bottom-left-radius: 0;
        }
        .chat-bubble-speaker {
          margin-top: 0.5rem;
          margin-left: -0.5rem;
          color: var(--color-text-label);
        }
        .chat-bubble-speaker:hover {
          background: rgba(255, 255, 255, 0.3);
        }
        
        .chat-sources {
          margin-top: 0.5rem;
          max-width: 80%;
        }
        .chat-sources-title {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--color-text-label);
          margin-bottom: 0.25rem;
        }
        .chat-sources-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .chat-source-link {
          font-size: 0.75rem;
          background: rgba(0, 0, 0, 0.2);
          color: var(--color-text-dim);
          padding: 0.25rem 0.5rem;
          border-radius: 9999px;
          transition: background 0.3s;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
        }
        .chat-source-link:hover {
          background: rgba(0, 0, 0, 0.4);
        }
        
        .loading-dots {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .loading-dot {
          width: 0.5rem;
          height: 0.5rem;
          background: var(--color-text-label);
          border-radius: 9999px;
          animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .loading-dot:nth-child(2) { animation-delay: 0.2s; }
        .loading-dot:nth-child(3) { animation-delay: 0.4s; }
        
        /* Chat Input */
        .chat-input-area {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--color-border-glass);
        }
        .chat-input-bar {
          display: flex;
          align-items: center;
          background: var(--color-bg-glass);
          border-radius: 9999px;
          border: 2px solid transparent;
          box-shadow: inset 0 1px 3px 0 rgba(0, 0, 0, 0.1);
          transition: border-color 0.3s;
        }
        .chat-input-bar:focus-within {
          border-color: var(--color-pink);
        }
        .chat-input {
          flex-grow: 1;
          padding: 1rem;
          background: transparent;
          color: var(--color-text-white);
        }
        .chat-input::placeholder {
          color: var(--color-text-dimmer);
        }
        .mic-icon {
          color: var(--color-text-white);
          width: 1.5rem;
          height: 1.5rem;
        }
        .mic-icon-listening {
          color: var(--color-pink);
          width: 1.5rem;
          height: 1.5rem;
          animation: pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        .chat-send-button {
          padding: 0.625rem; /* p-2.5 */
          border-radius: 9999px;
          color: var(--color-text-white);
          background: linear-gradient(to right, var(--color-pink), var(--color-purple));
          margin: 0.375rem; /* m-1.5 */
          transition: all 0.3s;
        }
        .chat-send-button:hover {
          opacity: 0.9;
          transform: scale(1.05);
        }
        .chat-send-button:disabled {
          opacity: 0.5;
          transform: scale(1);
          cursor: not-allowed;
        }
        .icon-send {
          width: 1.25rem;
          height: 1.25rem;
        }
        
        .chat-error-message {
          color: var(--color-text-label);
          font-size: 0.875rem;
          text-align: center;
          margin-top: 0.5rem;
        }
        
      `}</style>
    </div>
  );
}