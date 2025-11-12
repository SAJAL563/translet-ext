# Hindi Hover Translator

A custom Chrome Extension for instantly translating selected text into Hindi. Simply select any text on a webpage, hover over it for one second, and a stylish, animated popup will appear with the Hindi translation.

## 🚀 Features

* **Instant Hover Translation:** Select text and hover for one second to trigger the translation.
* **Stylish UI:** A sleek, dark purple translucent popup with rounded corners.
* **Fluid Animations:**
    * A smooth, "Apple-like" spring animation for the popup reveal.
    * An animated, glowing light-purple border.
    * A "word-by-word" reveal animation for the translated text.
* **Handles Long Text:** Automatically adds a scrollbar for large paragraphs, ensuring the full translation is readable.
* **Preserves Formatting:** Correctly translates and displays multi-paragraph selections with line breaks.

## 💡 How to Use

1.  Go to any webpage with text.
2.  **Select** any text with your mouse.
3.  **Hover** your mouse cursor over the selected text for one second.
4.  The translation popup will appear.

## 🛠️ Installation (Local Developer Mode)

This extension is for personal use and must be loaded as an unpacked extension:

1.  **Download Files:** Create a new folder on your computer (e.g., `My-Hindi-Translator`). Place all four files (`manifest.json`, `background.js`, `content.js`, `style.css`) inside this folder.
2.  **Open Chrome Extensions:** Open your Chrome browser and navigate to `chrome://extensions`.
3.  **Enable Developer Mode:** In the top-right corner, toggle the **"Developer mode"** switch on.
4.  **Load the Extension:** Click the **"Load unpacked"** button that appears.
5.  **Select Folder:** Select the folder you created in Step 1 (e.g., `My-Hindi-Translator`).
6.  **Done!** The extension is now installed and active. You may need to reload any open tabs for it to work on them.

## 📁 Files

* `manifest.json`
    * The extension's "blueprint." Defines permissions and tells Chrome which scripts to run.
* `background.js`
    * The service worker that handles the API call to Google Translate using a `POST` request to support long text.
* `content.js`
    * Injects into the webpage to detect mouse selection and hover events.
    * Manages the creation, animation, and removal of the popup.
    * Splits the translated text to enable the word-by-word animation.
* `style.css`
    * Contains all the styling for the animated popup, glowing border, scrollbar, and text animations.

---

## ⚠️ Disclaimer

This extension uses an **unofficial, free Google Translate API endpoint** for personal use. This is technically against Google's Terms of Service and may break at any time.

This extension is **not** intended for publication on the Chrome Web Store and is provided as a personal coding example.