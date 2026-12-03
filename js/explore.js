(function () {
  const DONE_KEY = "terratorial_done_entries_v1";
  const FAV_KEY = "terratorial_fav_entries_v1";

  const listEl = document.getElementById("entries-list");
  if (!listEl || typeof TERRATORIAL_ENTRIES === "undefined") {
    return;
  }

  const searchInput = document.getElementById("search-input");
  const categorySelect = document.getElementById("category-filter");
  const stageSelect = document.getElementById("stage-filter");
  const favOnlyCheckbox = document.getElementById("fav-only-filter");
  const clearBtn = document.getElementById("clear-filters-btn");
  const resetProgressBtn = document.getElementById("reset-progress-btn");

  const errorEl = document.getElementById("filter-error");
  const feedbackEl = document.getElementById("action-feedback");
  const nextTitleEl = document.getElementById("next-step-title");
  const nextDescEl = document.getElementById("next-step-desc");
  const nextMetaEl = document.getElementById("next-step-meta");
  const progressTextEl = document.getElementById("progress-text");
  const progressFillEl = document.getElementById("progress-fill");

  const detailPanel = document.getElementById("entry-detail-panel");
  const detailTitle = document.getElementById("detail-title");
  const detailBody = document.getElementById("detail-body");
  const closeDetailBtn = document.getElementById("close-detail-btn");

  function readStorageArray(key) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string") : [];
    } catch (e) {
      return [];
    }
  }

  function writeStorageArray(key, arr) {
    try {
      window.localStorage.setItem(key, JSON.stringify(arr));
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  let doneIds = readStorageArray(DONE_KEY);
  let favIds = readStorageArray(FAV_KEY);
  let selectedEntryId = null;

  function showFeedback(msg) {
    if (!feedbackEl) return;
    if (!msg) {
      feedbackEl.hidden = true;
      feedbackEl.textContent = "";
    } else {
      feedbackEl.hidden = false;
      feedbackEl.textContent = msg;
    }
  }

  function validateQuery(raw) {
    const trimmed = (raw || "").trim();
    if (trimmed.length > 80) {
      return { ok: false, query: "", error: "Search query must be 80 characters or fewer." };
    }
    if (/[<>]/.test(trimmed)) {
      return { ok: false, query: "", error: "Please enter plain text without '<' or '>' characters." };
    }
    return { ok: true, query: trimmed.toLowerCase(), error: "" };
  }

  function populateCategoryOptions() {
    if (!categorySelect) return;
    const uniqueCategories = Array.from(new Set(TERRATORIAL_ENTRIES.map((e) => e.category)));
    uniqueCategories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      categorySelect.appendChild(opt);
    });
  }

  function updateAdvisor(filtered) {
    if (!nextTitleEl || !nextDescEl || !nextMetaEl) return;
    const pool = filtered.length > 0 ? filtered : TERRATORIAL_ENTRIES;
    const nextItem = pool.find((entry) => !doneIds.includes(entry.id));

    if (nextItem) {
      nextTitleEl.textContent = `${nextItem.name} (${nextItem.progressionStage})`;
      nextDescEl.textContent = nextItem.nextStepAction || nextItem.description;
      nextMetaEl.textContent = `Category: ${nextItem.category} | Location: ${nextItem.location} | ${nextItem.version}`;
    } else {
      nextTitleEl.textContent = "All Shown Milestones Completed";
      nextDescEl.textContent = "You have checked off every entry in this view. Uncheck any item to review it again.";
      nextMetaEl.textContent = "You can also reset progress or switch filters.";
    }
  }

  function updateProgressBar() {
    const total = TERRATORIAL_ENTRIES.length;
    const done = TERRATORIAL_ENTRIES.filter((e) => doneIds.includes(e.id)).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    if (progressTextEl) {
      progressTextEl.textContent = `${done} of ${total} completed (${pct}%) • ${favIds.length} bookmarked`;
    }
    if (progressFillEl) {
      progressFillEl.style.width = `${pct}%`;
    }
  }

  function renderDetailView() {
    if (!detailPanel || !detailTitle || !detailBody) return;
    const entry = TERRATORIAL_ENTRIES.find((e) => e.id === selectedEntryId);
    if (!entry) {
      detailPanel.hidden = true;
      return;
    }

    detailPanel.hidden = false;
    detailTitle.textContent = `${entry.name} — Detailed Info`;
    detailBody.innerHTML = "";

    const rows = [
      ["Category", entry.category],
      ["Progression Stage", entry.progressionStage],
      ["Version", entry.version],
      ["Description", entry.description],
      ["Acquisition", entry.acquisition],
      ["Location / Biome", entry.location],
      ["Crafting", entry.crafting],
      ["Related Entries", Array.isArray(entry.related) ? entry.related.join(", ") : "None listed"],
      ["Reference Note", entry.sourceNote]
    ];

    const ul = document.createElement("ul");
    ul.className = "bullet-list";
    rows.forEach(([label, val]) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = `${label}: `;
      li.appendChild(strong);
      li.appendChild(document.createTextNode(val || "Not specified"));
      ul.appendChild(li);
    });

    detailBody.appendChild(ul);

    if (entry.videoUrl) {
      const link = document.createElement("a");
      link.className = "ext-link";
      link.href = entry.videoUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = entry.videoLabel || "Watch Guide on YouTube";
      detailBody.appendChild(link);
    }
  }

  function renderEntries() {
    const check = validateQuery(searchInput ? searchInput.value : "");
    if (!check.ok) {
      if (errorEl) {
        errorEl.hidden = false;
        errorEl.textContent = check.error;
      }
      listEl.innerHTML = "";
      updateAdvisor([]);
      updateProgressBar();
      return;
    }

    if (errorEl) {
      errorEl.hidden = true;
      errorEl.textContent = "";
    }

    const catVal = categorySelect ? categorySelect.value : "ALL";
    const stageVal = stageSelect ? stageSelect.value : "ALL";
    const onlyFavs = favOnlyCheckbox ? favOnlyCheckbox.checked : false;

    const filtered = TERRATORIAL_ENTRIES.filter((entry) => {
      if (catVal !== "ALL" && entry.category !== catVal) return false;
      if (stageVal !== "ALL" && entry.progressionStage !== stageVal) return false;
      if (onlyFavs && !favIds.includes(entry.id)) return false;

      if (!check.query) return true;
      const hay = [
        entry.name,
        entry.category,
        entry.progressionStage,
        entry.version,
        entry.description,
        entry.acquisition,
        entry.location,
        entry.crafting,
        ...(Array.isArray(entry.related) ? entry.related : [])
      ]
        .join(" ")
        .toLowerCase();

      return hay.includes(check.query);
    });

    updateAdvisor(filtered);
    updateProgressBar();
    renderDetailView();

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state" role="status">
          <p><strong>No matching Terraria entries found.</strong></p>
          <p>Try another search term, change filters, or click "Clear Filters".</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = "";

    filtered.forEach((entry) => {
      const isDone = doneIds.includes(entry.id);
      const isFav = favIds.includes(entry.id);

      const card = document.createElement("article");
      card.className = `card${isDone ? " done" : ""}`;

      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = `${entry.category} • ${entry.progressionStage}`;

      const heading = document.createElement("h2");
      heading.textContent = entry.name;

      const desc = document.createElement("p");
      desc.textContent = entry.description;

      const acq = document.createElement("p");
      acq.innerHTML = "<strong>How to Get:</strong> ";
      acq.appendChild(document.createTextNode(entry.acquisition));

      const photoBox = document.createElement("div");
      photoBox.className = "photo-box";

      const img = document.createElement("img");
      img.src = entry.image;
      img.alt = entry.imageAlt;
      img.addEventListener("error", function () {
        img.style.display = "none";
      });

      const cap = document.createElement("p");
      cap.className = "photo-caption";
      cap.textContent = entry.imageNote;

      photoBox.appendChild(img);
      photoBox.appendChild(cap);

      const doneLabel = document.createElement("label");
      doneLabel.className = "check-label";
      doneLabel.style.fontSize = "0.95rem";

      const doneCb = document.createElement("input");
      doneCb.type = "checkbox";
      doneCb.checked = isDone;
      doneCb.addEventListener("change", function () {
        if (doneCb.checked) {
          if (!doneIds.includes(entry.id)) doneIds.push(entry.id);
          showFeedback(`Marked "${entry.name}" as completed.`);
        } else {
          doneIds = doneIds.filter((id) => id !== entry.id);
          showFeedback(`Unmarked "${entry.name}".`);
        }
        writeStorageArray(DONE_KEY, doneIds);
        renderEntries();
      });

      const doneText = document.createElement("span");
      doneText.textContent = "Completed";

      doneLabel.appendChild(doneCb);
      doneLabel.appendChild(doneText);

      const btnRow = document.createElement("div");
      btnRow.className = "btn-group";

      const detailBtn = document.createElement("button");
      detailBtn.type = "button";
      detailBtn.className = "btn btn-secondary";
      detailBtn.textContent = "Details";
      detailBtn.addEventListener("click", function () {
        selectedEntryId = entry.id;
        renderDetailView();
        detailPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });

      const favBtn = document.createElement("button");
      favBtn.type = "button";
      favBtn.className = "btn btn-secondary";
      favBtn.textContent = isFav ? "Bookmarked" : "Bookmark";
      favBtn.setAttribute("aria-pressed", String(isFav));
      favBtn.addEventListener("click", function () {
        if (favIds.includes(entry.id)) {
          favIds = favIds.filter((id) => id !== entry.id);
          showFeedback(`Removed "${entry.name}" from bookmarks.`);
        } else {
          favIds.push(entry.id);
          showFeedback(`Bookmarked "${entry.name}".`);
        }
        writeStorageArray(FAV_KEY, favIds);
        renderEntries();
      });

      btnRow.appendChild(detailBtn);
      btnRow.appendChild(favBtn);

      card.appendChild(badge);
      card.appendChild(heading);
      card.appendChild(desc);
      card.appendChild(acq);
      card.appendChild(photoBox);
      card.appendChild(doneLabel);
      card.appendChild(btnRow);

      listEl.appendChild(card);
    });
  }

  populateCategoryOptions();

  if (searchInput) searchInput.addEventListener("input", renderEntries);
  if (categorySelect) categorySelect.addEventListener("change", renderEntries);
  if (stageSelect) stageSelect.addEventListener("change", renderEntries);
  if (favOnlyCheckbox) favOnlyCheckbox.addEventListener("change", renderEntries);

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      if (searchInput) searchInput.value = "";
      if (categorySelect) categorySelect.value = "ALL";
      if (stageSelect) stageSelect.value = "ALL";
      if (favOnlyCheckbox) favOnlyCheckbox.checked = false;
      if (errorEl) {
        errorEl.hidden = true;
        errorEl.textContent = "";
      }
      showFeedback("Cleared search and filters.");
      renderEntries();
    });
  }

  if (resetProgressBtn) {
    resetProgressBtn.addEventListener("click", function () {
      doneIds = [];
      favIds = [];
      selectedEntryId = null;
      writeStorageArray(DONE_KEY, doneIds);
      writeStorageArray(FAV_KEY, favIds);
      showFeedback("Reset completed milestones and bookmarks.");
      renderEntries();
    });
  }

  if (closeDetailBtn) {
    closeDetailBtn.addEventListener("click", function () {
      selectedEntryId = null;
      renderDetailView();
    });
  }

  renderEntries();
})();