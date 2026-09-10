chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(console.error);

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "close-side-panel" && Number.isInteger(message.windowId)) {
    if (chrome.sidePanel.close) {
      chrome.sidePanel.close({ windowId: message.windowId }).catch(console.error);
    }
  }
});

