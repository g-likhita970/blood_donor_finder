// Update Stats
function updateStats() {
  let donors = JSON.parse(localStorage.getItem("donors") || "[]");
  document.getElementById("totalDonors").innerText = donors.length;
}
updateStats();

// Register Donor
function registerDonor() {
  let name = document.getElementById("name").value;
  let blood = document.getElementById("bloodgroup").value.toUpperCase();
  let city = document.getElementById("city").value.toLowerCase();
  let phone = document.getElementById("phone").value;

  if (!name || !blood || !phone || !city) {
    alert("⚠️ Please fill all fields!");
    return;
  }

  let donor = { name, blood, city, phone };
  let donors = JSON.parse(localStorage.getItem("donors") || "[]");
  donors.push(donor);
  localStorage.setItem("donors", JSON.stringify(donors));

  alert("✅ Donor Registered Successfully!");
  document.getElementById("name").value = "";
  document.getElementById("bloodgroup").value = "";
  document.getElementById("city").value = "";
  document.getElementById("phone").value = "";

  updateStats();
  searchDonor();
}

// Search Donor + Show with Checkboxes
function searchDonor() {
  let blood = document.getElementById("searchGroup").value.toUpperCase();
  let city = document.getElementById("searchCity").value.toLowerCase();
  let donors = JSON.parse(localStorage.getItem("donors") || "[]");

  let filtered = donors.filter(d => d.blood === blood && (!city || d.city === city));
  let resultArea = document.getElementById("result");
  resultArea.innerHTML = "";

  if (filtered.length === 0) {
    resultArea.innerHTML = "<p>No matching donors found 😔</p>";
    return;
  }

  filtered.forEach((d, index) => {
    resultArea.innerHTML += `
      <li>
        <input type="checkbox" class="selectDonor" value="${d.phone}">
        ${d.name} | ${d.blood} | ${d.city} | 📞 ${d.phone}
      </li>`;
  });

  resultArea.innerHTML += `
    <button onclick="sendSelectedAlert()">🚨 Send Alert</button>
  `;
}

// Send Alert to Selected Donors
function sendSelectedAlert() {
  let selected = document.querySelectorAll(".selectDonor:checked");
  if (selected.length === 0) {
    alert("⚠️ Please select at least one donor!");
    return;
  }

  let msg = encodeURIComponent("🚨 Emergency Blood Requirement!\nYour blood group is urgently needed. Please respond if available. 🩸");

  selected.forEach(box => {
    let phone = box.value;
    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
  });

  alert("✅ Alert Sent Successfully!");
}
