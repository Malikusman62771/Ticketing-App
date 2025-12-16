import React, { useState, useEffect, useMemo } from "react";
import "./recipt.css";
import { useNavigate } from "react-router-dom";


const sampleData = {
  mode: "Train",
  provider: "Malik Express",
  passenger: "Malik usman",
  contact: "malik@example.com",
  from: "Lahore",
  to: "islamabad",
  date: new Date().toISOString().slice(0, 10),
  depart: "14:45",
  seat: "Coach B · Seat 18A",
  ticket: "TRN-48219",
  class: "Business",
  platform: "Platform 4",
  duration: "3.8",
  fare: "68.50",
  fees: "6.20",
  notes: "Wi‑Fi enabled · Window seat requested"
};

const emptyForm = {
  mode: "Bus",
  provider: "",
  passenger: "",
  contact: "",
  from: "",
  to: "",
  date: "",
  depart: "",
  seat: "",
  ticket: "",
  class: "Standard",
  platform: "",
  duration: "",
  fare: "",
  fees: "",
  notes: ""
};

const formatCurrency = (n) => {
  const val = Number(n || 0);
  return "$" + val.toFixed(2);
};

const HeroGraphic = () => (
  <div className="hero-graphics">
    <svg viewBox="0 0 120 120" fill="none">
      <rect x="8" y="28" width="104" height="64" rx="14" fill="url(#g1)" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
      <path d="M22 80h76" stroke="#a78bfa" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
      <path d="M34 60h52" stroke="#60a5fa" strokeWidth="8" strokeLinecap="round" opacity="0.95" />
      <circle cx="38" cy="82" r="6" fill="#e5e7eb" />
      <circle cx="82" cy="82" r="6" fill="#e5e7eb" />
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="120" y2="120">
          <stop stopColor="#60a5fa" stopOpacity="0.2" />
          <stop offset="1" stopColor="#a78bfa" stopOpacity="0.15" />
        </linearGradient>
      </defs>
    </svg>
    <div>
      <div style={{ fontWeight: 800, fontSize: 16 }}>Bus · Train</div>
      <div className="muted" style={{ fontSize: 13 }}>Boarding pass styled receipt with quick visuals.</div>
    </div>
  </div>
);

