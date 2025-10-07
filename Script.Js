function lookupPincode() {
  const pincode = document.getElementById('pincode').value;
  const resultDiv = document.getElementById('result');

  if (!pincode || pincode.length !== 6) {
    resultDiv.innerHTML = "Please enter a valid 6-digit pincode.";
    return;
  }

  fetch(`https://api.postalpincode.in/pincode/${pincode}`)
    .then(response => response.json())
    .then(data => {
      if (data[0].Status === "Success") {
        const info = data[0].PostOffice[0];
        resultDiv.innerHTML = `
          <strong>Location:</strong> ${info.Name}<br>
          <strong>District:</strong> ${info.District}<br>
          <strong>State:</strong> ${info.State}<br>
          <strong>Country:</strong> ${info.Country}
        `;
      } else {
        resultDiv.innerHTML = "No data found for this pincode.";
      }
    })
    .catch(error => {
      resultDiv.innerHTML = "Error fetching data.";
      console.error(error);
    });
}
