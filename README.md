#  Simple Calculator — Internship Project

A clean, beginner-friendly calculator web application built with **HTML**, **CSS**, and **JavaScript**.
This project was created as part of an internship task to demonstrate DOM manipulation, event handling,
and responsive web design — without using any frameworks or libraries.

---

##  Project Structure

```
calculator project/
├── index.html    → The main HTML structure (buttons, display, history section)
├── style.css     → All visual styles (layout, colors, animations, responsiveness)
├── script.js     → All calculator logic and event handling
└── README.md     → This file
```

---

##  Features

| Feature              | Description                                                  |
|----------------------|--------------------------------------------------------------|
| ➕ Addition           | Add two numbers                                              |
| ➖ Subtraction        | Subtract numbers                                             |
| ✖️ Multiplication     | Multiply numbers                                             |
| ➗ Division           | Divide numbers (with divide-by-zero error handling)          |
| % Percentage         | Convert current number to percentage (÷ 100)                 |
| ⌫ Backspace          | Delete the last typed digit                                  |
| C  Clear             | Reset everything to zero                                     |
| +/− Toggle Sign      | Flip between positive and negative numbers                   |
| . Decimal            | Supports decimal numbers (only one dot allowed)              |
| ⌨️ Keyboard Support   | Type numbers and operators using your keyboard               |
| 📋 History Section    | Shows your last calculations below the calculator            |
| 📱 Responsive Design  | Works on mobile, tablet, and desktop screens                 |
| 🎨 Hover & Click FX  | Smooth button hover lift and click press animations          |

---

## ⌨️ Keyboard Shortcuts

| Key             | Action            |
|-----------------|-------------------|
| `0` – `9`       | Enter digits      |
| `+` `-` `*` `/` | Operators         |
| `.`             | Decimal point     |
| `Enter` or `=`  | Calculate result  |
| `Backspace`     | Delete last digit |
| `Escape`        | Clear all (C)     |
| `%`             | Percentage        |

---

## 🚀 How to Run

1. Download or clone this folder.
2. Open **`index.html`** directly in any modern web browser (Chrome, Firefox, Edge).
3. No installation or server required — it runs entirely in the browser!

---

## 🛠️ Technologies Used

- **HTML5** — Semantic structure
- **CSS3** — Flexbox, Grid, CSS Variables, Animations
- **Vanilla JavaScript** — DOM manipulation, Event Listeners, Math logic
- **Google Fonts** — Poppins font for clean typography

---

## 🎨 Design Highlights

- Soft blue and cream color palette
- Dark navy display screen
- Rounded buttons with hover lift effect and click press animation
- Smooth slide-in animation for history entries
- Fully responsive — adjusts layout for small phone screens

---

## ⚠️ Error Handling

- **Division by zero** → Shows "Can't divide by 0" message in red
- **Long numbers** → Font size auto-shrinks to fit the display
- **Multiple decimals** → Only one `.` allowed per number
- **Leading zeros** → Prevented automatically (e.g., "007" becomes "7")

---

*Built with ❤️ as an internship project — keeping the code clean, simple, and beginner-friendly.*
