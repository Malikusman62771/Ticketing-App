import React, { useEffect, useState } from "react";
import "./Tickets.css";
import { LuTickets } from "react-icons/lu";
import img1 from '../../assets/img/1.png'
import { useNavigate } from "react-router-dom";

const smallBars = [20, 35, 18, 40, 28, 50, 22]; // for the mini-bar chart

export default function Tickets() {
  const navigate = useNavigate();
  const [ticketRows, setTicketRows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSummary, setShowSummary] = useState(false);
  const [revenueSeries, setRevenueSeries] = useState([]);
  const [todayRevenue, setTodayRevenue] = useState(0);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [todayTickets, setTodayTickets] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [revenueLabels, setRevenueLabels] = useState([]);
  const [weeklyPieData, setWeeklyPieData] = useState([]);
  const [latestSalesDynamic, setLatestSalesDynamic] = useState([]);
  const ondash = () => {
    navigate('/dash');
  }
  const oncustomer = () => {
    navigate('/customer');
  }
  const onlogin = () => {
    navigate('/');
  }

  const onrecipt = () => {
    navigate('/recipt');


  }
  const ontour = () => {
    navigate('/trips');
  }
  const now = new Date().toLocaleDateString();

  // Load ticket/receipt information from the same "customers" storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("customers");
      if (stored) {
        const customers = JSON.parse(stored);
        setTotalCustomers(customers.length);

        const todayStr = new Date().toISOString().slice(0, 10);
        const todays = customers.filter((c) => c?.dateJoin === todayStr);
        setTodayTickets(todays.length);
        const todayRev = todays.reduce(
          (sum, c) => sum + Number(c?.totalSpent || 0),
          0
        );
        setTodayRevenue(todayRev);

        const rows = customers.map((c) => ({
          order: c.id,
          date: c.lastOrder || c.dateJoin,
          customer: c.name,
          location: c.location,
          sold: "1 Pcs",
          refund: "NO" || "YES",
        }));
        setTicketRows(rows);
      }
    } catch (error) {
      console.error("Failed to load tickets from storage", error);
    }
  }, []);

  const filteredTickets = ticketRows.filter((row) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return (
      (row.order || "").toLowerCase().includes(q) ||
      (row.customer || "").toLowerCase().includes(q) ||
      (row.location || "").toLowerCase().includes(q) ||
      (row.date || "").toLowerCase().includes(q)
    );
  });
  const latestSales = [
    { name: "Olivia Johanson", event: "Event AB", time: "2m ago" },
    { name: "Griezerman", event: "Event FG", time: "5m ago" },
    { name: "Oconner", event: "Event DG", time: "6m ago" },
    { name: "Uli Trumb", event: "Event JG", time: "8m ago" },
  ];

  useEffect(() => {
    try {
      const stored = localStorage.getItem("customers");
      if (!stored) return;
      const customers = JSON.parse(stored);
      setTotalCustomers(customers.length);

      const todayStr = new Date().toISOString().slice(0, 10);

      // Tickets sold today
      const todaysTickets = customers.filter(
        (c) => c?.dateJoin === todayStr
      ).length;
      setTodayTickets(todaysTickets);

      // Total revenue (all time)
      const totalRev = customers.reduce(
        (sum, c) => sum + Number(c?.totalSpent || 0),
        0
      );
      setTotalRevenue(totalRev);

      // Last 7 days revenue
      const days = Array.from({ length: 7 }).map((_, idx) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - idx));
        return d;
      });

      const labelFormatter = (d) =>
        d.toLocaleDateString(undefined, { weekday: "short" });

      const dayLabels = days.map(labelFormatter);
      const perDayRevenue = days.map((d) => {
        const key = d.toISOString().slice(0, 10);
        return customers
          .filter((c) => c?.dateJoin === key)
          .reduce((sum, c) => sum + Number(c?.totalSpent || 0), 0);
      });

      setRevenueSeries(perDayRevenue);
      setRevenueLabels(dayLabels);

      // Weekly pie: split revenue into 3 buckets by amount per ticket
      let low = 0, mid = 0, high = 0;
      customers.forEach((c) => {
        const v = Number(c?.totalSpent || 0);
        if (v <= 50) low += v;
        else if (v <= 150) mid += v;
        else high += v;
      });
      const pie = [
        { label: "≤ $50", value: low || 1, color: "#22c55e" },
        { label: "$51–150", value: mid || 1, color: "#06b6d4" },
        { label: "> $150", value: high || 1, color: "#f97316" },
      ];
      setWeeklyPieData(pie);

      // Build latest sales list (most recent 5 bookings)
      const sorted = [...customers].sort((a, b) => {
        const ad = a.lastOrder || a.dateJoin || "";
        const bd = b.lastOrder || b.dateJoin || "";
        return bd.localeCompare(ad);
      });
      const latest = sorted.slice(0, 5).map((c) => ({
        name: c.name || "Guest",
        event: c.ticketOrdered || c.location || "Trip",
        time: c.lastOrder || c.dateJoin || "",
      }));
      setLatestSalesDynamic(latest);
    } catch (e) {
      console.error("Failed to compute dashboard stats", e);
    }
  }, []);

  return (
    <div className="d-dashboard">
      <aside className="d-sidebar">
        <div className="d-logo">
          <div className="d-logo-mark" />
          <div className="d-logo-text"><LuTickets style={{ color: '#06b6d4' }} />  Mal<br />ik's</div>
        </div>

        <div className="d-menu-title">Main Menu</div>
        <ul className="d-menu">
          <li className="d-menu-item" onClick={ondash}>Dashboard</li>
          <li className="d-menu-item active" >
            Tickets <span className="d-badge">2</span>
          </li>


          <li className="d-menu-item" onClick={oncustomer}>Customer</li>

          <li className="d-menu-item" onClick={ontour}>Tours </li>
          <li className="d-menu-item" onClick={onlogin}>Log Out</li>
        </ul>

        <div className="d-cta">
          <div>Get summary report now</div>
          <button
            className="d-cta-btn"
            type="button"
            onClick={() => setShowSummary(true)}
          >
            →
          </button>
        </div>

        <div className="d-footer">
          <div>Malik Ticketing Admin Dashboard Tickets</div>
          <small>© 2020 All Rights Reserved</small>
        </div>
      </aside>

      <div className="d-main">
        <header className="d-topbar">

          <h1 className="d-page-title">Ticket</h1>

          <div className="d-search">
            <input
              placeholder="Search by order, customer, date, or location"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              className="d-search-btn"
              type="button"
              onClick={() => setSearchTerm("")}
            >
              🔍
            </button>
          </div>

          <div className="d-top-actions">
            {/* <button className="icon">⚙️</button> */}
            <button className="icon" onClick={() => setShowNotifications(true)}>🔔</button>
            <div className="d-user">
              <img
                src={img1}
                alt="user"
                className="d-user-img"
              />
              <span>Malik </span>
            </div>
          </div>
        </header>

        {showSummary && (
          <div
            className="t-summary-backdrop"
            onClick={() => setShowSummary(false)}
          >
            <div
              className="t-summary-popup"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="t-summary-header">
                <span>Today&apos;s Ticket Summary</span>
                <button
                  type="button"
                  className="t-summary-close"
                  onClick={() => setShowSummary(false)}
                >
                  ✖
                </button>
              </div>
              <div className="t-summary-body">
                <div className="t-summary-grid">
                  <div className="t-summary-card">
                    <div className="t-summary-label">Tickets Sold Today</div>
                    <div className="t-summary-value">{todayTickets}</div>
                  </div>
                  <div className="t-summary-card">
                    <div className="t-summary-label">Today&apos;s Revenue</div>
                    <div className="t-summary-value">
                      ${todayRevenue.toFixed(2)}
                    </div>
                  </div>
                  <div className="t-summary-card">
                    <div className="t-summary-label">Total Customers</div>
                    <div className="t-summary-value">{totalCustomers}</div>
                  </div>
                </div>

                <div className="t-summary-note">
                  These numbers are calculated from today&apos;s receipts in the
                  system.
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="d-content">
          <div className="d-left-col">
            {/* Event header card */}
            <div className="d-event-card">
              <img
                className="d-event-img"
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&q=80&auto=format&fit=crop"
                alt="event"
              />
              <div className="d-event-body">
                <h2>Welcome to Malik Ticketing Section</h2>
                <div className="d-event-sub">Ticketing App</div>
                <p className="d-event-desc">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut
                  enim ad minim veniam, quis nostrud exercitation ullamco.
                </p>

                <div className="d-event-meta">
                  <div className="meta-pill">$124.00<br /><small>Ticket Price</small></div>
                  <div className="meta-pill">Monday, {now}<br /><small>Date</small></div>
                  <div className="meta-pill">Pakistan - "Lahore"<br /><small>Location</small></div>
                </div>
              </div>
            </div>

            {/* stat cards row */}
            <div className="d-stats-row">
              <div className="stat-card">
                <div className="stat-title">Revenue</div>
                <div className="stat-value">$124,136</div>
                <div className="sparkline">
                  {smallBars.map((b, i) => (
                    <div key={i} style={{ height: `${b}%` }} />
                  ))}
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-title">Ticket Ordered</div>
                <div className="stat-value">639 Pcs</div>
                <div className="stat-curve" />
              </div>

              <div className="stat-card red">
                <div className="stat-title">Ticket Refunded</div>
                <div className="stat-value">25 Left</div>
              </div>
            </div>

            {/* Recent sales table */}
            <div className="d-table-card">
              <div className="d-table-title">Recent Sales</div>
              <table className="d-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Customer Name</th>
                    <th>Location</th>
                    <th>Sold Ticket</th>
                    <th>Refund</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTickets.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ textAlign: "center", padding: "12px 0" }}>
                        No tickets found.
                      </td>
                    </tr>
                  ) : (
                    filteredTickets.map((r, i) => (
                      <tr key={i}>
                        <td>{r.order}</td>
                        <td>{r.date}</td>
                        <td>{r.customer}</td>
                        <td>{r.location}</td>
                        <td>{r.sold}</td>
                        <td>{r.refund}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              <div className="d-table-footer">
                <button className="d-load-more" onClick={onrecipt}>For Booking</button>
              </div>
            </div>
          </div>

          {/* right sidebar widgets */}
          <aside className="d-right-col">
            <div className="d-widget available">
              <div className="d-widget-title">Available Ticket</div>
              <div className="d-large">25 Left</div>
            </div>

            <div className="d-widget sales-summary">
              <div className="d-widget-title">Sales Summary</div>
              <div className="d-sales-chart">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                  <div key={i} className="d-sales-bar" style={{ height: `${30 + i * 7}%` }} />
                ))}
              </div>
              <button
                className="d-generate"
                type="button"
                onClick={() => setShowSummary(true)}
              >
                Generate Statistic
              </button>
            </div>

            <div className="d-widget gallery">
              <div className="d-widget-title">Event Galleries</div>
              <img
                className="d-gallery-img"
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=60&auto=format&fit=crop"
                alt="gallery"
              />
            </div>
          </aside>

        </div>
      </div>



      {showNotifications && (
        <div className="notification-backdrop" onClick={() => setShowNotifications(false)}>
          <div
            className="notification-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="notification-header">
              <span>Notifications</span>
              <button
                type="button"
                className="notification-close"
                onClick={() => setShowNotifications(false)}
              >
                ✖
              </button>
            </div>
            <div className="notification-body">
              {(latestSalesDynamic.length ? latestSalesDynamic : latestSales).map((item, idx) => (
                <div key={idx} className="notification-item">
                  <div className="notification-title">
                    {item.name} bought a ticket
                  </div>
                  <div className="notification-sub">
                    {item.event} • {item.time}
                  </div>
                </div>
              ))}
              {latestSales.length === 0 && (
                <div className="notification-empty">
                  No notifications yet.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
