
const projectsData = [
    {
        title: "Secure E-Voting System",
        description: "A highly secure e-voting platform featuring Two-Factor Authentication (2FA) via OTP and Facial Recognition. Engineered privacy-focused biometric verification using OpenCV and pHash to prevent duplicate access.",
        tech_stack: "Python, Django, OpenCV, MySQL",
        github: "https://github.com/YBhingarde/Secure-E-Voting-System.git",
        live: "https://secure-e-voting-system.onrender.com"
    },
    {
        title: "Ultron Voice Assistant",
        description: "A voice-controlled AI assistant automating daily tasks through natural speech commands. Implemented real-time audio-to-text (SpeechRecognition) and text-to-speech (pyttsx3) for web browsing and deep OS-level automation.",
        tech_stack: "Python, AI/ML, OS Modules",
        github: "https://github.com/YBhingarde/ultron-voice-assistant-python.git",
        live: "" 
    },
    {
        title: "College DBMS & Dashboard",
        description: "A comprehensive full-stack application managing college records. Features an interactive statistics dashboard, robust CRUD operations for students/faculty, and a daily attendance system with duplicate-prevention mechanism.",
        tech_stack: "Python, Django, SQLite, Bootstrap 5",
        github: "https://github.com/YBhingarde/college-management-system.git", 
        live: ""
    }
];

const container = document.getElementById('projects-container');


function loadLocalProjects() {
    container.innerHTML = '';
    
    projectsData.forEach(project => {
        // Tech stack badges
        const techs = project.tech_stack.split(',').map(tech => 
            `<span class="badge bg-light text-dark border me-1 mb-2">${tech.trim()}</span>`
        ).join('');

        
        let actionButtons = '';
        if (project.github && project.github !== "") {
            actionButtons += `<a href="${project.github}" target="_blank" class="btn btn-outline-dark btn-sm me-2 fw-semibold"><i class="fa-brands fa-github me-1"></i> GitHub</a>`;
        }
        if (project.live && project.live !== "") {
            actionButtons += `<a href="${project.live}" target="_blank" class="btn btn-primary btn-sm fw-semibold shadow-sm" style="background: linear-gradient(135deg, #3b82f6, #10b981); border: none;"><i class="fa-solid fa-arrow-up-right-from-square me-1"></i> Live Demo</a>`;
        }

        const projectCard = `
            <div class="col-md-6 col-lg-4" data-aos="zoom-in" data-aos-duration="800">
                <div class="card custom-card h-100 p-3 shadow-sm hover-lift-card border-0">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title fw-bold text-dark mb-3">${project.title}</h5>
                        <p class="card-text text-muted small" style="line-height: 1.6; text-align: justify;">
                            ${project.description}
                        </p>
                        
                        <div class="mt-auto pt-3">
                            ${techs}
                        </div>
                        
                        <div class="mt-3 pt-3 border-top border-light d-flex">
                            ${actionButtons}
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += projectCard;
    });
}


loadLocalProjects();





// AOS Animation 
AOS.init({
    once: false,
    mirror: true
});

// Contact Form Logic - Web3Forms (No Page Reload)
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if(contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault(); 
        // 'Sending...' 
        formStatus.innerHTML = '<span class="text-primary fw-semibold">Sending your message...</span>';

        const formData = new FormData(contactForm);

        try {
            // Web3Forms API 
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                
                formStatus.innerHTML = '<span class="text-success fw-semibold"><i class="fa-solid fa-circle-check"></i> Message sent successfully! I will get back to you soon.</span>';
                contactForm.reset();
                
               
                setTimeout(() => {
                    formStatus.innerHTML = '';
                }, 5000);
            } else {
                formStatus.innerHTML = '<span class="text-danger fw-semibold">Failed to send message. Please try again.</span>';
            }
        } catch (error) {
            console.error('Error:', error);
            formStatus.innerHTML = '<span class="text-danger fw-semibold">Network error. Please try again later.</span>';
        }
    });
}
/* =========================================
   Smart Dark Mode Toggle (Theme + Icon + Text)
   ========================================= */
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement; // Targets the root <html> tag

themeToggleBtn.addEventListener('click', function () {
    // Get the current active theme
    const currentTheme = htmlElement.getAttribute('data-bs-theme');

    if (currentTheme === 'dark') {
        // If current theme is dark, switch to light mode
        htmlElement.setAttribute('data-bs-theme', 'light');
        themeToggleBtn.innerHTML = '🌙 Dark Mode'; // Update icon and text for Light Mode
        themeToggleBtn.classList.replace('btn-outline-light', 'btn-outline-dark'); // Adjust button border color
    } else {
        // If current theme is light, switch to dark mode
        htmlElement.setAttribute('data-bs-theme', 'dark');
        themeToggleBtn.innerHTML = '☀️ Light Mode'; // Update icon and text for Dark Mode
        themeToggleBtn.classList.replace('btn-outline-dark', 'btn-outline-light'); // Adjust button border color
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const skills = document.querySelectorAll('.circular-skill');

    const animateSkill = (skill) => {
        const circle = skill.querySelector('.progress-circle');
        const percent = skill.getAttribute('data-percent');
        
        // Calculate the length for the specific percentage (314 is the full circumference)
        const length = (percent / 100) * 314;
        
        // Apply animation
        circle.style.strokeDasharray = `${length} 314`;
    };

    // Trigger on Scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkill(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skills.forEach(skill => {
        observer.observe(skill);
        // Trigger on Hover
        skill.addEventListener('mouseenter', () => animateSkill(skill));
        // Reset when mouse leaves (optional)
        skill.addEventListener('mouseleave', () => {
            skill.querySelector('.progress-circle').style.strokeDasharray = '0 314';
        });
    });
});