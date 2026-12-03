(function () {
  const STORAGE_KEY = "terratorial_done_steps_v1";

  const menuBtn = document.querySelector("[data-menu-btn]");
  const navList = document.querySelector("[data-nav-list]");

  if (menuBtn && navList) {
    menuBtn.addEventListener("click", function () {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      navList.classList.toggle("open", !expanded);
    });
  }

  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav-list] a").forEach((link) => {
    if (link.getAttribute("href") === currentFile) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const listContainer = document.getElementById("guide-list");
  if (!listContainer || typeof TERRATORIAL_GUIDES === "undefined") {
    return;
  }

  const searchInput = document.getElementById("search-input");
  const categorySelect = document.getElementById("category-select");
  const resetBtn = document.getElementById("reset-btn");
  const errorBox = document.getElementById("error-box");
  const nextTitle = document.getElementById("next-title");
  const nextAction = document.getElementById("next-action");
  const nextGear = document.getElementById("next-gear");
  const progressLabel = document.getElementById("progress-label");
  const progressBar = document.getElementById("progress-bar");

  function loadCompleted() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
    } catch (e) {
      return [];
    }
  }

  function saveCompleted(ids) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (e) {
      // Ignore storage errors
    }
  }

  let completedIds = loadCompleted();

  function setError(msg) {
    if (!errorBox) return;
    if (!msg) {
      errorBox.hidden = true;
      errorBox.textContent = "";
      if (searchInput) searchInput.setAttribute("aria-invalid", "false");
    } else {
      errorBox.hidden = false;
      errorBox.textContent = msg;
      if (searchInput) searchInput.setAttribute("aria-invalid", "true");
    }
  }

  function validateSearch(value) {
    const trimmed = (value || "").trim();
    if (trimmed.length > 60) {
      return { ok: false, query: "", error: "Please keep search keywords to 60 characters or fewer." };
    }
    if (/[<>]/.test(trimmed)) {
      return { ok: false, query: "", error: "Please use plain text without '<' or '>' characters." };
    }
    return { ok: true, query: trimmed.toLowerCase(), error: "" };
  }

  function updateNextStep(visibleItems) {
    if (!nextTitle || !nextAction || !nextGear) return;
    const pool = visibleItems.length > 0 ? visibleItems : TERRATORIAL_GUIDES;
    const upcoming = pool.find((item) => !completedIds.includes(item.id));

    if (upcoming) {
      nextTitle.textContent = `${upcoming.title} (${upcoming.stage})`;
      nextAction.textContent = `Action: ${upcoming.nextStep}`;
      nextGear.textContent = `Gear & Crafting: ${upcoming.equipment} — ${upcoming.crafting}`;
    } else {
      nextTitle.textContent = "All Listed Milestones Completed!";
      nextAction.textContent = "You checked off every guide in this list. Uncheck any milestone to review it.";
      nextGear.textContent = "Tip: Visit Bosses & Gear or Bases & NPCs for extra checklists and videos.";
    }
  }

  function updateProgress() {
    const total = TERRATORIAL_GUIDES.length;
    const done = TERRATORIAL_GUIDES.filter((item) => completedIds.includes(item.id)).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    if (progressLabel) {
      progressLabel.textContent = `${done} of ${total} completed (${pct}%)`;
    }
    if (progressBar) {
      progressBar.style.width = `${pct}%`;
    }
  }

  function renderGuides() {
    const check = validateSearch(searchInput ? searchInput.value : "");
    if (!check.ok) {
      setError(check.error);
      listContainer.innerHTML = "";
      updateNextStep([]);
      updateProgress();
      return;
    }

    setError("");
    const selectedCategory = categorySelect ? categorySelect.value : "ALL";

    const filtered = TERRATORIAL_GUIDES.filter((item) => {
      const catMatch = selectedCategory === "ALL" || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!check.query) return true;

      const text = [
        item.title,
        item.stage,
        item.category,
        item.nextStep,
        item.equipment,
        item.crafting,
        ...item.tips
      ]
        .join(" ")
        .toLowerCase();

      return text.includes(check.query);
    });

    updateNextStep(filtered);
    updateProgress();

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div class="empty-box" role="status">
          <p><strong>No matching guides found.</strong></p>
          <p>Try another keyword or choose "All Categories".</p>
        </div>
      `;
      return;
    }

    listContainer.innerHTML = "";

    filtered.forEach((item) => {
      const isDone = completedIds.includes(item.id);
      const card = document.createElement("article");
      card.className = `stage-card${isDone ? " done" : ""}`;

      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = `${item.stage} • ${item.category}`;

      const label = document.createElement("label");
      label.className = "check-label";
      label.style.display = "flex";
      label.style.marginTop = "0.5rem";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = isDone;
      checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
          if (!completedIds.includes(item.id)) completedIds.push(item.id);
        } else {
          completedIds = completedIds.filter((id) => id !== item.id);
        }
        saveCompleted(completedIds);
        renderGuides();
      });

      const titleSpan = document.createElement("span");
      titleSpan.textContent = item.title;

      label.appendChild(checkbox);
      label.appendChild(titleSpan);

      const actionP = document.createElement("p");
      actionP.textContent = item.nextStep;

      const equipP = document.createElement("p");
      equipP.innerHTML = "<strong>Equipment:</strong> ";
      equipP.appendChild(document.createTextNode(item.equipment));

      const craftP = document.createElement("p");
      craftP.innerHTML = "<strong>Crafting:</strong> ";
      craftP.appendChild(document.createTextNode(item.crafting));

      const frame = document.createElement("div");
      frame.className = "photo-frame";

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.imageAlt;
      img.addEventListener("error", function () {
        img.style.display = "none";
      });

      const note = document.createElement("p");
      note.className = "photo-note";
      note.textContent = item.imageNote;

      frame.appendChild(img);
      frame.appendChild(note);

      const ul = document.createElement("ul");
      ul.className = "checklist";
      item.tips.forEach((tip) => {
        const li = document.createElement("li");
        li.textContent = tip;
        ul.appendChild(li);
      });

      const vidLink = document.createElement("a");
      vidLink.className = "video-link";
      vidLink.href = item.videoUrl;
      vidLink.target = "_blank";
      vidLink.rel = "noopener noreferrer";
      vidLink.textContent = `Watch Guide: ${item.videoTitle}`;

      card.appendChild(badge);
      card.appendChild(label);
      card.appendChild(actionP);
      card.appendChild(equipP);
      card.appendChild(craftP);
      card.appendChild(frame);
      card.appendChild(ul);
      card.appendChild(vidLink);

      listContainer.appendChild(card);
    });
  }

  if (searchInput) searchInput.addEventListener("input", renderGuides);
  if (categorySelect) categorySelect.addEventListener("change", renderGuides);
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      completedIds = [];
      saveCompleted(completedIds);
      if (searchInput) searchInput.value = "";
      if (categorySelect) categorySelect.value = "ALL";
      setError("");
      renderGuides();
    });
  }

  renderGuides();
})();