function Recipt () {
  const [formData, setFormData] = useState(emptyForm);
  const [receiptData, setReceiptData] = useState(null);
  const [glow, setGlow] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("glow", glow);
  }, [glow]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setReceiptData({ ...formData });
    const data = {
      mode: formData.mode,
      provider: formData.provider,
      passenger: formData.passenger,
      contact: formData.contact,
      from: formData.from,
      to: formData.to,
      date: new Date().toISOString().slice(0, 10),
      depart: formData.depart,
      seat: formData.seat,
      ticket: formData.ticket,
      class: formData.class,
      platform: formData.platform,
      duration: formData.duration,
      fare: formData.fare,
      fees: formData.fees,
      notes: formData.notes,
    };

    // Save a simplified "customer" record so we can show it in the Customer table
    try {
      const existing = JSON.parse(localStorage.getItem("customers")) || [];
      const totalSpent =
        Number(data.fare || 0) + Number(data.fees || 0);

      const customerEntry = {
        id: data.ticket || `#${existing.length + 1}`,
        dateJoin: data.date,
        name: data.passenger,
        ticketOrdered: `${data.from} → ${data.to}`,
        location: data.to,
        lastOrder: data.date,
        totalSpent,
      };

      // If a customer with the same ID already exists, update it instead of adding a new row
      const idx = existing.findIndex((c) => c.id === customerEntry.id);
      if (idx !== -1) {
        existing[idx] = customerEntry;
      } else {
        existing.push(customerEntry);
      }

      localStorage.setItem("customers", JSON.stringify(existing));

      // Flag for Customer page to show a welcome popup once
      localStorage.setItem(
        "customerWelcome",
        JSON.stringify({
          name: customerEntry.name,
          id: customerEntry.id,
          route: customerEntry.ticketOrdered,
          spent: customerEntry.totalSpent,
        })
      );
    } catch (storageError) {
      console.error("Failed to store customer data", storageError);
    }

    console.log(data);
    try {
      const response = await fetch('http://localhost:3000/form/submit', {
        method: 'POST',
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify(data)
      })
    }
    catch (error) {
      console.log(error);
    }

    // After saving and (optionally) sending to backend, go to Customer page
    navigate('/customer');
  };

  const handleSample = () => {
    setFormData(sampleData);
    setReceiptData(sampleData);


  };

  const handleReset = () => {
    setFormData(emptyForm);
    setReceiptData(null);
  };

  const handlePrint = () => window.print();

  const modeKey = (receiptData?.mode || "trip").toLowerCase();

  const initials = useMemo(() => {
    const str = receiptData?.passenger || "";
    const init = str
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0]?.toUpperCase())
      .slice(0, 2)
      .join("");
    return init || "?";
  }, [receiptData?.passenger]);

  const amounts = useMemo(() => {
    const fare = Number(receiptData?.fare || 0);
    const fees = Number(receiptData?.fees || 0);
    return { fare, fees, total: fare + fees };
  }, [receiptData?.fare, receiptData?.fees]);
  const navigate = useNavigate();
  const oncustomer = () => {
    navigate('/customer');
  }
  return (
    <>
      <div className="app">
        <div className="panel">
          <div className="header-row">
            <h1><span>🎫</span> Travel Receipt Builder</h1>
            <label className="toggle">
              <input
                type="checkbox"
                checked={glow}
                onChange={(e) => setGlow(e.target.checked)}
              />
              <span className="track"><span className="thumb"></span></span>
              <span className="toggle-label">Glow Mode</span>
            </label>
          </div>
          <p className="subtitle">Enter your trip details for bus or train, then generate a crisp receipt with visuals. Try the sample to see a preview.</p>
          <form onSubmit={handleSubmit}>
            <div className="grid-2">
              <label>Travel Type
                <select name="mode" value={formData.mode} onChange={handleChange} required>
                  <option value="Bus">Bus</option>
                  <option value="Train">Train</option>
                </select>
              </label>
              <label>Service Name (Company)
                <input name="provider" value={formData.provider} onChange={handleChange} placeholder="e.g. InterCity Express" required />
              </label>
            </div>
            <div className="grid-2">
              <label>Passenger Name
                <input name="passenger" value={formData.passenger} onChange={handleChange} placeholder="Full name" required />
              </label>
              <label>Contact
                <input name="contact" value={formData.contact} onChange={handleChange} placeholder="Email or phone" required />
              </label>
            </div>
            <div className="grid-3">
              <label>From
                <input name="from" value={formData.from} onChange={handleChange} placeholder="Origin city / station" required />
              </label>
              <label>To
                <input name="to" value={formData.to} onChange={handleChange} placeholder="Destination" required />
              </label>
              <label>Date
                <input type="date" name="date" value={formData.date} onChange={handleChange} required />
              </label>
            </div>
            <div className="grid-3">
              <label>Departure Time
                <input type="time" name="depart" value={formData.depart} onChange={handleChange} required />
              </label>
              <label>Seat / Coach
                <input name="seat" value={formData.seat} onChange={handleChange} placeholder="e.g. B4 / Seat 18" required />
              </label>
              <label>Ticket No.
                <input name="ticket" value={formData.ticket} onChange={handleChange} placeholder="Auto/Manual" required />
              </label>
            </div>
            <div className="grid-3">
              <label>Class
                <select name="class" value={formData.class} onChange={handleChange}>
                  <option value="Standard">Standard</option>
                  <option value="Business">Business</option>
                  <option value="First">First</option>
                  <option value="Sleeper">Sleeper</option>
                </select>
              </label>
              <label>Gate / Platform
                <input name="platform" value={formData.platform} onChange={handleChange} placeholder="e.g. Gate 12 / Platform 4" />
              </label>
              <label>Duration (hrs)
                <input type="number" step="0.1" name="duration" value={formData.duration} onChange={handleChange} placeholder="3.5" />
              </label>
            </div>
            <div className="grid-2">
              <label>Fare (USD)
                <input type="number" step="0.01" name="fare" value={formData.fare} onChange={handleChange} placeholder="45.00" required />
              </label>
              <label>Taxes/Fees (USD)
                <input type="number" step="0.01" name="fees" value={formData.fees} onChange={handleChange} placeholder="5.00" required />
              </label>
            </div>
            <label>Notes
              <textarea name="notes" rows="2" value={formData.notes} onChange={handleChange} placeholder="Special instructions, platform, bus gate, etc."></textarea>
            </label>
            <div className="actions">
              <button type="button" onClick={handleSample} className="ghost">Use Sample Data</button>
              <div className="spacer"></div>
              <button type="button" onClick={handleReset} className="ghost">Reset</button>
              <button type="submit">Show Final Receipt</button>
              <button type="button" onClick={handlePrint} className="accent">Print / Save PDF</button>
              <button className="tohome" onClick={oncustomer} > Customer  Page</button>
            </div>
          </form>
        </div>

        <div className="receipt" data-mode={modeKey}>
          {!receiptData ? (
            <div className="placeholder">Fill the form to see your styled receipt.</div>
          ) : (
            <div className="receipt-body">
              <HeroGraphic />
              <div className="receipt-header">
                <div className="avatar">{initials}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, color: "var(--muted)" }}>Receipt for</div>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{receiptData.passenger}</div>
                  <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>{receiptData.contact}</div>
                </div>
                <div className="badge">{receiptData.mode || "Trip"}</div>
              </div>

              <div className="chips">
                <div className="chip">#{receiptData.ticket || "-"}</div>
                <div className="chip">{receiptData.provider || ""}</div>
                <div className="chip">{receiptData.date || ""} · {receiptData.depart || ""}</div>
                <div className="chip">{receiptData.contact || ""}</div>
              </div>

              <div>
                <div className="line"><span className="muted">From</span><span className="amt">{receiptData.from || "-"}</span></div>
                <div className="line"><span className="muted">To</span><span className="amt">{receiptData.to || "-"}</span></div>
                <div className="line"><span className="muted">Departure</span><span className="amt">{receiptData.date || ""} · {receiptData.depart || ""}</span></div>
                <div className="line"><span className="muted">Seat / Coach</span><span className="amt">{receiptData.seat || "-"}</span></div>
                <div className="line"><span className="muted">Class</span><span className="amt">{receiptData.class || "-"}</span></div>
                <div className="line"><span className="muted">Gate / Platform</span><span className="amt">{receiptData.platform || "-"}</span></div>
                <div className="line"><span className="muted">Duration</span><span className="amt">{receiptData.duration ? `${receiptData.duration} hrs` : "-"}</span></div>
              </div>

              <div className="divider"></div>

              <div>
                <div className="line"><span className="muted">Fare</span><span className="amt">{formatCurrency(amounts.fare)}</span></div>
                <div className="line"><span className="muted">Fees & Taxes</span><span className="amt">{formatCurrency(amounts.fees)}</span></div>
                <div className="line" style={{ marginTop: 6 }}>
                  <span className="muted">Total</span>
                  <span className="amt" style={{ fontSize: 20 }}>{formatCurrency(amounts.total)}</span>
                </div>
              </div>


              {receiptData.notes && (
                <>
                  <div className="divider"></div>
                  <div>
                    <div className="muted">Notes</div>
                    <div style={{ marginTop: 6 }}>{receiptData.notes}</div>
                  </div>
                </>
              )}

              <div className="divider"></div>
              <div className="muted" style={{ fontSize: 12 }}>Show this receipt at boarding. Safe travels!</div>
            </div>
          )}
        </div>

      </div>

    </>
  );
}

export default Recipt;
