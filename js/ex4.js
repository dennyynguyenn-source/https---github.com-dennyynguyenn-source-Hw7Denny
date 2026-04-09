document.getElementById("infoForm").addEventListener("submit", function(event) {
   event.preventDefault();

   const form = document.getElementById("infoForm");
   const formData = new FormData(form);
   const table = document.getElementById("formTable");

   while (table.rows.length > 1) {
      table.deleteRow(1);
   }

   for (const [key, value] of formData.entries()) {
      const row = document.createElement("tr");

      const keyCell = document.createElement("td");
      keyCell.textContent = key;

      const valueCell = document.createElement("td");
      valueCell.textContent = value;

      row.appendChild(keyCell);
      row.appendChild(valueCell);

      table.appendChild(row);
   }
