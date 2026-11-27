console.log("Lectio+ loaded");

if (window.location.pathname.includes("SkemaNy.aspx")) {
  const panel = document.createElement("div");

  Object.assign(panel.style, {
    position: "fixed",
    top: "120px",
    right: "20px",
    zIndex: "99999",
    background: "#fff",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    minWidth: "220px"
  });

  panel.innerHTML = `
    <h3>Lectio+</h3>
    <select id="lectioMenu" style="width:100%">
      <option value="">Vælg skema</option>

      <option value="/lectio/681/FindSkema.aspx?type=elev">
        Elev
      </option>

      <option value="/lectio/681/FindSkema.aspx?type=laerer">
        Lærer
      </option>

      <option value="/lectio/681/FindSkema.aspx?type=stamklasse">
        Klasse
      </option>

      <option value="/lectio/681/FindSkema.aspx?type=lokale">
        Lokale
      </option>

      <option value="/lectio/681/FindSkema.aspx?type=hold">
        Hold
      </option>
    </select>
  `;

  document.body.appendChild(panel);

  const menu = document.getElementById("lectioMenu");

  menu.addEventListener("change", function () {
    if (!this.value) return;

    window.location.href = this.value;
  });
}