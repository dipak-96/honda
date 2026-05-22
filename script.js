function handleBooking(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const bikeModel = document.getElementById('bikeModel').value;
    const bikeNumber = document.getElementById('bikeNumber').value.trim();
    const serviceType = document.getElementById('serviceType').value;
    const date = document.getElementById('date').value;

    // ✅ validation
    if (phone.length !== 10 || isNaN(phone)) {
        alert("Kripya sahi 10-digit mobile number daalein");
        return;
    }

    // 🔥 BACKEND API CALL (Render ke liye)
    fetch("/booking", {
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
    })
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));

    // 🔥 WhatsApp message
    let message = `🔥 New Service Booking 🔥%0A
👤 Name: ${name}%0A
📞 Phone: ${phone}%0A
🏍 Bike: ${bikeModel}%0A
🔢 Number: ${bikeNumber || "Nahi Diya"}%0A
🛠 Service: ${serviceType}%0A
📅 Date: ${date}`;

    // ✅ TERA NUMBER (correct format)
    let whatsappNumber = "919050866123";

    let url = `https://wa.me/${whatsappNumber}?text=${message}`;

    // ✅ success message
    const form = document.getElementById('appointmentForm');
    const successMsg = document.getElementById('successMsg');

    form.style.display = 'none';
    successMsg.style.display = 'block';

    window.scrollTo({
        top: successMsg.offsetTop - 100,
        behavior: 'smooth'
    });

    // 🔥 WhatsApp open
    window.open(url, "_blank");
}
