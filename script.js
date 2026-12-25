// Dark/light button. The choice is saved, so the page remembers it next time.
const themeButton = document.querySelector("#theme-toggle");

// Some browsers block saved data. If so, the page still works. It just won't remember the choice.
const saveTheme = (theme) => {
  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    console.log("Theme not saved:", error.message);
  }
};

const loadTheme = () => {
  try {
    return localStorage.getItem("theme");
  } catch (error) {
    return null;
  }
};

const setTheme = (isDark) => {
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
  saveTheme(isDark ? "dark" : "light");
};

// When the button is clicked, switch to the other theme
themeButton.addEventListener("click", () => {
  const isDark = document.body.classList.contains("dark");
  setTheme(!isDark);
});

// When the page loads, use the saved theme (light the first time)
setTheme(loadTheme() === "dark");

// ---------- Show/Hide Skills button ----------
const skillsToggle = document.querySelector("#skills-toggle");
const skillsList = document.querySelector("#skills-list");

skillsToggle.addEventListener("click", () => {
  const isHidden = skillsList.classList.toggle("hidden");
  skillsToggle.textContent = isHidden ? "Show Skills" : "Hide Skills";
  skillsToggle.setAttribute("aria-expanded", !isHidden); // tells screen readers if the list is showing
});

// ---------- Character counter under the message box ----------
const messageBox = document.querySelector("#message");
const messageCount = document.querySelector("#message-count");

messageBox.addEventListener("input", () => {
  messageCount.textContent = `Characters: ${messageBox.value.length}`;
});

// ---------- Contact form: a demo for now, so say so instead of pretending to send ----------
const contactForm = document.querySelector("#contact-form");
const contactResult = document.querySelector("#contact-result");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  contactResult.textContent = "Nothing was sent. This form is a demo, so please email joe@trexjoes.com.";
});

// ---------- Projects: the array is the data, the page just shows it ----------
const projects = [
  { name: "QuizzAloud", description: "Voice flashcards you study out loud.", link: "https://trexjoes.com/quizzaloud/", status: "Coming soon to the App Store" },
  { name: "CountBuddy", description: "An inventory counting app.", link: "https://trexjoes.com/countbuddy", status: "Beta testing" },
  { name: "BusyClue", description: "Shows why your computer is slow.", link: "https://trexjoes.com/busyclue", status: "Beta testing" },
  { name: "BusyButterfly", description: "One post, ready for every site.", link: "https://trexjoes.com/busybutterfly", status: "Early in development, not ready yet" }
];

const projectForm = document.querySelector("#project-form");
const projectName = document.querySelector("#project-name");
const projectDescription = document.querySelector("#project-description");
const projectList = document.querySelector("#project-list");

// Clears the list, then builds one card for each project in the array
const renderProjects = () => {
  projectList.textContent = "";

  projects.forEach((project, index) => {
    const card = document.createElement("li");

    const title = document.createElement("h3");
    if (project.link) {
      // My own apps link to their pages on trexjoes.com
      const link = document.createElement("a");
      link.href = project.link;
      link.target = "_blank"; // opens in a new tab
      link.rel = "noopener";
      link.textContent = project.name;
      title.appendChild(link);
    } else {
      title.textContent = project.name;
    }

    const text = document.createElement("p");
    text.textContent = project.description;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "\u00d7";
    deleteButton.setAttribute("aria-label", `Delete ${project.name}`);
    deleteButton.addEventListener("click", () => {
      projects.splice(index, 1);
      renderProjects();
      focusAfterDelete(index);
    });

    card.appendChild(title);
    card.appendChild(deleteButton);
    card.appendChild(text);

    if (project.status) {
      // A label that says where the app stands
      const status = document.createElement("p");
      status.className = "status";
      status.textContent = project.status;
      card.appendChild(status);
    }

    projectList.appendChild(card);
  });
};

// After a delete, keep keyboard users in place: the next delete button, or the name box if the list is empty
const focusAfterDelete = (index) => {
  const buttons = projectList.querySelectorAll(".delete-button");
  const next = buttons[index] || buttons[buttons.length - 1] || projectName;
  next.focus();
};

// Typing only spaces doesn't count as an answer
[projectName, projectDescription].forEach((field) => {
  field.addEventListener("input", () => {
    const onlySpaces = field.value !== "" && field.value.trim() === "";
    field.setCustomValidity(onlySpaces ? "Please type more than spaces." : "");
  });
});

// Add Project: put the new one in the array, then draw the list again
projectForm.addEventListener("submit", (e) => {
  e.preventDefault();
  projects.push({
    name: projectName.value.trim(),
    description: projectDescription.value.trim()
  });
  renderProjects();
  projectForm.reset();
});

renderProjects();
