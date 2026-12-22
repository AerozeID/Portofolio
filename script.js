const inputName = document.getElementById("input-name");
const inputRole = document.getElementById("input-role");
const inputContact = document.getElementById("input-contact");
const inputAbout = document.getElementById("input-about");
const inputEducation = document.getElementById("input-education");
const inputExperience = document.getElementById("input-experience");
const inputSkills = document.getElementById("input-skills");
const inputProjects = document.getElementById("input-projects");
const inputTemplate = document.getElementById("input-template");
const inputPhoto = document.getElementById("input-photo");
const inputFloatingImage = document.getElementById("input-floating-image");
const inputAccentColor = document.getElementById("input-accent-color");
const inputPhotoShape = document.getElementById("input-photo-shape");
const inputFontSize = document.getElementById("input-font-size");

const previewName = document.getElementById("preview-name");
const previewRole = document.getElementById("preview-role");
const previewContact = document.getElementById("preview-contact");
const previewAbout = document.getElementById("preview-about");
const previewEducation = document.getElementById("preview-education");
const previewExperience = document.getElementById("preview-experience");
const previewSkills = document.getElementById("preview-skills");
const previewProjects = document.getElementById("preview-projects");
const previewPhoto = document.getElementById("preview-photo");
const floatingLayer = document.getElementById("floating-layer");

const btnDownloadPdf = document.getElementById("btn-download-pdf");
const btnPrint = document.getElementById("btn-print");
const btnReset = document.getElementById("btn-reset");
const portfolioPreview = document.getElementById("portfolio-preview");
const iconPresetButtons = document.querySelectorAll(".icon-preset-btn");
const sectionOrderList = document.querySelector(".section-order-list");

const STORAGE_KEY = "portfolio_builder_draft_v1";

const DEFAULT_SECTION_ORDER = [
  "sec-about",
  "sec-skills",
  "sec-education",
  "sec-experience",
  "sec-projects"
];

const defaultName = previewName ? previewName.textContent : "";
const defaultRole = previewRole ? previewRole.textContent : "";
const defaultContact = previewContact ? previewContact.textContent : "";
const defaultAbout = previewAbout ? previewAbout.textContent : "";
const defaultEducationHtml = previewEducation ? previewEducation.innerHTML : "";
const defaultExperienceHtml = previewExperience ? previewExperience.innerHTML : "";
const defaultSkillsHtml = previewSkills ? previewSkills.innerHTML : "";
const defaultProjectsHtml = previewProjects ? previewProjects.innerHTML : "";

