import React, { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.contact-card, .info-card').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !title || !message) {
      setSuccess("❌ Veuillez remplir tous les champs.");
      setTimeout(() => setSuccess(""), 3000);
      return;
    }

    const templateParams = { name, email, title, message, time: new Date().toLocaleString() };

    emailjs.send(
      "service_e1jav7r",
      "template_g2c299r",
      templateParams,
      "jr2l41ULUX2XpH8X_"
    ).then(
      (response) => {
        console.log("SUCCESS!", response.status, response.text);
        setSuccess("✅ Message envoyé avec succès !");
        setName(""); setEmail(""); setTitle(""); setMessage("");
        setTimeout(() => setSuccess(""), 5000);
      },
      (err) => {
        console.error("FAILED...", err);
        setSuccess("❌ Erreur lors de l'envoi du message.");
      }
    );
  };

  const contactInfo = [
    { icon: "📧", title: "Email", value: "zouhairkaiss1960@gmail.com", description: "N'hésitez pas à m'écrire" },
    { icon: "📱", title: "Téléphone", value: "06 38 06 22 73", description: "Disponible du lundi au vendredi" },
    { icon: "📍", title: "Localisation", value: "Casablanca, Maroc", description: "Disponible pour rencontres" },
    { icon: "💼", title: "LinkedIn", value: "Zouhair Kaiss", description: "Connectons-nous professionnellement" }
  ];

  return (
    <>
     <style>{`
     @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --accent-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  --success-gradient: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  
  --bg-primary: #0a0e27;
  --bg-secondary: #1a1d35;
  --bg-card: rgba(255, 255, 255, 0.03);
  --text-primary: #ffffff;
  --text-secondary: #b8bcc8;
  --text-accent: #667eea;
  
  --shadow-card: 0 25px 50px rgba(0, 0, 0, 0.2);
  --shadow-hover: 0 35px 70px rgba(0, 0, 0, 0.4);
  --border-glass: rgba(255, 255, 255, 0.1);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
  overflow-x: hidden;
}

/* Animated Background */
body::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    radial-gradient(circle at 20% 80%, rgba(102, 126, 234, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(240, 147, 251, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 40% 40%, rgba(79, 172, 254, 0.05) 0%, transparent 50%);
  z-index: -1;
  animation: backgroundFloat 20s ease-in-out infinite;
}

@keyframes backgroundFloat {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(-20px, -20px) rotate(1deg); }
  66% { transform: translate(20px, -10px) rotate(-1deg); }
}

/* Container Principal */
.contact-container {
  min-height: 100vh;
  padding: 120px 5% 80px !important;
  max-width: 1400px;
  margin: 0 auto;
  font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif !important;
}

.contact-container h1 {
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 800;
  text-align: center;
  margin-bottom: 1rem;
  background: var(--primary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  animation: textGlow 3s ease-in-out infinite alternate;
}

.contact-container h1::after {
  content: '';
  position: absolute;
  bottom: -15px;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 4px;
  background: var(--primary-gradient);
  border-radius: 2px;
}

@keyframes textGlow {
  from { filter: drop-shadow(0 0 10px rgba(102, 126, 234, 0.3)); }
  to { filter: drop-shadow(0 0 30px rgba(102, 126, 234, 0.8)); }
}

.contact-container > p {
  text-align: center;
  font-size: 1.2rem;
  color: var(--text-secondary);
  margin-bottom: 4rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

/* Contact Info Cards */
.contact-info {
  display: flex !important;
  gap: 1.5rem !important;
  flex-wrap: wrap !important;
  justify-content: center;
  margin-bottom: 4rem;
}

.info-card {
  flex: 1 1 250px !important;
  min-width: 250px;
  padding: 2rem !important;
  background: var(--bg-card);
  backdrop-filter: blur(20px);
  border: 1px solid var(--border-glass) !important;
  border-radius: 20px !important;
  text-align: center;
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  box-shadow: var(--shadow-card);
}

.info-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
  transition: left 0.6s ease;
}

.info-card:hover::before {
  left: 100%;
}

.info-card:hover {
  transform: translateY(-10px);
  border-color: rgba(102, 126, 234, 0.5);
  box-shadow: var(--shadow-hover);
}

.info-card div:first-child {
  font-size: 2.5rem !important;
  margin-bottom: 1rem;
  display: block;
}

.info-card h3 {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.info-card p {
  font-size: 1rem;
  color: var(--text-accent);
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.info-card small {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

/* Main Layout */
.contact-layout {
  display: flex !important;
  gap: 3rem !important;
  margin-top: 3rem !important;
  flex-wrap: wrap !important;
  align-items: start;
}

/* Contact Cards */
.contact-card {
  flex: 1 1 400px !important;
  min-width: 350px;
  padding: 3rem !important;
  background: var(--bg-card);
  backdrop-filter: blur(20px);
  border: 1px solid var(--border-glass) !important;
  border-radius: 24px !important;
  box-shadow: var(--shadow-card);
  transition: all 0.4s ease;
}

.contact-card:hover {
  transform: translateY(-5px);
  border-color: rgba(102, 126, 234, 0.3);
  box-shadow: var(--shadow-hover);
}

/* Left Column Titles */
.form-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.form-description p {
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: 1rem !important;
}

.form-description strong {
  color: var(--text-primary);
}

/* Right Column - Form */
.contact-card h2 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  background: var(--secondary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Form Styling */
form {
  display: flex !important;
  flex-direction: column !important;
  gap: 1.5rem !important;
}

input,
textarea {
  width: 100%;
  padding: 1rem 1.5rem !important;
  border: 1px solid var(--border-glass) !important;
  border-radius: 12px !important;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  color: var(--text-primary);
  font-size: 1rem;
  transition: all 0.3s ease;
  font-family: inherit;
}

input::placeholder,
textarea::placeholder {
  color: var(--text-secondary);
}

input:focus,
textarea:focus {
  outline: none;
  border-color: var(--text-accent);
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  background: rgba(255, 255, 255, 0.08);
}

textarea {
  min-height: 120px;
  resize: vertical;
}

/* Submit Button */
button[type="submit"] {
  width: 100%;
  padding: 1rem 2rem !important;
  border: none;
  border-radius: 12px !important;
  background: var(--primary-gradient) !important;
  color: white !important;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer !important;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  text-transform: uppercase;
  letter-spacing: 1px;
}

button[type="submit"]::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.6s ease;
}

button[type="submit"]:hover::before {
  left: 100%;
}

button[type="submit"]:hover {
  transform: translateY(-2px);
  box-shadow: 0 15px 35px rgba(102, 126, 234, 0.4);
}

/* Success Message */
form p {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 12px;
  text-align: center;
  font-weight: 500;
  animation: slideIn 0.5s ease;
}

form p[style*="#4caf50"] {
  background: rgba(67, 233, 123, 0.1);
  border: 1px solid rgba(67, 233, 123, 0.3);
  color: #43e97b !important;
}

form p[style*="#f44336"] {
  background: rgba(240, 147, 251, 0.1);
  border: 1px solid rgba(240, 147, 251, 0.3);
  color: #f093fb !important;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Responsive Design */
@media (max-width: 1024px) {
  .contact-layout {
    flex-direction: column;
    gap: 2rem !important;
  }
  
  .contact-card {
    min-width: auto;
  }
}

@media (max-width: 768px) {
  .contact-container {
    padding: 100px 3% 60px !important;
  }

  .contact-info {
    flex-direction: column;
    align-items: center;
  }

  .info-card {
    flex: none !important;
    width: 100%;
    max-width: 300px;
    min-width: auto;
    padding: 1.5rem !important;
  }

  .contact-card {
    padding: 2rem !important;
    min-width: auto;
  }

  .form-title,
  .contact-card h2 {
    font-size: 1.7rem;
  }
}

@media (max-width: 480px) {
  .contact-container {
    padding: 80px 1rem 40px !important;
  }

  .contact-container h1 {
    font-size: 2rem;
  }

  .info-card {
    padding: 1.2rem !important;
  }

  .contact-card {
    padding: 1.5rem !important;
  }

  .form-title,
  .contact-card h2 {
    font-size: 1.5rem;
  }

  .info-card div:first-child {
    font-size: 2rem !important;
  }

  input,
  textarea {
    padding: 0.8rem 1.2rem !important;
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--bg-secondary);
}

::-webkit-scrollbar-thumb {
  background: var(--primary-gradient);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  opacity: 0.8;
}

/* Animation Classes */
.info-card.visible {
  animation: fadeInUp 0.6s ease forwards;
}

.contact-card.visible {
  animation: fadeInUp 0.8s ease forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Staggered Animation */
.info-card:nth-child(1).visible { animation-delay: 0.1s; }
.info-card:nth-child(2).visible { animation-delay: 0.2s; }
.info-card:nth-child(3).visible { animation-delay: 0.3s; }
.info-card:nth-child(4).visible { animation-delay: 0.4s; }
     `}</style>
   
    <div className="contact-container" style={{ padding: "3rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Contactez-moi</h1>
      <p>N'hésitez pas à me contacter pour discuter de vos projets ou pour toute collaboration. Je vous répondrai rapidement !</p>

      {/* Contact Info Cards */}
      <div className="contact-info" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {contactInfo.map((info, index) => (
          <div 
            key={index} 
            id={`info-${index}`} 
            className={`info-card ${isVisible[`info-${index}`] ? 'visible' : ''}`}
            style={{ flex: "1 1 200px", padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}
          >
            <div style={{ fontSize: "24px" }}>{info.icon}</div>
            <h3>{info.title}</h3>
            <p>{info.value}</p>
            <small>{info.description}</small>
          </div>
        ))}
      </div>

      {/* Main Layout */}
      <div className="contact-layout" style={{ display: "flex", gap: "2rem", marginTop: "2rem", flexWrap: "wrap" }}>
        {/* Left Column - Additional Info */}
        <div className={`contact-card ${isVisible['info-section'] ? 'visible' : ''}`} id="info-section" style={{ flex: "1 1 300px", padding: "2rem", border: "1px solid #ccc", borderRadius: "8px" }}>
          <h2 className="form-title">Pourquoi me contacter ?</h2>
          <div className="form-description">
            <p style={{ marginBottom: '1rem' }}>🚀 <strong>Développement Full Stack</strong> : Applications web modernes et performantes</p>
            <p style={{ marginBottom: '1rem' }}>🎨 <strong>UI/UX Design</strong> : Interfaces utilisateur intuitives et attractives</p>
            <p style={{ marginBottom: '1rem' }}>📱 <strong>Responsive Design</strong> : Sites adaptatifs pour tous les écrans</p>
            <p style={{ marginBottom: '1rem' }}>⚡ <strong>Performance</strong> : Optimisation SEO et vitesse de chargement</p>
            <p style={{ marginBottom: '1rem' }}>🔧 <strong>Maintenance</strong> : Support technique et évolutions continues</p>
            <p>💼 <strong>Collaboration</strong> : Approche professionnelle et communication claire</p>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div className={`contact-card ${isVisible['contact-form'] ? 'visible' : ''}`} id="contact-form" style={{ flex: "1 1 300px", padding: "2rem", border: "1px solid #ccc", borderRadius: "8px" }}>
          <h2>Envoyez-moi un message</h2>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <input type="text" placeholder="Nom complet" value={name} onChange={e => setName(e.target.value)} required style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #ccc" }} />
            <input type="email" placeholder="Adresse email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #ccc" }} />
            <input type="text" placeholder="Sujet" value={title} onChange={e => setTitle(e.target.value)} required style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #ccc" }} />
            <textarea placeholder="Votre message..." value={message} onChange={e => setMessage(e.target.value)} required style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #ccc" }} />
            <button type="submit" style={{ padding: "0.8rem", borderRadius: "8px", cursor: "pointer", backgroundColor: "#4caf50", color: "#fff", border: "none" }}>Envoyer</button>
            {success && <p style={{ color: success.includes('✅') ? "#4caf50" : "#f44336" }}>{success}</p>}
          </form>
        </div>
      </div>
    </div>
 </> ); 
}

export default Contact;
