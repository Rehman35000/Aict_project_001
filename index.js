
  // Show popup when page loads

window.onload = function () {
    Swal.fire({
        title: "Group Members",
        html: `
            <strong>Our University Project Team</strong><br><br>
            <ul style="list-style:none; padding:0; font-size:18px;">
                <li>• Ikram Ullah</li>
                <li>• salman ud din khan</li>
                <li>• minahil</li>
                 <li>• fatima</li>
            </ul>
        `,
        icon: "info",
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6"
    });
};


        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('mainNav');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Show different pages
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page-content').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Scroll to top
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        }

        // Scroll to hotels section
        function scrollToHotels(e) {
            e.preventDefault();
            const homePage = document.getElementById('home');
            const hotelsSection = document.getElementById('hotels');
            
            if (!homePage.classList.contains('active')) {
                showPage('home');
                setTimeout(() => {
                    hotelsSection.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            } else {
                hotelsSection.scrollIntoView({ behavior: 'smooth' });
            }
        }

        // Book hotel function
        function bookHotel(hotelName, price) {
            alert(`🏨 Booking ${hotelName} at ${price}/night\n\n✨ Please login or sign up to complete your reservation!`);
            showPage('login');
        }

        // Handle login form
        function handleLogin(e) {
            e.preventDefault();
            
            const email = e.target.querySelector('input[type="email"]').value;
            const password = e.target.querySelector('input[type="password"]').value;
            
            if (!email || !password) {
                alert('❌ Please fill in all fields!');
                return;
            }
            
            alert(`✅ Login successful!\n\nWelcome back, ${email.split('@')[0]}!`);
            showPage('home');
            e.target.reset();
        }

        // Handle signup form
        function handleSignup(e) {
            e.preventDefault();
            
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirm = document.getElementById('signupConfirm').value;
            const terms = document.getElementById('terms').checked;
            
            if (!name || !email || !password || !confirm) {
                alert('❌ Please fill in all fields!');
                return;
            }
            
            if (password !== confirm) {
                alert('❌ Passwords do not match!');
                return;
            }
            
            if (password.length < 6) {
                alert('❌ Password must be at least 6 characters long!');
                return;
            }
            
            if (!terms) {
                alert('❌ Please agree to the Terms & Conditions!');
                return;
            }
            
            alert(`🎉 Account created successfully!\n\nWelcome to LuxStay Hotels, ${name}!`);
            showPage('home');
            e.target.reset();
        }

        // Handle contact form
        function handleContact(e) {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const subject = document.getElementById('contactSubject').value;
            const message = document.getElementById('contactMessage').value;
            
            if (!name || !email || !subject || !message) {
                alert('❌ Please fill in all fields!');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('❌ Please enter a valid email address!');
                return;
            }
            
            alert(`📧 Thank you for your message, ${name}!\n\nWe'll get back to you at ${email} within 24 hours.`);
            e.target.reset();
        }

        // Newsletter subscription
        function subscribeNewsletter() {
            const email = document.getElementById('newsletterEmail').value;
            
            if (!email) {
                alert('❌ Please enter your email address!');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('❌ Please enter a valid email address!');
                return;
            }
            
            alert(`🎉 Thank you for subscribing!\n\nYou'll receive exclusive offers at ${email}`);
            document.getElementById('newsletterEmail').value = '';
        }

        // Enter key for newsletter
        document.addEventListener('DOMContentLoaded', function() {
            const newsletterInput = document.getElementById('newsletterEmail');
            if (newsletterInput) {
                newsletterInput.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        subscribeNewsletter();
                    }
                });
            }
        });
  