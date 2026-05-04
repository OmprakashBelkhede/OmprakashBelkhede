// १. स्क्रोल केल्यावर घटक दिसण्यासाठी (Reveal Animation)
function reveal() {
    var reveals = document.querySelectorAll(".hero-content, .hero-image, .about-img, .about-info, .skill-box, .project-card, .cert-card, .section-title");
    
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("reveal");
        }
    }
}

window.addEventListener("scroll", reveal);
reveal(); // पेज लोड झाल्यावर पहिल्यांदा रन करण्यासाठी

// २. मोबाईल नेव्हबार लॉजिक (Hamburger Menu)
const menuIcon = document.getElementById('menu-icon');
const navLinks = document.getElementById('nav-links');

// क्लिक केल्यावर मेनू चालू/बंद करणे
menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // आयकॉन बदलणे (Bars <-> Times)
    const icon = menuIcon.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-times');
    } else {
        icon.classList.replace('fa-times', 'fa-bars');
    }
});

// ३. कोणत्याही लिंकवर क्लिक केल्यावर मेनू बंद करणे (Mobile Fix)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        
        const icon = menuIcon.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});