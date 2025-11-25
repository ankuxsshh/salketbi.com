// Add this to your existing JavaScript file or create a new one
document.addEventListener('DOMContentLoaded', function () {
  const langSwitch = document.getElementById('langSwitch');
  const langText = document.querySelector('.lang-text');

  // Check current language and set initial state
  const currentLang = document.documentElement.lang;
  updateButtonText(currentLang);

  langSwitch.addEventListener('click', function () {
    const currentLang = document.documentElement.lang;
    let newLang, newDir;

    if (currentLang === 'en') {
      newLang = 'ar';
      newDir = 'rtl';
    } else {
      newLang = 'en';
      newDir = 'ltr';
    }

    // Get current page and redirect to corresponding language version
    redirectToLanguagePage(newLang);
  });

  function updateButtonText(lang) {
    if (lang === 'en') {
      langText.textContent = 'العربية';
    } else {
      langText.textContent = 'English';
    }
  }

  function redirectToLanguagePage(targetLang) {
    const currentPage = window.location.pathname.split('/').pop();
    let newPage = '';

    // Define page mappings
    const pageMappings = {
      // English to Arabic mappings
      'index.html': 'index-ar.html',
      'aboutus.html': 'aboutus-ar.html',
      'legalservices.html': 'legalservices-ar.html',
      'legalteam.html': 'legalteam-ar.html',
      'contactus.html': 'contactus-ar.html',

      // Arabic to English mappings (reverse)
      'index-ar.html': 'index.html',
      'aboutus-ar.html': 'aboutus.html',
      'legalservices-ar.html': 'legalservices.html',
      'legalteam-ar.html': 'legalteam.html',
      'contactus-ar.html': 'contactus.html'
    };

    // Check if current page exists in mappings
    if (pageMappings[currentPage]) {
      newPage = pageMappings[currentPage];
    } else {
      // Default behavior for unmapped pages
      if (targetLang === 'ar') {
        newPage = 'index-ar.html'; // Redirect to Arabic home
      } else {
        newPage = 'index.html'; // Redirect to English home
      }
    }

    // Store language preference
    localStorage.setItem('preferredLang', targetLang);
    localStorage.setItem('preferredDir', targetLang === 'ar' ? 'rtl' : 'ltr');

    // Redirect to the new page
    window.location.href = newPage;
  }

  // Check for saved language preference on page load
  const savedLang = localStorage.getItem('preferredLang');
  const savedDir = localStorage.getItem('preferredDir');

  if (savedLang && savedDir) {
    document.documentElement.lang = savedLang;
    document.documentElement.dir = savedDir;
    updateButtonText(savedLang);

    // Optional: Auto-redirect to correct language version if needed
    autoRedirectToPreferredLanguage(savedLang);
  }

  function autoRedirectToPreferredLanguage(preferredLang) {
    const currentPage = window.location.pathname.split('/').pop();
    const isArabicPage = currentPage.includes('-ar.html');

    if (preferredLang === 'ar' && !isArabicPage && currentPage !== 'index-ar.html') {
      // User prefers Arabic but is on English page
      redirectToLanguagePage('ar');
    } else if (preferredLang === 'en' && isArabicPage && currentPage !== 'index.html') {
      // User prefers English but is on Arabic page
      redirectToLanguagePage('en');
    }
  }
});