# Tab Helper - Chrome Extension

A sleek and modern Chrome extension to help you manage your open tabs with reasons and reminders.

## Features

✨ **Track Your Tabs** - Assign reasons for keeping tabs open (Study, Fix a bug, Buy later, Just curious, Work)

⏰ **Set Reminders** - Get notified to revisit important tabs (10 min, 30 min, 1 hour)

🎨 **Beautiful Dark Theme** - Vibrant gradient design inspired by modern UI trends

🚀 **Quick Actions** - Click tab titles to switch, close tabs directly from the popup

## Screenshots
<img width="210" height="451" alt="image" src="https://github.com/user-attachments/assets/dd4e3443-4b99-47fa-a1e9-ae2294ed4054" />
<img width="216" height="461" alt="image" src="https://github.com/user-attachments/assets/9a19abfe-80d4-48da-b828-b5be3867324b" />



## Usage

### Assigning Reasons

1. Click the Tab Helper icon in your toolbar
2. You'll see all your open tabs listed
3. Click a reason button (Study, Fix a bug, etc.) for each tab
4. The reason is saved automatically

### Setting Reminders

1. Select a reminder time from the dropdown (10 min, 30 min, 1 hour)
2. You'll get a notification when it's time to revisit the tab
3. Click the notification to bring the tab into focus

### Managing Tabs

- **Switch to Tab**: Click the tab title
- **Close Tab**: Click the "Close" button at the bottom of each card
- **Change Reason**: Select a different reason from the dropdown

## Files Structure

```
tab-helper/
├── manifest.json       # Extension configuration
├── background.js       # Background service worker for reminders
├── popup.html          # Popup interface HTML
├── popup.js            # Popup logic and tab management
├── popup.css           # Vibrant gradient styling
├── icon.png            # Extension icon
└── README.md           # This file
```

## Technologies Used

- **Manifest V3** - Latest Chrome extension standard
- **Chrome Storage API** - Persistent data storage
- **Chrome Notifications API** - Reminder notifications
- **Chrome Tabs API** - Tab management
- **Vanilla JavaScript** - No frameworks, pure performance
- **Modern CSS** - Gradient backgrounds, smooth animations

## Color Palette

The extension uses a vibrant gradient theme:

- **Background Gradient**: Pink (#ff6ec7) → Black (#0d0d0d) → Blue (#3b82f6)
- **Reason Colors**:
  - Study: Lavender (#a78bfa)
  - Fix a bug: Mint (#6ee7b7)
  - Buy later: Coral (#fb7185)
  - Just curious: Sky Blue (#38bdf8)
  - Work: Pink (#ff6ec7)

## Permissions

This extension requires the following permissions:

- `tabs` - To access and manage your browser tabs
- `storage` - To save reasons and reminder times
- `notifications` - To show reminder notifications


## Future Enhancements

- [ ] Custom reason categories
- [ ] Export/import tab lists
- [ ] Tab grouping
- [ ] Custom reminder times
- [ ] Dark/Light theme toggle
- [ ] Keyboard shortcuts



## Author

Sara Elena Saji

---

Made with ❤️ and ☕
