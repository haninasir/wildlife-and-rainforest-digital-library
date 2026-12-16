document.addEventListener("DOMContentLoaded", () => {
  /* 1. Welcome Screen + Sound on Enter Button */
  const welcomeOverlay = document.getElementById("welcomeOverlay");
  const enterLibraryBtn = document.getElementById("enterLibraryBtn");
  const enterSound = document.getElementById("enterSound");

  if (welcomeOverlay) {
    document.body.classList.add("welcome-locked");
  }

  function enterDigitalLibrary() {
    if (enterSound) {
      enterSound.currentTime = 0;
      enterSound.play().catch(() => {});
    }
    if (welcomeOverlay) {
      welcomeOverlay.classList.add("hidden");
    }
    document.body.classList.remove("welcome-locked");
  }

  if (enterLibraryBtn) {
    enterLibraryBtn.addEventListener("click", enterDigitalLibrary);
  }

  /* 2. Hero Search (E-Resources Finder) */
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const heroSearchResults = document.getElementById("heroSearchResults");

  const eresourcesCatalog = [
    {
      title: "Malayan Tiger Conservation",
      category: "E-Book",
      info: "A. Rahman (2024)",
      url: "e-books.html"
    },
    {
      title: "Canopy of Borneo",
      category: "E-Book",
      info: "S. Lim (2023)",
      url: "e-books.html"
    },
    {
      title: "Tropical Forest Ecology & Biodiversity",
      category: "E-Journal",
      info: "Journal of Rainforest Studies",
      url: "e-journals.html"
    },
    {
      title: "Primate Habitat Protection Report",
      category: "E-Journal",
      info: "Conservation Research Quarterly",
      url: "e-journals.html"
    },
    {
      title: "Wildlife Magazine — A New Hope",
      category: "E-Magazine",
      info: "FlipHTML5 Bookcase",
      url: "e-magazines.html"
    },
    {
      title: "National Wildlife Federation",
      category: "E-Magazine",
      info: "FlipHTML5 Bookcase",
      url: "e-magazines.html"
    }
  ];

  function renderHeroSearch() {
    if (!searchInput || !heroSearchResults) return;
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
      heroSearchResults.classList.remove("visible");
      heroSearchResults.innerHTML = "";
      return;
    }

    const matches = eresourcesCatalog.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.info.toLowerCase().includes(query)
    );

    heroSearchResults.classList.add("visible");

    if (matches.length === 0) {
      heroSearchResults.innerHTML = `
        <div class="search-no-result">
          Tiada bahan E-Resources ditemui untuk "<strong>${searchInput.value.trim()}</strong>".
        </div>
      `;
      return;
    }

    heroSearchResults.innerHTML = matches
      .map(
        (item) => `
        <a href="${item.url}" class="search-result-item">
          <div>
            <div class="search-result-title">${item.title}</div>
            <div class="search-result-meta">${item.info}</div>
          </div>
          <span class="search-result-badge">${item.category}</span>
        </a>
      `
      )
      .join("");
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      if (!searchInput) return;
      if (!searchInput.value.trim()) {
        searchInput.focus();
        return;
      }
      renderHeroSearch();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", renderHeroSearch);
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        renderHeroSearch();
      }
    });
  }

  /* 3. Hero Dots */
  const dots = document.querySelectorAll(".dots .dot");
  const heroSlides = [
    {
      line1: "Canopy &",
      line2: "Rainforest",
      desc: "Dive into stratified tropical ecosystems, rare epiphytes, and biodiversity field archives from emergent trees to the forest floor."
    },
    {
      line1: "Wildlife &",
      line2: "Rainforest",
      desc: "From elusive big cats to gentle marine giants, explore our digital collection of books, journals and research that bring you face to face with the marvels of our planet."
    },
    {
      line1: "Rare Fauna &",
      line2: "Habitats",
      desc: "Examine conservation studies, species profiles, and ecological research across protected tropical reserves."
    },
    {
      line1: "Digital Books &",
      line2: "Journals",
      desc: "Access curated e-books, peer-reviewed environmental journals, and reference guides in one place."
    },
    {
      line1: "Field Notes &",
      line2: "Conservation",
      desc: "Track threatened species data and explore practical resources supporting rainforest protection."
    }
  ];

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      const slide = heroSlides[idx];
      if (!slide) return;

      dots.forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");

      const h1 = document.querySelector(".hero-content h1");
      const p = document.querySelector(".hero-content p");
      if (h1) h1.innerHTML = `${slide.line1} <br><span>${slide.line2}</span>`;
      if (p) p.textContent = slide.desc;
    });
  });
  /* 3b. Auto-Inject Floating Chat Widget On All Pages */
  if (!document.getElementById("aiChatToggle")) {
    const chatWrapper = document.createElement("div");
    chatWrapper.innerHTML = `
      <button type="button" class="ai-chat-toggle" id="aiChatToggle" aria-label="Chat with Librarian">
        <span>💬</span>
        <span>Chat with Librarian!</span>
      </button>

      <div class="ai-chat-box" id="aiChatBox" aria-hidden="true">
        <div class="ai-chat-header">
          <div>
            <strong>Library Assistant</strong>
            <div class="ai-chat-sub">IML625 Wildlife &amp; Rainforest</div>
          </div>
          <button type="button" class="ai-chat-close" id="aiCloseBtn" aria-label="Close chat">&times;</button>
        </div>

        <div class="ai-chat-chips">
          <button type="button" class="ai-chip" data-prompt="Rainforest mammals">Mammals</button>
          <button type="button" class="ai-chip" data-prompt="E-books and journals">E-Resources</button>
          <button type="button" class="ai-chip" data-prompt="Conservation tips">Conservation</button>
        </div>

        <div class="ai-chat-messages" id="aiMessages">
          <div class="ai-msg bot">Hello! Ask me about wildlife, rainforests, e-books, or journals.</div>
        </div>

        <form class="ai-chat-form" id="aiForm">
          <input type="text" id="aiInput" placeholder="Type your question..." autocomplete="off">
          <button type="button" id="emojiBtn" title="Add leaf">🌿</button>
          <label for="attachFileInput" class="ai-attach-btn" title="Attach file">📎</label>
          <input type="file" id="attachFileInput" style="display: none;">
          <button type="submit">Send</button>
        </form>
      </div>
    `;
    document.body.appendChild(chatWrapper);
  }

  /* 4. Floating Chat with Librarian Widget */
  const aiChatToggle = document.getElementById("aiChatToggle");
  const aiChatBox = document.getElementById("aiChatBox");
  const aiCloseBtn = document.getElementById("aiCloseBtn");
  const aiForm = document.getElementById("aiForm");
  const aiInput = document.getElementById("aiInput");
  const aiMessages = document.getElementById("aiMessages");
  const aiChips = document.querySelectorAll(".ai-chip");
  const emojiBtn = document.getElementById("emojiBtn");
  const attachFileInput = document.getElementById("attachFileInput");

  function toggleChat(forceOpen) {
    if (!aiChatBox) return;
    const shouldOpen =
      typeof forceOpen === "boolean"
        ? forceOpen
        : !aiChatBox.classList.contains("open");
    aiChatBox.classList.toggle("open", shouldOpen);
    aiChatBox.setAttribute("aria-hidden", String(!shouldOpen));
    if (shouldOpen && aiInput) aiInput.focus();
  }

  function appendMessage(text, sender) {
    if (!aiMessages) return;
    const bubble = document.createElement("div");
    bubble.className = `ai-msg ${sender}`;
    bubble.textContent = text;
    aiMessages.appendChild(bubble);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function generateReply(promptText) {
    const q = promptText.toLowerCase();
    if (q.includes("mammal") || q.includes("tiger") || q.includes("cat") || q.includes("tapir")) {
      return "Rainforest mammals include tigers, clouded leopards, Malayan tapirs, and primates. Browse full-text records under Collections.";
    }
    if (q.includes("journal") || q.includes("e-book") || q.includes("ebook") || q.includes("resource")) {
      return "Check E-Resources or Featured Collections for digital ecology books and peer-reviewed wildlife journals.";
    }
    if (q.includes("conserv") || q.includes("habitat") || q.includes("protect")) {
      return "Rainforest conservation focuses on canopy connectivity, habitat protection, and threatened species research.";
    }
    return "Ask me about rainforest mammals, conservation, e-books, or journals in the IML625 library.";
  }

  function handleChatSubmit(rawText) {
    const text = rawText.trim();
    if (!text) return;
    appendMessage(text, "user");
    if (aiInput) aiInput.value = "";

    setTimeout(() => {
      appendMessage(generateReply(text), "bot");
    }, 250);
  }

  if (aiChatToggle) aiChatToggle.addEventListener("click", () => toggleChat());
  if (aiCloseBtn) aiCloseBtn.addEventListener("click", () => toggleChat(false));

  if (aiForm) {
    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (aiInput) handleChatSubmit(aiInput.value);
    });
  }

  aiChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      handleChatSubmit(chip.dataset.prompt || chip.textContent);
    });
  });

  if (emojiBtn && aiInput) {
    emojiBtn.addEventListener("click", () => {
      aiInput.value += " 🌿";
      aiInput.focus();
    });
  }

  if (attachFileInput) {
    attachFileInput.addEventListener("change", () => {
      const file = attachFileInput.files && attachFileInput.files[0];
      if (file) {
        appendMessage(`Attached file: ${file.name}`, "user");
        setTimeout(() => {
          appendMessage("Thank you! A librarian has received your attachment note.", "bot");
        }, 250);
        attachFileInput.value = "";
      }
    });
  }

  /* 5. About Us Scroll Reveal */
  const aboutRevealItems = document.querySelectorAll(".about-wr-reveal");
  if (aboutRevealItems.length > 0) {
    const aboutObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    aboutRevealItems.forEach((el) => aboutObserver.observe(el));
  }

  /* 6. Circular / Game Wheel Partner Selector */
  const wheelCards = Array.from(document.querySelectorAll("#wrPartnerWheel .wr-wheel-card"));
  const wheelPrevBtn = document.getElementById("wrPrevBtn");
  const wheelNextBtn = document.getElementById("wrNextBtn");
  const wheelCounter = document.getElementById("wrWheelCounter");
  const wheelStage = document.getElementById("wrPartnerWheel");

  if (wheelCards.length > 0 && wheelPrevBtn && wheelNextBtn && wheelStage) {
    let activeIndex = 0;
    const total = wheelCards.length;
    let wheelLock = false;

    function renderPartnerWheel() {
      wheelCards.forEach((card, idx) => {
        card.classList.remove("is-active", "is-prev", "is-next", "is-far-prev", "is-far-next");
        let offset = (idx - activeIndex + total) % total;
        if (offset > total / 2) offset -= total;

        if (offset === 0) {
          card.classList.add("is-active");
        } else if (offset === -1) {
          card.classList.add("is-prev");
        } else if (offset === 1) {
          card.classList.add("is-next");
        } else if (offset === -2) {
          card.classList.add("is-far-prev");
        } else if (offset === 2) {
          card.classList.add("is-far-next");
        }
      });

      if (wheelCounter) {
        wheelCounter.textContent = `${activeIndex + 1} / ${total}`;
      }
    }

    function spinPartnerNext() {
      activeIndex = (activeIndex + 1) % total;
      renderPartnerWheel();
    }

    function spinPartnerPrev() {
      activeIndex = (activeIndex - 1 + total) % total;
      renderPartnerWheel();
    }

    wheelNextBtn.addEventListener("click", spinPartnerNext);
    wheelPrevBtn.addEventListener("click", spinPartnerPrev);

    wheelCards.forEach((card) => {
      card.addEventListener("click", () => {
        if (card.classList.contains("is-next")) spinPartnerNext();
        if (card.classList.contains("is-prev")) spinPartnerPrev();
      });
    });

    wheelStage.addEventListener(
      "wheel",
      (e) => {
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (Math.abs(delta) < 12) return;
        e.preventDefault();
        if (wheelLock) return;
        wheelLock = true;
        if (delta > 0) spinPartnerNext();
        else spinPartnerPrev();
        setTimeout(() => {
          wheelLock = false;
        }, 320);
      },
      { passive: false }
    );

    renderPartnerWheel();
  }