const BRAND_ICONS = {
  gmail: `
    <svg class="floating-brand-svg" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="3" fill="#ffffff" stroke="#d1d5db" stroke-width="1.5"/>
      <path d="M3.5 6.5L12 13L20.5 6.5" fill="none" stroke="#ea4335" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M4 18V7.5M20 18V7.5" stroke="#4285f4" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,
  whatsapp: `
    <svg class="floating-brand-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#25d366"/>
      <path d="M16.6 14.3c-.2-.1-1.3-.6-1.5-.7-.2-.1-.3-.1-.5.1-.1.2-.6.7-.7.8-.1.1-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5.1-.1.2-.3.3-.4.1-.1.2-.3.2-.4.1-.2 0-.3 0-.5-.1-.1-.5-1.2-.7-1.6-.2-.4-.4-.3-.5-.3h-.4c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3c.1.2 1.6 2.5 4 3.4.6.2 1 .4 1.3.5.6.2 1.1.2 1.5.1.5-.1 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.1-.4-.2z" fill="#ffffff"/>
    </svg>
  `,
  linkedin: `
    <svg class="floating-brand-svg" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#0a66c2"/>
      <circle cx="7.5" cy="7.5" r="1.5" fill="#ffffff"/>
      <rect x="6.2" y="10.2" width="2.6" height="7.6" fill="#ffffff"/>
      <path d="M11.2 10.2h2.5v1.1c.4-.7 1.2-1.3 2.4-1.3 2 0 2.7 1.3 2.7 3.2v4.6h-2.6v-4.1c0-1-.3-1.7-1.2-1.7-1 0-1.5.7-1.5 1.7v4.1h-2.6v-7.6z" fill="#ffffff"/>
    </svg>
  `,
  github: `
    <svg class="floating-brand-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#181717"/>
      <path d="M12 6.2c-3.3 0-6 2.7-6 6 0 2.6 1.7 4.9 4.1 5.7.3.1.4-.1.4-.3v-1.2c-1.7.4-2-.7-2-.7-.3-.7-.7-.9-.7-.9-.5-.4 0-.4 0-.4.6 0 .9.6.9.6.5.9 1.4.6 1.8.5.1-.4.2-.6.4-.8-1.3-.1-2.7-.7-2.7-3 0-.7.2-1.2.6-1.7-.1-.1-.3-.8.1-1.6 0 0 .5-.2 1.7.6.5-.1 1-.2 1.6-.2s1.1.1 1.6.2c1.2-.8 1.7-.6 1.7-.6.4.8.2 1.5.1 1.6.4.5.6 1 .6 1.7 0 2.3-1.4 2.8-2.7 3 .2.2.5.6.5 1.2v1.8c0 .2.1.4.4.3 2.4-.8 4.1-3.1 4.1-5.7 0-3.3-2.7-6-6-6z" fill="#ffffff"/>
    </svg>
  `,
  instagram: `
    <svg class="floating-brand-svg" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="igGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#f58529"/>
          <stop offset="50%" stop-color="#dd2a7b"/>
          <stop offset="100%" stop-color="#8134af"/>
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#igGrad)"/>
      <rect x="6" y="6" width="12" height="12" rx="3.5" fill="none" stroke="#ffffff" stroke-width="1.8"/>
      <circle cx="12" cy="12" r="2.8" fill="none" stroke="#ffffff" stroke-width="1.8"/>
      <circle cx="15.4" cy="8.6" r="1" fill="#ffffff"/>
    </svg>
  `,
  website: `
    <svg class="floating-brand-svg" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#2563eb"/>
      <ellipse cx="12" cy="12" rx="4.5" ry="9.5" fill="none" stroke="#ffffff" stroke-width="1.6"/>
      <line x1="2.5" y1="12" x2="21.5" y2="12" stroke="#ffffff" stroke-width="1.6"/>
    </svg>
  `
};

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderListItems(inputEl, previewEl, fallbackHtml, fallbackTitle) {
  if (!inputEl || !previewEl) return;

  const lines = inputEl.value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    previewEl.innerHTML = fallbackHtml;
    return;
  }

  previewEl.innerHTML = lines
    .map((line) => {
      const parts = line.split("|");
      const title = (parts[0] || fallbackTitle).trim();
      const desc = (parts.slice(1).join("|") || "").trim();
      return `
        <div class="project-item">
          <strong>${escapeHtml(title)}</strong>
          ${desc ? `<p>${escapeHtml(desc)}</p>` : ""}
        </div>
      `;
    })
    .join("");
}

function applySectionOrder(orderArray) {
  if (!portfolioPreview) return;
  const validOrder = Array.isArray(orderArray) && orderArray.length > 0
    ? orderArray
    : DEFAULT_SECTION_ORDER;

  validOrder.forEach((secId, index) => {
    const secEl = document.getElementById(secId);
    if (secEl) {
      secEl.style.order = String(index);
    }
  });

  if (sectionOrderList) {
    validOrder.forEach((secId) => {
      const row = sectionOrderList.querySelector(`.order-item[data-section-id="${secId}"]`);
      if (row) {
        sectionOrderList.appendChild(row);
      }
    });
  }
}

function getCurrentSectionOrder() {
  if (!sectionOrderList) return [...DEFAULT_SECTION_ORDER];
  return Array.from(sectionOrderList.querySelectorAll(".order-item")).map(
    (item) => item.dataset.sectionId
  );
}

function applyCustomizerStyles() {
  if (!portfolioPreview) return;
  if (inputAccentColor) {
    portfolioPreview.style.setProperty("--accent-color", inputAccentColor.value);
  }
  if (inputPhotoShape) {
    portfolioPreview.style.setProperty("--photo-radius", inputPhotoShape.value);
  }
  if (inputFontSize) {
    portfolioPreview.style.setProperty("--base-font-size", inputFontSize.value);
  }
}

function saveDraft() {
  const floatingItems = [];
  if (floatingLayer) {
    floatingLayer.querySelectorAll(".floating-item").forEach((el) => {
      floatingItems.push({
        type: el.dataset.type || "icon",
        value: el.dataset.value || "",
        x: parseInt(el.style.left, 10) || 48,
        y: parseInt(el.style.top, 10) || 48,
        size: parseInt(el.dataset.size, 10) || 44
      });
    });
  }

  const draft = {
    name: inputName ? inputName.value : "",
    role: inputRole ? inputRole.value : "",
    contact: inputContact ? inputContact.value : "",
    about: inputAbout ? inputAbout.value : "",
    education: inputEducation ? inputEducation.value : "",
    experience: inputExperience ? inputExperience.value : "",
    skills: inputSkills ? inputSkills.value : "",
    projects: inputProjects ? inputProjects.value : "",
    template: inputTemplate ? inputTemplate.value : "template-minimal",
    photo: previewPhoto && !previewPhoto.classList.contains("hidden") ? previewPhoto.src : "",
    floatingItems,
    customizer: {
      accentColor: inputAccentColor ? inputAccentColor.value : "#1e3a8a",
      photoShape: inputPhotoShape ? inputPhotoShape.value : "50%",
      fontSize: inputFontSize ? inputFontSize.value : "14px",
      sectionOrder: getCurrentSectionOrder()
    }
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch (e) {
    // Abaikan jika penyimpanan penuh
  }
}

let activeDragItem = null;
let activeResizeItem = null;
let dragOffsetX = 0;
let dragOffsetY = 0;
let resizeStartX = 0;
let resizeStartSize = 44;

function applyFloatingSize(item, newSize) {
  const clamped = Math.min(Math.max(24, Math.round(newSize)), 180);
  item.dataset.size = String(clamped);
  item.style.width = `${clamped}px`;
  item.style.height = `${clamped}px`;
  item.style.setProperty("--item-size", `${clamped}px`);
}

function createFloatingItem({ type, value, x = 48, y = 48, size = 44 }) {
  if (!floatingLayer) return;

  const item = document.createElement("div");
  item.className = "floating-item";
  item.dataset.type = type;
  item.dataset.value = value;
  item.style.left = `${x}px`;
  item.style.top = `${y}px`;
  applyFloatingSize(item, size);

  if (type === "image") {
    const img = document.createElement("img");
    img.src = value;
    img.alt = "Gambar tambahan";
    item.appendChild(img);
  } else if (type === "brand" && BRAND_ICONS[value]) {
    item.insertAdjacentHTML("beforeend", BRAND_ICONS[value]);
  } else {
    const span = document.createElement("span");
    span.className = "floating-emoji";
    span.textContent = value;
    item.appendChild(span);
  }

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "floating-remove-btn";
  removeBtn.title = "Hapus";
  removeBtn.textContent = "×";
  removeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    item.remove();
    saveDraft();
  });

  const resizeBtn = document.createElement("button");
  resizeBtn.type = "button";
  resizeBtn.className = "floating-resize-btn";
  resizeBtn.title = "Geser untuk perbesar / perkecil";
  resizeBtn.textContent = "⤢";

  item.appendChild(removeBtn);
  item.appendChild(resizeBtn);

  resizeBtn.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    activeResizeItem = item;
    resizeStartX = e.clientX;
    resizeStartSize = parseInt(item.dataset.size, 10) || 44;
    item.classList.add("resizing");
    resizeBtn.setPointerCapture(e.pointerId);
  });

  resizeBtn.addEventListener("pointermove", (e) => {
    if (activeResizeItem !== item) return;
    const deltaX = e.clientX - resizeStartX;
    applyFloatingSize(item, resizeStartSize + deltaX);
  });

  const stopResize = (e) => {
    if (activeResizeItem === item) {
      item.classList.remove("resizing");
      activeResizeItem = null;
      if (resizeBtn.hasPointerCapture && resizeBtn.hasPointerCapture(e.pointerId)) {
        resizeBtn.releasePointerCapture(e.pointerId);
      }
      saveDraft();
    }
  };

  resizeBtn.addEventListener("pointerup", stopResize);
  resizeBtn.addEventListener("pointercancel", stopResize);

  item.addEventListener("pointerdown", (e) => {
    if (e.target === removeBtn || e.target === resizeBtn) return;
    const itemRect = item.getBoundingClientRect();

    activeDragItem = item;
    dragOffsetX = e.clientX - itemRect.left;
    dragOffsetY = e.clientY - itemRect.top;

    item.classList.add("dragging");
    item.setPointerCapture(e.pointerId);
  });

  item.addEventListener("pointermove", (e) => {
    if (activeDragItem !== item) return;
    const sheetRect = portfolioPreview.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();

    let nextX = e.clientX - sheetRect.left - dragOffsetX;
    let nextY = e.clientY - sheetRect.top - dragOffsetY;

    const maxX = Math.max(0, sheetRect.width - itemRect.width);
    const maxY = Math.max(0, sheetRect.height - itemRect.height);

    nextX = Math.min(Math.max(0, nextX), maxX);
    nextY = Math.min(Math.max(0, nextY), maxY);

    item.style.left = `${Math.round(nextX)}px`;
    item.style.top = `${Math.round(nextY)}px`;
  });

  const stopDrag = () => {
    if (activeDragItem === item) {
      item.classList.remove("dragging");
      activeDragItem = null;
      saveDraft();
    }
  };

  item.addEventListener("pointerup", stopDrag);
  item.addEventListener("pointercancel", stopDrag);

  floatingLayer.appendChild(item);
}

if (inputName && previewName) {
  inputName.addEventListener("input", () => {
    previewName.textContent = inputName.value.trim() || defaultName;
  });
}

if (inputRole && previewRole) {
  inputRole.addEventListener("input", () => {
    previewRole.textContent = inputRole.value.trim() || defaultRole;
  });
}

if (inputContact && previewContact) {
  inputContact.addEventListener("input", () => {
    previewContact.textContent = inputContact.value.trim() || defaultContact;
  });
}

if (inputAbout && previewAbout) {
  inputAbout.addEventListener("input", () => {
    previewAbout.textContent = inputAbout.value.trim() || defaultAbout;
  });
}

if (inputEducation && previewEducation) {
  inputEducation.addEventListener("input", () => {
    renderListItems(inputEducation, previewEducation, defaultEducationHtml, "Pendidikan");
  });
}

if (inputExperience && previewExperience) {
  inputExperience.addEventListener("input", () => {
    renderListItems(inputExperience, previewExperience, defaultExperienceHtml, "Pengalaman");
  });
}

if (inputSkills && previewSkills) {
  inputSkills.addEventListener("input", () => {
    const items = inputSkills.value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (items.length === 0) {
      previewSkills.innerHTML = defaultSkillsHtml;
      return;
    }

    previewSkills.innerHTML = items
      .map((skill) => `<span class="skill-tag">${escapeHtml(skill)}</span>`)
      .join("");
  });
}

if (inputProjects && previewProjects) {
  inputProjects.addEventListener("input", () => {
    const lines = inputProjects.value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length === 0) {
      previewProjects.innerHTML = defaultProjectsHtml;
      return;
    }

    previewProjects.innerHTML = lines
      .map((line) => {
        const parts = line.split("|");
        const title = (parts[0] || "Proyek").trim();
        const desc = (parts.slice(1).join("|") || "").trim();
        return `
          <div class="project-item">
            <strong>${escapeHtml(title)}</strong>
            ${desc ? `<p>${escapeHtml(desc)}</p>` : ""}
          </div>
        `;
      })
      .join("");
  });
}

if (inputTemplate && portfolioPreview) {
  inputTemplate.addEventListener("change", () => {
    portfolioPreview.classList.remove("template-minimal", "template-modern");
    portfolioPreview.classList.add(inputTemplate.value);
  });
}

if (inputPhoto && previewPhoto) {
  inputPhoto.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) {
      previewPhoto.classList.add("hidden");
      previewPhoto.src = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      previewPhoto.src = e.target.result;
      previewPhoto.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
  });
}

if (inputFloatingImage) {
  inputFloatingImage.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      createFloatingItem({ type: "image", value: e.target.result, x: 60, y: 60 });
      saveDraft();
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  });
}

iconPresetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const brandKey = btn.dataset.brand;
    const count = floatingLayer ? floatingLayer.children.length : 0;
    const offset = (count % 6) * 24;

    if (brandKey && BRAND_ICONS[brandKey]) {
      createFloatingItem({ type: "brand", value: brandKey, x: 56 + offset, y: 56 + offset });
    } else {
      createFloatingItem({ type: "icon", value: btn.dataset.icon || "⭐", x: 56 + offset, y: 56 + offset });
    }

    saveDraft();
  });
});

[inputAccentColor, inputPhotoShape, inputFontSize].forEach((el) => {
  if (el) {
    el.addEventListener("input", () => {
      applyCustomizerStyles();
      saveDraft();
    });
    el.addEventListener("change", () => {
      applyCustomizerStyles();
      saveDraft();
    });
  }
});

if (sectionOrderList) {
  sectionOrderList.addEventListener("click", (e) => {
    const upBtn = e.target.closest(".btn-move-up");
    const downBtn = e.target.closest(".btn-move-down");
    const row = e.target.closest(".order-item");
    if (!row || (!upBtn && !downBtn)) return;

    if (upBtn && row.previousElementSibling && row.previousElementSibling.classList.contains("order-item")) {
      sectionOrderList.insertBefore(row, row.previousElementSibling);
    } else if (downBtn && row.nextElementSibling && row.nextElementSibling.classList.contains("order-item")) {
      sectionOrderList.insertBefore(row.nextElementSibling, row);
    }

    applySectionOrder(getCurrentSectionOrder());
    saveDraft();
  });
}

[inputName, inputRole, inputContact, inputAbout, inputEducation, inputExperience, inputSkills, inputProjects].forEach((el) => {
  if (el) el.addEventListener("input", saveDraft);
});
if (inputTemplate) {
  inputTemplate.addEventListener("change", saveDraft);
}
if (inputPhoto) {
  inputPhoto.addEventListener("change", () => {
    setTimeout(saveDraft, 150);
  });
}

if (btnReset) {
  btnReset.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  });
}

if (btnDownloadPdf && portfolioPreview) {
  btnDownloadPdf.addEventListener("click", async () => {
    if (typeof html2pdf === "undefined") {
      alert("Library PDF belum termuat. Pastikan internet aktif lalu refresh halaman (Ctrl + F5).");
      return;
    }

    const namaFile = (inputName ? inputName.value.trim() : "" || "Portofolio")
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-");

    const originalText = btnDownloadPdf.textContent;
    btnDownloadPdf.textContent = "Menyiapkan PDF...";
    btnDownloadPdf.disabled = true;

    try {
      await html2pdf()
        .set({
          margin: [8, 8, 8, 8],
          filename: `${namaFile}-portofolio.pdf`,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            logging: false,
            scrollY: 0
          },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
        })
        .from(portfolioPreview)
        .save();
    } catch (err) {
      console.error("Gagal membuat PDF:", err);
      alert("Terjadi kendala saat membuat PDF. Coba gunakan tombol Print lalu pilih Save as PDF.");
    } finally {
      btnDownloadPdf.textContent = originalText;
      btnDownloadPdf.disabled = false;
    }
  });
}

if (btnPrint) {
  btnPrint.addEventListener("click", () => {
    window.print();
  });
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      applyCustomizerStyles();
      applySectionOrder(DEFAULT_SECTION_ORDER);
      return;
    }
    const draft = JSON.parse(raw);

    if (inputName && draft.name) {
      inputName.value = draft.name;
      inputName.dispatchEvent(new Event("input"));
    }
    if (inputRole && draft.role) {
      inputRole.value = draft.role;
      inputRole.dispatchEvent(new Event("input"));
    }
    if (inputContact && draft.contact) {
      inputContact.value = draft.contact;
      inputContact.dispatchEvent(new Event("input"));
    }
    if (inputAbout && draft.about) {
      inputAbout.value = draft.about;
      inputAbout.dispatchEvent(new Event("input"));
    }
    if (inputEducation && draft.education) {
      inputEducation.value = draft.education;
      inputEducation.dispatchEvent(new Event("input"));
    }
    if (inputExperience && draft.experience) {
      inputExperience.value = draft.experience;
      inputExperience.dispatchEvent(new Event("input"));
    }
    if (inputSkills && draft.skills) {
      inputSkills.value = draft.skills;
      inputSkills.dispatchEvent(new Event("input"));
    }
    if (inputProjects && draft.projects) {
      inputProjects.value = draft.projects;
      inputProjects.dispatchEvent(new Event("input"));
    }
    if (inputTemplate && draft.template) {
      inputTemplate.value = draft.template;
      inputTemplate.dispatchEvent(new Event("change"));
    }
    if (previewPhoto && draft.photo) {
      previewPhoto.src = draft.photo;
      previewPhoto.classList.remove("hidden");
    }

    if (floatingLayer && Array.isArray(draft.floatingItems)) {
      floatingLayer.innerHTML = "";
      draft.floatingItems.forEach((item) => {
        createFloatingItem(item);
      });
    }

    if (draft.customizer) {
      if (inputAccentColor && draft.customizer.accentColor) {
        inputAccentColor.value = draft.customizer.accentColor;
      }
      if (inputPhotoShape && draft.customizer.photoShape) {
        inputPhotoShape.value = draft.customizer.photoShape;
      }
      if (inputFontSize && draft.customizer.fontSize) {
        inputFontSize.value = draft.customizer.fontSize;
      }
      applyCustomizerStyles();
      if (Array.isArray(draft.customizer.sectionOrder)) {
        applySectionOrder(draft.customizer.sectionOrder);
      }
    } else {
      applyCustomizerStyles();
      applySectionOrder(DEFAULT_SECTION_ORDER);
    }
  } catch (e) {
    // Abaikan jika data tersimpan rusak
  }
}

loadDraft();

const editorTabs = document.querySelectorAll(".editor-tab");
const tabPanels = document.querySelectorAll(".tab-panel");
const saveStatus = document.getElementById("save-status");

editorTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = tab.dataset.tab;

    editorTabs.forEach((btn) => btn.classList.remove("active"));
    tabPanels.forEach((panel) => panel.classList.remove("active"));

    tab.classList.add("active");
    const targetPanel = document.getElementById(targetId);
    if (targetPanel) {
      targetPanel.classList.add("active");
    }
  });
});

let statusTimer = null;
const originalSaveDraft = saveDraft;

saveDraft = function wrappedSaveDraft() {
  originalSaveDraft();
  if (saveStatus) {
    saveStatus.textContent = "● Draf tersimpan";
    saveStatus.style.opacity = "1";
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      saveStatus.style.opacity = "0.85";
    }, 1000);
  }
};
