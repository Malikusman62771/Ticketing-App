import React from "react";
import "./Tickets.css";
import { LuTickets } from "react-icons/lu";
import img1 from '../../assets/img/1.png'
import { useNavigate } from "react-router-dom";

const sampleRows = new Array(1).fill(0).map((_, i) => ({
  order: `#00124${i + 51}`,
  date: "04/08/2020 12:34 AM",
  customer: "Elisabeth Queen",
  location: "Medan, Indonesia",
  sold: "4 Pcs",
  refund: "NO",
  revenue: "$536.00",
}));

const smallBars = [20, 35, 18, 40, 28, 50, 22]; // for the mini-bar chart

export default function Tickets() {
  const navigate = useNavigate();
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
  const now = new Date().toLocaleDateString();
  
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
        
          <li className="d-menu-item" onClick={onlogin}>Login</li>
          <li className="d-menu-item" onClick={onlogin}>Log Out</li>
        </ul>

        <div className="d-cta">
          <div>Get summary report now</div>
          <button className="d-cta-btn">→</button>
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
            <input placeholder="Search here" />
            <button className="d-search-btn">🔍</button>
          </div>

          <div className="d-top-actions">
            <button className="icon">⚙️</button>
            <button className="icon">🔔</button>
            <div className="d-user">
              <img
               src={img1}
                alt="user"
                className="d-user-img"
              />
              <span>Malik ▾</span>
            </div>
          </div>
        </header>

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
                <h2>The Story of Danau Toba</h2>
                <div className="d-event-sub">Musical Drama Show</div>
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
                  {sampleRows.map((r, i) => (
                    <tr key={i}>
                      <td>{r.order}</td>
                      <td>{r.date}</td>
                      <td>{r.customer}</td>
                      <td>{r.location}</td>
                      <td>{r.sold}</td>
                      <td>{r.refund}</td>
                    </tr>
                  ))}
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
                {["S","M","T","W","T","F","S"].map((d,i)=>(
                  <div key={i} className="d-sales-bar" style={{height: `${30 + i*7}%`}} />
                ))}
              </div>
              <button className="d-generate">Generate Statistic</button>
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
    </div>
  );
}
