// COLOR AND ICONS
const criteriaColors = {
  economy: '#FFB800',
  multiculturalism: '#C43BFF',
  immigration: '#00CFFF',
  influence: '#00DA72',
  freedom: '#FF4777',
  infrastructure: '#B4FF35'
};

const criteriaIcons = {
  economy: '💰',
  multiculturalism: '🌐',
  immigration: '🛂',
  influence: '🌍',
  freedom: '🕊️',
  infrastructure: '🏗️'
};

// Mapping key to display name
const labelToDisplayName = {
  economy: "Economic",
  multiculturalism: "Multiculturalism",
  immigration: "Immigration",
  influence: "Influence",
  freedom: "Freedom",
  infrastructure: "Livability"
};

// === CITY DATA ===
const cities = [
  {
    name: "1. New York City",
    image: "images/nyc.jpg",
    flag: "us",
    criteria: {
      Multiculturalism: 10,
      Economic: 9.5,
      Immigration: 8.0,
      Influence: 10,
      Freedom: 8.5,
      Livability: 8.2,
      Totalscore: 55.2,
    }
  },
  {
    name: "2. London",
    image: "images/london.jpg",
    flag: "gb",
    criteria: {
      Multiculturalism: 9.5,
      Economic: 9.3,
      Immigration: 7.8,
      Influence: 9.8,
      Freedom: 8.3,
      Livability: 8.1,
      Totalscore: 52.8,
    }
  },
    {
    name: "3. Toronto",
    image: "images/toronto.jpg",
    flag: "ca",
    criteria: {
      Multiculturalism: 9.8,
      Economic: 8.8,
      Immigration: 9.6,
      Influence: 8.2,
      Freedom: 9.5,
      Livability: 9.2,
      Totalscore: 54.1,
    }
  },
  {
    name: "4. Singapore",
    image: "images/singapore.jpg",
    flag: "sg",
    criteria: {
      Multiculturalism: 8.7,
      Economic: 9.1,
      Immigration: 8.2,
      Influence: 8.9,
      Freedom: 7.5,
      Livability: 9.0,
      Totalscore: 51.4,
    }
  },
  {
    name: "5. Dubai",
    image: "images/dubai.jpg",
    flag: "ae",
    criteria: {
      Multiculturalism: 9.2,
      Economic: 9.4,
      Immigration: 6.2,
      Influence: 9.1,
      Freedom: 6.0,
      Livability: 8.8,
      Totalscore: 48.7,
    }
  },
  {
    name: "6. Kuala Lumpur",
    image: "images/kuala-lumpur.jpg",
    flag: "my",
    criteria: {
      Multiculturalism: 8.5,
      Economic: 8.0,
      Immigration: 7.5,
      Influence: 7.5,
      Freedom: 7.2,
      Livability: 8.3,
      Totalscore: 47.0,
    }
  }

];

// === LOAD CARDS ===
const content = document.getElementById("content");

cities.forEach((city, index) => {
  const div = document.createElement("div");
  div.className = "city";
  div.style.cursor = "pointer";
  div.dataset.city = city.name.replace(/^\d+\.\s*/, '').toLowerCase().replace(/\s+/g, '-');

  const canvasId = `chart-${index}`;
  const legendId = `legend-${index}`;

  function countryCodeToFlagEmoji(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}


  div.innerHTML = `
    <div class="city-left">
      <h2><span class="flag">${countryCodeToFlagEmoji(city.flag)}</span> ${city.name}</h2>
      <div class="city-image-wrapper">
        <img src="${city.image}" alt="${city.name}" class="city-image">
        <div class="score-overlay">${city.criteria.Totalscore} / 60</div>
      </div>
    </div>
    <div class="city-right">
      <canvas id="${canvasId}" width="200" height="200"></canvas><div class="legend" id="${legendId}"></div>
    </div>
  `;

  div.addEventListener("click", () => {
    const citySlug = div.dataset.city;
    history.pushState(null, "", `#${citySlug}`);
    loadCityPage(citySlug);
  });

  content.appendChild(div);
  drawCircularChart(city.criteria, canvasId, legendId);
});

// === DRAW CHART ===

function drawCircularChart(criteria, canvasId, legendId) {
  const canvas = document.getElementById(canvasId);
  const ctx = canvas.getContext("2d");
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radiusStep = 15;
  const startRadius = 20;

  const keys = Object.keys(labelToDisplayName);
  const legend = document.getElementById(legendId);
  legend.innerHTML = "";

  const scores = keys.map((key) => {
    const label = labelToDisplayName[key];
    const score = criteria[label] || 0;
    return {
      key,
      score,
      percent: score / 10,
      current: 0, // for animation
    };
  });

  function drawFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    scores.forEach((item, i) => {
      const radius = startRadius + i * radiusStep;

      // Background ring
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = "#333";
      ctx.lineWidth = 2;
      ctx.stroke();
       

      // Animated arc
      ctx.beginPath();
      ctx.arc(
        centerX,
        centerY,
        radius,
        -Math.PI / 2,
        -Math.PI / 2 + 2 * Math.PI * item.current
      );
      ctx.strokeStyle = criteriaColors[item.key];
      ctx.lineWidth = 6;
      ctx.stroke();
    });
  }

let animationFrame;

function animateIn() {
  cancelAnimationFrame(animationFrame);
  scores.forEach(item => item.current = 0);

  function step() {
    let done = true;
    scores.forEach(item => {
      if (item.current < item.percent) {
        item.current += 0.03;
        if (item.current > item.percent) item.current = item.percent;
        done = false;
      }
    });
    drawFrame();
    if (!done) animationFrame = requestAnimationFrame(step);
  }

  step();
}

function reset() {
  cancelAnimationFrame(animationFrame);
  scores.forEach(item => item.current = item.percent);
  drawFrame();
}

// Use mouseover/mouseout instead of mouseenter/mouseleave
canvas.addEventListener("mouseover", animateIn);
canvas.addEventListener("mouseout", reset);




  // Initial static draw
  reset();

  // === LEGEND ===
  keys.forEach((key) => {
    const displayLabel = labelToDisplayName[key];
    const score = criteria[displayLabel] || 0;

    const item = document.createElement("div");
    item.className = "legend-item";
    item.innerHTML = `
      <span class="color-box" style="background-color: ${criteriaColors[key]}"></span>
      <span class="legend-icon">${criteriaIcons[key]}</span>
      <span class="legend-label">${displayLabel}</span>
      <span class="legend-score">${score}/10</span>
    `;
    legend.appendChild(item);
  });
}


// === PAGE ROUTING ===
function loadCityPage(slug) {
  fetch(`citypages/${slug}.html`)
    .then((res) => res.text())
    .then((html) => {
      document.getElementById("content").innerHTML = html;
    })
    .catch(() => {
      document.getElementById("content").innerHTML = "<p>Page not found.</p>";
    });
}

window.addEventListener("load", () => {
  const hash = location.hash.replace("#", "");
  if (hash) loadCityPage(hash);
});

window.addEventListener("popstate", () => {
  const hash = location.hash.replace("#", "");
  if (hash) loadCityPage(hash);
  else location.reload();
});
