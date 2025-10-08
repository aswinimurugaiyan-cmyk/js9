// 1️⃣ Booking details
const flight = { flightNumber: "AI203", from: "Chennai", to: "Delhi" };
const hotel = { hotelName: "The Grand Palace", nights: 3 };

// 2️⃣ Destructure
const { flightNumber } = flight;
const { hotelName } = hotel;
console.log(`✈️ Flight: ${flightNumber}, 🏨 Hotel: ${hotelName}`);

// 3️⃣ Merge using spread
const booking = { ...flight, ...hotel };

// 4️⃣ Rest parameter for multiple travelers
function addTravelers(...names) {
  return names;
}
const travelers = addTravelers("Aarav", "Meera", "Ravi");

// 5️⃣ Template Literal for receipt
console.log(`
📄 Booking Confirmation
-----------------------------
Flight No: ${booking.flightNumber}
Hotel: ${booking.hotelName}
Travelers: ${travelers.join(", ")}
From: ${booking.from} → To: ${booking.to}
`);

// 6️⃣ Optional Chaining
const flightOnlyBooking = { flightNumber: "AI404" };
console.log(flightOnlyBooking.hotel?.hotelName || "No hotel booked");
