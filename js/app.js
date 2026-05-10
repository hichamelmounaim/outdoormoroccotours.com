document.addEventListener('DOMContentLoaded', () => {
  // Mobile Nav
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Header Scroll
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 50);
    }
  });

  // Trek Pack Calculator
  const calcPackBtn = document.getElementById('calcPackBtn');
  if (calcPackBtn) {
    calcPackBtn.addEventListener('click', calculatePackWeight);
  }

  // Currency Converter
  const convertBtn = document.getElementById('convertBtn');
  if (convertBtn) {
    convertBtn.addEventListener('click', convertCurrency);
  }
});

function calculatePackWeight() {
  const bodyWeight = parseFloat(document.getElementById('bodyWeight').value);
  const tripType = document.getElementById('tripType').value;
  
  if (isNaN(bodyWeight) || bodyWeight <= 0) {
    alert('Please enter a valid body weight.');
    return;
  }

  let basePercentage = 0;
  if (tripType === 'day') {
    basePercentage = 0.10; // 10% for day hike
  } else if (tripType === 'multi') {
    basePercentage = 0.20; // 20% for multi-day
  } else if (tripType === 'desert') {
    basePercentage = 0.15; // 15% (water heavy, gear light)
  }

  const maxWeightLbs = bodyWeight * basePercentage;
  const maxWeightKg = maxWeightLbs * 0.453592;

  const resultArea = document.getElementById('packResultArea');
  const resultValue = document.getElementById('packResultValue');

  resultValue.innerHTML = `${maxWeightLbs.toFixed(1)} lbs<br><span style="font-size:1.2rem; color:var(--text-secondary);">${maxWeightKg.toFixed(1)} kg</span>`;
  resultArea.classList.add('show');
}

function convertCurrency() {
  const amount = parseFloat(document.getElementById('currencyAmount').value);
  const direction = document.getElementById('convertDirection').value;

  if (isNaN(amount) || amount < 0) {
    alert('Please enter a valid amount.');
    return;
  }

  // Approximate exchange rates (Fixed for demo purposes)
  const madToUsd = 0.10; // 1 MAD = 0.10 USD
  const usdToMad = 10.0; // 1 USD = 10 MAD

  let result = 0;
  let text = '';

  if (direction === 'usd_mad') {
    result = amount * usdToMad;
    text = `${amount} USD = ${result.toFixed(2)} MAD`;
  } else {
    result = amount * madToUsd;
    text = `${amount} MAD = ${result.toFixed(2)} USD`;
  }

  const resultArea = document.getElementById('currencyResultArea');
  const resultValue = document.getElementById('currencyResultValue');

  resultValue.textContent = text;
  resultArea.classList.add('show');
}



// ============================================
// GLOBAL PREMIUM UX ENHANCEMENTS (Auto-Injected)
// ============================================

(function() {
  // 1. Override native alert with Premium Toast Notifications
  const originalAlert = window.alert;
  window.alert = function(message) {
    let toastContainer = document.getElementById('premium-toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'premium-toast-container';
      toastContainer.style.cssText = 'position:fixed; bottom:30px; right:30px; z-index:99999; display:flex; flex-direction:column; gap:10px; pointer-events:none;';
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.style.cssText = 'background: #ff4d4f; color: white; padding: 16px 24px; border-radius: 8px; box-shadow: 0 10px 25px rgba(255,77,79,0.4); font-family: system-ui, -apple-system, sans-serif; font-weight: 600; font-size: 14px; transform: translateX(120%); opacity: 0; transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55); display: flex; align-items: center; gap: 12px; pointer-events:auto;';
    toast.innerHTML = '<span style="font-size:20px;">⚠️</span> ' + message;
    
    toastContainer.appendChild(toast);
    
    // Animate in
    requestAnimationFrame(() => {
      toast.style.transform = 'translateX(0)';
      toast.style.opacity = '1';
    });
    
    // Animate out and remove
    setTimeout(() => {
      toast.style.transform = 'translateX(120%)';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  };

  // 2. Global Button Ripple Effect
  document.addEventListener('click', function(e) {
    const target = e.target.closest('button, .btn');
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = document.createElement('span');
    ripple.style.cssText = `position: absolute; background: rgba(255, 255, 255, 0.4); border-radius: 50%; transform: scale(0); animation: rippleAnim 0.6s linear; pointer-events: none; left: ${x}px; top: ${y}px; width: 100px; height: 100px; margin-left: -50px; margin-top: -50px;`;
    
    if(target.style.position === '') target.style.position = 'relative';
    target.style.overflow = 'hidden';
    target.appendChild(ripple);

    if (!document.getElementById('ripple-style')) {
      const style = document.createElement('style');
      style.id = 'ripple-style';
      style.innerHTML = '@keyframes rippleAnim { to { transform: scale(4); opacity: 0; } }';
      document.head.appendChild(style);
    }

    setTimeout(() => ripple.remove(), 600);
  });

  // 3. Smart Success Particle Animations for specific action buttons
  const triggerKeywords = ['calc', 'convert', 'gen', 'submit', 'estimate'];
  document.addEventListener('click', function(e) {
    const target = e.target.closest('button');
    if (!target) return;
    
    const id = (target.id || '').toLowerCase();
    const text = (target.textContent || '').toLowerCase();
    
    const isActionBtn = triggerKeywords.some(kw => id.includes(kw) || text.includes(kw));
    
    if (isActionBtn) {
      // Create a subtle loading state
      const originalText = target.innerHTML;
      target.style.opacity = '0.8';
      target.style.pointerEvents = 'none';
      target.innerHTML = '<span style="display:inline-block; width:14px; height:14px; border:2px solid currentColor; border-right-color:transparent; border-radius:50%; animation:spin 0.75s linear infinite; margin-right:8px; vertical-align:middle;"></span> Processing...';
      
      if (!document.getElementById('spin-style')) {
        const style = document.createElement('style');
        style.id = 'spin-style';
        style.innerHTML = '@keyframes spin { to { transform: rotate(360deg); } }';
        document.head.appendChild(style);
      }

      setTimeout(() => {
        target.innerHTML = originalText;
        target.style.opacity = '1';
        target.style.pointerEvents = 'auto';
        
        // Fire particles from the button
        fireParticles(e.clientX, e.clientY);
      }, 600);
    }
  });

  function fireParticles(x, y) {
    const colors = ['#007bff', '#28a745', '#ffc107', '#17a2b8'];
    for (let i = 0; i < 15; i++) {
      const particle = document.createElement('div');
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = Math.random() * 8 + 4;
      
      particle.style.cssText = `position: fixed; left: ${x}px; top: ${y}px; width: ${size}px; height: ${size}px; background: ${color}; border-radius: 50%; pointer-events: none; z-index: 99999;`;
      document.body.appendChild(particle);

      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 100 + 50;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity - 50;

      particle.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
      ], {
        duration: Math.random() * 500 + 500,
        easing: 'cubic-bezier(0, .9, .57, 1)',
        fill: 'forwards'
      });

      setTimeout(() => particle.remove(), 1000);
    }
  }
})();
