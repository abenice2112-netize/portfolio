// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navigation and Section Visibility
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        const allSections = document.querySelectorAll('section');

        if (targetId === '#home') {
            // Display all sections
            allSections.forEach(sec => {
                sec.style.display = '';
            });
            
            // Scroll to top
            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        } else {
            // Display only the specific section
            allSections.forEach(sec => {
                if (`#${sec.id}` === targetId) {
                    sec.style.display = '';
                } else {
                    sec.style.display = 'none';
                }
            });
            
            // Scroll to the top of the page since the section is now the first element
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
});

// Portfolio Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

// Show Graphic Design items by default on page load
window.addEventListener('DOMContentLoaded', () => {
    portfolioItems.forEach(item => {
        if (item.getAttribute('data-category') === 'design') {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 100);
        } else {
            item.style.display = 'none';
            item.style.opacity = '0';
        }
    });
});

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            if (item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Form Submission via AJAX for FormSubmit
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'Sending...';
        submitBtn.disabled = true;

        const formData = new FormData(this);

        fetch(this.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                return response.json();
            }
            throw new Error('Network response was not ok.');
        })
        .then(data => {
            // Show success message inside the page
            const existingStatus = document.querySelector('.message-status-alert');
            if (existingStatus) existingStatus.remove();

            const statusMessage = document.createElement('div');
            statusMessage.className = 'message-status-alert';
            statusMessage.style.cssText = 'background-color: #d4edda; color: #155724; padding: 15px; margin-bottom: 20px; border-radius: 5px; text-align: center; font-weight: bold; animation: fadeIn 0.5s;';
            statusMessage.innerText = 'Form submitted successfully!';
            
            contactForm.parentElement.insertBefore(statusMessage, contactForm);
            contactForm.reset();
        })
        .catch(error => {
            // If it fails (e.g., needs activation on the very first try), submit the form normally
            contactForm.submit();
        })
        .finally(() => {
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        });
    });
}

// Video Modal Functionality
const videoModal = document.getElementById('videoModal');
const videoFrame = document.getElementById('videoFrame');
const videoThumbnails = document.querySelectorAll('.video-thumbnail');
const modalClose = document.querySelector('.video-modal-close');

// Open video modal when clicking on video thumbnail
videoThumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', function() {
        const videoUrl = this.getAttribute('data-video-url');
        if (videoUrl && videoUrl !== 'https://www.youtube.com/embed/YOUR_VIDEO_ID') {
            const videoFrame = document.getElementById('videoFrame');
            const iframeFrame = document.getElementById('iframeFrame');
            
            if (videoUrl.includes('drive.google.com') || videoUrl.includes('youtube.com')) {
                videoFrame.style.display = 'none';
                iframeFrame.style.display = 'block';
                iframeFrame.src = videoUrl;
            } else {
                iframeFrame.style.display = 'none';
                videoFrame.style.display = 'block';
                videoFrame.src = videoUrl;
                // Auto play the video when opened
                setTimeout(() => videoFrame.play().catch(e => console.log("Autoplay prevented:", e)), 100);
            }
            
            videoModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            alert('Please add your video URL in the HTML file. See instructions in the README.');
        }
    });
});

// Close modal when clicking X
modalClose.addEventListener('click', closeVideoModal);

// Close modal when clicking outside
videoModal.addEventListener('click', function(e) {
    if (e.target === videoModal) {
        closeVideoModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && videoModal.classList.contains('active')) {
        closeVideoModal();
    }
});

function closeVideoModal() {
    videoModal.classList.remove('active');
    const videoFrame = document.getElementById('videoFrame');
    const iframeFrame = document.getElementById('iframeFrame');
    // Pause video before removing src
    if (videoFrame && videoFrame.pause) videoFrame.pause();
    if (videoFrame) videoFrame.src = '';
    if (iframeFrame) iframeFrame.src = '';
    document.body.style.overflow = 'auto';
}

// Scroll Animation for Portfolio Items
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe portfolio items for scroll animation
portfolioItems.forEach(item => {
    observer.observe(item);
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});
