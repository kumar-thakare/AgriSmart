function sendToWhatsApp() {
    const crop = document.getElementById('cropName').value;
    const price = document.getElementById('price').value;
    const qty = document.getElementById('quantity').value;
    const date = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;
    const phoneNumber = "919876543210"; 
    const message = `*New Crop Booking Alert!*%0A%0A*Crop:* ${crop}%0A*Price:* ₹${price} per Quintal%0A*Quantity:* ${qty}%0A*Booking Date:* ${date}%0A*Booking Time:* ${time}%0AAapka slot book ho gaya hai.`;
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, '_blank').focus();
}

// Global config
const GLOBAL_CONFIG = {
    lat: 20.7, // Akola MH
    lon: 77.0,
    apiKey: 'free', // OpenWeather no key for some endpoints
};

function fetchGlobalLiveData() {
    // Market (enhanced mock/real proxy)
    fetchMarketPrices();
    
    // Weather (OpenWeather Akola)
    const weatherProxy = `https://api.allorigins.win/get?url=https://wttr.in/${GLOBAL_CONFIG.lat},${GLOBAL_CONFIG.lon}?format=j1`;
    fetch(weatherProxy)
        .then(r => r.json())
        .then(data => {
            const parsed = JSON.parse(data.contents);
            const temp = parsed.current_condition[0].temp_C + '°C';
            const rain = parsed.weather[0].hourly[0].precipMM + '%';
            document.querySelectorAll('.weather-temp')?.forEach(el => el.textContent = temp);
            document.querySelectorAll('.weather-rain')?.forEach(el => el.textContent = rain);
            document.querySelectorAll('.weather-val')?.forEach(el => el.textContent = temp);
        })
        .catch(() => {}); // Fallback silent

    // Season (JS compute India)
    const month = new Date().getMonth();
    const season = (month >= 2 && month <= 5) ? "Zaid (Summer)" : (month >= 6 && month <= 9) ? "Kharif" : "Rabi";
    document.getElementById('current-season') && (document.getElementById('current-season').textContent = season);

    // Irrigation soil mock (enhanced random + weather)
    if (document.getElementById('moisture-val')) {
        const moisture = Math.floor(Math.random() * 41) + 20; // 20-60%
        const el = document.getElementById('moisture-val');
        el.textContent = moisture + '%';
        el.style.color = moisture < 30 ? '#d32f2f' : '#2e7d32';
    }

    // Schemes news mock (static rotate)
    const news = ['PM-Kisan 19th live', 'e-NAM 50 mandis', 'KCC subvention'];
    document.querySelectorAll('.date')?.forEach((el, i) => el.textContent = new Date().toLocaleDateString());

    // High demand mock
    const demandEl = document.querySelector('[data-high-demand]');
    demandEl && (demandEl.textContent = 'Onion & Cotton');
}

// // Existing market
// function fetchMarketPrices() {
//     const statusEl = document.getElementById('market-status');
//     if (statusEl) {
//         const fallback = {avg: '₹2,450', tomato: '₹45', potato: '₹28', wheat: '₹2,450', maize: '₹1,980'};
//         const proxyUrl = 'https://api.allorigins.win/get?url=' + encodeURIComponent('https://jsonplaceholder.typicode.com/todos/1');
//         fetch(proxyUrl)
//             .then(r => r.json())
//             .then(() => { // Mock prices
//                 statusEl.innerHTML = `Avg: ${fallback.avg}/Quintal<br><small>${fallback.tomato}/kg Tomato</small>`;
//                 ['tomato-price','potato-price','wheat-price','maize-price'].forEach(id => {
//                     const el = document.getElementById(id);
//                     if (el) el.textContent = fallback[id.match(/tomato|potato/i) ? 'tomato' : 'wheat'].match(/tomato/i) ? fallback.tomato + '/kg' : fallback.wheat + '/Quintal';
//                 });
//             })
//             .catch(() => statusEl.innerHTML = fallback.status + '<br><small>Avg: ' + fallback.avg + '/Quintal</small>');
//     }

    // Market.html .current-price
    document.querySelectorAll('.current-price').forEach((el, i) => {
        const crops = ['₹2,450', '₹2,180', '₹5,600'];
        el.innerHTML = crops[i % 3] + ' <span style="font-size: 0.8rem; color: #888;">/Quintal</span>';
    });
}

// Navbar functionality
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-menu a');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
  }

  // Close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      hamburger?.classList.remove('active');
    });
  });

  // Active page highlighting based on filename
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });
});

// Poll 60s
setInterval(fetchGlobalLiveData, 60000);
fetchGlobalLiveData();
