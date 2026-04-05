// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Loader Animation
    const tlLoader = gsap.timeline();
    
    tlLoader.fromTo(".loader-logo", 
        { opacity: 0, y: 15 }, 
        { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
    )
    .fromTo(".loader-text",
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: "power2.out" },
        "-=0.8"
    )
    .to(".loader", {
        autoAlpha: 0, // smoothly fades and sets visibility hidden
        duration: 1.2,
        ease: "power2.inOut",
        onComplete: initScrollAnimations
    });

    function initScrollAnimations() {
        // Hero Section Animation
        gsap.fromTo(".hero-title", 
            { opacity: 0, y: 50 }, 
            { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
        );
        gsap.fromTo(".hero-subtitle", 
            { opacity: 0, y: 20 }, 
            { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: "power3.out" }
        );
        gsap.fromTo(".hero .btn-primary", 
            { opacity: 0, scale: 0.9 }, 
            { opacity: 1, scale: 1, duration: 0.5, delay: 0.6, ease: "back.out(1.7)" }
        );

        // Navbar scroll effect
        const navbar = document.querySelector(".navbar");
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                navbar.style.padding = "1rem 3rem";
                navbar.style.background = "rgba(35, 26, 20, 0.98)";
                navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.5)";
            } else {
                navbar.style.padding = "1.5rem 3rem";
                navbar.style.background = "rgba(35, 26, 20, 0.9)";
                navbar.style.boxShadow = "none";
            }
        });

        // Mobile Menu Toggle
        const mobileBtn = document.querySelector(".mobile-menu-btn");
        const navLinks = document.querySelector(".nav-links");
        
        if (mobileBtn) {
            mobileBtn.addEventListener("click", () => {
                navLinks.classList.toggle("active");
                // Toggle icon between bars and times (close)
                const icon = mobileBtn.querySelector("i");
                if (navLinks.classList.contains("active")) {
                    icon.classList.remove("fa-bars");
                    icon.classList.add("fa-xmark");
                } else {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            });

            // Close menu when a link is clicked
            const links = navLinks.querySelectorAll("a");
            links.forEach(link => {
                link.addEventListener("click", () => {
                    navLinks.classList.remove("active");
                    const icon = mobileBtn.querySelector("i");
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                });
            });
        }

        // Global Section Animations
        const sections = document.querySelectorAll(".section");
        
        sections.forEach(section => {
            // Animate Title and Divider
            const title = section.querySelector(".section-title");
            const divider = section.querySelector(".divider");
            const subtitle = section.querySelector(".section-subtitle");
            
            if (title) {
                gsap.fromTo(title, 
                    { opacity: 0, y: 30 },
                    { 
                        opacity: 1, y: 0, 
                        duration: 0.8, 
                        scrollTrigger: {
                            trigger: section,
                            start: "top 80%",
                        }
                    }
                );
            }
            
            if (divider) {
                gsap.fromTo(divider, 
                    { width: 0, opacity: 0 },
                    { 
                        width: "60px", opacity: 1, 
                        duration: 0.6, delay: 0.2,
                        scrollTrigger: {
                            trigger: section,
                            start: "top 80%",
                        }
                    }
                );
            }

            if (subtitle) {
                gsap.fromTo(subtitle, 
                    { opacity: 0, y: 15 },
                    { 
                        opacity: 1, y: 0, 
                        duration: 0.6, delay: 0.4,
                        scrollTrigger: {
                            trigger: section,
                            start: "top 80%",
                        }
                    }
                );
            }
        });


        // Features Stagger Animation
        gsap.fromTo(".feature-item", 
            { opacity: 0, y: 40 },
            { 
                opacity: 1, y: 0, 
                duration: 0.6, 
                stagger: 0.1,
                scrollTrigger: {
                    trigger: ".features-grid",
                    start: "top 85%",
                }
            }
        );


        // WhatsApp Order Form Submission
        const orderForm = document.getElementById("whatsappOrderForm");
        if (orderForm) {
            orderForm.addEventListener("submit", function(e) {
                e.preventDefault();
                
                const name = document.getElementById("customerName").value;
                const number = document.getElementById("customerNumber").value;
                const order = document.getElementById("customerOrder").value;
                
                const text = `Hello, I would like to book an order.\n\n*Name:* ${name}\n*Phone:* ${number}\n*Order Details:*\n${order}`;
                const encodedText = encodeURIComponent(text);
                const whatsappUrl = `https://wa.me/917708026407?text=${encodedText}`;
                
                window.open(whatsappUrl, "_blank");
            });
        }
    }
});
