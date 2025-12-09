
import React from "react";
import "./customer.css";
import img1 from '../../assets/img/1.png'
import { useNavigate } from "react-router-dom";


export default function CustomerDashboard() {
  const navigate = useNavigate();
  const ondash = () => {
    navigate('/dash');
  }
  const onticket = () => {
    navigate('/tickets');
  } 
  const onlogin = () => {
    navigate('/');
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
          <li className="menu-item" onClick={onlogin}>Login</li>
          <li  className="menu-item"  onClick={onlogin}>Log Out</li>
        </ul>
      </aside>

      {/* Main Content */}

      <main className="content">
        <header className="topbar">
          <h2>Customer</h2>

          <div className="search-area">
            <input type="text" placeholder="Search here..." />
            <img className="avatar" src={img1} />
          </div>
        </header>

        <div className="customer-actions">
          <button className="btn-new">+ New Customer</button>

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
              {[1, 2, 3, 4, 5].map((item) => (
                <tr key={item}>
                  <td>
                    <input type="checkbox" />
                  </td>

                  <td>#0012451</td>
                  <td>2/11/2017</td>
                  <td>James Roberto</td>
                  <td>The Powerful Concert Festival London 2020</td>
                  <td>Sydney, Australia</td>
                  <td>04/08/2020</td>
                  <td className="green">$1,300</td>

                  <td>
                    <button className="edit">✏️</button>
                    <button className="delete">🗑️</button>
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