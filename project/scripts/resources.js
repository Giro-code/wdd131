// OpenAI Codex assisted with the instructor-authorized Resources form.
const resourceForm = document.querySelector("#resource-form");
const resourceLink = document.querySelector("#resource-link");
const description = document.querySelector("#resource-description");
const draftLink = document.querySelector("#draft-link");
const draftStatus = document.querySelector("#draft-status");
const printButton = document.querySelector("#print-checklist");
const resourceFields = [
  { name: "resource-link", label: "Resource link" },
  { name: "resource-description", label: "Brief description" },
];

function buildDraftUrl(formData) {
  const recipient = "eliodiazjimenezdev@gmail.com";
  const subject = "Tech Class Toolkit resource contribution";
  const body = resourceFields.map(({ name, label }) => {
    const value = formData.get(name).trim().replace(/\r?\n/g, "\r\n");
    return `${label}: ${value}`;
  }).join("\r\n\r\n");
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function openDraft(event) {
  event.preventDefault();
  if (!/^https?:\/\//i.test(resourceLink.value)) {
    resourceLink.setCustomValidity("Enter a link that starts with https:// or http://.");
    resourceLink.reportValidity();
    return;
  }

  if (!description.value.trim()) {
    description.setCustomValidity("Enter a brief description of the resource.");
    description.reportValidity();
    return;
  }

  draftLink.href = buildDraftUrl(new FormData(resourceForm));
  draftStatus.textContent = `Review your draft in your email app before sending it.`;
  draftLink.hidden = false;
  draftLink.click();
}

resourceForm.addEventListener("submit", openDraft);
resourceForm.addEventListener("input", (event) => {
  event.target.setCustomValidity("");
  draftLink.hidden = true;
  draftStatus.textContent = ``;
});
resourceForm.querySelector("button").disabled = false;

printButton.addEventListener("click", () => window.print());
printButton.hidden = false;
