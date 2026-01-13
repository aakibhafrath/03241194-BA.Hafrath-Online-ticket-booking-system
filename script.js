// Sample train data (in a real app, this would come from an API)
const trains = [
    { name: "Express 101", from: "England", to: "Londen", time: "10:00 AM", price: "$50", image: "train 2.jpg" },
    { name: "Scenic Route 202", from: "England", to: "Londen", time: "2:00 PM", price: "$60", image: "train.jpg" }
];

// Dark mode toggle
document.getElementById('dark-mode-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Form submission and search
document.getElementById('train-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const from = document.getElementById('from').value.toLowerCase();
    const to = document.getElementById('to').value.toLowerCase();
    const date = document.getElementById('date').value;

    if (!from || !to || !date) {
        alert('Please fill in all fields.');
        return;
    }

    // Filter trains based on search
    const filteredTrains = trains.filter(train =>
        train.from.toLowerCase().includes(from) && train.to.toLowerCase().includes(to)
    );

    displayResults(filteredTrains);
});

// Display search results
function displayResults(trains) {
    const trainList = document.getElementById('train-list');
    trainList.innerHTML = '';

    if (trains.length === 0) {
        trainList.innerHTML = '<p>No trains found for your search.</p>';
        return;
    }

    trains.forEach(train => {
        const card = document.createElement('div');
        card.className = 'train-card';
        card.innerHTML = `
            <img src="${train.image}" alt="${train.name}">
            <h4>${train.name}</h4>
            <p>${train.from} to ${train.to}</p>
            <p>Departure: ${train.time}</p>
            <p>Price: ${train.price}</p>
            <button onclick="openBookingModal('${train.name}', '${train.price}')">Book Now</button>
        `;
        trainList.appendChild(card);
    });
}

// Modal for booking
function openBookingModal(name, price) {
    const modal = document.getElementById('booking-modal');
    const details = document.getElementById('booking-details');
    details.textContent = `Train: ${name} | Price: ${price}`;
    modal.style.display = 'block';
}

document.querySelector('.close').addEventListener('click', () => {
    document.getElementById('booking-modal').style.display = 'none';
});

document.getElementById('confirm-booking').addEventListener('click', () => {
    alert('Booking confirmed! (This is a simulation.)');
    document.getElementById('booking-modal').style.display = 'none';
});