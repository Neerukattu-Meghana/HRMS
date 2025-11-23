import React, { Component } from "react";
import axios from "axios";
import { withRouter } from "../withRouter";

class Employees extends Component {
  state = {
    employees: []
  };

  async componentDidMount() {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("No token found. Please login again.");
        this.props.navigate("/");
        return;
      }

      const response = await axios.get("/employees", {
        headers: {
          Authorization: "Bearer " + token
        }
      });

      this.setState({ employees: response.data });

    } catch (error) {
      console.log("Error fetching employees:", error);
      alert("Session expired. Please login again.");
      this.props.navigate("/");
    }
  }
  handleLogout = () => {
  localStorage.removeItem("token"); //remove login token
  this.props.navigate("/"); //go back to login page
};

 render() {
  return (
    <div style={{ width: "400px", margin: "50px auto", textAlign: "center" }}>

      <h2>Employees</h2>

     
      <button
        onClick={() => this.props.navigate("/home")}
        style={{ margin: "5px", padding: "8px 15px" }}
      >
        Home
      </button>

      <button
        onClick={() => this.props.navigate("/add-employee")}
        style={{ margin: "5px", padding: "8px 15px" }}
      >
        Add Employee
      </button>

      <button
        onClick={() => this.props.navigate("/teams")}
        style={{ margin: "5px", padding: "8px 15px" }}
      >
        Teams
      </button>

      {this.state.employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <ul style={{ textAlign: "left" }}>
  {this.state.employees.map((emp) => (
    <li key={emp.id}>
      {emp.first_name} {emp.last_name} — {emp.email}

      <button
        onClick={() => this.props.navigate(`/edit-employee/${emp.id}`)}
        style={{ marginLeft: "10px" }}
      >
        Edit
      </button>
    </li>
  ))}
</ul>

      )}

      
      <button
        onClick={this.handleLogout}
        style={{
          marginTop: "20px",
          padding: "8px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "14px"
        }}
      >
        Logout
      </button>

    </div>
  );
}



}

export default withRouter(Employees);
