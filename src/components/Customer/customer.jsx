
import React, { useEffect, useState } from "react";
import "./customer.css";
import img1 from '../../assets/img/1.png'
import { useNavigate } from "react-router-dom";


export default function CustomerDashboard() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [showWelcome, setShowWelcome] = useState(false);
  const [welcomeInfo, setWelcomeInfo] = useState(null);

  // Load saved customers from localStorage (filled from the Recipt page)
  useEffect(() => {
    try {
      const stored = localStorage.getItem("customers");
      if (stored) {
        const parsed = JSON.parse(stored);
        // De-duplicate by ID: keep the last occurrence for each id
        const byId = {};
        parsed.forEach((c) => {
          if (!c || !c.id) return;
          byId[c.id] = c;
        });
        const unique = Object.values(byId);
        setCustomers(unique);
      }
    } catch (error) {
      console.error("Failed to load customers from storage", error);
    }
  }, []);

  // Check if we should show a "new customer" welcome popup (set by Recipt)
  useEffect(() => {
    try {
      const flag = localStorage.getItem("customerWelcome");
      if (flag) {
        const info = JSON.parse(flag);
        setWelcomeInfo(info);
        setShowWelcome(true);
        localStorage.removeItem("customerWelcome");
      }
    } catch (error) {
      console.error("Failed to read welcome info", error);
    }
  }, []);

  // Helper to keep localStorage in sync with state
  const syncStorage = (nextCustomers) => {
    setCustomers(nextCustomers);
    try {
      localStorage.setItem("customers", JSON.stringify(nextCustomers));
    } catch (error) {
      console.error("Failed to update customers in storage", error);
    }
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditingCustomer({ ...customers[index] });
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditingCustomer(null);
  };

  const handleEditChange = (field, value) => {
    setEditingCustomer((prev) => ({
      ...prev,
      [field]: field === "totalSpent" ? Number(value) : value,
    }));
  };

  const saveEdit = () => {
    if (editingIndex === null || editingCustomer == null) return;
    const updated = [...customers];
    updated[editingIndex] = editingCustomer;
    syncStorage(updated);
    setEditingIndex(null);
    setEditingCustomer(null);
  };

  const handleRowKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveEdit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit();
    }
  };

  const deleteCustomer = (index) => {
    const filtered = customers.filter((_, i) => i !== index);
    syncStorage(filtered);
    // If we deleted the row being edited, reset editing state
    if (editingIndex === index) {
      setEditingIndex(null);
      setEditingCustomer(null);
    }
  };

  const ondash = () => {
    navigate('/dash');
  }
  const onticket = () => {
    navigate('/tickets');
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
  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">MALIKS</div>

        <ul className="menu">
          <li className="menu-item active">Customer</li>
          <li className="menu-item" onClick={ondash}>Dashboard</li>
          <li className="menu-item" onClick={onticket}>Ticket</li>
          <li className="menu-item" onClick={ontour}>Tours</li>
          <li  className="menu-item"  onClick={onlogin}>Log Out</li>
        </ul>
      </aside>

      {/* Main Content */}

      <main className="content">
        <header className="topbar">
          <h2>Customer</h2>

          <div className="search-area">
            {/* <input type="text" placeholder="Search here..." /> */}
            <img className="avatar" src={img1} />
          </div>
        </header>

        {showWelcome && welcomeInfo && (
          <div
            className="customer-welcome-backdrop"
            onClick={() => setShowWelcome(false)}
          >
            <div
              className="customer-welcome-popup"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="customer-welcome-header">
                <span>New Customer Added</span>
                <button
                  type="button"
                  className="customer-welcome-close"
                  onClick={() => setShowWelcome(false)}
                >
                  ✖
                </button>
              </div>
              <div className="customer-welcome-body">
                <div className="customer-welcome-title">
                  Welcome, {welcomeInfo.name || "Guest"}!
                </div>
                <div className="customer-welcome-row">
                  <span className="label">Customer ID:</span>
                  <span className="value">{welcomeInfo.id}</span>
                </div>
                <div className="customer-welcome-row">
                  <span className="label">Route:</span>
                  <span className="value">{welcomeInfo.route}</span>
                </div>
                <div className="customer-welcome-row">
                  <span className="label">Total Spent:</span>
                  <span className="value">
                    ${Number(welcomeInfo.spent || 0).toFixed(2)}
                  </span>
                </div>
                <div className="customer-welcome-note">
                  This customer has been added to your list. You can edit or manage
                  them directly from the table below.
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="customer-actions">
          <button className="btn-new" onClick={onrecipt}>+ New Customer</button>

          <div className="total-box">
            <h4>Total Customer</h4>
            <p>129,000 Person</p>
          </div>
        </div>

        {/* TABLE */}
        <div className="table-box">
          <table  >           
              <tr   className="table1">
                <th></th>
                <th >Cust. ID</th>
                <th>Date Join</th>
                <th>Customer Name</th>
                <th>Ticket Ordered</th>
                <th>Location</th>
                <th>Last Order</th>
                <th>Total Spent</th>
                <th>Actions</th>
              </tr> 

        <tbody>
              {customers.map((customer, index) => (
                <tr
                  key={customer.id || index}
                  onKeyDown={editingIndex === index ? handleRowKeyDown : undefined}
                >
                  <td>
                    <input type="checkbox" />
                  </td>

                  <td>
                    {editingIndex === index ? (
                      <input
                        type="text"
                        value={editingCustomer?.id || ""}
                        onChange={(e) => handleEditChange("id", e.target.value)}
                      />
                    ) : (
                      customer.id
                    )}
                  </td>
                  <td>
                    {editingIndex === index ? (
                      <input
                        type="text"
                        value={editingCustomer?.dateJoin || ""}
                        onChange={(e) => handleEditChange("dateJoin", e.target.value)}
                      />
                    ) : (
                      customer.dateJoin
                    )}
                  </td>
                  <td>
                    {editingIndex === index ? (
                      <input
                        type="text"
                        value={editingCustomer?.name || ""}
                        onChange={(e) => handleEditChange("name", e.target.value)}
                      />
                    ) : (
                      customer.name
                    )}
                  </td>
                  <td>
                    {editingIndex === index ? (
                      <input
                        type="text"
                        value={editingCustomer?.ticketOrdered || ""}
                        onChange={(e) =>
                          handleEditChange("ticketOrdered", e.target.value)
                        }
                      />
                    ) : (
                      customer.ticketOrdered
                    )}
                  </td>
                  <td>
                    {editingIndex === index ? (
                      <input
                        type="text"
                        value={editingCustomer?.location || ""}
                        onChange={(e) => handleEditChange("location", e.target.value)}
                      />
                    ) : (
                      customer.location
                    )}
                  </td>
                  <td>
                    {editingIndex === index ? (
                      <input
                        type="text"
                        value={editingCustomer?.lastOrder || ""}
                        onChange={(e) => handleEditChange("lastOrder", e.target.value)}
                      />
                    ) : (
                      customer.lastOrder
                    )}
                  </td>
                  <td className="green">
                    {editingIndex === index ? (
                      <input
                        type="number"
                        value={editingCustomer?.totalSpent ?? ""}
                        onChange={(e) =>
                          handleEditChange("totalSpent", e.target.value)
                        }
                      />
                    ) : (
                      <>
                        $
                        {customer.totalSpent?.toFixed
                          ? customer.totalSpent.toFixed(2)
                          : customer.totalSpent}
                      </>
                    )}
                  </td>

                  <td>
                    {editingIndex === index ? (
                      <>
                        <button className="edit" onClick={saveEdit}>
                          ✔️
                        </button>
                        <button className="delete" onClick={cancelEdit}>
                          ✖️
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="edit"
                          type="button"
                          onClick={() => startEdit(index)}
                        >
                          ✏️
                        </button>
                        <button
                          className="delete"
                          type="button"
                          onClick={() => deleteCustomer(index)}
                        >
                          🗑️
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}