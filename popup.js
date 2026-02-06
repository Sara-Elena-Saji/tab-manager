const tabList = document.getElementById("tabList");

const reasons = [
  "Study",
  "Fix a bug",
  "Buy later",
  "Just curious",
  "Work"
];

const reminderOptions = [
  { label: "10 min", time: 10 * 60 * 1000 },
  { label: "30 min", time: 30 * 60 * 1000 },
  { label: "1 hour", time: 60 * 60 * 1000 }
];

chrome.tabs.query({}, function (tabs) {
  chrome.storage.local.get(null, function (storedData) {
    const now = Date.now();

    tabs.forEach(tab => {
      // Skip tabs that are still in reminder time
      const remindKey = `remind_${tab.id}`;
      if (storedData[remindKey] && storedData[remindKey] > now) return;

      const li = document.createElement("li");
      li.style.marginBottom = "10px";

      // ---------------- Tab title ----------------
      const title = document.createElement("div");
      title.textContent = tab.title;
      title.style.cursor = "pointer";
      title.style.fontWeight = "bold";
      title.style.whiteSpace = "nowrap";
      title.style.overflow = "hidden";
      title.style.textOverflow = "ellipsis";

      title.addEventListener("click", () => {
        chrome.tabs.update(tab.id, { active: true });
        chrome.windows.update(tab.windowId, { focused: true });
      });

      // ---------------- Reason ----------------
      const reasonBox = document.createElement("div");

      function createReasonDropdown(selected) {
        const select = document.createElement("select");
        reasons.forEach(reason => {
          const option = document.createElement("option");
          option.value = reason;
          option.textContent = reason;
          if (reason === selected) option.selected = true;
          select.appendChild(option);
        });

        select.addEventListener("change", () => {
          chrome.storage.local.set({ [tab.id]: select.value });
        });

        return select;
      }

      if (storedData[tab.id]) {
        reasonBox.appendChild(createReasonDropdown(storedData[tab.id]));
      } else {
        reasons.forEach(reason => {
          const btn = document.createElement("button");
          btn.textContent = reason;
          btn.style.cursor = "pointer";
          btn.style.marginRight = "5px";

          btn.addEventListener("click", () => {
            chrome.storage.local.set({ [tab.id]: reason });
            reasonBox.innerHTML = "";
            reasonBox.appendChild(createReasonDropdown(reason));
          });

          reasonBox.appendChild(btn);
        });
      }

      // ---------------- Reminder (dropdown from start) ----------------
      const remindBox = document.createElement("div");
      remindBox.style.marginTop = "5px";

      function createRemindDropdown(selectedLabel) {
        const select = document.createElement("select");

        reminderOptions.forEach(option => {
          const opt = document.createElement("option");
          opt.value = option.time;
          opt.textContent = option.label;
          if (option.label === selectedLabel) opt.selected = true;
          select.appendChild(opt);
        });

        select.addEventListener("change", () => {
          const newTime = parseInt(select.value);
          chrome.storage.local.set({ [`remind_${tab.id}`]: Date.now() + newTime });
        });

        return select;
      }

      // Determine selected reminder
      let selectedReminderLabel = "10 min"; // default
      if (storedData[remindKey]) {
        const storedTime = storedData[remindKey] - now;
        selectedReminderLabel = reminderOptions.find(o => Math.abs(o.time - storedTime) < 1000)?.label || "10 min";
      }

      remindBox.appendChild(createRemindDropdown(selectedReminderLabel));

      // ---------------- Close button ----------------
      const closeBtn = document.createElement("button");
      closeBtn.textContent = "Close";
      closeBtn.style.cursor = "pointer";
      closeBtn.style.marginTop = "5px";

      closeBtn.addEventListener("click", () => {
        chrome.tabs.remove(tab.id);
        li.remove();
      });

      // ---------------- Append all ----------------
      li.appendChild(title);
      li.appendChild(reasonBox);
      li.appendChild(remindBox);
      li.appendChild(closeBtn);

      tabList.appendChild(li);
    });
  });
});
