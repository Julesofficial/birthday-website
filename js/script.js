/* ==========================================================================
   TRACY TO SHIKO — 18TH BIRTHDAY SURPRISE
   Stage 3: Shared Decorations, Smooth Transitions & Welcome Page Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initFloatingDecor();
  resetTransitionOnHistoryRestore();

  const currentPage = document.body.dataset.page;

  if (currentPage === "welcome") {
    initWelcomePage();
  }
});

/**
 * Spawns subtle floating hearts and gold stars in the background layer.
 * Runs on every page that includes #floatingDecor.
 */
function initFloatingDecor() {
  const container = document.getElementById("floatingDecor");
  if (!container) return;

  const symbols = [
    { char: "♥", type: "heart" },
    { char: "♡", type: "heart" },
    { char: "✦", type: "star" },
    { char: "✧", type: "star" }
  ];

  // Keep the count gentle so the background feels magical, not cluttered
  const totalItems = window.innerWidth < 640 ? 14 : 22;

  for (let i = 0; i < totalItems; i++) {
    const item = document.createElement("span");
    const chosen = symbols[i % symbols.length];

    item.className = `decor-item decor-item--${chosen.type}`;
    item.textContent = chosen.char;

    const leftPercent = Math.random() * 96 + 2;
    const sizePx = Math.floor(Math.random() * 12) + 12; // 12px to 23px
    const durationSec = (Math.random() * 8 + 11).toFixed(2); // 11s to 19s
    const delaySec = (Math.random() * -14).toFixed(2); // Start mid-float immediately

    item.style.left = `${leftPercent}%`;
    item.style.fontSize = `${sizePx}px`;
    item.style.animationDuration = `${durationSec}s`;
    item.style.animationDelay = `${delaySec}s`;

    container.appendChild(item);
  }
}

/**
 * Fades the blush transition overlay in, then navigates to the next page.
 * @param {string} targetUrl - Relative path to the destination HTML file.
 */
function navigateWithTransition(targetUrl) {
  const overlay = document.getElementById("pageTransition");

  if (!overlay) {
    window.location.href = targetUrl;
    return;
  }

  overlay.classList.add("is-active");

  setTimeout(() => {
    window.location.href = targetUrl;
  }, 520);
}

/**
 * Clears the transition overlay if the user uses the browser Back button
 * and the browser restores the page from cache (bfcache).
 */
function resetTransitionOnHistoryRestore() {
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;

    const overlay = document.getElementById("pageTransition");
    if (overlay) {
      overlay.classList.remove("is-active");
    }

    const envelope = document.getElementById("birthdayEnvelope");
    if (envelope) {
      envelope.classList.remove("is-open");
    }

    const openBtn = document.getElementById("openGiftBtn");
    if (openBtn) {
      openBtn.disabled = false;
      openBtn.textContent = "Open Your Little Gift ✨";
    }
  });
}

/**
 * Page 1 (index.html): Opens the birthday envelope and navigates to wishes.html.
 */
function initWelcomePage() {
  const envelope = document.getElementById("birthdayEnvelope");
  const openBtn = document.getElementById("openGiftBtn");

  if (!envelope || !openBtn) return;

  let isOpening = false;

  const handleOpenGift = () => {
    if (isOpening) return;
    isOpening = true;

    openBtn.disabled = true;
    openBtn.textContent = "Opening your surprise... ✨";
    envelope.classList.add("is-open");

    // Let Shiko enjoy the envelope flap + card animation before transitioning
    setTimeout(() => {
      navigateWithTransition("wishes.html");
    }, 950);
  };

  openBtn.addEventListener("click", handleOpenGift);
  envelope.addEventListener("click", handleOpenGift);
}
// Inside DOMContentLoaded:
  initFloatingDecor();
  initSmoothLinks();
  resetTransitionOnHistoryRestore();

  const currentPage = document.body.dataset.page;

  if (currentPage === "welcome") {
    initWelcomePage();
  } else if (currentPage === "wishes") {
    initWishesPage();
  }

  /**
 * Intercepts links marked with [data-nav] so all page transitions feel smooth.
 */
