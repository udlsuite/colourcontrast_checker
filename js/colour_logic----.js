// Select all accordion headers and contents
const background = document.querySelector(".background");
const resultsDiv = document.getElementById("results");
const text_colour = document.querySelector(".text_colour");
const bg_colour = document.querySelector(".bg_colour");
const swapBtn = document.getElementById('swapBtn');

swapBtn.addEventListener('click', () => {
  // Get current values
  const color1 = text_colour.value;
  const color2 = bg_colour.value;

  // Swap values
  text_colour.value = color2;
  bg_colour.value = color1;

  updateContrast();
  updateResultsForegroundColor();
  updateResultsBackgroundColor();
});

// Function to update the results div background color
function updateResultsForegroundColor() {
  const fgColorInput = document.getElementById("foreground_colour");
  resultsDiv.style.color = fgColorInput.value;
}

// Add event listener to the foreground color input
document
  .getElementById("background_colour")
  .addEventListener("input", updateResultsBackgroundColor);
  
document
  .getElementById("foreground_colour")
  .addEventListener("input", updateResultsForegroundColor);

// Function to update the results div background color
function updateResultsBackgroundColor() {
  const bgColorInput = document.getElementById("background_colour");
  background.style.backgroundColor = bgColorInput.value;
}

// Function to get RGB from color input
function hexToRgb(hex) {
  let r = 0,
    g = 0,
    b = 0;
  if (hex.length === 4) {
    // 3 digits
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  } else if (hex.length === 7) {
    // 6 digits
    r = parseInt(hex[1] + hex[2], 16);
    g = parseInt(hex[3] + hex[4], 16);
    b = parseInt(hex[5] + hex[6], 16);
  }
  return [r, g, b];
}

// Function to calculate luminance
function luminance(r, g, b) {
  // Normalize RGB values to [0, 1] and apply the gamma correction
  let a = [r, g, b].map(function (v) {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

// Function to calculate contrast ratio
function contrastRatio(l1, l2) {
  let ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  return ratio.toFixed(2);
}

// Function to update contrast ratio display
function updateContrast() {
  const contrastBg = document.getElementById("contrastRatio");
  let bgColor = document.getElementById("foreground_colour").value;
  let fgColor = document.getElementById("background_colour").value;

  let [bgR, bgG, bgB] = hexToRgb(bgColor);
  let [fgR, fgG, fgB] = hexToRgb(fgColor);

  let bgLuminance = luminance(bgR, bgG, bgB);
  let fgLuminance = luminance(fgR, fgG, fgB);

  let ratio = contrastRatio(bgLuminance, fgLuminance);
  if (ratio < 4.5) {
    document.getElementById("contrastRatio").innerHTML =
      ratio + ":1 <img src='img/cross.png'>";
    contrastBg.style.backgroundColor = "#f5cbd5";
    contrastBg.style.color = "#5e071d";
  } else {
    document.getElementById("contrastRatio").innerHTML =
      ratio + ":1 <img src='img/tick.png'>";
    contrastBg.style.backgroundColor = "#dcecd3";
    contrastBg.style.color = "#1d5f30";
  }
}

// Add event listeners to update contrast when colors change
document
  .getElementById("foreground_colour")
  .addEventListener("input", updateContrast);
document
  .getElementById("background_colour")
  .addEventListener("input", updateContrast);

