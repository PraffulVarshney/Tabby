const PROVIDERS = {
  chatgpt: {
    name: "ChatGPT",
    url: "https://chatgpt.com",
  },
  gemini: {
    name: "Gemini",
    url: "https://gemini.google.com",
  },
};

const DEFAULT_PROVIDER = "chatgpt";
const frame = document.getElementById("provider-frame");
const status = document.getElementById("status");
const overlay = document.getElementById("overlay");
const overlayTitle = document.getElementById("overlay-title");
const overlayDetail = document.getElementById("overlay-detail");

let currentProvider = DEFAULT_PROVIDER;
let loadTimeout = null;
let currentLoadId = 0;

function setStatus(text) {
  status.textContent = text;
}

function showOverlay(title, detail) {
  overlayTitle.textContent = title;
  overlayDetail.textContent = detail;
  overlay.classList.add("visible");
}

function hideOverlay() {
  overlay.classList.remove("visible");
}

function getProvider() {
  return PROVIDERS[currentProvider];
}

function setActiveProviderButton() {
  document.querySelectorAll("button[data-provider]").forEach((button) => {
    button.classList.toggle("active", button.dataset.provider === currentProvider);
  });
}

async function loadProvider(providerId, { persist = true } = {}) {
  if (!PROVIDERS[providerId]) {
    return;
  }

  currentProvider = providerId;
  const provider = getProvider();

  if (persist) {
    await chrome.storage.local.set({ providerId });
  }

  setActiveProviderButton();
  hideOverlay();
  setStatus(`Loading ${provider.name} ...`);

  clearTimeout(loadTimeout);
  frame.src = "about:blank";
  currentLoadId++;
  const loadId = currentLoadId;

  setTimeout(() => {
    frame.src = provider.url;
  }, 100);

  loadTimeout = setTimeout(() => {
    checkLoadResult(provider, true, loadId);
  }, 8000);
}

function checkLoadResult(provider, timedOut, loadId, retryCount = 0) {
  if (loadId !== currentLoadId) return; // Abort if a new load started

  try {
    const doc = frame.contentDocument;
    const win = frame.contentWindow;

    if (!doc && !win) {
      setStatus(`${provider.name} — cross-origin iframe (check visually)`);
      return;
    }

    if (doc?.body?.innerHTML.trim() === "") {
      if (retryCount < 3) {
        setTimeout(() => checkLoadResult(provider, timedOut, loadId, retryCount + 1), 2000);
        return;
      }
      showOverlay(
        "Empty or blocked",
        `${provider.name} loaded but its body is empty. The provider may be blocking framing.`
      );
      setStatus(`Blocked: ${provider.name}`);
      return;
    }

    // A same-origin document is only expected while the iframe is resetting.
  } catch (error) {
    // Cross-origin restriction is expected and indicates the provider page loaded successfully
    setStatus(`${provider.name} loaded`);
  }
}

frame.addEventListener("load", () => {
  clearTimeout(loadTimeout);
  const loadId = currentLoadId;
  setTimeout(() => checkLoadResult(getProvider(), false, loadId), 1500);
});

frame.addEventListener("error", () => {
  const provider = getProvider();
  showOverlay("Provider failed to load", `Unable to load ${provider.name} in the side panel.`);
  setStatus(`Error: ${provider.name}`);
});

document.querySelectorAll("button[data-provider]").forEach((button) => {
  button.addEventListener("click", () => {
    loadProvider(button.dataset.provider).catch((error) => {
      setStatus(`Could not switch providers: ${error.message}`);
    });
  });
});

document.getElementById("reload").addEventListener("click", () => {
  loadProvider(currentProvider, { persist: false }).catch((error) => {
    setStatus(`Could not reload provider: ${error.message}`);
  });
});

document.getElementById("close").addEventListener("click", async () => {
  try {
    const currentWindow = await chrome.windows.getCurrent();
    chrome.runtime.sendMessage({
      type: "close-side-panel",
      windowId: currentWindow.id,
    });
  } catch (error) {
    setStatus(`Could not close the side panel: ${error.message}`);
  }
});

window.addEventListener("securitypolicyviolation", (event) => {
  console.log("CSP violation:", event.blockedURI, event.violatedDirective);
  showOverlay(
    "CSP blocked embedding",
    `Directive: ${event.violatedDirective}. URI: ${event.blockedURI}`
  );
});

async function initWelcomeBanner() {
  const isMac = /Mac/i.test(navigator.platform || navigator.userAgent);
  const shortcutHint = document.getElementById("shortcut-hint");
  if (shortcutHint) {
    shortcutHint.textContent = isMac ? "Cmd + Shift + K" : "Ctrl + Shift + K";
  }

  const { hasSeenWelcome } = await chrome.storage.local.get({ hasSeenWelcome: false });
  const banner = document.getElementById("welcome-banner");
  if (!hasSeenWelcome && banner) {
    banner.style.display = "block";
  }
}

function dismissWelcomeBanner({ persist = true } = {}) {
  const banner = document.getElementById("welcome-banner");
  if (banner) {
    banner.style.display = "none";
  }
  if (persist) {
    chrome.storage.local.set({ hasSeenWelcome: true }).catch(console.error);
  }
}

document.getElementById("dismiss-welcome")?.addEventListener("click", () => {
  dismissWelcomeBanner({ persist: false });
});
document.getElementById("got-it-btn")?.addEventListener("click", () => {
  dismissWelcomeBanner({ persist: true });
});
document.getElementById("open-shortcuts")?.addEventListener("click", () => {
  chrome.tabs.create({ url: "chrome://extensions/shortcuts" });
});

initWelcomeBanner().catch(console.error);

chrome.storage.local.get({ providerId: DEFAULT_PROVIDER }).then(({ providerId }) => {
  return loadProvider(providerId, { persist: false });
}).catch((error) => {
  setStatus(`Could not load provider: ${error.message}`);
});
