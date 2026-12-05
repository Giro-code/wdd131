const params = new URLSearchParams(window.location.search);
const submitted = ["fc-1888", "fc-2050", "fs-1987", "ac-2000", "jj-1969"].includes(params.get("product")) && /^[1-5]$/.test(params.get("rating") || "") && /^\d{4}-\d{2}-\d{2}$/.test(params.get("installation") || "");
const countDisplay = document.querySelector("#review-count");
if (!submitted) {
  document.querySelector("#status").textContent = "Product Review";
  document.querySelector("#message").textContent = "No completed review was submitted on this visit.";
}
try {
  let count = Number.parseInt(localStorage.getItem("reviewCount"), 10) || 0;
  if (submitted) {
    count += 1;
    localStorage.setItem("reviewCount", String(count));
  }
  countDisplay.textContent = count;
} catch (error) {
  countDisplay.textContent = "Unavailable (browser storage disabled)";
}
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;
