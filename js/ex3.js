document.getElementById("sendBtn").addEventListener("click", sendData);

function sendData() {
   const travelInfo = {
      name: "Denny Nguyen",
      countries: [
         { name: "Vietnam", year: 2023 },
         { name: "Canada", year: 2022 },
         { name: "Mexico", year: 2021 }
      ]
   };

   fetch("https://thejsway-server.herokuapp.com/api/countries", {
      method: "POST",
      headers: {
         "Content-Type": "application/json"
      },
      body: JSON.stringify(travelInfo)
   })
      .then(response => response.text())
      .then(message => {
         console.log("Server response:", message);
      })
      .catch(error => {
         console.error("Error sending country data:", error);
      });
}