import React, { useState, useEffect, useRef } from 'react';
import { Camera, Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code, Brain, Shield, Layout, ChevronDown, Download, Moon, Sun, Sparkles } from 'lucide-react';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [bgAnimation, setBgAnimation] = useState('waves'); // 'particles', 'waves', 'matrix', 'geometric', 'stars'
  const canvasRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Canvas Animation Effects
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animationFrameId;
    let particles = [];

    // Resize handler
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Initialize particles based on animation type
    const initParticles = () => {
      particles = [];
      const count = bgAnimation === 'stars' ? 150 : bgAnimation === 'matrix' ? 50 : 80;
      
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * (bgAnimation === 'stars' ? 2 : 3) + 1,
          vx: (Math.random() - 0.5) * (bgAnimation === 'matrix' ? 0 : 0.5),
          vy: bgAnimation === 'matrix' ? Math.random() * 2 + 1 : (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.3,
          hue: Math.random() * 60 + 260, // Purple to pink range
          char: String.fromCharCode(0x30A0 + Math.random() * 96) // Matrix characters
        });
      }
    };

    initParticles();

    // Wave Animation
    const drawWaves = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const waves = [
        { amplitude: 50, frequency: 0.01, speed: 0.0005, offset: 0, opacity: 0.1 },
        { amplitude: 70, frequency: 0.008, speed: 0.0003, offset: 100, opacity: 0.08 },
        { amplitude: 40, frequency: 0.012, speed: 0.0007, offset: 200, opacity: 0.12 }
      ];

      waves.forEach((wave, index) => {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2);

        for (let x = 0; x < canvas.width; x++) {
          const y = canvas.height / 2 + 
                    Math.sin(x * wave.frequency + time * wave.speed) * wave.amplitude +
                    wave.offset;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, `hsla(${280 + index * 10}, 70%, 60%, ${wave.opacity})`);
        gradient.addColorStop(1, `hsla(${320 + index * 10}, 70%, 60%, ${wave.opacity})`);
        
        ctx.fillStyle = gradient;
        ctx.fill();
      });
    };

    // Particle Animation (Floating particles with connections)
    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach((particle, i) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${particle.hue}, 70%, 60%, ${particle.opacity})`;
        ctx.fill();

        // Draw connections
        particles.slice(i + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.strokeStyle = `hsla(${particle.hue}, 70%, 60%, ${(1 - distance / 150) * 0.2})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });
    };

    // Matrix Rain Animation
    const drawMatrix = () => {
      ctx.fillStyle = darkMode ? 'rgba(10, 14, 39, 0.05)' : 'rgba(255, 255, 255, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        ctx.font = '15px monospace';
        ctx.fillStyle = `hsla(${particle.hue}, 70%, 60%, ${particle.opacity})`;
        ctx.fillText(particle.char, particle.x, particle.y);

        particle.y += particle.vy;
        
        if (particle.y > canvas.height) {
          particle.y = 0;
          particle.x = Math.random() * canvas.width;
        }

        // Random character change
        if (Math.random() > 0.95) {
          particle.char = String.fromCharCode(0x30A0 + Math.random() * 96);
        }
      });
    };

    // Geometric Pattern Animation
    const drawGeometric = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gridSize = 60;
      const cols = Math.ceil(canvas.width / gridSize);
      const rows = Math.ceil(canvas.height / gridSize);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gridSize;
          const y = j * gridSize;
          
          const distance = Math.sqrt(
            Math.pow(x - canvas.width / 2, 2) + 
            Math.pow(y - canvas.height / 2, 2)
          );
          
          const wave = Math.sin(distance * 0.01 - time * 0.001) * 0.5 + 0.5;
          const hue = 260 + (distance * 0.1) % 60;
          
          ctx.save();
          ctx.translate(x + gridSize / 2, y + gridSize / 2);
          ctx.rotate(time * 0.0005 + distance * 0.001);
          
          ctx.beginPath();
          ctx.rect(-gridSize / 4, -gridSize / 4, gridSize / 2, gridSize / 2);
          ctx.strokeStyle = `hsla(${hue}, 70%, 60%, ${wave * 0.3})`;
          ctx.lineWidth = 2;
          ctx.stroke();
          
          ctx.restore();
        }
      }
    };

    // Stars with Twinkling
    const drawStars = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        // Twinkling effect
        particle.opacity += (Math.random() - 0.5) * 0.03;
        particle.opacity = Math.max(0.1, Math.min(0.9, particle.opacity));

        // Draw star
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.radius * 3
        );
        gradient.addColorStop(0, `hsla(${particle.hue}, 70%, 80%, ${particle.opacity})`);
        gradient.addColorStop(1, `hsla(${particle.hue}, 70%, 60%, 0)`);
        
        ctx.fillStyle = gradient;
        ctx.fill();

        // Small position drift
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
      });
    };

    // Animation loop
    let startTime = Date.now();
    const animate = () => {
      const currentTime = Date.now() - startTime;

      switch (bgAnimation) {
        case 'waves':
          drawWaves(currentTime);
          break;
        case 'particles':
          drawParticles();
          break;
        case 'matrix':
          drawMatrix();
          break;
        case 'geometric':
          drawGeometric(currentTime);
          break;
        case 'stars':
          drawStars();
          break;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [bgAnimation, darkMode]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const projects = [
    {
      title: "AI Resume Analyzer",
      featured: true,
      description: "AI-powered resume analysis system that evaluates resumes against job descriptions using NLP techniques",
      features: [
        "Resume parsing with 90%+ accuracy",
        "Job description matching",
        "Skills gap analysis",
        "Actionable improvement recommendations"
      ],
      tech: ["Python", "NLP", "Machine Learning", "Text Processing"],
      stats: { accuracy: "90%+", speed: "< 2s" },
      github: "#",
      demo: "#",
      icon: <Brain className="w-8 h-8" />
    },
    {
      title: "Fake Profile Detection",
      description: "ML-based system to identify fake social media profiles using behavioral patterns and metadata analysis",
      tech: ["Python", "ML", "Data Analysis", "Feature Engineering"],
      github: "#",
      icon: <Shield className="w-6 h-6" />
    },
    {
      title: "Web Vulnerability Scanner",
      description: "Security scanner detecting SQL Injection and XSS vulnerabilities through HTTP request analysis",
      tech: ["Python", "Security", "HTTP", "Pattern Detection"],
      github: "#",
      icon: <Shield className="w-6 h-6" />
    },
    {
      title: "Penetration Testing Toolkit",
      description: "Modular security tools including port scanner, directory brute-forcer, and authentication testing",
      tech: ["Python", "Networking", "Automation", "Security"],
      github: "#",
      icon: <Code className="w-6 h-6" />
    }
  ];

  const experiences = [
    {
      role: "Full Stack Developer Intern",
      company: "Mech-tech",
      period: "2025",
      description: "Developed and maintained features using Python and Django, debugged backend modules, and collaborated using Git"
    },
    {
      role: "Software Intern",
      company: "Hifi11 Technologies",
      period: "May 2025",
      description: "Assisted in full-stack development, tested applications, and gained exposure to agile workflows"
    }
  ];

  const skills = {
    "Languages": ["Python", "JavaScript", "HTML5", "CSS3", "SQL"],
    "Frameworks": ["Django", "REST APIs", "Bootstrap", "Tailwind CSS"],
    "Tools": ["Git", "GitHub", "VS Code", "Linux"],
    "Concepts": ["OOP", "Data Structures", "Machine Learning", "Cybersecurity"]
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'}`}>
      {/* Canvas Background Animation */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ opacity: darkMode ? 0.6 : 0.4 }}
      />

      {/* Background Animation Selector */}
      <div className="fixed top-20 right-6 z-50 flex flex-col gap-2">
        {['waves', 'particles', 'matrix', 'geometric', 'stars'].map((anim) => (
          <button
            key={anim}
            onClick={() => setBgAnimation(anim)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              bgAnimation === anim
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-110'
                : darkMode
                ? 'bg-slate-800/80 text-gray-300 hover:bg-slate-700'
                : 'bg-white/80 text-gray-700 hover:bg-gray-100'
            } backdrop-blur-sm border ${darkMode ? 'border-purple-500/20' : 'border-purple-200'}`}
          >
            {anim.charAt(0).toUpperCase() + anim.slice(1)}
          </button>
        ))}
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? (darkMode ? 'bg-slate-900/90 backdrop-blur-md shadow-lg' : 'bg-white/90 backdrop-blur-md shadow-lg') : ''}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className={`text-2xl font-bold ${darkMode ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400' : 'text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600'}`}>
            VS
          </div>
          <div className="flex items-center gap-6">
            <a href="#home" className={`hover:text-purple-400 transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Home</a>
            <a href="#projects" className={`hover:text-purple-400 transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Projects</a>
            <a href="#experience" className={`hover:text-purple-400 transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Experience</a>
            <a href="#contact" className={`hover:text-purple-400 transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Contact</a>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full ${darkMode ? 'bg-slate-800 text-yellow-400' : 'bg-gray-200 text-gray-700'} hover:scale-110 transition-transform`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative px-6">
        <div className="max-w-4xl text-center z-10">
          <div className="mb-6 animate-bounce">
            <div className={`w-32 h-32 mx-auto rounded-full ${darkMode ? 'bg-gradient-to-br from-purple-500 to-pink-500' : 'bg-gradient-to-br from-purple-400 to-pink-400'} flex items-center justify-center text-4xl font-bold ${darkMode ? 'text-white' : 'text-white'} shadow-2xl hover:scale-110 transition-transform duration-300`}>
              VS
            </div>
          </div>
          
          <h1 className={`text-6xl md:text-7xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'} animate-fade-in`}>
            VIGNESHWARAN S
          </h1>
          
          <div className={`text-xl md:text-2xl mb-8 ${darkMode ? 'text-purple-300' : 'text-purple-600'} font-light`}>
            <span className="inline-block animate-typing">Software Developer</span>
            <span className="mx-2">|</span>
            <span className="inline-block animate-typing" style={{ animationDelay: '1s' }}>Security Researcher</span>
          </div>

          <p className={`text-lg mb-8 max-w-2xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Building scalable web applications and intelligent systems with Python, Django, and Machine Learning
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#projects" className="group relative px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold overflow-hidden hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
              <span className="relative z-10">View My Work</span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            </a>
            <a href="#contact" className={`px-8 py-3 ${darkMode ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'} rounded-full font-semibold border-2 ${darkMode ? 'border-purple-500' : 'border-purple-400'} hover:bg-purple-500 hover:text-white transition-all duration-300 hover:scale-105`}>
              Contact Me
            </a>
          </div>

          <div className="flex gap-6 justify-center mt-8">
            <a href="https://github.com/vigneshwarankss" target="_blank" rel="noopener noreferrer" className={`${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors hover:scale-125 transform duration-300`}>
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/vigneshwaran-s-2475362a2" target="_blank" rel="noopener noreferrer" className={`${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors hover:scale-125 transform duration-300`}>
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:kssvicky6@gmail.com" className={`${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} transition-colors hover:scale-125 transform duration-300`}>
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className={`w-8 h-8 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
        </div>
      </section>

      {/* Featured Project - AI Resume Analyzer */}
      <section id="projects" className="py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-5xl font-bold text-center mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Featured Project
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-16"></div>

          <div className={`${darkMode ? 'bg-slate-800/50' : 'bg-white/80'} backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border ${darkMode ? 'border-purple-500/20' : 'border-purple-200'} hover:shadow-purple-500/20 transition-all duration-500 hover:scale-[1.02]`}>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                    <Brain className="w-12 h-12 text-white" />
                  </div>
                  <h3 className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    AI Resume Analyzer
                  </h3>
                </div>

                <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {projects[0].description}
                </p>

                <div className="space-y-3 mb-8">
                  {projects[0].features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 group">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 group-hover:scale-150 transition-transform"></div>
                      <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 mb-8">
                  <div className={`${darkMode ? 'bg-slate-800' : 'bg-purple-50'} rounded-lg p-4 flex-1 hover:scale-105 transition-transform`}>
                    <div className="text-3xl font-bold text-purple-500 mb-1">{projects[0].stats.accuracy}</div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Match Accuracy</div>
                  </div>
                  <div className={`${darkMode ? 'bg-slate-800' : 'bg-pink-50'} rounded-lg p-4 flex-1 hover:scale-105 transition-transform`}>
                    <div className="text-3xl font-bold text-pink-500 mb-1">{projects[0].stats.speed}</div>
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Analysis Time</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {projects[0].tech.map((tech, idx) => (
                    <span key={idx} className={`px-4 py-2 ${darkMode ? 'bg-purple-500/20 text-purple-300' : 'bg-purple-100 text-purple-700'} rounded-full text-sm font-medium hover:scale-110 transition-transform`}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a href={projects[0].demo} className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold text-center hover:shadow-2xl hover:shadow-purple-500/50 transition-all hover:scale-105 flex items-center justify-center gap-2">
                    <ExternalLink className="w-5 h-5" />
                    Live Demo
                  </a>
                  <a href={projects[0].github} className={`flex-1 px-6 py-3 ${darkMode ? 'bg-slate-800 text-white' : 'bg-gray-100 text-gray-900'} rounded-xl font-semibold text-center border-2 ${darkMode ? 'border-purple-500' : 'border-purple-300'} hover:bg-purple-500 hover:text-white transition-all hover:scale-105 flex items-center justify-center gap-2`}>
                    <Github className="w-5 h-5" />
                    View Code
                  </a>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div className={`relative ${darkMode ? 'bg-slate-800' : 'bg-gray-100'} rounded-2xl p-8 border-4 ${darkMode ? 'border-purple-500/30' : 'border-purple-200'} hover:border-purple-500 transition-all`}>
                  <div className="space-y-4">
                    <div className={`h-3 ${darkMode ? 'bg-purple-500/30' : 'bg-purple-200'} rounded-full w-3/4 animate-pulse`}></div>
                    <div className={`h-3 ${darkMode ? 'bg-pink-500/30' : 'bg-pink-200'} rounded-full w-full animate-pulse`} style={{ animationDelay: '0.2s' }}></div>
                    <div className={`h-3 ${darkMode ? 'bg-purple-500/30' : 'bg-purple-200'} rounded-full w-5/6 animate-pulse`} style={{ animationDelay: '0.4s' }}></div>
                    <div className="pt-4">
                      <div className={`${darkMode ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20' : 'bg-gradient-to-r from-purple-100 to-pink-100'} rounded-lg p-6`}>
                        <div className="flex justify-between items-center mb-3">
                          <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Analysis Progress</span>
                          <span className="text-purple-500 font-bold">92%</span>
                        </div>
                        <div className={`w-full ${darkMode ? 'bg-slate-700' : 'bg-gray-200'} rounded-full h-2`}>
                          <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full animate-progress" style={{ width: '92%' }}></div>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className={`${darkMode ? 'bg-slate-700/50' : 'bg-gray-50'} p-4 rounded-lg`}>
                        <div className="text-2xl font-bold text-purple-500 mb-1">87</div>
                        <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Skills Matched</div>
                      </div>
                      <div className={`${darkMode ? 'bg-slate-700/50' : 'bg-gray-50'} p-4 rounded-lg`}>
                        <div className="text-2xl font-bold text-pink-500 mb-1">5</div>
                        <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Improvements</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl font-bold text-center mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Other Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-16"></div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.slice(1).map((project, idx) => (
              <div key={idx} className={`${darkMode ? 'bg-slate-800/50' : 'bg-white/80'} backdrop-blur-lg rounded-2xl p-6 border ${darkMode ? 'border-purple-500/20' : 'border-purple-200'} hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:scale-105 hover:-translate-y-2 group`}>
                <div className={`p-3 ${darkMode ? 'bg-purple-500/20' : 'bg-purple-100'} rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform`}>
                  {project.icon}
                </div>
                <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {project.title}
                </h3>
                <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 3).map((tech, techIdx) => (
                    <span key={techIdx} className={`px-3 py-1 ${darkMode ? 'bg-purple-500/20 text-purple-300' : 'bg-purple-100 text-purple-700'} rounded-full text-xs`}>
                      {tech}
                    </span>
                  ))}
                </div>
                <a href={project.github} className={`flex items-center gap-2 ${darkMode ? 'text-purple-400' : 'text-purple-600'} hover:gap-4 transition-all font-medium`}>
                  View on GitHub <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl font-bold text-center mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-16"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <div key={idx} className={`${darkMode ? 'bg-slate-800/50' : 'bg-white/80'} backdrop-blur-lg rounded-2xl p-6 border ${darkMode ? 'border-purple-500/20' : 'border-purple-200'} hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 hover:scale-105`}>
                <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                  {category}
                </h3>
                <div className="space-y-2">
                  {items.map((skill, skillIdx) => (
                    <div key={skillIdx} className="group">
                      <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>{skill}</div>
                      <div className={`w-full ${darkMode ? 'bg-slate-700' : 'bg-gray-200'} rounded-full h-1.5 overflow-hidden`}>
                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-1.5 rounded-full group-hover:w-full transition-all duration-1000" style={{ width: '70%' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-20 px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-4xl font-bold text-center mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-16"></div>

          <div className="relative">
            <div className={`absolute left-8 top-0 bottom-0 w-0.5 ${darkMode ? 'bg-purple-500/30' : 'bg-purple-300'}`}></div>
            
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative pl-20 pb-12 group">
                <div className="absolute left-6 w-5 h-5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full group-hover:scale-150 transition-transform shadow-lg"></div>
                <div className={`${darkMode ? 'bg-slate-800/50' : 'bg-white/80'} backdrop-blur-lg rounded-2xl p-6 border ${darkMode ? 'border-purple-500/20' : 'border-purple-200'} hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 hover:scale-105 hover:-translate-y-1`}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {exp.role}
                    </h3>
                    <span className={`px-3 py-1 ${darkMode ? 'bg-purple-500/20 text-purple-300' : 'bg-purple-100 text-purple-700'} rounded-full text-sm`}>
                      {exp.period}
                    </span>
                  </div>
                  <div className={`text-lg ${darkMode ? 'text-purple-400' : 'text-purple-600'} mb-3`}>
                    {exp.company}
                  </div>
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Let's Connect
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-8"></div>
          
          <p className={`text-lg mb-12 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Interested in collaboration or have a project in mind? Let's talk!
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a href="mailto:kssvicky6@gmail.com" className={`${darkMode ? 'bg-slate-800/50' : 'bg-white/80'} backdrop-blur-lg rounded-2xl p-6 border ${darkMode ? 'border-purple-500/20' : 'border-purple-200'} hover:shadow-xl hover:shadow-purple-500/20 transition-all hover:scale-105 group`}>
              <Mail className={`w-8 h-8 mx-auto mb-3 ${darkMode ? 'text-purple-400' : 'text-purple-600'} group-hover:scale-125 transition-transform`} />
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Email</div>
              <div className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>kssvicky6@gmail.com</div>
            </a>
            
            <a href="tel:+916369220562" className={`${darkMode ? 'bg-slate-800/50' : 'bg-white/80'} backdrop-blur-lg rounded-2xl p-6 border ${darkMode ? 'border-purple-500/20' : 'border-purple-200'} hover:shadow-xl hover:shadow-purple-500/20 transition-all hover:scale-105 group`}>
              <Phone className={`w-8 h-8 mx-auto mb-3 ${darkMode ? 'text-purple-400' : 'text-purple-600'} group-hover:scale-125 transition-transform`} />
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Phone</div>
              <div className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>+91 6369220562</div>
            </a>
            
            <div className={`${darkMode ? 'bg-slate-800/50' : 'bg-white/80'} backdrop-blur-lg rounded-2xl p-6 border ${darkMode ? 'border-purple-500/20' : 'border-purple-200'} hover:shadow-xl hover:shadow-purple-500/20 transition-all hover:scale-105 group`}>
              <MapPin className={`w-8 h-8 mx-auto mb-3 ${darkMode ? 'text-purple-400' : 'text-purple-600'} group-hover:scale-125 transition-transform`} />
              <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Location</div>
              <div className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>Tamil Nadu, India</div>
            </div>
          </div>

          <a href="/resume.pdf" download className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all hover:scale-105">
            <Download className="w-5 h-5" />
            Download Resume
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 px-6 border-t ${darkMode ? 'border-purple-500/20 bg-slate-900/50' : 'border-purple-200 bg-white/50'} backdrop-blur-lg relative z-10`}>
        <div className="max-w-6xl mx-auto text-center">
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            © 2025 Vigneshwaran S. Built with React & ❤️
          </p>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all hover:scale-110 z-50 animate-bounce"
        >
          <ChevronDown className="w-6 h-6 transform rotate-180" />
        </button>
      )}

      <style jsx>{`
        @keyframes typing {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes progress {
          from { width: 0%; }
          to { width: 92%; }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-typing {
          animation: typing 0.5s ease-out forwards;
          opacity: 0;
        }
        
        .animate-progress {
          animation: progress 2s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;