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

	// Update icon
	if (isDarkMode) {
		// Sun
		darkModeIcon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="icon" style="vertical-align: middle;overflow: hidden;" version="1.1" viewBox="0 0 1024 1024"><path d="M512 53.333333a32 32 0 0 1 32 32v85.333334a32 32 0 0 1-64 0V85.333333a32 32 0 0 1 32-32z m0 768a32 32 0 0 1 32 32v85.333334a32 32 0 0 1-64 0v-85.333334a32 32 0 0 1 32-32z m0-490.666666a181.333333 181.333333 0 1 0 0 362.666666 181.333333 181.333333 0 0 0 0-362.666666zM266.666667 512a245.333333 245.333333 0 1 1 490.666666 0 245.333333 245.333333 0 0 1-490.666666 0zM85.333333 480a32 32 0 0 0 0 64h85.333334a32 32 0 0 0 0-64H85.333333z m768 0a32 32 0 0 0 0 64h85.333334a32 32 0 0 0 0-64h-85.333334zM169.386667 169.386667a32 32 0 0 1 45.226666 0l64 64a32 32 0 0 1-45.226666 45.226666l-64-64a32 32 0 0 1 0-45.226666z m576 576a32 32 0 0 1 45.226666 0l64 64a32 32 0 1 1-45.226666 45.226666l-64-64a32 32 0 0 1 0-45.226666z m-576 64a32 32 0 1 0 45.226666 45.226666l64-64a32 32 0 1 0-45.226666-45.226666l-64 64z m576-576a32 32 0 0 0 45.226666 45.226666l64-64a32 32 0 0 0-45.226666-45.226666l-64 64z"/></svg>`;
	}

	else {
		// Moon
		darkModeIcon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="icon" style="vertical-align: middle;overflow: hidden;" version="1.1" viewBox="0 0 1024 1024"><path d="M494.506667 68.992a32 32 0 0 1-2.005334 35.669333 334.634667 334.634667 0 0 0-67.626666 202.666667c0 183.210667 144.554667 330.24 321.152 330.24 48.682667 0 94.762667-11.093333 136.106666-30.976a32 32 0 0 1 43.818667 40.106667c-61.866667 164.138667-217.6 281.301333-400.64 281.301333-237.866667 0-429.312-197.546667-429.312-439.509333 0-220.16 158.421333-403.456 366.208-434.773334a32 32 0 0 1 32.256 15.274667z m-95.445334 66.986667C259.882667 188.714667 160 326.272 160 488.533333c0 208.170667 164.309333 375.509333 365.312 375.509334 128.64 0 242.176-68.437333 307.328-172.373334a377.856 377.856 0 0 1-86.613333 9.984c-213.461333 0-385.152-177.28-385.152-394.24 0-61.354667 13.696-119.509333 38.186666-171.392z"/></svg>`;
	}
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