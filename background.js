chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "close-side-panel" && Number.isInteger(message.windowId)) {
    chrome.sidePanel.close({ windowId: message.windowId }).catch(console.error);
  }
});
