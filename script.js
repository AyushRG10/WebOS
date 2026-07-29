//Elements
const topBar = document.querySelector("#topBar");
const timeText = document.querySelector("#time");
const notesArea = document.querySelector("#notesArea");
const activeWindowTag = document.querySelector("#activeWindowTag");

let currentZIndex = 10;
let activeSelectedIcon = null;

//Time
function updateTime() {
  const currentTime = new Date().toLocaleString();
  if (timeText) timeText.innerHTML = currentTime;
}
setInterval(updateTime, 1000);
updateTime();

//Windows
function openWindow(windowElement) {
  if (!windowElement) return;
  windowElement.style.display = "block";
  bringToFront(windowElement);
}

function closeWindow(windowElement) {
  if (!windowElement) return;
  windowElement.style.display = "none";
  updateActiveWindowTag("Desktop");
}

function bringToFront(windowElement) {
  currentZIndex++;
  windowElement.style.zIndex = currentZIndex;
  const headerText = windowElement.querySelector(".headertext")
  updateActiveWindowTag(headerText.innerText)
}

function initializeWindow(windowId) {
  const win = document.querySelector(`#${windowId}`);
  const header = document.querySelector(`#${windowId}header`);
  const closeBtn = document.querySelector(`#${windowId}close`);
  const openBtn = document.querySelector(`#${windowId}open`);

  if (!win) return;

  // Open/Close triggers
  if (openBtn) openBtn.addEventListener("click", () => openWindow(win));
  if (closeBtn) closeBtn.addEventListener("click", () => closeWindow(win));

  // Focus window on click
  win.addEventListener("mousedown", () => bringToFront(win));

  // Enable Draggability
  makeDraggable(win, header);
}

//drag logic
function makeDraggable(element, handle) {
  let initialX = 0, initialY = 0;
  let currentX = 0, currentY = 0;

  const dragHandle = handle || element;

  dragHandle.onmousedown = startDragging;

  function startDragging(e) {
    e = e || window.event;
    e.preventDefault();
    initialX = e.clientX;
    initialY = e.clientY;

    document.onmouseup = stopDragging;
    document.onmousemove = dragElement;
  }

  function dragElement(e) {
    e = e || window.event;
    e.preventDefault();
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;

    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
  }

  function stopDragging() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}

//notes
if (notesArea) {
  notesArea.value = localStorage.getItem('webps_hacker_notes') || "";
  notesArea.addEventListener("input", () => {
    localStorage.setItem('webps_hacker_notes', notesArea.value);
  });
}

//Active Window Tag
function updateActiveWindowTag(title) {
  if (activeWindowTag) {
    activeWindowTag.innerText = title;
  }
}

document.addEventListener("mousedown", (e) => {
  if (e.target == document.body || e.target.id == "desktopApps") {
    updateActiveWindowTag("Desktop");
  }
});

//Audio
function setupAudioSlider(sliderId, audioId) {
  const slider = document.getElementById(sliderId);
  const audio = document.getElementById(audioId);

  if (!slider || !audio) return;

  slider.addEventListener("input", (e) => {
    const volume = parseFloat(e.target.value);
    audio.volume = volume;

    if (volume > 0) {
      if (audio.paused) {
        // Safely play without triggering abort errors
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.log("Play interrupted or autoplay blocked:", err);
          });
        }
      }
    } else {
      if (!audio.paused) {
        audio.pause();
      }
    }
  });
}

setupAudioSlider("rainVolume", "rainAudio"); //
setupAudioSlider("windVolume", "windAudio"); //
setupAudioSlider("stepsVolume", "stepsAudio"); //[cite: 2]

setupAudioSlider("rainVolume", "rainAudio");
setupAudioSlider("windVolume", "windAudio");
setupAudioSlider("stepsVolume", "stepsAudio")

//initialize windows
initializeWindow("welcome");
initializeWindow("notes");
initializeWindow("sim")

//open welcome window on initial page load
openWindow(document.querySelector("#welcome"));
