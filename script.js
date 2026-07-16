const typingElement = document.querySelector('.typing');
const words = ['Aspiring Data Analyst', 'Python Developer', 'AI Enthusiast', 'Software Engineering Student'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!typingElement) return;

  typingElement.textContent = currentWord.slice(0, charIndex);

  if (!isDeleting && charIndex < currentWord.length) {
    charIndex += 1;
    setTimeout(typeEffect, 90);
  } else if (isDeleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(typeEffect, 60);
  } else {
    isDeleting = !isDeleting;

    if (!isDeleting) {
      wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, 900);
  }
}

typeEffect();

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const progressBar = document.querySelector('.scroll-progress');
const handleScroll = () => {
  const scrollTop = window.scrollY;
  const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = totalHeight > 0 ? (scrollTop / totalHeight) * 100 : 0;

  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }
};

window.addEventListener('scroll', handleScroll);
handleScroll();

const glow = document.querySelector('.cursor-glow');
window.addEventListener('mousemove', (event) => {
  if (!glow) return;
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

window.addEventListener('mouseleave', () => {
  if (glow) {
    glow.style.opacity = '0';
  }
});

window.addEventListener('mouseenter', () => {
  if (glow) {
    glow.style.opacity = '0.8';
  }
});

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const skillBars = document.querySelectorAll('.skill-progress span');
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width = `${entry.target.dataset.width}%`;
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

skillBars.forEach((bar) => skillObserver.observe(bar));

const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const target = Number(entry.target.dataset.target || 0);
      const decimals = Number(entry.target.dataset.decimals || 0);
      const suffix = entry.target.dataset.suffix || '';
      const duration = 1200;
      const startTime = performance.now();

      const animate = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        entry.target.textContent = value.toFixed(decimals) + suffix;

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          entry.target.textContent = target.toFixed(decimals) + suffix;
        }
      };

      requestAnimationFrame(animate);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  if (backToTop) {
    backToTop.classList.toggle('show', window.scrollY > 600);
  }
});

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
