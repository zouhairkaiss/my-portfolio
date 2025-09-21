import React, { useState, useEffect } from "react";

function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    // Intersection Observer pour animations d'entrée
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(prev => ({...prev, [entry.target.id]: true}));
        }
      });
    }, { threshold: 0.1 });

    // Observer toutes les sections
    document.querySelectorAll('.section').forEach(section => {
      observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          --accent-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          --success-gradient: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
          --warning-gradient: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
          --dark-gradient: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
          
          --bg-primary: #0a0e27;
          --bg-secondary: #1a1d35;
          --bg-card: rgba(255, 255, 255, 0.03);
          --text-primary: #ffffff;
          --text-secondary: #b8bcc8;
          --text-accent: #667eea;
          
          --shadow-glow: 0 0 40px rgba(102, 126, 234, 0.3);
          --shadow-card: 0 25px 50px rgba(0, 0, 0, 0.2);
          --shadow-hover: 0 35px 70px rgba(0, 0, 0, 0.4);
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
        .home-container {
          min-height: 100vh;
          position: relative;
        }

        /* Sections Générales */
        .section {
          padding: 100px 5%;
          position: relative;
          opacity: 0;
          transform: translateY(50px);
          transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .section.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Section Home */
        .home-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          background: radial-gradient(ellipse at center, rgba(102, 126, 234, 0.1) 0%, transparent 70%);
          position: relative;
          overflow: hidden;
        }

        /* Floating Particles */
        .home-section::before {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          background-image: 
            radial-gradient(2px 2px at 100px 50px, rgba(255,255,255,0.2), transparent),
            radial-gradient(2px 2px at 200px 150px, rgba(102, 126, 234, 0.3), transparent),
            radial-gradient(1px 1px at 300px 250px, rgba(240, 147, 251, 0.2), transparent),
            radial-gradient(1px 1px at 400px 100px, rgba(79, 172, 254, 0.2), transparent),
            radial-gradient(2px 2px at 500px 300px, rgba(255,255,255,0.1), transparent);
          background-size: 600px 400px;
          animation: particleFloat 25s linear infinite;
        }

        @keyframes particleFloat {
          from { transform: translateY(0) rotate(0deg); }
          to { transform: translateY(-100vh) rotate(360deg); }
        }

        /* Profile Image */
        .profile-img {
          width: 250px;
          height: 250px;
          border-radius: 50%;
          object-fit: cover;
          margin-bottom: 2rem;
          border: 4px solid transparent;
          background: var(--primary-gradient);
          padding: 4px;
          position: relative;
          animation: profilePulse 4s ease-in-out infinite, profileRotate 20s linear infinite;
          box-shadow: var(--shadow-glow);
          transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .profile-img:hover {
          transform: scale(1.1);
          box-shadow: 0 0 80px rgba(102, 126, 234, 0.5);
        }

        @keyframes profilePulse {
          0%, 100% { box-shadow: 0 0 40px rgba(102, 126, 234, 0.3); }
          50% { box-shadow: 0 0 80px rgba(102, 126, 234, 0.6); }
        }

        @keyframes profileRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Typography */
        .name {
          font-size: clamp(3rem, 8vw, 5rem);
          font-weight: 700;
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
          letter-spacing: -0.02em;
          position: relative;
          animation: textGlow 3s ease-in-out infinite alternate;
        }

        @keyframes textGlow {
          from { filter: drop-shadow(0 0 10px rgba(102, 126, 234, 0.3)); }
          to { filter: drop-shadow(0 0 30px rgba(102, 126, 234, 0.8)); }
        }

        .title {
          font-size: clamp(1.5rem, 4vw, 2.5rem);
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 2rem;
          position: relative;
          opacity: 0.9;
          animation: typewriter 3s steps(22) 1s both;
        }

        @keyframes typewriter {
          from { width: 0; }
          to { width: 100%; }
        }

        .bio {
          font-size: 1.2rem;
          line-height: 1.8;
          max-width: 800px;
          margin: 0 auto 3rem;
          color: var(--text-secondary);
          position: relative;
          padding: 2rem;
          background: var(--bg-card);
          backdrop-filter: blur(10px);
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: var(--shadow-card);
          transform: translateY(20px);
          animation: fadeInUp 1s ease 2s both;
        }

        /* Sections Styling */
        .formation-section,
        .langues-section,
        .projets-section {
          background: var(--bg-card);
          backdrop-filter: blur(20px);
          border-radius: 32px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          margin: 4rem 5%;
          box-shadow: var(--shadow-card);
          position: relative;
          overflow: hidden;
          transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .formation-section:hover,
        .langues-section:hover,
        .projets-section:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-hover);
        }

        .formation-section::before {
          background: var(--secondary-gradient);
        }

        .langues-section::before {
          background: var(--accent-gradient);
        }

        .projets-section::before {
          background: var(--success-gradient);
        }

        .formation-section::before,
        .langues-section::before,
        .projets-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          border-radius: 32px 32px 0 0;
        }

        .section h2 {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 700;
          margin-bottom: 2rem;
          position: relative;
          display: inline-block;
        }

        .formation-section h2 {
          background: var(--secondary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .langues-section h2 {
          background: var(--accent-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .projets-section h2 {
          background: var(--success-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .section p {
          font-size: 1.1rem;
          line-height: 1.8;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        /* Projects Cards */
        .projects-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .project-card {
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(15px);
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 1.5rem;
          position: relative;
          overflow: hidden;
          transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          cursor: pointer;
          group: hover;
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          transition: left 0.6s ease;
        }

        .project-card:hover {
          transform: translateY(-15px) scale(1.02);
          box-shadow: 0 40px 80px rgba(0, 0, 0, 0.3);
          border-color: rgba(102, 126, 234, 0.5);
        }

        .project-card:hover::before {
          left: 100%;
        }

        .project-card img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 12px;
          margin-bottom: 1rem;
          transition: all 0.5s ease;
          background: var(--dark-gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          font-size: 3rem;
        }

        .project-card:hover img {
          transform: scale(1.05);
        }

        .project-card p {
          font-weight: 600;
          color: var(--text-primary);
          text-align: center;
          margin: 0;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .section {
            padding: 60px 3%;
          }

          .home-section {
            padding: 40px 3%;
          }

          .profile-img {
            width: 200px;
            height: 200px;
          }

          .bio {
            padding: 1.5rem;
            font-size: 1rem;
          }

          .formation-section,
          .langues-section,
          .projets-section {
            margin: 2rem 3%;
            padding: 60px 3%;
          }

          .projects-cards {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .projects-cards {
            margin-top: 2rem;
          }

          .project-card {
            padding: 1rem;
          }

          .project-card img {
            height: 150px;
            font-size: 2rem;
          }
        }

        /* Advanced Animations */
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

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* Scroll Reveal Animation Classes */
        .formation-section.visible {
          animation: slideInLeft 1s ease both;
        }

        .langues-section.visible {
          animation: slideInRight 1s ease both;
        }

        .projets-section.visible {
          animation: fadeInUp 1s ease both;
        }

        .project-card.visible {
          animation: fadeInUp 0.8s ease both;
        }

        .project-card:nth-child(1).visible { animation-delay: 0.1s; }
        .project-card:nth-child(2).visible { animation-delay: 0.2s; }
        .project-card:nth-child(3).visible { animation-delay: 0.3s; }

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
      `}</style>

      <div className="home-container">
        {/* Header Section */}
        <section 
          id="home" 
          className={`section home-section ${isVisible.home ? 'visible' : ''}`}
        >
         <img src="/imagedyali.jpeg" alt="Zouhair Kaiss" className="profile-img" />

          <h1 className="name">ZOUHAIR KAISS</h1>
          <h2 className="title">FULL STACK DÉVELOPPEUR</h2>

          <p className="bio">
            Full Stack Développeur passionné, détient Bac+2 en développement
            informatique option Full Stack. Capable de concevoir, de développer
            et de maintenir des applications web modernes, et d'assurer la
            qualité du front-end et du back-end.
          </p>
        </section>

        {/* Formation Section */}
        <section 
          id="formation" 
          className={`section formation-section ${isVisible.formation ? 'visible' : ''}`}
        >
          <h2>FORMATION</h2>
          <p>
            BAC+2 EN DÉVELOPPEMENT INFORMATIQUE - OPTION FULL STACK<br/>
            INSTITUT SPÉCIALISÉ DE TECHNOLOGIE APPLIQUÉE (ISTA), CASABLANCA
          </p>
        </section>

        {/* Langues Section */}
        <section 
          id="langues" 
          className={`section langues-section ${isVisible.langues ? 'visible' : ''}`}
        >
          <h2>LANGUES PARLÉES</h2>
          <p>
            Arabe : langue maternelle<br/>
            Français : Courant
          </p>
        </section>

        {/* Projets Section */}
        <section 
          id="projets" 
          className={`section projets-section ${isVisible.projets ? 'visible' : ''}`}
        >
          <h2>PROJET PERSONNEL</h2>
          <p>
            Plateforme d'apprentissage en ligne : Création du site Web éducatif pour la publication des cours de programmation en ligne avec des vidéos et des tests interactifs.
            Création pour les utilisateurs d'un système de certification après réussite des évaluations.
            Gestion complète du contenu 2025 ajout de ses cours, vidéos et quiz, génération de certificats.
          </p>

          <div className="projects-cards">
            <div className={`project-card ${isVisible.projets ? 'visible' : ''}`}>
              <img src="/etudaint.jpeg"  alt="Projet 1" />
              <p>Interface des étudiants</p>
            </div>
            <div className={`project-card ${isVisible.projets ? 'visible' : ''}`}>
              <img src="/foramteur.jpeg" alt="Projet 2" />
              <p>Interface des formateurs </p>
            </div>
            <div className={`project-card ${isVisible.projets ? 'visible' : ''}`}>
              <img src="/carlage.png" alt="Projet 2" />
              <p>Application web de commerce</p>
            </div>
           
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;
