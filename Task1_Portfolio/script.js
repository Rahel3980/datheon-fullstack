const button = document.getElementById("theme");

button.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  button.textContent = isDark ? "Light mode" : "Dark mode";
});