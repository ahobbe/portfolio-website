import { boolean } from "astro:schema";

let isDarkMode = true;

const darkModeToggle = document.getElementById("dark-mode-toggle");
const darkModeCheckbox = document.getElementById("dark-mode-toggle-checkbox");
const darkModeIcon = darkModeToggle.querySelector("label");

// Set specifically to dark or light
function toggleDarkMode(useDarkMode) {
	// Set it
	document.documentElement.setAttribute("data-dark-mode", useDarkMode);
	localStorage.setItem("dark-mode", useDarkMode)

	// Update status
	isDarkMode = Boolean(useDarkMode);

	// Update checkbox
	darkModeCheckbox.checked = isDarkMode;
}

// Initially, go off past preference if possible
const savedPreference = localStorage.getItem("dark-mode")
if (savedPreference !== null) {
	toggleDarkMode(savedPreference === "true");
}

// Otherwise, go off system preference/default
else {
	const systemPreference = window.matchMedia("(prefers-color-scheme: dark)").matches;
	toggleDarkMode(systemPreference ? true : false);
}

// Change it manually (make it opposite whatever it is currently)
darkModeToggle.addEventListener("change", () => toggleDarkMode(!isDarkMode));