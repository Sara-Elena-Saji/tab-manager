// Check reminders every 10 seconds
setInterval(() => {
  chrome.storage.local.get(null, (storedData) => {
    const now = Date.now();

    for (let key in storedData) {
      if (key.startsWith("remind_")) {
        const tabId = parseInt(key.replace("remind_", ""));
        const remindTime = storedData[key];

        if (remindTime <= now) {
          // Get the reason before removing from storage
          const reason = storedData[tabId] || "No reason";

          // Remove reminder so it doesn't repeat
          chrome.storage.local.remove(key);

          // Get the tab info
          chrome.tabs.get(tabId, (tab) => {
            const tabTitle = tab ? tab.title : "Unknown tab";

            // Show notification
            chrome.notifications.create(key, {
              type: "basic",
              iconUrl: "icon.png", // your extension icon
              title: "Tab Reminder",
              message: `Tab: ${tabTitle}\nReason: ${reason}`,
              priority: 2
            });
          });
        }
      }
    }
  });
}, 10000); // runs every 10 seconds

// Handle notification click → focus the tab
chrome.notifications.onClicked.addListener((notifId) => {
  const tabId = parseInt(notifId.replace("remind_", ""));
  chrome.tabs.update(tabId, { active: true }, (tab) => {
    chrome.windows.update(tab.windowId, { focused: true });
  });
  chrome.notifications.clear(notifId);
});
