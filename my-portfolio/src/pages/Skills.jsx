import React, { useState, useEffect } from "react";

function Skills() {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(prev => ({...prev, [entry.target.id]: true}));
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.skill-card, .experience-card').forEach(element => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const skillsData = {
    languages: [
      { name: "HTML5", icon: "🌐", color: "#e34f26" },
      { name: "CSS3", icon: "🎨", color: "#1572b6" },
      { name: "JavaScript (ES6+)", icon: "⚡", color: "#f7df1e" },
      { name: "PHP", icon: "🐘", color: "#777bb4" },
      { name: "SQL", icon: "🗄️", color: "#336791" }
    ],
    frameworks: [
      { name: "React.js", icon: "⚛️", color: "#61dafb" },
      { name: "Laravel", icon: "🏗️", color: "#ff2d20" },
      { name: "Bootstrap", icon: "🅱️", color: "#7952b3" },
      { name: "Tailwind CSS", icon: "🎨", color: "#06b6d4" }
    ],
    databases: [
      { name: "MySQL", icon: "🐬", color: "#4479a1" },
      { name: "MongoDB", icon: "🍃", color: "#47a248" },
      { name: "Supabase", icon: "⚡", color: "#3ecf8e" }
    ],
    tools: [
      { name: "Git/GitHub", icon: "📚", color: "#f05032" },
      { name: "VS Code", icon: "💻", color: "#007acc" },
      { name: "Postman", icon: "📮", color: "#ff6c37" },
      { name: "XAMPP", icon: "🔧", color: "#fb7a24" }
    ]
  };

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
        .skills-container {
          min-height: 100vh;
          padding: 120px 5% 80px;
          max-width: 1400px;
          margin: 0 auto;
        }

        /* Section Titles */
        .section-title {
          font-size: clamp(2.5rem, 6vw, 4rem);
          font-weight: 800;
          text-align: center;
          margin-bottom: 4rem;
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          position: relative;
          animation: textGlow 3s ease-in-out infinite alternate;
        }

        .section-title::after {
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

        /* Skills Categories */
        .skills-category {
          margin-bottom: 4rem;
        }

        .category-title {
          font-size: 1.8rem;
          font-weight: 600;
          margin-bottom: 2rem;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .category-icon {
          width: 50px;
          height: 50px;
          background: var(--accent-gradient);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }

        /* Skills Grid */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        /* Skill Cards */
        .skill-card {
          background: var(--bg-card);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glass);
          border-radius: 16px;
          padding: 1.5rem;
          position: relative;
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          cursor: pointer;
          opacity: 0;
          transform: translateY(30px);
        }

        .skill-card.visible {
          opacity: 1;
          transform: translateY(0);
          animation: fadeInUp 0.6s ease forwards;
        }

        .skill-card:hover {
          transform: translateY(-8px);
          border-color: rgba(102, 126, 234, 0.5);
          box-shadow: var(--shadow-hover);
        }

        .skill-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          transition: left 0.6s ease;
        }

        .skill-card:hover::before {
          left: 100%;
        }

        .skill-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          display: block;
        }

        .skill-name {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin: 0;
        }

        /* Development Skills */
        .dev-skills {
          background: var(--bg-card);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glass);
          border-radius: 20px;
          padding: 2.5rem;
          margin-bottom: 4rem;
        }

        .dev-skills ul {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 1rem;
        }

        .dev-skills li {
          padding: 1rem 0;
          border-left: 3px solid transparent;
          padding-left: 1.5rem;
          position: relative;
          transition: all 0.3s ease;
          color: var(--text-secondary);
        }

        .dev-skills li::before {
          content: '✨';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1.2rem;
        }

        .dev-skills li:hover {
          border-left-color: var(--text-accent);
          color: var(--text-primary);
          transform: translateX(10px);
        }

        /* Experience Section */
        .experience-card {
          background: var(--bg-card);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glass);
          border-radius: 20px;
          padding: 2.5rem;
          margin-bottom: 2rem;
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.4s ease;
        }

        .experience-card.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .experience-card:hover {
          transform: translateY(-5px);
          border-color: rgba(240, 147, 251, 0.5);
          box-shadow: var(--shadow-hover);
        }

        .experience-title {
          font-size: 1.5rem;
          font-weight: 700;
          background: var(--secondary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .experience-period {
          color: var(--text-accent);
          font-weight: 600;
          margin-bottom: 1.5rem;
          font-size: 1rem;
        }

        .experience-card ul {
          list-style: none;
          margin-top: 1rem;
        }

        .experience-card li {
          padding: 0.5rem 0;
          padding-left: 2rem;
          position: relative;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .experience-card li::before {
          content: '▶';
          position: absolute;
          left: 0;
          top: 0.5rem;
          color: var(--text-accent);
          font-size: 0.8rem;
        }

        /* Animations */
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

        /* Responsive Design */
        @media (max-width: 768px) {
          .skills-container {
            padding: 100px 3% 60px;
          }

          .skills-grid {
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1rem;
          }

          .dev-skills ul {
            grid-template-columns: 1fr;
          }

          .category-title {
            font-size: 1.5rem;
          }

          .skill-card {
            padding: 1.2rem;
          }

          .dev-skills,
          .experience-card {
            padding: 1.8rem;
          }
        }

        @media (max-width: 480px) {
          .skills-container {
            padding: 80px 1rem 40px;
          }

          .skills-grid {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 2rem;
          }

          .category-title {
            font-size: 1.3rem;
          }

          .skill-card {
            padding: 1rem;
          }

          .skill-icon {
            font-size: 2rem;
          }

          .dev-skills,
          .experience-card {
            padding: 1.5rem;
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

        /* Staggered Animation */
        .skill-card:nth-child(1).visible { animation-delay: 0.1s; }
        .skill-card:nth-child(2).visible { animation-delay: 0.2s; }
        .skill-card:nth-child(3).visible { animation-delay: 0.3s; }
        .skill-card:nth-child(4).visible { animation-delay: 0.4s; }
        .skill-card:nth-child(5).visible { animation-delay: 0.5s; }
      `}</style>

      <div className="skills-container">
          {/* Development Skills */}
        <h1 className="section-title">COMPÉTENCES EN DÉVELOPPEMENT</h1>
        <div className="dev-skills">
          <ul>
            <li>Responsive et développement Front-End optimisé</li>
            <li>Développement Back-End avec API REST avec gestion</li>
            <li>Intégration de bases de données et gestion des relations</li>
            <li>Créer des plateformes Web dynamiques avec authentification</li>
            <li>Systèmes de gestion du contenu avec modèle CRUD</li>
            <li>Performance et optimisation de base du référencement SEO</li>
          </ul>
        </div>
        {/* Technical Skills Section */}
        <h1 className="section-title">COMPÉTENCES TECHNIQUES</h1>

        {/* Languages */}
        <div className="skills-category">
          <h2 className="category-title">
            <div className="category-icon">💻</div>
            Langages de programmation
          </h2>
          <div className="skills-grid">
            {skillsData.languages.map((skill, index) => (
              <div 
                key={index}
                id={`lang-${index}`}
                className={`skill-card ${isVisible[`lang-${index}`] ? 'visible' : ''}`}
              >
                <div className="skill-icon">{skill.icon}</div>
                <p className="skill-name">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Frameworks */}
        <div className="skills-category">
          <h2 className="category-title">
            <div className="category-icon">🏗️</div>
            Frameworks & bibliothèques
          </h2>
          <div className="skills-grid">
            {skillsData.frameworks.map((skill, index) => (
              <div 
                key={index}
                id={`framework-${index}`}
                className={`skill-card ${isVisible[`framework-${index}`] ? 'visible' : ''}`}
              >
                <div className="skill-icon">{skill.icon}</div>
                <p className="skill-name">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Databases */}
        <div className="skills-category">
          <h2 className="category-title">
            <div className="category-icon">🗄️</div>
            Bases de données
          </h2>
          <div className="skills-grid">
            {skillsData.databases.map((skill, index) => (
              <div 
                key={index}
                id={`db-${index}`}
                className={`skill-card ${isVisible[`db-${index}`] ? 'visible' : ''}`}
              >
                <div className="skill-icon">{skill.icon}</div>
                <p className="skill-name">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="skills-category">
          <h2 className="category-title">
            <div className="category-icon">🔧</div>
            Outils & environnements
          </h2>
          <div className="skills-grid">
            {skillsData.tools.map((skill, index) => (
              <div 
                key={index}
                id={`tool-${index}`}
                className={`skill-card ${isVisible[`tool-${index}`] ? 'visible' : ''}`}
              >
                <div className="skill-icon">{skill.icon}</div>
                <p className="skill-name">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>

      

        {/* Experience */}
        <h1 className="section-title">EXPÉRIENCE</h1>
        
        <div 
          id="exp-1"
          className={`experience-card ${isVisible['exp-1'] ? 'visible' : ''}`}
        >
          <h2 className="experience-title">STAGIAIRE EN DÉVELOPPEMENT WEB</h2>
          <p className="experience-period">Société de carrelage (1 mois, 2024)</p>
          <ul>
            <li>Création du site Web pour la vente et la présentation des produits de carrelage</li>
            <li>Aide à remplir et mettre à jour les données clients et produits</li>
            <li>Gestion des flux d'entrée et de sortie de carrelage</li>
          </ul>
        </div>

        <div 
          id="exp-2"
          className={`experience-card ${isVisible['exp-2'] ? 'visible' : ''}`}
        >
          <h2 className="experience-title">EXPÉRIENCE COMMERCE</h2>
          <p className="experience-period">7 mois d'expérience en ligne et hors-ligne</p>
          <ul>
            <li>Vente des produits et leur promotion dans diverses plateformes en ligne</li>
            <li>Réservation des commandes et contact direct avec les clients, en ligne ou physiquement dans les magasins</li>
            <li>Compétences en service client et opération de vente</li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Skills;