function initSmoothLinks() {
  const navLinks = document.querySelectorAll("[data-nav]");

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      event.preventDefault();
      const targetUrl = link.getAttribute("data-nav") || link.getAttribute("href");
      if (targetUrl) {
        navigateWithTransition(targetUrl);
      }
    });
  });
}

/**
 * Page 2 (wishes.html): Stagger-reveals each wish card as Shiko scrolls.
 */
function initWishesPage() {
  const cards = document.querySelectorAll(".wish-card");
  if (!cards.length) return;

  if (!("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const card = entry.target;
        const index = Number(card.dataset.index || 0);
        const delayMs = (index % 3) * 80;

        setTimeout(() => {
          card.classList.add("is-visible");
        }, delayMs);

        obs.unobserve(card);
      });
    },
    { threshold: 0.12 }
  );

  cards.forEach((card, index) => {
    card.dataset.index = String(index);
    observer.observe(card);
  });
}
// Inside DOMContentLoaded:
  if (currentPage === "welcome") {
    initWelcomePage();
  } else if (currentPage === "wishes") {
    initWishesPage();
  } else if (currentPage === "quiz") {
    initQuizPage();
  }
  /* ==========================================================================
   TRACY TO SHIKO — 18TH BIRTHDAY SURPRISE
   Stage 5: Shared Decorations, Transitions, Welcome, Wishes & Quiz Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initFloatingDecor();
  initSmoothLinks();
  resetTransitionOnHistoryRestore();

  const currentPage = document.body.dataset.page;

  if (currentPage === "welcome") {
    initWelcomePage();
  } else if (currentPage === "wishes") {
    initWishesPage();
  } else if (currentPage === "quiz") {
    initQuizPage();
  }
});

/**
 * Spawns subtle floating hearts and gold stars in the background layer.
 * Runs on every page that includes #floatingDecor.
 */
function initFloatingDecor() {
  const container = document.getElementById("floatingDecor");
  if (!container) return;

  const isWishesPage = document.body.dataset.page === "wishes";

  const symbols = isWishesPage
    ? [
        { char: "♥", type: "white-heart" },
        { char: "♡", type: "white-heart" },
        { char: "✦", type: "star" },
        { char: "♥", type: "heart" }
      ]
    : [
        { char: "♥", type: "heart" },
        { char: "♡", type: "heart" },
        { char: "✦", type: "star" },
        { char: "✧", type: "star" }
      ];

  const totalItems = window.innerWidth < 640 ? 14 : 22;

  for (let i = 0; i < totalItems; i++) {
    const item = document.createElement("span");
    const chosen = symbols[i % symbols.length];

    item.className = `decor-item decor-item--${chosen.type}`;
    item.textContent = chosen.char;

    const leftPercent = Math.random() * 96 + 2;
    const sizePx = Math.floor(Math.random() * 12) + 12;
    const durationSec = (Math.random() * 8 + 11).toFixed(2);
    const delaySec = (Math.random() * -14).toFixed(2);

    item.style.left = `${leftPercent}%`;
    item.style.fontSize = `${sizePx}px`;
    item.style.animationDuration = `${durationSec}s`;
    item.style.animationDelay = `${delaySec}s`;

    container.appendChild(item);
  }
}

/**
 * Fades the blush transition overlay in, then navigates to the next page.
 * @param {string} targetUrl - Relative path to the destination HTML file.
 */
function navigateWithTransition(targetUrl) {
  const overlay = document.getElementById("pageTransition");

  if (!overlay) {
    window.location.href = targetUrl;
    return;
  }

  overlay.classList.add("is-active");

  setTimeout(() => {
    window.location.href = targetUrl;
  }, 520);
}

/**
 * Clears the transition overlay if the user uses the browser Back button
 * and the browser restores the page from cache (bfcache).
 */
