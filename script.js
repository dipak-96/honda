function handleBooking(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const bikeModel = document.getElementById('bikeModel').value;
    const bikeNumber = document.getElementById('bikeNumber').value.trim();
    const serviceType = document.getElementById('serviceType').value;
    const date = document.getElementById('date').value;

    if (phone.length !== 10 || isNaN(phone)) {
        alert("Sahi mobile number daalo");
        return;
    }

    // 🔥 BACKEND CALL
    fetch("http://localhost:5000/booking", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            phone,
            bikeModel,
            bikeNumber,
            serviceType,
            date
        })
    });

    // 🔥 WhatsApp message
    let message = `🔥 New Booking 🔥%0A
👤 Name: ${name}%0A
📞 Phone: ${phone}%0A
🏍 Bike: ${bikeModel}%0A
🔢 Number: ${bikeNumber || "Nahi Diya"}%0A
🛠 Service: ${serviceType}%0A
📅 Date: ${date}`;

    let whatsappNumber = "919050866123";

    let url = `https://wa.me/${whatsappNumber}?text=${message}`;

    document.getElementById("successMsg").style.display = "block";

    window.open(url, "_blank");
}