document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const toggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Home Hero Issue Cycler
  const cycleHeroBtn = document.getElementById("cycleHeroBtn");
  const heroImg = document.getElementById("heroFeatureImg");
  const heroLabel = document.getElementById("heroFeatureLabel");
  if (cycleHeroBtn && heroImg && heroLabel && typeof HOTLINE_ITEMS !== "undefined") {
    let currentIdx = 0;
    cycleHeroBtn.addEventListener("click", () => {
      currentIdx = (currentIdx + 1) % HOTLINE_ITEMS.length;
      const item = HOTLINE_ITEMS[currentIdx];
      heroImg.src = item.image;
      heroImg.alt = item.title;
      heroLabel.textContent = `ISSUE ${String(currentIdx + 1).padStart(2, "0")} // ${item.title.split("//")[0].trim()}`;
    });
  }

  // Render Dynamic CMS Cards (Work & Journal pages)
  const grid = document.getElementById("cmsGrid");
  if (grid && typeof HOTLINE_ITEMS !== "undefined") {
    const renderCards = (filter = "All") => {
      const list = filter === "All"
        ? HOTLINE_ITEMS
        : HOTLINE_ITEMS.filter(item => item.category === filter);

      grid.innerHTML = list.map(item => `
        <article class="card">
          <img src="${item.image}" alt="${item.title}" class="card-img">
          <div class="card-body">
            <span class="tag">${item.category} • ${item.date}</span>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-text">${item.summary}</p>
            <button class="btn btn-outline open-modal" data-id="${item.id}">Inspect Concept</button>
          </div>
        </article>
      `).join("");

      document.querySelectorAll(".open-modal").forEach(btn => {
        btn.addEventListener("click", () => openConceptModal(btn.dataset.id));
      });
    };

    renderCards();

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderCards(btn.dataset.filter);
      });
    });
  }

  // Modal Logic
  const modal = document.getElementById("conceptModal");
  const closeModal = document.getElementById("closeModal");

  function openConceptModal(id) {
    const item = HOTLINE_ITEMS.find(entry => entry.id === id);
    if (!item || !modal) return;
    document.getElementById("modalImg").src = item.image;
    document.getElementById("modalImg").alt = item.title;
    document.getElementById("modalTag").textContent = `${item.category} // ${item.era}`;
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalDesc").textContent = item.details;
    modal.classList.add("open");
  }

  if (closeModal && modal) {
    closeModal.addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", e => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  // Contact Form Handler
  const form = document.getElementById("hotlineForm");
  const statusBanner = document.getElementById("formStatus");
  if (form && statusBanner) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const service = document.getElementById("inquiryType").value;
      statusBanner.style.display = "block";
      statusBanner.textContent = `Transmission received, ${name}. Your "${service}" brief is logged on the HOT LINE.`;
      form.reset();
    });
  }
});

// Render Events / Comeback Schedule
  const scheduleList = document.getElementById("scheduleList");
  if (scheduleList && typeof HOTLINE_EVENTS !== "undefined") {
    const renderEvents = (typeFilter = "All") => {
      const items = typeFilter === "All"
        ? HOTLINE_EVENTS
        : HOTLINE_EVENTS.filter(ev => ev.type === typeFilter);

      scheduleList.innerHTML = items.map(ev => `
        <article class="event-row">
          <div class="event-date-box">${ev.date}</div>
          <div style="flex: 1; min-width: 220px;">
            <span class="tag">${ev.type} • ${ev.status}</span>
            <h3 class="card-title" style="margin-bottom: 0.25rem;">${ev.title}</h3>
            <p class="card-text" style="margin-bottom: 0;">${ev.venue}</p>
          </div>
          <a href="contact.html" class="btn btn-outline">RSVP / Inquire</a>
        </article>
      `).join("");
    };

    renderEvents();

    document.querySelectorAll(".event-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".event-filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderEvents(btn.dataset.type);
      });
    });
  }

 // Render Embedded Video Reel + K-Pop Track Pairing
  const videoGrid = document.getElementById("videoGrid");
  if (videoGrid && typeof HOTLINE_VIDEOS !== "undefined") {
    const renderVideos = (moodFilter = "All") => {
      const list = moodFilter === "All"
        ? HOTLINE_VIDEOS
        : HOTLINE_VIDEOS.filter(vid => vid.mood === moodFilter);

     videoGrid.innerHTML = list.map((vid, cardIdx) => {
        const firstEmbed = vid.embeds[0];
        return `
          <article class="card" data-card-index="${cardIdx}">
            <img src="${vid.image}" alt="${vid.title}" class="card-img">
            <div class="card-body">
              <span class="tag">${vid.mood}</span>
              <h3 class="card-title">${vid.title}</h3>
              <div class="track-badge">♪ ${vid.track} — <strong>${vid.artist}</strong></div>

              <div class="mv-tabs" role="tablist" aria-label="Select music video for ${vid.title}">
                ${vid.embeds.map((item, tabIdx) => `
                  <button
                    type="button"
                    role="tab"
                    class="mv-tab-btn ${tabIdx === 0 ? "is-active" : ""}"
                    aria-selected="${tabIdx === 0 ? "true" : "false"}"
                    data-embed-url="${item.url}"
                    data-embed-title="${item.label}">
                    ${item.label}
                  </button>
                `).join("")}
              </div>

              <div class="video-frame-wrap">
                <iframe
                  class="mv-frame"
                  src="${firstEmbed.url}"
                  title="${firstEmbed.label}"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen>
                </iframe>
              </div>

              <p class="card-text">${vid.notes}</p>
            </div>
          </article>
        `;
      }).join("");
    };

    renderVideos();

    document.querySelectorAll(".mood-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".mood-filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderVideos(btn.dataset.mood);
      });
    });
  }

videoGrid.addEventListener("click", (event) => {
      const tabBtn = event.target.closest(".mv-tab-btn");
      if (!tabBtn) return;

      const card = tabBtn.closest(".card");
      const iframe = card.querySelector(".mv-frame");
      const cardTabs = card.querySelectorAll(".mv-tab-btn");

      cardTabs.forEach(btn => {
        const isSelected = btn === tabBtn;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-selected", String(isSelected));
      });

      if (iframe && tabBtn.dataset.embedUrl) {
        iframe.src = tabBtn.dataset.embedUrl;
        iframe.title = tabBtn.dataset.embedTitle || "Embedded Video";
      }
    });