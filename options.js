document.addEventListener("DOMContentLoaded", () => {
  const baseSelect = document.getElementById("baseSpeed");
  const defaultSpeedInput = document.getElementById("defaultSpeed");
  const autoApplyCheckbox = document.getElementById("autoApply");
  const resetButton = document.getElementById("reset");

  // Load from localStorage
  const savedBase = localStorage.getItem("yt-speed-base") || "2";
  const savedRate = localStorage.getItem("yt-speed-rate") || "";
  const savedAuto = localStorage.getItem("yt-speed-auto") === "true";

  baseSelect.value = savedBase;
  defaultSpeedInput.value = savedRate;
  autoApplyCheckbox.checked = savedAuto;

  // Save on change
  baseSelect.onchange = () => {
    localStorage.setItem("yt-speed-base", baseSelect.value);
  };

  defaultSpeedInput.oninput = () => {
    localStorage.setItem("yt-speed-rate", defaultSpeedInput.value);
  };

  autoApplyCheckbox.onchange = () => {
    localStorage.setItem("yt-speed-auto", autoApplyCheckbox.checked);
  };

  resetButton.onclick = () => {
    localStorage.removeItem("yt-speed-base");
    localStorage.removeItem("yt-speed-rate");
    localStorage.removeItem("yt-speed-auto");

    baseSelect.value = "2";
    defaultSpeedInput.value = "";
    autoApplyCheckbox.checked = false;

    alert("Settings have been reset.");
  };
});
