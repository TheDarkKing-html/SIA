import { BrowserMultiFormatReader } from "https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5/+esm";

const AGENT_ID = "NY26588FO";
const ACCEPTED_CODES = ["NY26588FO", "FBO5566685NY26588FO"];
const video = document.getElementById("video");
const stage = document.getElementById("cameraStage");
const placeholder = document.getElementById("cameraPlaceholder");
const startButton = document.getElementById("startScan");
const stopButton = document.getElementById("stopScan");
const message = document.getElementById("scanMessage");
const manualCode = document.getElementById("manualCode");
let reader;
let controls;

function normalize(value) {
  return String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}
function setMessage(text) { message.textContent = text; }
function stopScanner() {
  if (controls) { controls.stop(); controls = undefined; }
  if (video.srcObject) {
    video.srcObject.getTracks().forEach(track => track.stop());
    video.srcObject = null;
  }
  stage.classList.remove("scanning");
  placeholder.hidden = false;
  startButton.disabled = false;
  stopButton.disabled = true;
}
function revealDossier() {
  const dossier = document.getElementById("profile");
  dossier.hidden = false;
  dossier.classList.add("record-revealed");
  dossier.scrollIntoView({ behavior: "smooth" });
}
function verifyCode(raw) {
  const value = normalize(raw);
  if (!value) { setMessage("Enter or scan a barcode value first."); return; }
  const recognized = ACCEPTED_CODES.some(code => value === normalize(code) || value.includes(normalize(code)));
  if (recognized) {
    stopScanner();
    setMessage("IDENTITY MATCH — personnel record found.");
    window.location.hash = "profile";
    revealDossier();
    showToast("AGENT IDENTIFIED · " + AGENT_ID);
  } else {
    setMessage("NO RECORD FOUND — check the barcode / ID number and try again.");
    showToast("No matching personnel record");
  }
}
function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}
startButton.addEventListener("click", async () => {
  if (!navigator.mediaDevices?.getUserMedia) {
    setMessage("Camera access requires HTTPS and a supported browser. Try the hosted GitHub Pages URL.");
    return;
  }
  startButton.disabled = true;
  setMessage("Requesting camera permission…");
  try {
    reader = new BrowserMultiFormatReader();
    stage.classList.add("scanning");
    placeholder.hidden = true;
    stopButton.disabled = false;
    controls = await reader.decodeFromVideoDevice(undefined, video, (result, error) => {
      if (result) verifyCode(result.getText());
    });
    setMessage("SCANNER ACTIVE — hold the barcode inside the frame.");
  } catch (error) {
    stopScanner();
    setMessage(error?.name === "NotAllowedError"
      ? "Camera permission was denied. Allow camera access in Safari settings and try again."
      : "Could not start camera. Make sure the page is hosted on HTTPS and no other app is using the camera.");
  }
});
stopButton.addEventListener("click", () => {
  stopScanner();
  setMessage("Scanner stopped.");
});
document.getElementById("submitCode").addEventListener("click", () => verifyCode(manualCode.value));
manualCode.addEventListener("keydown", event => {
  if (event.key === "Enter") verifyCode(manualCode.value);
});
window.addEventListener("pagehide", stopScanner);
