import React, { useEffect, useState } from "react";
import "./dashboard.css";
import img1 from '../../assets/img/1.png'
import { LuTickets } from "react-icons/lu";
import Box from '@mui/material/Box';
import { PieChart, pieArcLabelClasses } from '@mui/x-charts/PieChart';
import { useNavigate } from "react-router-dom";
import Stack from '@mui/material/Stack';
import { SparkLineChart } from '@mui/x-charts/SparkLineChart';
import { ChartContainer } from '@mui/x-charts/ChartContainer';
import { LineChart } from '@mui/x-charts/LineChart';
import {
  LinePlot,
  MarkPlot,
  lineElementClasses,
  markElementClasses,
} from '@mui/x-charts/LineChart';

/* Sample data */
const latestSales = [
  { name: "Olivia Johanson", event: "Event AB", time: "2m ago" },
  { name: "Griezerman", event: "Event FG", time: "5m ago" },
  { name: "Oconner", event: "Event DG", time: "6m ago" },
  { name: "Uli Trumb", event: "Event JG", time: "8m ago" },
];

const events = [
  {
    title: "The Story of Danau Toba (Musical Drama)",
    location: "Medan, Indonesia",
    price: "$124.00",
    seatsLeft: 50,
    date: "24 June 2020",
    image: null,
  },
  {
    title: "Indie Band Festivals Jakarta 2020",
    location: "Jakarta, Indonesia",
    price: "$124.00",
    seatsLeft: 0,
    date: "24 June 2020",
    image: null,
  },
  {
    title: "International Live Choir Festivals 2020",
    location: "Sydney, Australia",
    price: "$124.00",
    seatsLeft: 0,
    date: "24 June 2020",
    image: null,
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [todayTickets, setTodayTickets] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [revenueSeries, setRevenueSeries] = useState([]);
  const [revenueLabels, setRevenueLabels] = useState([]);
  const [weeklyPieData, setWeeklyPieData] = useState([]);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [latestSalesDynamic, setLatestSalesDynamic] = useState([]);
  const onlogin = () => {
    navigate('/');
  }
  const toticket = () => {
    navigate('/tickets');
  }
  const oncustomer = () => {
    navigate('/customer');
  }
  const ontour = () => {
    navigate('/trips');
  }

  const data = [
    { label: 'Group A', value: 400, color: '#0088FE' },
    { label: 'Group B', value: 300, color: '#00C49F' },
    { label: 'Group C', value: 300, color: '#FFBB28' },
    { label: 'Group D', value: 200, color: '#FF8042' },
  ];
  const pData = [2400, 1398, 9800, 3908, 4800, 3800, 4300];
  const xLabels = [
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
    'Sun',
  ];


  const sizing = {
    margin: { right: 5 },
    width: 200,
    height: 200,
    hideLegend: true,
  };
  const TOTAL = data.map((item) => item.value).reduce((a, b) => a + b, 0);

  const getArcLabel = (params) => {
    const percent = params.value / TOTAL;
    return `${(percent * 100).toFixed(0)}%`;
  };

  // Build dynamic stats from stored customers/receipts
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
    <div className="dashboard-root">
      <aside className="sidebar">
        <div className="brand">
          <div className="logo"><LuTickets style={{ color: '#06b6d4' }} /> MAL<br />IK'S</div>
        </div>

        <nav className="side-nav">
          <div className="nav-section-title">Main Menu</div>
          <a className="nav-item active">Dashboard</a>
          <div className="nav-item group" onClick={toticket}>
            <div  onClick={toticket}>Tickets</div>
            <div className="badge" onClick={toticket} >2</div>
          </div>


          <div style={{ height: 12 }} />

          <a className="nav-item" onClick={oncustomer}>Customer</a>
           <a className="nav-item" onClick={ontour}>Tours</a>
          {/* <a className="nav-item" onClick={onlogin}>Login</a> */}
          <a  className="nav-item" onClick={onlogin}>Log Out</a>
        </nav>

        <button
          className="btn-primary sidebar-btn"
          type="button"
          onClick={() => setShowSummary(true)}
        >
          Get summary report now
        </button>

        <div className="sidebar-footer">
          <small>Karciz Ticketing Admin Dashboard</small>
          <small>© 2020 All Rights Reserved</small>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <h1 className="page-title">Dashboard</h1>

          <div className="topbar-right">
            <div className="search">
              {/* <input className="search-input" placeholder="search here" /> */}
            </div>
            {/* <div className="icon-btn">⚙️</div> */}
            <div className="icon-btn" onClick={() => setShowNotifications(true)}>🔔</div>
            <img className="avatar" src={img1} alt="user" />
          </div>
        </header>

        {showSummary && (
          <div
            className="dash-summary-backdrop"
            onClick={() => setShowSummary(false)}
          >
            <div
              className="dash-summary-popup"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="dash-summary-header">
                <span>Today&apos;s Summary</span>
                <button
                  type="button"
                  className="dash-summary-close"
                  onClick={() => setShowSummary(false)}
                >
                  ✖
                </button>
              </div>
              <div className="dash-summary-body">
                <div className="dash-summary-grid">
                  <div className="dash-summary-card">
                    <div className="dash-summary-label">Tickets Sold Today</div>
                    <div className="dash-summary-value">{todayTickets}</div>
                  </div>
                  <div className="dash-summary-card">
                    <div className="dash-summary-label">Today&apos;s Revenue</div>
                    <div className="dash-summary-value">
                      $
                      {revenueSeries.length
                        ? revenueSeries[revenueSeries.length - 1].toFixed(2)
                        : "0.00"}
                    </div>
                  </div>
                  <div className="dash-summary-card">
                    <div className="dash-summary-label">Total Revenue</div>
                    <div className="dash-summary-value">
                      ${totalRevenue.toFixed(2)}
                    </div>
                  </div>
                  <div className="dash-summary-card">
                    <div className="dash-summary-label">Total Customers</div>
                    <div className="dash-summary-value">{totalCustomers}</div>
                  </div>
                </div>
                <div className="dash-summary-note">
                  These metrics are calculated from all receipts currently stored in
                  the system.
                </div>
              </div>
            </div>
          </div>
        )}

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

        <section className="top-cards">
          <div className="card card-gradient stat-card" style={{ backgroundColor: "#0ea5a4" }}>
            <div className="stat-left">
              <div className="stat-title">Ticket Sold Today</div>
              <div className="stat-number">456,502 <span className="stat-unit">pcs</span></div>
              <div className="stat-sub">+4% than last day</div>
            </div>
            <div className="stat-right">
              <Stack direction="row" sx={{ width: '200px' }} className="chartline">
                <Box sx={{ flexGrow: 1 }}>
                  <SparkLineChart
                    data={[1, 4, 2, 5, 7, 2, 4, 6]}
                    xAxis={{
                      scaleType: 'time',
                      data: [
                        new Date(2022, 5, 1),
                        new Date(2022, 5, 2),
                        new Date(2022, 5, 5),
                        new Date(2022, 5, 6),
                        new Date(2022, 5, 7),
                        new Date(2022, 5, 8),
                        new Date(2022, 5, 11),
                        new Date(2022, 5, 12),
                      ],
                      valueFormatter: (value) => value.toISOString().slice(0, 10),
                    }}
                    height={100}
                    showTooltip
                    showHighlight
                  />
                </Box>
                {/* small sparkline as svg */}

              </Stack>
            </div>
          </div>

          <div className="card small-card">
            <div className="small-title">451,509 Sales</div>
            <div className="small-chart">
              <ChartContainer
                width={180}
                height={70}
                series={[{ type: 'line', data: pData }]}
                xAxis={[{ scaleType: 'point', data: xLabels, position: 'none' }]}
                yAxis={[{ position: 'none' }]}
                sx={{
                  [`& .${lineElementClasses.root}`]: {
                    stroke: '#8884d8',
                    strokeWidth: 2,
                  },
                  [`& .${markElementClasses.root}`]: {
                    stroke: '#8884d8',
                    r: 4, // Modify the circle radius
                    fill: '#fff',
                    strokeWidth: 2,
                  },
                }}
                disableAxisListener
              >
                <LinePlot />
                <MarkPlot />
              </ChartContainer>
            </div>
          </div>

          <div className="card small-card">
            <div className="small-title">Increase 25%</div>
            <Box sx={{ flexGrow: 1 }} className="chart12">
              <SparkLineChart
                plotType="bar"
                data={[1, 4, 2, 5, 7, 2, 4, 6]}
                height={80}
                showTooltip
                showHighlight
                xAxis={{
                  scaleType: 'band',
                  data: [
                    new Date(2016, 0, 1),
                    new Date(2017, 0, 1),
                    new Date(2018, 0, 1),
                    new Date(2019, 0, 1),
                    new Date(2020, 0, 1),
                    new Date(2021, 0, 1),
                    new Date(2022, 0, 1),
                    new Date(2023, 0, 1),
                  ],
                  valueFormatter: (value) => value.getFullYear(),
                }}
              />
            </Box>
            {/* <div className="bar-grid">
            {[6, 9, 5, 7, 10, 6, 8, 7, 9].map((h, i) => (
              <div key={i} className="bar" style={{ height: `${h * 6}px` }} />
            ))}
          </div> */}
          </div>
        </section>

        <section className="big-graph">
          <div className="card graph-card">
            <div className="graph-header">
              <div>Sales Revenue</div>
              {/* <div className="graph-year">2020 ▾</div> */}
              <select className="graph-year" >
                <option >2020</option>
                <option >2021</option>
                <option >2022</option>
                <option >2023</option>
                <option >2024</option>
                <option >2025</option>
                
              </select>
            </div>

            <div className="graph-canvas">
              <LineChart
                xAxis={[{ data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }]}
                series={[
                  {
                    data: [2, 3, 5.5, 8.5, 1.5, 5, 1, 4, 3, 8],
                    showMark: ({ index }) => index % 2 === 0,
                  },
                ]}
                height={300}
              />

            </div>
          </div>

          <aside className="right-stats">
            <div className="card small-panel">
              <div className="panel-title">This Week</div>
              <div className="pie-placeholder">

                <PieChart
                  series={[
                    {
                      outerRadius: 65,
                      data,
                      arcLabel: getArcLabel,
                    },
                  ]}
                  sx={{
                    [`& .${pieArcLabelClasses.root}`]: {
                      fill: 'white',
                      fontSize: 14,
                    },
                  }}
                  {...sizing}
                />
              </div>
            </div>

            <div className="card small-panel">
              <div className="panel-title">Best Selling</div>
              {/* <div className="bar-vertical">
                {[70, 90, 60, 85, 50, 40, 75].map((v, i) => (
                  <div key={i} className="vbar" style={{ height: `${v}%` }} />
                ))}
              </div> */}
            <Box sx={{ flexGrow: 1 }}>
      <SparkLineChart
        plotType="bar"
        data={[1, 4, 2, 5, 7, 2, 4, 6]}
        height={100}
        showTooltip
        showHighlight
        xAxis={{
          scaleType: 'band',
          data: [
            new Date(2016, 0, 1),
            new Date(2017, 0, 1),
            new Date(2018, 0, 1),
            new Date(2019, 0, 1),
            new Date(2020, 0, 1),
            new Date(2021, 0, 1),
            new Date(2022, 0, 1),
            new Date(2023, 0, 1),
          ],
          valueFormatter: (value) => value.getFullYear(),
        }}
      />
    </Box>
            </div>
          </aside>
        </section>

        <section className="bottom-section">
          <div className="left-column">
            <div className="card list-card">
              <div className="list-title">Latest Sales</div>
              <div className="list-items">
                {(latestSalesDynamic.length ? latestSalesDynamic : latestSales).map((s, idx) => (
                  <div className="sales-item" key={idx}>
                    <div className="avatar-circle">💚</div>
                    <div className="sales-meta">
                      <div className="sales-name">{s.name}</div>
                      <small className="muted">{s.event} • {s.time}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="right-column">
            <div className="card events-card">
              <div className="events-title">Recent Event List</div>
              <div className="events-list">
                {events.map((ev, i) => (
                  <div className="event-card" key={i}>
                    <div className="event-thumb">
                      <div className="thumb-placeholder">🎟️</div>
                    </div>
                    <div className="event-body">
                      <div className="event-name">{ev.title}</div>
                      <div className="event-loc muted">{ev.location}</div>
                      <p className="event-desc muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.</p>
                    </div>
                    <div className="event-actions">
                      <div className="price">{ev.price}</div>
                      <div className={`seat ${ev.seatsLeft > 0 ? "" : "sold"}`}>{ev.seatsLeft > 0 ? `${ev.seatsLeft} pcs left` : "SOLD OUT"}</div>
                      <div className="date">{ev.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
