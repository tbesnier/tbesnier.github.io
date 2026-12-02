// On a Mac, show the command key instead of "ctrl" next to the search icon.
document.addEventListener("readystatechange", () => {
  if (document.readyState === "interactive") {
    const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
    const shortcutKeyElement = document.getElementById("search-shortcut");
    if (shortcutKeyElement && isMac) {
      shortcutKeyElement.textContent = "⌘ k";
    }
  }
});
