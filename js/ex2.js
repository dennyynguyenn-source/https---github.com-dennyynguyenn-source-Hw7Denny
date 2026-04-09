document.getElementById("loadBtn").addEventListener("click", loadProfile);

function loadProfile() {
   const login = document.getElementById("login").value.trim();
   const imageParagraph = document.getElementById("profileImage");
   const profileTable = document.getElementById("profileTable");

   while (profileTable.rows.length > 1) {
      profileTable.deleteRow(1);
   }

   imageParagraph.innerHTML = "";

   fetch(`https://api.github.com/users/${login}`)
      .then(response => response.json())
      .then(user => {
         const img = document.createElement("img");
         img.src = user.avatar_url;
         img.alt = `${login} profile picture`;
         imageParagraph.appendChild(img);

         const row = document.createElement("tr");

         const nameCell = document.createElement("td");
         nameCell.textContent = user.name;

         const blogCell = document.createElement("td");
         blogCell.textContent = user.blog;

         const createdCell = document.createElement("td");
         createdCell.textContent = user.created_at;

         row.appendChild(nameCell);
         row.appendChild(blogCell);
         row.appendChild(createdCell);

         profileTable.appendChild(row);
      })
      .catch(error => {
         console.error("Error loading GitHub profile:", error);
      });
}