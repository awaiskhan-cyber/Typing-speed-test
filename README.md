# Typing speed test

A small, dependency-free typing speed test built with plain HTML, CSS and JavaScript.

## Files

- `index.html` - page structure
- `style.css` - styles, with light and dark mode
- `script.js` - test logic (timer, WPM, accuracy, best score)

## Run it

Open `index.html` in any browser. No build step or server needed.

## Customize

- Change the sentences in the `S` array at the top of `script.js`.
- Change colors in the `:root` variables in `style.css`.
- Change the test lengths by editing the `data-t` buttons in `index.html`.

## Notes

- WPM counts 5 characters as one word.
- Accuracy is correct keystrokes divided by total keystrokes.
- Your best score is saved in the browser with `localStorage`.