function resetTransitionOnHistoryRestore() {
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;

    const overlay = document.getElementById("pageTransition");
    if (overlay) {
      overlay.classList.remove("is-active");
    }

    const envelope = document.getElementById("birthdayEnvelope");
    if (envelope) {
      envelope.classList.remove("is-open");
    }

    const openBtn = document.getElementById("openGiftBtn");
    if (openBtn) {
      openBtn.disabled = false;
      openBtn.textContent = "Open Your Little Gift ✨";
    }
  });
}

/**
 * Page 1 (index.html): Opens the birthday envelope and navigates to wishes.html.
 */
function initWelcomePage() {
  const envelope = document.getElementById("birthdayEnvelope");
  const openBtn = document.getElementById("openGiftBtn");

  if (!envelope || !openBtn) return;

  let isOpening = false;

  const handleOpenGift = () => {
    if (isOpening) return;
    isOpening = true;

    openBtn.disabled = true;
    openBtn.textContent = "Opening your surprise... ✨";
    envelope.classList.add("is-open");

    setTimeout(() => {
      navigateWithTransition("wishes.html");
    }, 950);
  };

  openBtn.addEventListener("click", handleOpenGift);
  envelope.addEventListener("click", handleOpenGift);
}

/**
 * Intercepts links marked with [data-nav] so all page transitions feel smooth.
 */
function initSmoothLinks() {
  const navLinks = document.querySelectorAll("[data-nav]");

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      event.preventDefault();
      const targetUrl = link.getAttribute("data-nav") || link.getAttribute("href");
      if (targetUrl) {
        navigateWithTransition(targetUrl);
      }
    });
  });
}

/**
 * Page 2 (wishes.html): Stagger-reveals each wish card as Shiko scrolls.
 */
function initWishesPage() {
  const cards = document.querySelectorAll(".wish-card");
  if (!cards.length) return;

  if (!("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const card = entry.target;
        const index = Number(card.dataset.index || 0);
        const delayMs = (index % 3) * 80;

        setTimeout(() => {
          card.classList.add("is-visible");
        }, delayMs);

        obs.unobserve(card);
      });
    },
    { threshold: 0.12 }
  );

  cards.forEach((card, index) => {
    card.dataset.index = String(index);
    observer.observe(card);
  });
}

/**
 * Page 3 (quiz.html): Interactive 7-question childhood friendship quiz.
 */