/* 7. Shared Footer Injection (With Logo) */
  const sharedFooter = document.getElementById("shared-footer");
  if (sharedFooter) {
    sharedFooter.innerHTML = `
      <section class="contact-banner" style="margin-top: 60px;">
        <div>
          <span class="banner-label">WILDLIFE &amp; RAINFOREST DIGITAL LIBRARY</span>
          <h2>Learn today.<br><span>Protect tomorrow.</span></h2>
        </div>
        <div class="banner-leaf">🌿</div>
      </section>

      <footer class="footer">
        <div style="display: flex; flex-direction: column; align-items: center; gap: 10px; margin-bottom: 14px;">
          <img
            src="logo removebg.png"
            alt="Wildlife &amp; Rainforest Digital Library"
            class="footer-logo-img"
            style="height: 64px; width: auto; object-fit: contain; display: block; filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.45));"
          />
          <div class="footer-logo" style="margin-bottom: 0;">WILDLIFE &amp; RAINFOREST</div>
        </div>
        <p>Wildlife &amp; Rainforest Digital Library</p>
        <span>&copy; 2026 WILDLIFE &amp; RAINFOREST. DISCOVER THE WILD.</span>
      </footer>
    `;
  }
  /* 8. Navbar Quick Search & Member Login Modals */
  if (!document.getElementById("libSearchModal")) {
    const modalsWrapper = document.createElement("div");
    modalsWrapper.innerHTML = `
      <div class="lib-modal-backdrop" id="libSearchModal" aria-hidden="true">
        <div class="lib-modal-box">
          <div class="lib-modal-head">
            <h3>Quick Library Search</h3>
            <button type="button" class="lib-modal-close" id="closeLibSearch">&times;</button>
          </div>
          <input type="text" id="libQuickSearchInput" class="lib-modal-input" placeholder="Search e-books, journals, team, partners...">
          <div class="lib-modal-results" id="libQuickSearchResults"></div>
        </div>
      </div>

      <div class="lib-modal-backdrop" id="libLoginModal" aria-hidden="true">
        <div class="lib-modal-box">
          <div class="lib-modal-head">
            <h3>Member Login</h3>
            <button type="button" class="lib-modal-close" id="closeLibLogin">&times;</button>
          </div>
          <form id="libLoginForm">
            <div class="lib-form-group">
              <label for="libMemberId">Student / Member ID</label>
              <input type="text" id="libMemberId" class="lib-modal-input" placeholder="e.g. 2024299414" required>
            </div>
            <div class="lib-form-group">
              <label for="libMemberPass">Password</label>
              <input type="password" id="libMemberPass" class="lib-modal-input" placeholder="Enter password" required>
            </div>
            <button type="submit" class="lib-submit-btn">Sign In to Library</button>
          </form>
          <div class="lib-login-status" id="libLoginStatus"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modalsWrapper);
  }

  const navSearchIcon = document.querySelector(".nav-right span");
  const navLoginBtn = document.querySelector(".nav-right .login-btn");
  const libSearchModal = document.getElementById("libSearchModal");
  const libLoginModal = document.getElementById("libLoginModal");
  const closeLibSearch = document.getElementById("closeLibSearch");
  const closeLibLogin = document.getElementById("closeLibLogin");
  const libQuickSearchInput = document.getElementById("libQuickSearchInput");
  const libQuickSearchResults = document.getElementById("libQuickSearchResults");
  const libLoginForm = document.getElementById("libLoginForm");
  const libMemberId = document.getElementById("libMemberId");
  const libLoginStatus = document.getElementById("libLoginStatus");

  const quickNavItems = [
    ...eresourcesCatalog.map((item) => ({
      title: item.title,
      tag: item.category,
      url: item.url
    })),
    { title: "Library Services", tag: "Services", url: "services.html" },
    { title: "About Us & Partners", tag: "About", url: "about.html" },
    { title: "Meet My Team (IML625)", tag: "Team", url: "team.html" },
    { title: "Contact Us", tag: "Support", url: "contact.html" }
  ];

  function renderQuickNavResults() {
    if (!libQuickSearchInput || !libQuickSearchResults) return;
    const q = libQuickSearchInput.value.trim().toLowerCase();
    const list = q
      ? quickNavItems.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.tag.toLowerCase().includes(q)
        )
      : quickNavItems;

    libQuickSearchResults.innerHTML = list.length
      ? list
          .map(
            (item) => `
          <a href="${item.url}" class="lib-modal-link">
            <span>${item.title}</span>
            <span class="lib-modal-tag">${item.tag}</span>
          </a>
        `
          )
          .join("")
      : `<div style="font-size:13px;color:#b8cfc0;padding:8px;">No matching resource or page found.</div>`;
  }

  if (navSearchIcon && libSearchModal) {
    navSearchIcon.addEventListener("click", () => {
      libSearchModal.classList.add("is-open");
      renderQuickNavResults();
      if (libQuickSearchInput) libQuickSearchInput.focus();
    });
  }

  if (closeLibSearch && libSearchModal) {
    closeLibSearch.addEventListener("click", () => {
      libSearchModal.classList.remove("is-open");
    });
  }

  if (libQuickSearchInput) {
    libQuickSearchInput.addEventListener("input", renderQuickNavResults);
  }

  if (navLoginBtn && libLoginModal) {
    navLoginBtn.addEventListener("click", () => {
      libLoginModal.classList.add("is-open");
      if (libMemberId) libMemberId.focus();
    });
  }

  if (closeLibLogin && libLoginModal) {
    closeLibLogin.addEventListener("click", () => {
      libLoginModal.classList.remove("is-open");
    });
  }

  if (libLoginForm) {
    libLoginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const idVal = libMemberId ? libMemberId.value.trim() : "";
      if (!idVal) return;
      if (libLoginStatus) {
        libLoginStatus.textContent = `Signed in as ID: ${idVal} (IML625 Member Access Active)`;
      }
      if (navLoginBtn) {
        navLoginBtn.textContent = idVal;
      }
      setTimeout(() => {
        if (libLoginModal) libLoginModal.classList.remove("is-open");
      }, 900);
    });
  }

  [libSearchModal, libLoginModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("is-open");
    });
  });
});