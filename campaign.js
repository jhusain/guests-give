// Use confirmed totals and a fixed ISO timestamp with UTC offset for a live appeal.
const campaign = { example: true, raised: 4000, goal: 5000, endsAt: null };
const appeal = document.querySelector(".campaign-status");
const money = new Intl.NumberFormat("en-IE", {
  style: "currency", currency: "EUR", minimumFractionDigits: 0
});

function renderAppeal({ example, raised, goal, endsAt }, now = Date.now()) {
  const end = endsAt ? Date.parse(endsAt) : Infinity;
  appeal.hidden = true;
  if (!Number.isFinite(raised) || raised < 0 || !Number.isFinite(goal) ||
      goal <= 0 || !(end > now)) return;

  const left = Math.max(goal - raised, 0);
  const days = Math.ceil((end - now) / 86400000);
  const finalWeek = left > 0 && days <= 7;
  const showClock = left > 0 && (example || finalWeek);
  document.querySelector("#appeal-label").textContent = example
    ? "Sample campaign · Simulated time and totals" : "SPAD Madeira";
  appeal.querySelector("svg").style.display = showClock ? "" : "none";
  document.querySelector("#time-left").textContent = !left ? "Goal reached!"
    : example ? "Only 3 days left"
    : !finalWeek ? money.format(left) + " to go"
    : days === 1 ? "Final 24 hours" : "Only " + days + " days left";
  const percent = left ? Math.min(99, Math.round(100 * raised / goal)) : 100;
  document.querySelector("#gift-example").textContent = !left
    ? "Thank you to everyone who gave."
    : left <= 10 ? "One gift could reach the goal."
    : Math.ceil(left / 10) + " gifts of €10 would close the gap.";
  document.querySelector("#funded").textContent =
    percent + "% of our " + money.format(goal) + " goal raised";
  appeal.hidden = false;
}

renderAppeal(campaign);
if (campaign.endsAt) {
  setInterval(() => renderAppeal(campaign), 60000);
  window.addEventListener("pageshow", () => renderAppeal(campaign));
}
