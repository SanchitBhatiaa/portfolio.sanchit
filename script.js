document.addEventListener('DOMContentLoaded', function() {
    // SILENT VISITOR NOTIFICATIONS (100% Free & Silent)
    // Choose your preferred free alert provider:
    // Option 1: 'email' (via Web3Forms, sends emails to sanchitbhatia2006@gmail.com, free up to 250 visits/month)
    // Option 2: 'discord' (via Discord Webhooks, sends alerts to your Discord channel, 100% free and unlimited)
    const NOTIFICATION_CONFIG = {
        enabled: true,
        provider: 'email', // Set to 'email' or 'discord'
        web3formsAccessKey: 'e99389c7-3ece-4bbc-af03-cfbb900871e9', // Get key for free at https://web3forms.com
        discordWebhookUrl: 'YOUR_DISCORD_WEBHOOK_URL' // Create a free webhook in your Discord server channel settings
    };

    if (NOTIFICATION_CONFIG.enabled) {
        fetch('https://ipapi.co/json/')
            .then(res => res.json())
            .then(ipData => {
                const message = `🔔 Visit Alert on Portfolio!\n📍 Location: ${ipData.city || 'Unknown'}, ${ipData.region || 'Unknown'}, ${ipData.country_name || 'Unknown'}\n🌐 IP: ${ipData.ip || 'Unknown'}\n🖥️ Browser: ${navigator.userAgent.substring(0, 100)}\n⚡ Time: ${new Date().toLocaleString()}`;
                
                if (NOTIFICATION_CONFIG.provider === 'email' && NOTIFICATION_CONFIG.web3formsAccessKey !== 'YOUR_WEB3FORMS_KEY') {
                    fetch('https://api.web3forms.com/submit', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            access_key: NOTIFICATION_CONFIG.web3formsAccessKey,
                            subject: `Portfolio Visit: ${ipData.city || 'New Visitor'} (${ipData.country_name || 'Unknown'})`,
                            from_name: 'Portfolio Tracker',
                            message: message
                        })
                    }).catch(() => {});
                } else if (NOTIFICATION_CONFIG.provider === 'discord' && NOTIFICATION_CONFIG.discordWebhookUrl !== 'YOUR_DISCORD_WEBHOOK_URL') {
                    fetch(NOTIFICATION_CONFIG.discordWebhookUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ content: message })
                    }).catch(() => {});
                }
            })
            .catch(() => {
                const message = `🔔 Visit Alert on Portfolio!\n🖥️ Browser: ${navigator.userAgent.substring(0, 100)}\n⚡ Time: ${new Date().toLocaleString()}`;
                
                if (NOTIFICATION_CONFIG.provider === 'email' && NOTIFICATION_CONFIG.web3formsAccessKey !== 'YOUR_WEB3FORMS_KEY') {
                    fetch('https://api.web3forms.com/submit', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            access_key: NOTIFICATION_CONFIG.web3formsAccessKey,
                            subject: 'Portfolio Visit: New Visitor',
                            from_name: 'Portfolio Tracker',
                            message: message
                        })
                    }).catch(() => {});
                } else if (NOTIFICATION_CONFIG.provider === 'discord' && NOTIFICATION_CONFIG.discordWebhookUrl !== 'YOUR_DISCORD_WEBHOOK_URL') {
                    fetch(NOTIFICATION_CONFIG.discordWebhookUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ content: message })
                    }).catch(() => {});
                }
            });
    }

    // Outbound Link Click Tracking
    if (NOTIFICATION_CONFIG.enabled) {
        const trackClick = (linkName) => {
            fetch('https://ipapi.co/json/')
                .then(res => res.json())
                .then(ipData => {
                    const message = `🔗 Visitor clicked outgoing link: ${linkName}!\n\n📍 Location: ${ipData.city || 'Unknown'}, ${ipData.region || 'Unknown'}, ${ipData.country_name || 'Unknown'}\n🌐 IP: ${ipData.ip || 'Unknown'}\n🖥️ Browser: ${navigator.userAgent.substring(0, 100)}\n⚡ Time: ${new Date().toLocaleString()}`;
                    
                    if (NOTIFICATION_CONFIG.provider === 'email' && NOTIFICATION_CONFIG.web3formsAccessKey !== 'YOUR_WEB3FORMS_KEY') {
                        fetch('https://api.web3forms.com/submit', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                access_key: NOTIFICATION_CONFIG.web3formsAccessKey,
                                subject: `Link Click: ${linkName} (${ipData.city || 'Unknown'})`,
                                from_name: 'Portfolio Link Tracker',
                                message: message
                            })
                        }).catch(() => {});
                    } else if (NOTIFICATION_CONFIG.provider === 'discord' && NOTIFICATION_CONFIG.discordWebhookUrl !== 'YOUR_DISCORD_WEBHOOK_URL') {
                        fetch(NOTIFICATION_CONFIG.discordWebhookUrl, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ content: message })
                        }).catch(() => {});
                    }
                })
                .catch(() => {
                    const message = `🔗 Visitor clicked outgoing link: ${linkName}!\n\n🖥️ Browser: ${navigator.userAgent.substring(0, 100)}\n⚡ Time: ${new Date().toLocaleString()}`;
                    
                    if (NOTIFICATION_CONFIG.provider === 'email' && NOTIFICATION_CONFIG.web3formsAccessKey !== 'YOUR_WEB3FORMS_KEY') {
                        fetch('https://api.web3forms.com/submit', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                access_key: NOTIFICATION_CONFIG.web3formsAccessKey,
                                subject: `Link Click: ${linkName}`,
                                from_name: 'Portfolio Link Tracker',
                                message: message
                            })
                        }).catch(() => {});
                    } else if (NOTIFICATION_CONFIG.provider === 'discord' && NOTIFICATION_CONFIG.discordWebhookUrl !== 'YOUR_DISCORD_WEBHOOK_URL') {
                        fetch(NOTIFICATION_CONFIG.discordWebhookUrl, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ content: message })
                        }).catch(() => {});
                    }
                });
        };

        // Add click listeners after page loads
        setTimeout(() => {
            const githubLinks = document.querySelectorAll('a[href*="github.com"]');
            const linkedinLinks = document.querySelectorAll('a[href*="linkedin.com"]');
            const mailtoLinks = document.querySelectorAll('a[href^="mailto:"]');
            const resumeBtnEl = document.getElementById('resumeDownloadBtn');

            githubLinks.forEach(link => link.addEventListener('click', () => trackClick('GitHub')));
            linkedinLinks.forEach(link => link.addEventListener('click', () => trackClick('LinkedIn')));
            mailtoLinks.forEach(link => link.addEventListener('click', () => trackClick('Email Link')));
            if (resumeBtnEl) {
                resumeBtnEl.addEventListener('click', () => trackClick('Resume PDF Download'));
            }
        }, 500);
    }

    // Lock theme to dark mode
    document.documentElement.setAttribute('data-theme', 'dark');
    
    // Mobile menu toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navbar = document.querySelector('.navbar');
    
    menuBtn.addEventListener('click', function() {
        navbar.classList.toggle('active');
        menuBtn.innerHTML = navbar.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
    
    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navbar.classList.remove('active');
            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Smooth scrolling for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 120,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Sticky header on scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.45)';
            header.style.background = 'rgba(10, 8, 16, 0.95)';
            header.style.top = '10px';
        } else {
            header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.4)';
            header.style.background = 'var(--nav-bg)';
            header.style.top = '20px';
        }
    });
    
    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            console.log('Form submitted:', data);
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        });
    }
    
    // Animate elements when they come into view
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.hero-content, .section-header, .exp-item, .project-card, .skill-category-card, .timeline-item, .contact-item, .engineer-dashboard');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 50) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial styles for animation
    document.querySelectorAll('.hero-content, .section-header, .exp-item, .project-card, .skill-category-card, .timeline-item, .contact-item, .engineer-dashboard').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s cubic-bezier(0.165, 0.84, 0.44, 1), transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)';
    });
    
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);

    // --- Dynamic Widgets Upgrade ---

    // 1. Scroll Progress Indicator
    const scrollBar = document.getElementById('scroll-bar');
    if (scrollBar) {
        window.addEventListener('scroll', function() {
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
            if (totalScroll > 0) {
                const percentage = (window.pageYOffset / totalScroll) * 100;
                scrollBar.style.width = percentage + '%';
            } else {
                scrollBar.style.width = '0%';
            }
        });
    }

    // 2. Typewriter Effect
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
        const words = ['AI/ML Engineer', 'Data Analyst', 'GenAI Specialist', 'Problem Solver'];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function type() {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 120;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typingSpeed = 1500;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typingSpeed = 500;
            }

            setTimeout(type, typingSpeed);
        }
        setTimeout(type, 800);
    }

    // 3. Canvas Particles background
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 160 };

        window.addEventListener('mousemove', function(e) {
            mouse.x = e.x;
            mouse.y = e.y;
        });

        window.addEventListener('mouseout', function() {
            mouse.x = null;
            mouse.y = null;
        });

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        }

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * 0.4 - 0.2;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

                if (mouse.x && mouse.y) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        const force = (mouse.radius - distance) / mouse.radius;
                        this.x -= dx * force * 0.02;
                        this.y -= dy * force * 0.02;
                    }
                }
            }
            draw() {
                ctx.fillStyle = 'rgba(255, 51, 102, 0.5)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            const numberOfParticles = Math.floor((canvas.width * canvas.height) / 12000);
            for (let i = 0; i < numberOfParticles; i++) {
                particles.push(new Particle());
            }
        }

        function connectParticles() {
            const lineColor = 'rgba(0, 240, 255, 0.06)';
            for (let a = 0; a < particles.length; a++) {
                for (let b = a + 1; b < particles.length; b++) {
                    let dx = particles[a].x - particles[b].x;
                    let dy = particles[a].y - particles[b].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 110) {
                        ctx.strokeStyle = lineColor;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
            }
            connectParticles();
            requestAnimationFrame(animateParticles);
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        animateParticles();
    }

    // 5. Engineer Contribution Grid Rendering
    const gridContainer = document.getElementById('activityGrid');
    if (gridContainer) {
        const totalCols = 53;
        const totalRows = 7;
        
        const grid = Array(totalCols).fill().map(() => Array(totalRows).fill(0));
        const word = ['E', 'N', 'G', 'I', 'N', 'E', 'E', 'R'];
        const letterMaps = {
            'E': [
                [1,1,1,1,1,1,1],
                [1,0,0,1,0,0,1],
                [1,0,0,1,0,0,1],
                [1,0,0,1,0,0,1],
                [1,0,0,0,0,0,1]
            ],
            'N': [
                [1,1,1,1,1,1,1],
                [0,1,0,0,0,0,0],
                [0,0,1,1,0,0,0],
                [0,0,0,0,1,1,0],
                [1,1,1,1,1,1,1]
            ],
            'G': [
                [0,1,1,1,1,1,0],
                [1,0,0,0,0,0,1],
                [1,0,0,1,0,0,1],
                [1,0,0,1,0,0,1],
                [0,1,1,1,0,1,0]
            ],
            'I': [
                [1,0,0,0,0,0,1],
                [1,0,0,0,0,0,1],
                [1,1,1,1,1,1,1],
                [1,0,0,0,0,0,1],
                [1,0,0,0,0,0,1]
            ],
            'R': [
                [1,1,1,1,1,1,1],
                [1,0,0,1,0,0,0],
                [1,0,0,1,1,0,0],
                [1,0,0,1,0,1,0],
                [0,1,1,0,0,0,1]
            ]
        };

        for (let w = 0; w < word.length; w++) {
            const letter = word[w];
            const map = letterMaps[letter];
            const baseCol = 3 + w * 6;
            for (let c = 0; c < 5; c++) {
                for (let r = 0; r < 7; r++) {
                    grid[baseCol + c][r] = map[c][r];
                }
            }
        }

        for (let r = 0; r < totalRows; r++) {
            for (let c = 0; c < totalCols; c++) {
                const cellVal = grid[c][r];
                const cell = document.createElement('div');
                cell.className = 'grid-cell';
                
                if (cellVal === 1) {
                    const randLevel = Math.floor(Math.random() * 3) + 2;
                    cell.classList.add('cell-level-' + randLevel);
                } else {
                    cell.classList.add('cell-level-0');
                }
                
                gridContainer.appendChild(cell);
            }
        }
    }

    // 6. Interactive Thumbs-Up Like handler
    const likeButton = document.getElementById('likeButton');
    const likeCountSpan = document.getElementById('likeCount');
    if (likeButton && likeCountSpan) {
        let likes = parseInt(localStorage.getItem('portfolio_likes')) || 40;
        likeCountSpan.textContent = likes;

        let liked = localStorage.getItem('portfolio_liked') === 'true';
        if (liked) {
            likeButton.classList.add('like-active');
            likeButton.querySelector('.like-icon').className = 'fas fa-thumbs-up stat-icon like-icon';
        }

        likeButton.addEventListener('click', function() {
            if (!liked) {
                likes++;
                localStorage.setItem('portfolio_likes', likes);
                localStorage.setItem('portfolio_liked', 'true');
                liked = true;
                likeCountSpan.textContent = likes;
                likeButton.classList.add('like-active');
                const icon = likeButton.querySelector('.like-icon');
                icon.className = 'fas fa-thumbs-up stat-icon like-icon';
                icon.style.transform = 'scale(1.4) rotate(-20deg)';
                setTimeout(() => {
                    icon.style.transform = '';
                }, 300);
            } else {
                likes--;
                localStorage.setItem('portfolio_likes', likes);
                localStorage.setItem('portfolio_liked', 'false');
                liked = false;
                likeCountSpan.textContent = likes;
                likeButton.classList.remove('like-active');
                const icon = likeButton.querySelector('.like-icon');
                icon.className = 'far fa-thumbs-up stat-icon like-icon';
            }
        });
    }

    // 7. Interactive Terminal Widget Handler
    const terminalInput = document.getElementById('terminalInput');
    const terminalOutput = document.getElementById('terminalOutput');
    const terminalBody = document.getElementById('terminalBody');
    
    if (terminalInput && terminalOutput) {
        terminalInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                const rawCommand = terminalInput.value;
                const command = rawCommand.trim().toLowerCase();
                terminalInput.value = '';
                
                // Append prompt and entered command
                terminalOutput.innerHTML += `<div style="color: var(--primary-color); font-weight: bold; margin-top: 8px;">visitor@sanchitbhatia:~$ <span style="color: var(--text-color); font-weight: normal;">${rawCommand}</span></div>`;
                
                let response = '';
                if (command === 'help') {
                    response = `Available commands:<br>
                    - <span style="color: var(--secondary-color); font-weight: bold;">about</span>: Print professional summary<br>
                    - <span style="color: var(--secondary-color); font-weight: bold;">skills</span>: List key technologies & technical inventory<br>
                    - <span style="color: var(--secondary-color); font-weight: bold;">projects</span>: Print featured academic and ml works<br>
                    - <span style="color: var(--secondary-color); font-weight: bold;">contact</span>: Show email, phone & github details<br>
                    - <span style="color: var(--secondary-color); font-weight: bold;">likes</span>: Print community likes counts<br>
                    - <span style="color: var(--secondary-color); font-weight: bold;">clear</span>: Clear terminal console screen`;
                } else if (command === 'about') {
                    response = `Sanchit Bhatia — CS undergraduate Specializing in Data Science at Manipal University Jaipur (Graduation: 2027). Built HR chatbots for NTPC Limited and waste pricing models for KabadCart.`;
                } else if (command === 'skills') {
                    response = `Technical Inventory:<br>
                    - AI/ML: GenAI, RAG, YOLO, Cosine Similarity, LangChain, Ollama<br>
                    - Languages: Python, SQL, C/C++, Java<br>
                    - Platforms: GCP, Git, GitHub, MySQL, Streamlit, Flask`;
                } else if (command === 'projects') {
                    response = `Featured Projects:<br>
                    - Travel Recommendation System (Extra Trees prediction, 66.3% accuracy)<br>
                    - Content-Based Movie Recommender (Streamlit application)<br>
                    - Email Spam Classifier (97.8% accuracy, SVM and Random Forest)`;
                } else if (command === 'contact') {
                    response = `Contact Gateway:<br>
                    - Email: sanchitbhatia2006@gmail.com<br>
                    - Phone: +91 9793965888<br>
                    - GitHub: github.com/sanchitbhatia<br>
                    - LinkedIn: linkedin.com/in/sanchit-bhatia-a71915230/`;
                } else if (command === 'likes') {
                    const curLikes = localStorage.getItem('portfolio_likes') || 40;
                    response = `Total Portfolio Likes: ${curLikes}. Scroll to the Profile stats and click the like panel to leave one!`;
                } else if (command === 'clear') {
                    terminalOutput.innerHTML = '';
                    return;
                } else if (command === '') {
                    return;
                } else {
                    response = `bash: command not found: ${rawCommand}. Type <span style="color: var(--secondary-color); font-weight: bold;">help</span> for assistance.`;
                }
                
                terminalOutput.innerHTML += `<div style="margin-top: 5px; opacity: 0.9; padding-left: 10px; border-left: 2px solid var(--secondary-color);">${response}</div>`;
                
                // Scroll body to bottom
                terminalBody.scrollTop = terminalBody.scrollHeight;
            }
        });
        
        // Allow focus when clicking anywhere inside terminal body
        terminalBody.addEventListener('click', function() {
            terminalInput.focus();
        });
    }

    // 8. Project Category Filters Handler
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button state
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.style.background = 'transparent';
                b.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            });
            btn.classList.add('active');
            btn.style.background = 'var(--tech-bg)';
            btn.style.borderColor = 'var(--primary-color)';
            
            const filter = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 9. Resume Download Spinner Animation
    const resumeBtn = document.getElementById('resumeDownloadBtn');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const originalText = resumeBtn.innerHTML;
            resumeBtn.style.pointerEvents = 'none';
            
            let progress = 0;
            const interval = setInterval(() => {
                progress += 20;
                resumeBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> downloading... ${progress}%`;
                if (progress >= 100) {
                    clearInterval(interval);
                    resumeBtn.innerHTML = '<i class="fas fa-check"></i> success!';
                    setTimeout(() => {
                        resumeBtn.innerHTML = originalText;
                        resumeBtn.style.pointerEvents = 'auto';
                        // Open PDF in new tab
                        window.open('resume.pdf', '_blank');
                    }, 800);
                }
            }, 200);
        });
    }
});