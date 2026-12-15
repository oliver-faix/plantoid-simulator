# Plantoid — Unofficial Virtual LED Tree Simulator

An interactive, browser-based virtual simulator and visual Blockly programming environment inspired by the **Plantoid** LED sculpture exhibit (`11938.00 Plantoid`) at the **Swiss Science Center Technorama** in Winterthur, Switzerland.

- **Repository:** https://github.com/oliver-faix/plantoid-simulator

---

## Features

- **Virtual 22-Branch / 476-Pixel LED Tree:** Models the 22×28 virtual LED matrix (`x = 0..21`, `y = 0..27`) mapped onto the physical branch lengths and geometry.
- **Visual Block Programming (`Blockly`):** Drag-and-drop `LIGHT`, `COLOR`, `CONTROL`, `LOGIC`, `MATH` (`+`, `-`, `×`, `÷`, `^`, `random`), and `VARIABLES` blocks with real-time JavaScript code generation and **Live mode**.
- **11 Built-in Examples (`EXAMPLE 1`–`EXAMPLE 11`):**
  - `EXAMPLE 1`–`4` & `10`–`11`: Exhibit programs observed on the Technorama installation.
  - `EXAMPLE 5`–`9`: Additional creative light-show presets.
- **Local Saved Examples (`MY EXAMPLES`):** Save, overwrite, rename, and delete your own custom block programs locally in your browser via `localStorage`.
- **✨ AI Example Helper (Zero-Backend & Zero-Secret):**
  - **Copy / Paste (Any AI):** Build a tailored prompt (including optional current workspace blocks), paste it into ChatGPT, Gemini, Claude, or any LLM, and paste the reply back to compile directly into editable Blockly blocks.
  - **Direct AI (OpenRouter Free):** Optional 1-click **OAuth 2.0 PKCE** sign-in with OpenRouter to generate directly in the browser using free models (`openrouter/free`). No backend server or hardcoded API key is required; the visitor's OAuth token stays strictly in their browser's `localStorage`.

---

## Quick Start (Local)

No build step or package installation is needed — the app is 100% static HTML/CSS/JavaScript.

```bash
git clone https://github.com/oliver-faix/plantoid-simulator.git
cd plantoid-simulator
python -m http.server 8080
```

Then open http://localhost:8080/ in your browser.

*(Note: OpenRouter OAuth PKCE requires `http://localhost` or `https://`; Copy/Paste AI Helper works anywhere.)*

---

## Repository Structure

Only the essential static runtime and repository files are tracked:

- `index.html` — Application shell, sidebar, native modal dialogs (`<dialog>`), and exhibit controls
- `styles.css` — Dark kiosk UI, sidebar, code viewer, and modal styling
- `tree-geometry.js` — 22-branch / 476-pixel Plantoid LED tree geometry & Canvas 2D renderer
- `blocks-and-generator.js` — Custom Plantoid Blockly blocks, JS code generator, and `EXAMPLE 1`–`11` presets
- `ai-helper.js` — Compact Plantoid JSON ↔ Blockly XML compiler, prompt builder, and OpenRouter OAuth PKCE client
- `app.js` — Workspace controller, async LED execution loop, `localStorage` persistence, and dialog management
- `LICENSE` — MIT License + non-affiliation notice

---

## Credits, Inspiration & Legal Compliance

This simulator was built out of appreciation for the physical **Plantoid** exhibit in Winterthur:

- **Original Exhibit & Ownership:** **Swiss Science Center Technorama**, Winterthur, Switzerland (`11938.00 Plantoid`)
- **Idea & Realization:** **Digital Winterthur** & **Swiss Science Center Technorama**
- **Original Exhibit Block Programming:** **smoca AG, Winterthur**
- **Visual Block Programming Library:** **Google Blockly** ([Apache-2.0 License](https://github.com/google/blockly))

### Legal Notice & Non-Affiliation Disclaimer

- This project is an **independent, unofficial, non-commercial educational simulator** created for learning and experimentation.
- It is **not affiliated with, endorsed by, sponsored by, or officially connected to** the Swiss Science Center Technorama, Digital Winterthur, or smoca AG.
- All ownership, intellectual property, physical sculpture design, exhibit branding, and trademarks of the *Plantoid* exhibit remain the exclusive property of their respective owners.

---

## License

The source code in this repository is licensed under the [MIT License](LICENSE).
