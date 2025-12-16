import React, { useState } from "react";
import "./Trips.css";
import { useNavigate } from "react-router-dom";

const TRIPS = [
  {
    id: "trip-murree",
    title: "Weekend Escape to Murree",
    description: "2 nights / 3 days stay with guided chairlift and Mall Road tour.",
    from: "Lahore",
    to: "Murree",
    price: 8500,
    image:
      "https://images.unsplash.com/photo-1521292270410-a8c53642e9d0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "trip-naran",
    title: "Naran & Saif-ul-Malook Adventure",
    description: "3 nights / 4 days with jeep safari to Lake Saif-ul-Malook.",
    from: "Islamabad",
    to: "Naran",
    price: 16500,
    image:
      "https://images.unsplash.com/photo-1543877087-ebf71fde2be1?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "trip-khunjrab",
    title: "Khunjerab Pass (China Border) Expedition",
    description: "5 nights / 6 days through Hunza, Attabad Lake & Khunjerab Pass.",
    from: "Lahore",
    to: "Khunjerab Pass (China Border)",
    price: 32500,
    image:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "trip-hunza",
    title: "Hunza Blossom & Baltit Fort",
    description: "4 nights / 5 days via Attabad Lake, Baltit Fort, and Passu Cones.",
    from: "Islamabad",
    to: "Hunza Valley",
    price: 28500,
    image:
      "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "trip-skardu",
    title: "Skardu & Shangrila Serenity",
    description: "5 nights / 6 days including Shangrila Resort, Upper Kachura, and Deosai day trip.",
    from: "Lahore",
    to: "Skardu",
    price: 34500,
    image:
      "https://images.unsplash.com/photo-1598944496057-2938439b75d2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "trip-neelum",
    title: "Neelum Valley Escape",
    description: "3 nights / 4 days covering Keran, Sharda, and Arang Kel hike.",
    from: "Islamabad",
    to: "Neelum Valley",
    price: 18500,
    image:
      "https://images.unsplash.com/photo-1601297183305-6df142704ea2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "trip-swat",
    title: "Swat & Kalam Highlands",
    description: "3 nights / 4 days with Malam Jabba chairlift and Kalam jeep to Mahodand Lake.",
    from: "Peshawar",
    to: "Swat & Kalam",
    price: 17200,
    image:
      "https://images.unsplash.com/photo-1581276879432-15e50529f34c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "trip-fairy",
    title: "Fairy Meadows Trek",
    description: "4 nights / 5 days jeep to Tattu, guided trek to Fairy Meadows & Nanga Parbat view point.",
    from: "Islamabad",
    to: "Fairy Meadows",
    price: 25900,
    image:
      "https://images.unsplash.com/photo-1548783307-f63adc1f6e9c?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Trips() {
  const [selectedTrip, setSelectedTrip] = useState(null);
  const totalTrips = TRIPS.length;
  const lowestPrice = Math.min(...TRIPS.map((t) => t.price));
  const navigate = useNavigate();

  const handleShopNow = (trip) => {
    // Ask basic buyer info (simple prompt for now)
    const buyerName = window.prompt("Please enter your full name for the booking:")?.trim();
    if (!buyerName) return;

    try {
      const stored = localStorage.getItem("customers");
      const customers = stored ? JSON.parse(stored) : [];

      const todayStr = new Date().toISOString().slice(0, 10);
      const base = trip.price;
      const fee = Math.round(trip.price * 0.08);
      const total = base + fee;

      const newEntry = {
        id: `TRIP-${Date.now()}`,
        dateJoin: todayStr,
        name: buyerName,
        ticketOrdered: trip.title,
        location: trip.to,
        lastOrder: todayStr,
        totalSpent: total,
      };

      customers.push(newEntry);
      localStorage.setItem("customers", JSON.stringify(customers));
    } catch (e) {
      console.error("Failed to save trip booking to storage", e);
    }

    setSelectedTrip(trip);
  };

  const closePopup = () => {
    setSelectedTrip(null);
    navigate("/tickets");
  };

  const formatCurrency = (n) => `Rs ${Number(n || 0).toLocaleString()}`;

  return (
    <div className="trips-root">
      <nav className="trips-nav">
        <div className="trips-logo">MALIK&apos;S TOURS</div>
        <div className="trips-nav-buttons">
          <button type="button" onClick={() => navigate("/dash")}>
            Dashboard
          </button>
          <button type="button" onClick={() => navigate("/tickets")}>
            Tickets
          </button>
          <button type="button" onClick={() => navigate("/customer")}>
            Customers
          </button>
          <button type="button" onClick={() => navigate("/recipt")}>
            Receipt
          </button>
          <button type="button" className="active" onClick={() => navigate("/trips")}>
            Trips
          </button>
        </div>
      </nav>

      <header className="trips-header">
        <div className="trips-eyebrow">Curated Getaways</div>
        <h1 className="trips-title">Explore Pakistan Tours</h1>
        <p className="trips-subtitle">
          Crafted routes to Murree, Naran, Hunza, Skardu, Neelum, Swat and Khunjerab Pass.
          Book instantly and get your receipt in one click.
        </p>

        <div className="trip-stats">
          <div className="trip-stat-card">
            <span className="label">Available Trips</span>
            <strong>{totalTrips}</strong>
          </div>
          <div className="trip-stat-card">
            <span className="label">Starting From</span>
            <strong>Rs {lowestPrice.toLocaleString()}</strong>
          </div>
          <div className="trip-stat-card">
            <span className="label">Top Routes</span>
            <strong>Murree · Naran · Hunza · Skardu</strong>
          </div>
        </div>
      </header>

      <main className="trips-grid">
        {TRIPS.map((trip) => (
          <article key={trip.id} className="trip-card">
            <div className="trip-image-wrap">
              <img
                src={trip.image}
                alt={trip.title}
                className="trip-image"
              />
              <div className="trip-tag">Featured</div>
            </div>
            <div className="trip-card-body">
              <h2 className="trip-name">{trip.title}</h2>
              <p className="trip-route">
                {trip.from} <span>→</span> {trip.to}
              </p>
              <p className="trip-desc">{trip.description}</p>
              <div className="trip-footer">
                <div className="trip-price">
                  <span>Starting from</span>
                  <strong>{formatCurrency(trip.price)}</strong>
                </div>
                <button
                  type="button"
                  className="trip-shop-btn"
                  onClick={() => handleShopNow(trip)}
                >
                  Shop Now
                </button>
              </div>
            </div>
          </article>
        ))}
      </main>

      {selectedTrip && (
        <div className="trip-popup-backdrop" onClick={closePopup}>
          <div
            className="trip-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="trip-popup-header">
              <span>Thank you for booking!</span>
              <button
                type="button"
                className="trip-popup-close"
                onClick={closePopup}
              >
                ✖
              </button>
            </div>
            <div className="trip-popup-body">
              <p className="trip-popup-message">
                Your trip to <strong>{selectedTrip.to}</strong> has been reserved.
              </p>
              <div className="trip-receipt">
                <div className="trip-receipt-row">
                  <span>Trip</span>
                  <span>{selectedTrip.title}</span>
                </div>
                <div className="trip-receipt-row">
                  <span>Route</span>
                  <span>
                    {selectedTrip.from} → {selectedTrip.to}
                  </span>
                </div>
                <div className="trip-receipt-row">
                  <span>Base Price</span>
                  <span>{formatCurrency(selectedTrip.price)}</span>
                </div>
                <div className="trip-receipt-row">
                  <span>Service Fee</span>
                  <span>{formatCurrency(Math.round(selectedTrip.price * 0.08))}</span>
                </div>
                <div className="trip-receipt-row trip-receipt-total">
                  <span>Total Charges</span>
                  <span>
                    {formatCurrency(
                      selectedTrip.price + Math.round(selectedTrip.price * 0.08)
                    )}
                  </span>
                </div>
              </div>
              <p className="trip-popup-note">
                You will receive a confirmation message shortly. Please keep this summary for your
                records.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


