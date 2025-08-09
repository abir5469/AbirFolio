// PDF Download Handler - Prevents IDM/External Download Managers
function downloadResume() {
    // Create a temporary link element
    const link = document.createElement("a")
  
    // Set the href to the PDF file
    link.href = "resume.pdf"
  
    // Force download attribute to prevent opening in new tab
    link.download = "Your_Name_Resume.pdf" // Change "Your_Name" to your actual name
  
    // Set additional attributes to bypass download managers
    link.setAttribute("rel", "noopener noreferrer")
    link.setAttribute("target", "_self")
  
    // Temporarily add to DOM
    document.body.appendChild(link)
  
    // Trigger download
    link.click()
  
    // Clean up
    document.body.removeChild(link)
  }
  
  // Alternative method using fetch for more control
  async function downloadResumeSecure() {
    try {
      // Fetch the PDF file
      const response = await fetch("resume.pdf")
      const blob = await response.blob()
  
      // Create object URL
      const url = window.URL.createObjectURL(blob)
  
      // Create temporary link
      const link = document.createElement("a")
      link.href = url
      link.download = "Your_Name_Resume.pdf" // Change "Your_Name" to your actual name
  
      // Trigger download
      document.body.appendChild(link)
      link.click()
  
      // Clean up
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Download failed:", error)
      // Fallback to direct link
      window.open("resume.pdf", "_blank")
    }
  }
  
  // Event listener for resume download
  document.addEventListener("DOMContentLoaded", () => {
    const resumeDownloadBtn = document.getElementById("resume-download")
  
    if (resumeDownloadBtn) {
      resumeDownloadBtn.addEventListener("click", (e) => {
        e.preventDefault()
  
        // Use the secure download method
        downloadResumeSecure()
      })
    }
  
      // Dark mode toggle
  const themeToggle = document.getElementById('theme-toggle');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');

      // Optionally change the icon inside the button
      const icon = themeToggle.querySelector('i');
      if (document.body.classList.contains('dark-theme')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
      }
    });
  }

  // Mobile hamburger toggle
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Navbar shrink on scroll
  const navbar = document.querySelector('.navbar');
  function updateNavbarOnScroll() {
    if (!navbar) return;
    if (window.scrollY > 12) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  }
  updateNavbarOnScroll();
  window.addEventListener('scroll', updateNavbarOnScroll, { passive: true });

  // Typing animation disabled by default
  const enableTyping = false;
  const typingText = document.getElementById('typing-text');
  if (enableTyping && typingText) {
    const texts = ['Abir Maji', 'a Developer', 'a Creator'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 120;

    function typeText() {
      const currentText = texts[textIndex];
      if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
      }
      if (!isDeleting && charIndex === currentText.length) {
        typingSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typingSpeed = 500;
      }
      setTimeout(typeText, typingSpeed);
    }
    setTimeout(typeText, 1000);
  }
  
  // Typing animation for hero subtitle (looping, with glow)
  const heroSubtitle = document.querySelector('.hero-subtitle');
  if (heroSubtitle) {
    const fullSubtitleText = heroSubtitle.textContent.trim();
    const typingSpeed = 65; // per char
    const pauseAfterType = 1400; // ms pause after full text appears
    const pauseBeforeRestart = 500; // ms before retyping again

    function runTypingLoop() {
      heroSubtitle.textContent = '';
      heroSubtitle.style.opacity = '1';
      heroSubtitle.classList.add('typing');
      let i = 0;

      function typeNext() {
        if (!heroSubtitle) return;
        if (i < fullSubtitleText.length) {
          heroSubtitle.textContent += fullSubtitleText.charAt(i);
          i += 1;
          setTimeout(typeNext, typingSpeed);
        } else {
          heroSubtitle.classList.remove('typing');
          heroSubtitle.classList.add('subtitle-glow');
          setTimeout(() => {
            heroSubtitle.classList.remove('subtitle-glow');
            setTimeout(runTypingLoop, pauseBeforeRestart);
          }, pauseAfterType);
        }
      }

      typeNext();
    }

    setTimeout(runTypingLoop, 500);
  }

  // Parallax effect for floating elements
  const floatingElements = document.querySelectorAll('.float-element');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    floatingElements.forEach(element => {
      const speed = element.getAttribute('data-speed') || 1;
      element.style.transform = `translateY(${rate * speed}px)`;
    });
  });

  // Smooth scroll for all anchor links
  const allAnchorLinks = document.querySelectorAll('a[href^="#"]');
  allAnchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
        // Close mobile nav if open (only for nav links)
        if (this.classList.contains('nav-link')) {
          const navMenu = document.querySelector('.nav-menu');
          if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
          }
        }
      }
    });
  });

  // Smooth scroll for nav links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
        // Close mobile nav if open
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu && navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
        }
      }
    });
  });

  // Lazy Loading Implementation
  function initLazyLoading() {
    const lazySections = document.querySelectorAll('[data-lazy="true"]');
    const lazyCards = document.querySelectorAll('.project-card[data-lazy="true"]');
    
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    // Observer for sections
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('loaded');
          sectionObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observer for cards
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('loaded');
          cardObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe sections
    lazySections.forEach(section => {
      section.classList.add('lazy-section');
      sectionObserver.observe(section);
    });

    // Observe cards
    lazyCards.forEach(card => {
      card.classList.add('lazy-card');
      cardObserver.observe(card);
    });
  }

  // Skill Bar Animation
  function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar');
    const skillFills = document.querySelectorAll('.skill-fill');
    
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const skillBar = entry.target;
          const skillFill = skillBar.querySelector('.skill-fill');
          const percentage = skillFill.getAttribute('data-percentage');
          
          // Animate skill bar
          skillBar.classList.add('animate');
          
          // Animate skill fill
          setTimeout(() => {
            skillFill.style.setProperty('--percentage', percentage + '%');
            skillFill.classList.add('animate');
          }, 300);
          
          skillObserver.unobserve(skillBar);
        }
      });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
      skillObserver.observe(bar);
    });
  }

  // Dynamic Particle Generation
  function createDynamicParticles() {
    const particlesContainer = document.querySelector('.particles-container');
    
    function createParticle() {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 3 + 's';
      particle.style.animationDuration = (Math.random() * 2 + 4) + 's';
      particlesContainer.appendChild(particle);
      
      // Remove particle after animation
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 6000);
    }
    
    // Create particles at longer intervals for better performance
    setInterval(createParticle, 4000);
    
    // Create initial particles
    for (let i = 0; i < 10; i++) {
      setTimeout(createParticle, i * 200);
    }
  }

  // Mouse Trail Effect
  function createMouseTrail() {
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    
    function createTrailParticle() {
      const trail = document.createElement('div');
      trail.style.position = 'fixed';
      trail.style.left = mouseX + 'px';
      trail.style.top = mouseY + 'px';
      trail.style.width = '2px';
      trail.style.height = '2px';
      trail.style.background = 'rgba(0, 229, 255, 0.6)';
      trail.style.borderRadius = '50%';
      trail.style.pointerEvents = 'none';
      trail.style.zIndex = '9999';
      trail.style.transition = 'all 0.5s ease';
      
      document.body.appendChild(trail);
      
      setTimeout(() => {
        trail.style.transform = 'scale(0)';
        trail.style.opacity = '0';
      }, 50);
      
      setTimeout(() => {
        if (trail.parentNode) {
          trail.parentNode.removeChild(trail);
        }
      }, 500);
    }
    
    // Create trail particles on mouse move
    let trailTimeout;
    document.addEventListener('mousemove', () => {
      clearTimeout(trailTimeout);
      trailTimeout = setTimeout(createTrailParticle, 50);
    });
  }

  // Initialize futuristic effects
  createDynamicParticles();
  createMouseTrail();
  
  // Initialize new features
  initLazyLoading();
  initSkillBars();

  // Parallax effect for background elements
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.orb, .wave');
    
    parallaxElements.forEach((element, index) => {
      const speed = 0.5 + (index * 0.1);
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  });

  // Add glow effect to sections on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.boxShadow = '0 0 50px rgba(0, 229, 255, 0.3)';
        entry.target.style.borderColor = 'rgba(0, 229, 255, 0.4)';
      } else {
        entry.target.style.boxShadow = '';
        entry.target.style.borderColor = 'rgba(0, 229, 255, 0.1)';
      }
    });
  }, observerOptions);

  // Observe all sections
  document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
  });

  // Contact Form Handler
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('form-status');
  if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      formStatus.textContent = 'Sending...';
      formStatus.style.color = 'var(--primary-color)';
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      const formData = {
        name: contactForm.name.value,
        email: contactForm.email.value,
        message: contactForm.message.value
      };
      try {
        const response = await fetch('http://localhost:3000/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const result = await response.json();
        if (result.success) {
          formStatus.textContent = 'Thank you! Your message has been sent.';
          formStatus.style.color = 'var(--primary-color)';
          contactForm.reset();
        } else {
          formStatus.textContent = result.message || 'Something went wrong. Please try again.';
          formStatus.style.color = 'red';
        }
      } catch (error) {
        formStatus.textContent = 'Could not send message. Please try again later.';
        formStatus.style.color = 'red';
      }
      submitBtn.disabled = false;
    });
  }
});
  

 