document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const base = document.body.dataset.base || "";

  if (navbar) {
    navbar.innerHTML = `
      <a href="${base}index.html">Login</a>
      <a href="${base}pages/dashboard/dashboard.html">Dashboard</a>
      <a href="${base}pages/pos/pos.html">POS Terminal</a>
      <a href="${base}pages/inventory/inventory.html">Inventory</a>
      <a href="${base}pages/sales/sales.html">Sales</a>
    `;
  }
});
