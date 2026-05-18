// १. प्रोजेक्ट्सचा खरा आणि एकदम प्रोफेशनल डेटा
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
        live: "" // याला लाईव्ह लिंक नाहीये म्हणून रिकामं ठेवलंय
    },
    {
        title: "College DBMS & Dashboard",
        description: "A comprehensive full-stack application managing college records. Features an interactive statistics dashboard, robust CRUD operations for students/faculty, and a daily attendance system with duplicate-prevention mechanism.",
        tech_stack: "Python, Django, SQLite, Bootstrap 5",
        github: "#", // इथे तू नंतर कॉलेज प्रोजेक्टची गिटहब लिंक टाकू शकतोस
        live: ""
    }
];

const container = document.getElementById('projects-container');

// २. प्रोजेक्ट्स कार्ड्स बनवणारे फंक्शन (GitHub आणि Live बटन्स सह)
function loadLocalProjects() {
    container.innerHTML = '';
    
    projectsData.forEach(project => {
        // Tech stack चे सुंदर badges
        const techs = project.tech_stack.split(',').map(tech => 
            `<span class="badge bg-light text-dark border me-1 mb-2">${tech.trim()}</span>`
        ).join('');

        // बटन्स बनवण्याचे लॉजिक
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

// पेज लोड झाल्यावर प्रोजेक्ट्स दाखवणे
loadLocalProjects();





// AOS Animation लायब्ररी सुरू करणे
AOS.init({
    once: false,
    mirror: true
});

// Contact Form Logic - Web3Forms (No Page Reload)
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if(contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault(); // हे पेज रिफ्रेश होण्यापासून थांबवतं!

        // बटन दाबताच 'Sending...' मेसेज दाखवणे
        formStatus.innerHTML = '<span class="text-primary fw-semibold">Sending your message...</span>';

        const formData = new FormData(contactForm);

        try {
            // Web3Forms च्या API ला बॅकग्राउंड मधून डेटा पाठवणे
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                // सक्सेस झाल्यावर हिरवा मेसेज दाखवणे आणि फॉर्म रिकामा करणे
                formStatus.innerHTML = '<span class="text-success fw-semibold"><i class="fa-solid fa-circle-check"></i> Message sent successfully! I will get back to you soon.</span>';
                contactForm.reset();
                
                // ५ सेकंदांनंतर तो मेसेज गायब करणे (एकदम प्रो लेव्हल!)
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
// ==========================================
// DARK MODE TOGGLE LOGIC
// ==========================================
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const htmlElement = document.documentElement; // <html> टॅग घेतो

// १. पेज लोड झाल्यावर चेक करणे की आधी डार्क मोड चालू होता का?
const savedTheme = localStorage.getItem('portfolio_theme');

if (savedTheme) {
    htmlElement.setAttribute('data-bs-theme', savedTheme);
    updateIcon(savedTheme);
}

// २. बटनावर क्लिक केल्यावर काय व्हायला पाहिजे?
if(themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // थीम बदलणे आणि सेव्ह करणे
        htmlElement.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('portfolio_theme', newTheme);
        
        // आयकॉन बदलणे
        updateIcon(newTheme);
    });
}

// ३. चंद्राला सूर्यामध्ये आणि सूर्याला चंद्रामध्ये बदलणारे फंक्शन
function updateIcon(theme) {
    if(themeIcon) {
        if (theme === 'dark') {
            themeIcon.classList.remove('fa-moon', 'text-dark');
            themeIcon.classList.add('fa-sun', 'text-warning'); // डार्क मोडमध्ये पिवळा सूर्य
            themeToggleBtn.classList.remove('btn-light');
            themeToggleBtn.classList.add('btn-dark', 'border-secondary');
        } else {
            themeIcon.classList.remove('fa-sun', 'text-warning');
            themeIcon.classList.add('fa-moon', 'text-dark'); // लाईट मोडमध्ये काळा चंद्र
            themeToggleBtn.classList.remove('btn-dark', 'border-secondary');
            themeToggleBtn.classList.add('btn-light');
        }
    }
}