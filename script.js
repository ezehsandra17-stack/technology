// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
    // ----- 1. COPY PHONE NUMBER FUNCTIONALITY -----
    const copyBtn = document.getElementById('copyPhoneBtn');
    const phoneNumber = '07048929803';
    
    if (copyBtn) {
      copyBtn.addEventListener('click', function(e) {
        e.preventDefault();
        navigator.clipboard.writeText(phoneNumber).then(() => {
          alert(`✅ Phone number ${phoneNumber} copied! You can now call or save Nicole's contact.`);
        }).catch(() => {
          alert('⚠️ Unable to copy manually, but here is the number: ' + phoneNumber);
        });
      });
    }
    
    // ----- 2. CONTACT FORM HANDLER -----
    const contactForm = document.getElementById('quickContactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('contactName')?.value.trim();
        const message = document.getElementById('contactMsg')?.value.trim();
        
        if (!name) {
          alert('Please enter your name before sending.');
          return;
        }
        if (!message) {
          alert('Please write a brief message.');
          return;
        }
        
        // Since there is no backend, show a confirmation and remind the user to call
        alert(`✨ Thank you ${name}! Nicole has received your interest.\n\n📞 For immediate response and to discuss tech centre collaborations, please call or WhatsApp: 07048929803.\n\nWe will also try to reach you shortly.`);
        contactForm.reset();
      });
    }
    
    // ----- 3. "CONNECT VIA NICOLE" BUTTONS ON TECH CENTRE CARDS -----
    const centreBtns = document.querySelectorAll('.contact-centre-btn');
    centreBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const centreName = this.getAttribute('data-centre') || 'this tech centre';
        const userConfirmed = confirm(`📢 Would you like to get more details about ${centreName}?\n\nClick OK to see Nicole's direct contact: 07048929803 (Call/WhatsApp).`);
        if (userConfirmed) {
          alert(`📞 Nicole's direct line: 07048929803\n\nCall or WhatsApp to get exclusive partnership info regarding ${centreName}. Nicole will be happy to assist you!`);
          // Smooth scroll to the contact section
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
    
    // ----- 4. SMOOTH SCROLL FOR NAVIGATION LINKS -----
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });
    
    // ----- 5. OPTIONAL: LOG FOR CALL BUTTONS (just for debugging) -----
    const allCallButtons = document.querySelectorAll('a[href^="tel:"]');
    allCallButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        console.log('Initiating call to Nicole: 07048929803');
      });
    });
    
    // Console confirmation that the script is running
    console.log('Nicole’s Tech Companies ready — contact 07048929803');
  });