function initQuizPage() {
  const quizQuestions = [
    {
      question: "Who was more dramatic when we were younger?",
      options: {
        A: "Shiko",
        B: "Me",
        C: "Both of us",
        D: "We were both innocent until proven otherwise 😂"
      },
      correct: "D",
      correctDisplay: "D. We were both innocent until proven otherwise 😂",
      correctFeedback:
        "Exactly! Not a single witness can prove anything against us 😂",
      wrongFeedback:
        "Excuse me?! Have we forgotten our official lawyer-approved story? We were totally innocent 😂"
    },
    {
      question:
        "If our aunties were to expose our childhood secrets, who would be in the most trouble?",
      options: {
        A: "Shiko",
        B: "Me",
        C: "Both of us",
        D: "Let's not involve the aunties 😂"
      },
      correct: "D",
      correctDisplay: "D. Let's not involve the aunties 😂",
      correctFeedback:
        "Smart girl! Protecting the family archives at all costs 😂",
      wrongFeedback:
        "Girl, why are you volunteering anybody?! Rule number one: never bring the aunties into the chat 😂"
    },
    {
      question: "What was our hobby when we were growing up?",
      options: {
        A: "Cooking",
        B: "Eating",
        C: "Laughing",
        D: "Dancing"
      },
      correct: "D",
      correctDisplay: "D. Dancing.",
      correctFeedback:
        "Yesss! Full choreography, zero shame, every single holiday 💃😂",
      wrongFeedback:
        "Okay we definitely did that too, but let's be honest—our true calling was dancing like nobody was watching! 💃"
    },
    {
      question: "How many years are you turning?",
      options: {
        A: "10",
        B: "5",
        C: "Sweet 16 😀",
        D: "Old 😔"
      },
      correct: "D",
      correctDisplay: "D. Old.",
      correctFeedback:
        "Acceptance is the first step, grandma 😂 Happy 18th though!",
      wrongFeedback:
        "Nice try denying reality 😂 18 means you have officially entered the 'old' era!"
    },
    {
      question: "What meal did we anticipate eating when we went to shoshos place?",
      options: {
        A: "Mabawa ya Kuku 😂",
        B: "Ugali",
        C: "Nyama choma",
        D: "Anything eatable"
      },
      correct: "A",
      correctDisplay: "A. Mabawa ya Kuku 😂",
      correctFeedback:
        "Mabawa ya Kuku supremacy!! We would literally plan the whole trip around it 😂🍗",
      wrongFeedback:
        "How could you betray Mabawa ya Kuku like that?! Shosh would be shocked 😂🍗"
    },
    {
      question: "After we fought, who was usually expected to apologize first?",
      options: {
        A: "Me",
        B: "You",
        C: "Shosh",
        D: "Nobody, we were waiting for divine intervention 😂"
      },
      correct: "A",
      correctDisplay: "A. Me 😭",
      correctFeedback:
        "Thank you for acknowledging my suffering 😭 Always me putting my pride aside first!",
      wrongFeedback:
        "Be serious right now 😭 We both know I was always the one expected to apologize first!"
    },
    {
      question: "What is the most likely reason we would fall out for five minutes?",
      options: {
        A: "Food.",
        B: "An argument over something stupid.",
        C: "Someone refusing to admit they're wrong.",
        D: "Laughing at each other."
      },
      correct: "B",
      correctDisplay: "B. An argument over something stupid.",
      correctFeedback:
        "Five minutes of serious beef over literally nothing, then straight back to laughing 😂",
      wrongFeedback:
        "Close, very close—but 99% of our fights started over the most random, stupid thing ever 😂"
    }
  ];

  const quizCard = document.getElementById("quizCard");
  const quizResults = document.getElementById("quizResults");
  const quizForm = document.getElementById("quizForm");
  const stepText = document.getElementById("quizStepText");
  const scoreBadge = document.getElementById("quizScoreBadge");
  const progressFill = document.getElementById("quizProgressFill");
  const questionEl = document.getElementById("quizQuestion");
  const optionsEl = document.getElementById("quizOptions");
  const feedbackEl = document.getElementById("quizFeedback");
  const feedbackStatusEl = document.getElementById("feedbackStatus");
  const feedbackMessageEl = document.getElementById("feedbackMessage");
  const feedbackAnswerEl = document.getElementById("feedbackAnswer");
  const submitBtn = document.getElementById("submitAnswerBtn");
  const nextBtn = document.getElementById("nextQuestionBtn");
  const finalScoreEl = document.getElementById("finalScoreNumber");
  const resultsTitleEl = document.getElementById("resultsTitle");
  const resultsCommentEl = document.getElementById("resultsComment");
  const retakeBtn = document.getElementById("retakeQuizBtn");

  if (!quizCard || !quizForm || !optionsEl) return;

  let currentIndex = 0;
  let score = 0;
  let isAnswered = false;

  const renderQuestion = () => {
    const item = quizQuestions[currentIndex];
    isAnswered = false;

    stepText.textContent = `Question ${currentIndex + 1} of ${quizQuestions.length}`;
    scoreBadge.textContent = `Score: ${score}`;
    progressFill.style.width = `${((currentIndex + 1) / quizQuestions.length) * 100}%`;
    questionEl.textContent = item.question;

    feedbackEl.hidden = true;
    feedbackEl.classList.remove("is-correct", "is-wrong");
    submitBtn.hidden = false;
    submitBtn.disabled = true;
    nextBtn.hidden = true;

    optionsEl.innerHTML = "";
    Object.entries(item.options).forEach(([letter, text]) => {
      const label = document.createElement("label");
      label.className = "quiz-option";
      label.dataset.option = letter;

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "quizOption";
      radio.value = letter;

      const letterBadge = document.createElement("span");
      letterBadge.className = "option-letter";
      letterBadge.textContent = letter;

      const optionText = document.createElement("span");
      optionText.className = "option-text";
      optionText.textContent = text;

      radio.addEventListener("change", () => {
        if (isAnswered) return;
        optionsEl
          .querySelectorAll(".quiz-option")
          .forEach((opt) => opt.classList.remove("is-selected"));
        label.classList.add("is-selected");
        submitBtn.disabled = false;
      });

      label.appendChild(radio);
      label.appendChild(letterBadge);
      label.appendChild(optionText);
      optionsEl.appendChild(label);
    });
  };

  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (isAnswered) return;

    const selectedInput = quizForm.querySelector('input[name="quizOption"]:checked');
    if (!selectedInput) return;

    isAnswered = true;
    const chosenLetter = selectedInput.value;
    const item = quizQuestions[currentIndex];
    const isCorrect = chosenLetter === item.correct;

    if (isCorrect) {
      score += 1;
      scoreBadge.textContent = `Score: ${score}`;
    }

    optionsEl.querySelectorAll(".quiz-option").forEach((optionCard) => {
      optionCard.classList.add("is-locked");
      const input = optionCard.querySelector("input");
      input.disabled = true;

      const letter = optionCard.dataset.option;
      if (letter === item.correct) {
        optionCard.classList.add("is-correct");
      } else if (letter === chosenLetter && !isCorrect) {
        optionCard.classList.add("is-wrong");
      }
    });

    feedbackEl.hidden = false;
    feedbackEl.classList.add(isCorrect ? "is-correct" : "is-wrong");
    feedbackStatusEl.textContent = isCorrect
      ? "Correct! 🎉"
      : "Haha, not quite! 😂";
    feedbackMessageEl.textContent = isCorrect
      ? item.correctFeedback
      : item.wrongFeedback;
    feedbackAnswerEl.textContent = `Correct answer: ${item.correctDisplay}`;

    submitBtn.hidden = true;
    nextBtn.hidden = false;
    nextBtn.textContent =
      currentIndex === quizQuestions.length - 1
        ? "See My Final Score ✨"
        : "Next Question →";
  });

  nextBtn.addEventListener("click", () => {
    if (currentIndex < quizQuestions.length - 1) {
      currentIndex += 1;
      renderQuestion();
    } else {
      showResults();
    }
  });

  const showResults = () => {
    quizCard.hidden = true;
    quizResults.hidden = false;
    finalScoreEl.textContent = String(score);

    if (score === 7) {
      resultsTitleEl.textContent = "Certified Best Cousin! 🏆❤️";
      resultsCommentEl.textContent =
        "7 out of 7?! Look at you remembering every single detail—from Mabawa ya Kuku to me apologizing first. Our childhood memories are clearly safe with you 😂💗";
    } else if (score >= 5) {
      resultsTitleEl.textContent = "Elite Childhood Memory! ✨😂";
      resultsCommentEl.textContent =
        "Okayyy, you remembered almost everything! Turning 18 hasn't wiped out your memory yet—proud of you bestie 😂❤️";
    } else if (score >= 3) {
      resultsTitleEl.textContent = "Not Bad, Grandma! 😂";
      resultsCommentEl.textContent =
        "A few memories got a little blurry there, which proves 18 really is catching up to you 😂 Good thing I'm here to remind you!";
    } else {
      resultsTitleEl.textContent = "Hello?! Do You Remember Us?! 😭😂";
      resultsCommentEl.textContent =
        "Okay, we definitely need another Mabawa ya Kuku hangout at shoshos place ASAP to refresh your memory 😂❤️";
    }
  };

  if (retakeBtn) {
    retakeBtn.addEventListener("click", () => {
      currentIndex = 0;
      score = 0;
      quizResults.hidden = true;
      quizCard.hidden = false;
      renderQuestion();
    });
  }

  renderQuestion();
}// Inside DOMContentLoaded:
  if (currentPage === "welcome") {
    initWelcomePage();
  } else if (currentPage === "wishes") {
    initWishesPage();
  } else if (currentPage === "quiz") {
    initQuizPage();
  } else if (currentPage === "message") {
    initMessagePage();
  }
  /**
 * Page 4 (message.html): Gently reveals each paragraph of Tracy's birthday letter.
 */
