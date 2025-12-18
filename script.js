// Initialize Lucide Icons
lucide.createIcons();

// --- DOM Elements ---
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');
const quoteForm = document.getElementById('quote-form');
const submitBtn = document.getElementById('submit-btn');
const btnText = document.getElementById('btn-text');
const btnLoader = document.getElementById('btn-loader');
const successMessage = document.getElementById('success-message');
const userNameDisplay = document.getElementById('user-name-display');

// Phone Logic
const countrySelect = document.getElementById('country-code');
const phoneInput = document.getElementById('whatsapp');

// --- Mobile Menu Toggle ---
mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Close menu when clicking a link
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// --- Phone Placeholder Logic ---
countrySelect.addEventListener('change', (e) => {
  const code = e.target.value;
  
  switch(code) {
    case '+55': // Brazil
      phoneInput.placeholder = '(11) 99999-9999';
      break;
    case '+1': // USA
      phoneInput.placeholder = '(555) 123-4567';
      break;
    case '+351': // Portugal
      phoneInput.placeholder = '912 345 678';
      break;
    default:
      phoneInput.placeholder = '99999-9999';
  }
});

// --- Form Submission ---
quoteForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = document.getElementById('name').value;
  
  // Loading State
  submitBtn.disabled = true;
  submitBtn.classList.add('opacity-80', 'cursor-not-allowed');
  btnText.textContent = 'Enviando...';
  btnLoader.classList.remove('hidden');

  // Simulate API Call
  setTimeout(() => {
    // Success State
    quoteForm.classList.add('hidden');
    successMessage.classList.remove('hidden');
    successMessage.classList.add('flex');
    userNameDisplay.textContent = name;
    
    // Scroll to success message
    const quotationSection = document.getElementById('quotation');
    quotationSection.scrollIntoView({ behavior: 'smooth' });

    // Reset Form
    quoteForm.reset();
  }, 1500);
});
