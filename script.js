// Initialize Lenis Smooth Scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
})

// Integrate Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update)

gsap.ticker.add((time)=>{
  lenis.raf(time * 1000)
})

gsap.ticker.lagSmoothing(0)

// Custom Cursor Logic
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
const hoverElements = document.querySelectorAll('a, button, .magnetic, .project-card');

if(cursorDot && cursorOutline) {
  window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows instantly
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with slight delay using GSAP
    gsap.to(cursorOutline, {
      x: posX,
      y: posY,
      duration: 0.15,
      ease: 'power2.out'
    });
  });

  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover');
    });
  });
}

// Magnetic Button Effect
const magneticElements = document.querySelectorAll('.magnetic');

magneticElements.forEach((el) => {
  el.addEventListener('mousemove', (e) => {
    const position = el.getBoundingClientRect();
    const x = e.pageX - position.left - position.width / 2;
    const y = e.pageY - position.top - position.height / 2;

    gsap.to(el, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 1,
      ease: 'power3.out'
    });
  });

  el.addEventListener('mouseleave', () => {
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 1,
      ease: 'elastic.out(1, 0.3)'
    });
  });
});

// Text Splitting for Hero Titles
const heroTitlesToSplit = document.querySelectorAll('.hero-title');
heroTitlesToSplit.forEach(title => {
  const text = title.innerText;
  title.innerHTML = '';
  text.split('').forEach(char => {
    if (char === ' ') {
      title.innerHTML += '&nbsp;';
    } else {
      title.innerHTML += `<span class="inline-block opacity-0" style="transform-origin: center bottom;">${char}</span>`;
    }
  });
});

// Intro Loader Animation
const loaderTimeline = gsap.timeline();

loaderTimeline
  .to('.loader-text span', {
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power4.out',
    delay: 0.2
  })
  .to('.loader-bar', {
    width: '100%',
    duration: 1,
    ease: 'power4.inOut'
  }, "-=0.5")
  .to('.loader', {
    yPercent: -100,
    duration: 1,
    ease: 'power4.inOut',
    delay: 0.2
  })
  .fromTo('.hero-image-wrapper', 
    { opacity: 0, scale: 1.5, clipPath: 'inset(50% 50% 50% 50%)' },
    { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 2, ease: 'power4.inOut' },
    "-=0.2"
  )
  .fromTo('.hero-title span', 
    { y: 100, opacity: 0, rotationX: -90 },
    { y: 0, opacity: 1, rotationX: 0, duration: 1, stagger: 0.05, ease: 'back.out(1.7)' },
    "-=1.5"
  )
  .fromTo('.hero-intro, .hero-desc, .hero-buttons, .scroll-indicator',
    { y: 30, opacity: 0, filter: 'blur(10px)' },
    { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.2, stagger: 0.1, ease: 'power3.out' },
    "-=1.2"
  );


// Scroll Animations

// Reveal Text (Smooth Clip Path)
const revealTexts = document.querySelectorAll('.reveal-text');
revealTexts.forEach(text => {
  gsap.fromTo(text, 
    { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)", y: 50, opacity: 0 },
    {
      scrollTrigger: {
        trigger: text,
        start: "top 85%",
      },
      clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: 'power4.out'
    }
  );
});

// Fade In Elements with slight scale
const revealFades = document.querySelectorAll('.reveal-fade, .skill-card, .project-card, .timeline-item');
revealFades.forEach(el => {
  gsap.fromTo(el, 
    { y: 50, opacity: 0, scale: 0.95 },
    {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
      },
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: 'power3.out'
    }
  );
});

// Counter Animation
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
  const target = +counter.getAttribute('data-target');
  
  ScrollTrigger.create({
    trigger: counter,
    start: "top 85%",
    once: true,
    onEnter: () => {
      gsap.to(counter, {
        innerHTML: target,
        duration: 2,
        ease: 'power2.out',
        snap: { innerHTML: 1 },
        onUpdate: function() {
          counter.innerHTML = Math.round(this.targets()[0].innerHTML) + "+";
        }
      });
    }
  });
});

// Horizontal Scroll for Projects
const projectsSection = document.querySelector('#projects');
const projectsContainer = document.querySelector('.projects-container');

if (projectsSection && projectsContainer && window.innerWidth > 768) {
  let scrollTween = gsap.to(projectsContainer, {
    x: () => -(projectsContainer.scrollWidth - window.innerWidth + 200),
    ease: "none",
    scrollTrigger: {
      trigger: projectsSection,
      pin: true,
      scrub: 1,
      end: () => "+=" + projectsContainer.scrollWidth
    }
  });
}

// Mobile Menu Toggle (Basic)
const menuBtn = document.querySelector('button.md\\:hidden');
const navLinks = document.querySelector('.hidden.md\\:flex');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('hidden');
    navLinks.classList.toggle('flex');
    navLinks.classList.toggle('flex-col');
    navLinks.classList.toggle('absolute');
    navLinks.classList.toggle('top-full');
    navLinks.classList.toggle('left-0');
    navLinks.classList.toggle('w-full');
    navLinks.classList.toggle('bg-dark');
    navLinks.classList.toggle('p-6');
  });
}

// Hero Parallax Effect
const heroSection = document.querySelector('#home');
const heroTitles = document.querySelectorAll('.hero-title-container');
const heroImg = document.querySelector('.hero-image-wrapper');

if (heroSection) {
  heroSection.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;

    gsap.to(heroTitles, { x: x, y: y, duration: 1, ease: 'power2.out' });
    gsap.to(heroImg, { x: -x * 1.5, y: -y * 1.5, duration: 1, ease: 'power2.out' });
  });
  
  // Reset on leave
  heroSection.addEventListener('mouseleave', () => {
    gsap.to(heroTitles, { x: 0, y: 0, duration: 1.5, ease: 'elastic.out(1, 0.3)' });
    gsap.to(heroImg, { x: "-50%", y: "-50%", duration: 1.5, ease: 'elastic.out(1, 0.3)' });
  });
}

// Continuous floating for skill icons
gsap.to('.skill-card i', {
  y: -8,
  duration: 2,
  ease: 'sine.inOut',
  yoyo: true,
  repeat: -1,
  stagger: 0.2
});
