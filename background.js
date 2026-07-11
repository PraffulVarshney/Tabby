chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });

chrome.runtime.onMessage.addListener((message) => {
  if (message.type !== "close-side-panel" || !Number.isInteger(message.windowId)) {
    return;
  }

  chrome.sidePanel.close({ windowId: message.windowId }).catch((error) => {
    console.error("Failed to close the side panel:", error);
  });
});

chrome.runtime.onInstalled.addListener(() => {
  chrome.commands.getAll().then((commands) => {
    console.log("TabMate installed. Registered shortcuts:", commands);
  });
});
