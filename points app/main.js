fetch("menu-drop.html")
  .then((res) => res.text())
  .then((html) => {
    document.getElementById("menu-drop").innerHTML = html;
  });

// Toggle the menu drop down
document.querySelector(".menu-container").addEventListener("click", (e) => {
  document.querySelector(".container").classList.toggle("open");
  e.stopPropagation();
  document.querySelector(".menu-icon").classList.toggle("pressed-menu");
});
//remove if pressed outside
document.addEventListener("click", () => {
  document.querySelector(".container").classList.remove("open");
  document.querySelector(".menu-icon").classList.remove("pressed-menu");
});

//==================================================================

// ============================================================
// STEP 2: Inject the add/subtract modal
//
// We fetch add-subtract-window.html, pull out just the inner
// #update-points-container div, and append it to the page.
// Then we load add-subtract-window.js so the modal works.
//
// This keeps the modal in its own files (modular!) without
// duplicating any HTML inside main.html.
// ============================================================
fetch("add-subtract-window.html")
  .then((res) => res.text())
  .then((htmlString) => {
    // Parse the fetched HTML string into a real HTML document
    const parser = new DOMParser();
    const fetchedDoc = parser.parseFromString(htmlString, "text/html");

    // Grab only the inner container div (ignore <html>, <head>, <body>)
    const modalContent = fetchedDoc.getElementById("update-points-container");

    // Append that div to our page's <body>
    document.body.appendChild(modalContent);

    // Now load the modal's JavaScript (must happen AFTER the HTML is in the DOM)
    const script = document.createElement("script");
    script.src = "add-subtract-window.js";
    document.body.appendChild(script);
  });

// ============================================================
// STEP 3: Team card click listeners
//
// NOTE: We do NOT wrap this in DOMContentLoaded because main.js
// runs at the bottom of <body>, so the DOM is already ready.
// DOMContentLoaded would have already fired and we'd miss it.
// ============================================================
const teamCards = document.querySelectorAll(".team");

teamCards.forEach((card) => {
  card.addEventListener("click", function (e) {
    e.stopPropagation(); // prevent triggering the document click listener above

    // Highlight this card, remove highlight from all others
    teamCards.forEach((t) => t.classList.remove("selected-team"));
    this.classList.add("selected-team");

    // Get this team's name from its .team-name element
    const teamName = this.querySelector(".team-name")?.textContent ?? "Unknown";

    // Open the modal — openModal() is defined in add-subtract-window.js
    // It may not be loaded yet on the very first click, so we wait if needed
    if (typeof window.openModal === "function") {
      window.openModal(teamName);
    } else {
      // The script is still loading — open the modal as soon as it's ready
      document
        .querySelector("script[src='add-subtract-window.js']")
        ?.addEventListener("load", () => window.openModal(teamName));
    }
  });
});
