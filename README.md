# Tabby

[![Available in the Chrome Web Store](https://img.shields.io/chrome-web-store/v/kfmoibcgclabojgmfgflmnnfciioeemf.svg)](https://chromewebstore.google.com/detail/tabby/kfmoibcgclabojgmfgflmnnfciioeemf)

Tabby is a Manifest V3 Chrome Extension that brings your favorite AI assistants right next to your active tab. Access your existing ChatGPT or Gemini sessions seamlessly in a native Chrome side panel via a click or a keyboard shortcut.

> **Disclaimer:** Tabby is an independent project. It is not affiliated with, endorsed by, or sponsored by OpenAI or Google.

![Tabby Preview](assets/preview.png)

---

## ✨ Features

- **Side-by-Side Context:** A native Chrome side panel that stays beside the current tab, so you never lose context.
- **Provider Switcher:** Easily switch between ChatGPT and Gemini on the fly.
- **Keyboard Shortcuts:** Quick access using `Command+Shift+Y` (macOS) or `Ctrl+Shift+Y` (Windows/Linux).
- **Persistent State:** Remembers your last selected provider automatically.


> **Why use Tabby?**
> - **100% Free & No Setup:** No API keys, no logins, and no new accounts required. It's completely free of cost.
> - **Familiar UI/UX:** The interface is exactly the same as the standard ChatGPT and Gemini websites you're already used to.
> - **Privacy First:** Tabby stores absolutely no data, reads none of your tabs, and has no backend server.

---

## 🛠️ How it Works

Tabby uses Chrome's `sidePanel` and `declarativeNetRequest` APIs to securely frame your existing AI sessions. Because ChatGPT and Gemini usually prevent framing, Tabby applies a narrowly scoped network rule to strip frame-restriction headers—allowing them to work smoothly in the side panel. 

![How it works](assets/flowchart.png)

---

## 🚀 Installation

**Recommended: Install from the Chrome Web Store**
[Download Tabby on the Chrome Web Store](https://chromewebstore.google.com/detail/tabby/kfmoibcgclabojgmfgflmnnfciioeemf)

**Install Locally (For Developers):**
1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** and select the directory containing this repository.
5. Click the Tabby toolbar icon, or use the keyboard shortcut to open the panel!

*(Tip: You can change the keyboard shortcut directly at `chrome://extensions/shortcuts`)*

---

## 🔒 Permissions Breakdown

Tabby requires minimal permissions, each with a specific purpose:

| Permission | Purpose |
| --- | --- |
| `sidePanel` | To open the chat interface natively beside your active tab. |
| `storage` | To locally save your last chosen provider setting. |
| `declarativeNetRequest` | To strip iframe restriction headers securely via `rules.json`. |
| `Host access` | Restricted strictly to `chatgpt.com` and `gemini.google.com` to allow framing. |

*See [PRIVACY.md](PRIVACY.md) for the full privacy policy.*

---

## ⚠️ Known Limitations

- **Provider Changes:** Changes to provider login, framing, or session behavior might break the extension without warning.
- **Authentication:** Tabby relies on your active browser session. If logged out, you must sign in via the provider's standard flow.
- **Supported Providers:** Only ChatGPT and Gemini are fully supported. Others (like Claude or Perplexity) either block framing aggressively or failed initial testing.
- **Restricted Pages:** Chrome prevents side panels and extensions from running on internal pages (like `chrome://` URLs) or the Chrome Web Store.

---


## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
