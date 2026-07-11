# TabMate

TabMate keeps ChatGPT or Gemini next to the page you are reading. Open the Chrome side panel from the extension icon or a keyboard shortcut, then use the provider session already available in your browser.

> TabMate is an independent project. It is not affiliated with, endorsed by, or sponsored by OpenAI or Google.

## Current status

This project is an early extension intended for local testing and review before a Chrome Web Store submission. ChatGPT and Gemini were verified in the original proof of concept. Provider support can change without notice because it depends on each provider continuing to work inside an extension iframe.

## Features

- Native Chrome side panel that stays beside the current tab.
- ChatGPT and Gemini provider switcher.
- Uses the provider session available in Chrome; no API key or TabMate account.
- Close button inside the panel.
- Keyboard shortcut: `Command+Shift+Y` on macOS and `Ctrl+Shift+Y` on other platforms.
- Remembers the last provider selected, locally in Chrome.

## Install locally

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Choose **Load unpacked** and select this repository directory.
5. Click the TabMate toolbar icon, or use the keyboard shortcut.

Change the shortcut in `chrome://extensions/shortcuts`. Chrome may reject a shortcut that conflicts with a browser or operating-system command.

## How it works

TabMate is a Manifest V3 extension. Its native Chrome side panel loads the selected provider in an iframe. A narrowly scoped declarative network rule removes frame-restriction headers only from ChatGPT and Gemini iframe responses, because neither provider offers this embedding flow as a supported integration.

This is intentionally a small, local-first project. It does not read the page you have open, send content to a TabMate server, or add page context to your chat.

## Known limitations

- Provider pages can change their framing, login, or session behavior at any time. This can break the extension without a code change on this side.
- The extension relies on your existing provider session. If a provider asks you to sign in, complete the provider's own sign-in flow.
- Only ChatGPT and Gemini are included because they passed the local POC. Claude is not included because it has not passed a live side-panel test. Perplexity is not included because it refused to connect during testing.
- The in-panel close button requires Chrome 141 or newer.
- The extension does not work on Chrome internal pages, the Chrome Web Store, or other browser-restricted pages.

## Permissions

| Permission | Why it is needed |
| --- | --- |
| `sidePanel` | Opens the chat beside the active tab. |
| `tabs` | Finds the active tab when a keyboard shortcut opens the panel. |
| `storage` | Saves the last provider choice locally. |
| `declarativeNetRequest` | Applies the narrowly scoped iframe header rule. |
| Host access to ChatGPT and Gemini | Allows the selected provider to render in the side panel. |

See [PRIVACY.md](PRIVACY.md) for the privacy policy.

## Development checks

This project has no build step. Before packaging, run:

```bash
node --check background.js
node --check sidepanel.js
node -e "JSON.parse(require('fs').readFileSync('manifest.json', 'utf8')); console.log('manifest JSON valid')"
```

Then reload the unpacked extension in `chrome://extensions` and test:

1. Opening from the toolbar icon.
2. Opening from the keyboard shortcut.
3. Closing from the panel's `x` button.
4. Switching between ChatGPT and Gemini.
5. Signing in or signing out with each provider.

## Chrome Web Store checklist

Before submitting, complete the following outside this repository:

1. Choose an open-source license if you plan to publish the source code publicly.
2. Publish `PRIVACY.md` at a stable public URL and use that URL in the store listing.
3. Add a support email address and support URL.
4. Create the required store screenshots and promotional images from the final UI.
5. Re-test on the current stable Chrome release and verify the provider framing behavior.
6. Complete the Chrome Web Store privacy disclosures accurately.

## License

No license has been selected yet. Add one before publishing this repository publicly.
