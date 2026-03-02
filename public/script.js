console.log("JS is connected!");

document.addEventListener("DOMContentLoaded", function () {

// Navigation
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.getAttribute('data-section');

        navLinks.forEach(l => l.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));

        link.classList.add('active');
        document.getElementById(sectionId).classList.add('active');
    });
});

// Contact Form
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        successMessage.style.display = 'block';
        contactForm.reset();

        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 3000);
    });
}

});





        // Initialize college content with defaults
        const collegeTitle = document.getElementById('collegeTitle');
        const collegeTagline = document.getElementById('collegeTagline');
        const collegeDescription = document.getElementById('collegeDescription');

        const defaultConfig = {
            college_name: "QIS ",
            college_tagline: "Excellence in Education, Character in Life",
            college_description: "QIS College is a premier educational institution dedicated to fostering academic excellence and personal growth. With a legacy of over 25 years, we have consistently maintained the highest standards in education and developed thousands of successful professionals across various fields."
        };

        collegeTitle.textContent = defaultConfig.college_name;
        collegeTagline.textContent = defaultConfig.college_tagline;
        collegeDescription.textContent = defaultConfig.college_description;

       /*
        let isSignedIn = false;
        const signinBtn = document.getElementById('signinBtn');
        const signoutBtn = document.getElementById('signoutBtn');
        const signinModal = document.getElementById('signinModal');
        const closeSignin = document.getElementById('closeSignin');
        const signinForm = document.getElementById('signinForm');
        const userInfo = document.querySelector('.user-info');
        const userEmail = document.getElementById('userEmail');

        signinBtn.addEventListener('click', () => {
            signinModal.classList.add('active');
        });

        closeSignin.addEventListener('click', () => {
            signinModal.classList.remove('active');
        });

        signinModal.addEventListener('click', (e) => {
            if (e.target === signinModal) {
                signinModal.classList.remove('active');
            }
        });

        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('signinEmail').value;
            
            isSignedIn = true;
            userEmail.textContent = email;
            userInfo.classList.add('active');
            signinBtn.style.display = 'none';
            signoutBtn.classList.add('active');
            
            signinModal.classList.remove('active');
            signinForm.reset();
        });

        signoutBtn.addEventListener('click', () => {
            isSignedIn = false;
            userInfo.classList.remove('active');
            signinBtn.style.display = 'block';
            signoutBtn.classList.remove('active');
        });
*/


        
        // Contact Form
        const contactForm = document.getElementById('contactForm');
        const successMessage = document.getElementById('successMessage');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            successMessage.style.display = 'block';
            contactForm.reset();
            
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 3000);
        });
   
document.addEventListener("DOMContentLoaded", function () {

    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');

            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            link.classList.add('active');
            document.getElementById(sectionId).classList.add('active');
        });
    });

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            successMessage.style.display = 'block';
            contactForm.reset();

            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 3000);
        });
    }

})