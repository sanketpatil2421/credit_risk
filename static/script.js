document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("riskForm");
  const result = document.getElementById("result");
  const gaugeBar = document.getElementById("gaugeBar");
  const riskLabel = document.getElementById("riskLabel");
  const riskScoreEl = document.getElementById("riskScore");
  const recommendation = document.getElementById("recommendation");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());

    try {
      const res = await fetch("/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      // Show result
      result.classList.remove("hidden");

      // Update text
      riskLabel.textContent = json.risk;
      riskScoreEl.textContent = json.risk_score;

      if (json.risk === "Low") {
        recommendation.textContent = "Recommended for approval (low risk).";
        gaugeBar.style.width = "20%";
        gaugeBar.style.background = "linear-gradient(90deg, #38b2ac, #38b2ac)";
      } else if (json.risk === "Medium") {
        recommendation.textContent = "Consider with caution and additional checks.";
        gaugeBar.style.width = "50%";
        gaugeBar.style.background = "linear-gradient(90deg, #f6ad55, #f6ad55)";
      } else {
        recommendation.textContent = "High risk – strict manual review or rejection advised.";
        gaugeBar.style.width = "90%";
        gaugeBar.style.background = "linear-gradient(90deg, #e53e3e, #e53e3e)";
      }

    } catch (err) {
      alert("Something went wrong. Check console.");
      console.error(err);
    }
  });
});