function initMessagePage() {
  const paragraphs = document.querySelectorAll(".letter-paragraph");
  if (!paragraphs.length) return;

  if (!("IntersectionObserver" in window)) {
    paragraphs.forEach((p) => p.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const paragraph = entry.target;
        const index = Number(paragraph.dataset.index || 0);
        const delayMs = Math.min(index, 4) * 90;

        setTimeout(() => {
          paragraph.classList.add("is-visible");
        }, delayMs);

        obs.unobserve(paragraph);
      });
    },
    { threshold: 0.1 }
  );

  paragraphs.forEach((paragraph, index) => {
    paragraph.dataset.index = String(index);
    observer.observe(paragraph);
  });
}
// Inside DOMContentLoaded:
  if (currentPage === "welcome") {
    initWelcomePage();
  } else if (currentPage === "wishes") {
    initWishesPage();
  } else if (currentPage === "quiz") {
    initQuizPage();
  } else if (currentPage === "message") {
    initMessagePage();
  } else if (currentPage === "final") {
    initFinalPage();
  }
  /**
 * Page 5 (final.html): Gold & pink confetti celebration + closing gift animation.
 */
function initFinalPage() {
  const canvas = document.getElementById("confettiCanvas");
  const finalCard = document.getElementById("finalCard");
  const closingCard = document.getElementById("closingCard");
  const closeGiftBtn = document.getElementById("closeGiftBtn");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let triggerBurst = () => {};

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    const colors = [
      "#d4af37", // Classic gold
      "#f4df9a", // Soft champagne gold
      "#e7b84b", // Warm gold
      "#ffffff", // Crisp white
      "#f9c6d7", // Baby pink
      "#df6c93"  // Rose pink
    ];

    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles = [];
    let animationId = null;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createParticle = (isBurst = false) => ({
      x: isBurst ? width / 2 + (Math.random() - 0.5) * 140 : Math.random() * width,
      y: isBurst ? height * 0.48 : Math.random() * -height,
      w: Math.random() * 7 + 5,
      h: Math.random() * 4 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: isBurst ? (Math.random() - 0.5) * 9 : (Math.random() - 0.5) * 1.4,
      vy: isBurst ? Math.random() * -9 - 2 : Math.random() * 1.8 + 1.1,
      gravity: isBurst ? 0.18 : 0.012,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.14,
      opacity: Math.random() * 0.45 + 0.55,
      isBurst
    });

    const spawnAmbient = (count) => {
      for (let i = 0; i < count; i++) {
        particles.push(createParticle(false));
      }
    };

    triggerBurst = (count = 75) => {
      for (let i = 0; i < count; i++) {
        particles.push(createParticle(true));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles = particles.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.spin;

        if (p.y > height + 24) {
          if (p.isBurst) return false;
          p.y = -16;
          p.x = Math.random() * width;
          p.vy = Math.random() * 1.8 + 1.1;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();

        return true;
      });

      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    spawnAmbient(width < 640 ? 32 : 55);
    triggerBurst(50);
    animate();

    window.addEventListener("beforeunload", () => {
      if (animationId) cancelAnimationFrame(animationId);
    });
  }

  if (closeGiftBtn && finalCard && closingCard) {
    let isClosed = false;

    closeGiftBtn.addEventListener("click", () => {
      if (isClosed) return;
      isClosed = true;

      closeGiftBtn.disabled = true;
      finalCard.classList.add("is-closing");
      triggerBurst(90);

      setTimeout(() => {
        finalCard.hidden = true;
        closingCard.hidden = false;
      }, 520);
    });
  }
}