// Hero Section
gsap.from(".hero-content h2", { y: -50, opacity: 0, duration: 1 });
gsap.from(".hero-content p", { y: 20, opacity: 0, duration: 1, delay: 0.5 });
gsap.from(".cta-btn", { scale: 0.8, opacity: 0, duration: 1, delay: 1 });

// Scroll Animations
gsap.utils.toArray("section").forEach(section => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });
});
