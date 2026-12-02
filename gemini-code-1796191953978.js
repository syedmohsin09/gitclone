document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // Interactive CI/CD Pipeline Simulation
  const runBtn = document.getElementById("run-pipeline-btn");
  const logEl = document.getElementById("pipeline-log");
  const steps = document.querySelectorAll(".pipeline-steps .step");

  const stageMessages = [
    "[Stage 1/4] Git push detected on main branch (github.com/syedmohsin09)...",
    "[Stage 2/4] Jenkins webhook triggered — running declarative pipeline checks...",
    "[Stage 3/4] Building Docker image & pushing tag :latest to Docker Hub...",
    "[Stage 4/4] SSH into AWS EC2 Linux host — container restarted & healthy!"
  ];

  let isRunning = false;

  if (runBtn && logEl && steps.length > 0) {
    runBtn.addEventListener("click", () => {
      if (isRunning) return;
      isRunning = true;
      runBtn.disabled = true;
      runBtn.textContent = "Running Pipeline...";

      // Reset all steps
      steps.forEach((step) => step.classList.remove("active", "done"));

      steps.forEach((step, index) => {
        setTimeout(() => {
          if (index > 0) {
            steps[index - 1].classList.remove("active");
            steps[index - 1].classList.add("done");
          }
          step.classList.add("active");
          logEl.textContent = stageMessages[index];

          // Complete final step
          if (index === steps.length - 1) {
            setTimeout(() => {
              step.classList.remove("active");
              step.classList.add("done");
              logEl.textContent = "Success: Deployment live on AWS EC2! (Build time: 4.8s)";
              runBtn.disabled = false;
              runBtn.textContent = "Simulate Pipeline Run";
              isRunning = false;
            }, 1200);
          }
        }, index * 1200);
      });
    });
  }
});