let currentBase = 2;

function addSpeedControllerUI() {
  const containerSelector = ".ytd-watch-flexy #top-level-buttons-computed";
  const existing = document.querySelector("#yt-speed-extension");
  if (existing) return;

  const container = document.querySelector(containerSelector);
  if (!container) return;

  // Load saved base speed
  const savedBase = localStorage.getItem("yt-speed-base");
  if (savedBase) {
    currentBase = parseFloat(savedBase);
  }

  // Wrapper for dropdown + buttons
  const wrapper = document.createElement("div");
  wrapper.id = "yt-speed-extension";
  wrapper.style.display = "flex";
  wrapper.style.alignItems = "center";
  wrapper.style.gap = "6px";
  wrapper.style.marginLeft = "12px";

  // Dropdown to select base speed
  const dropdown = document.createElement("select");
  [2, 3, 4, 5].forEach((val) => {
    const opt = document.createElement("option");
    opt.value = val;
    opt.textContent = `Base: ${val}`;
    dropdown.appendChild(opt);
  });
  dropdown.value = currentBase;

  dropdown.style.padding = "6px";
  dropdown.style.fontSize = "12px";
  dropdown.style.borderRadius = "6px";
  dropdown.style.border = "1px solid #555";
  dropdown.style.background = "#282828";
  dropdown.style.color = "#fff";
  dropdown.style.fontWeight = "bold";
  dropdown.style.boxShadow = "0 1px 4px rgba(0,0,0,0.5)";
  dropdown.style.cursor = "pointer";

  dropdown.onchange = () => {
    currentBase = parseFloat(dropdown.value);
    localStorage.setItem("yt-speed-base", currentBase);
    updateButtons(buttonsContainer, currentBase);
  };

  wrapper.appendChild(dropdown);

  // Buttons container
  const buttonsContainer = document.createElement("div");
  buttonsContainer.style.display = "flex";
  buttonsContainer.style.gap = "4px";
  wrapper.appendChild(buttonsContainer);

  // Add initial buttons
  updateButtons(buttonsContainer, currentBase);

  container.appendChild(wrapper);

  // Apply saved playback speed if available
  const autoApply = localStorage.getItem("yt-speed-auto") === "true";
  const savedRate = localStorage.getItem("yt-speed-rate");
  if (autoApply && savedRate && document.querySelector("video")) {
    document.querySelector("video").playbackRate = parseFloat(savedRate);
  }
}

function updateButtons(container, base) {
  container.innerHTML = "";

  const speeds = [0, 0.25, 0.5, 0.75].map((offset) =>
    (base + offset).toFixed(2)
  );

  speeds.forEach((speed) => {
    const btn = document.createElement("button");
    btn.innerHTML = `${speed}x`;

    btn.style.padding = "6px 10px";
    btn.style.fontSize = "12px";
    btn.style.color = "#fff";
    btn.style.background = "rgba(255, 255, 255, 0.08)";
    btn.style.border = "1px solid rgba(255, 255, 255, 0.15)";
    btn.style.borderRadius = "20px";
    btn.style.cursor = "pointer";
    btn.style.transition = "background 0.2s ease, transform 0.2s ease";
    btn.style.fontWeight = "500";
    btn.style.display = "flex";
    btn.style.alignItems = "center";
    btn.style.gap = "4px";

    btn.onmouseenter = () => {
      btn.style.background = "rgba(255, 255, 255, 0.2)";
      btn.style.transform = "scale(1.05)";
    };
    btn.onmouseleave = () => {
      btn.style.background = "rgba(255, 255, 255, 0.08)";
      btn.style.transform = "scale(1)";
    };

    btn.onclick = () => {
      const video = document.querySelector("video");
      const rate = parseFloat(speed);
      if (video) {
        video.playbackRate = rate;
        localStorage.setItem("yt-speed-rate", rate);
      }
    };

    container.appendChild(btn);
  });
}

// Reinject on navigation (because YouTube is SPA)
const observer = new MutationObserver(() => {
  addSpeedControllerUI();
});
observer.observe(document.body, { childList: true, subtree: true });
