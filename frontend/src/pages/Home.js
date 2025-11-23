import React, { Component } from "react";
import { withRouter } from "../withRouter";

class Home extends Component {
  render() {
    return (
      <div style={{ width: "300px", margin: "50px auto", textAlign: "center" }}>
        <h1>Home</h1>

        <button
          onClick={() => this.props.navigate("/add-employee")}
          style={{ margin: "10px", padding: "10px", width: "200px" }}
        >
          Add Employee
        </button>

        <button
          onClick={() => this.props.navigate("/employees")}
          style={{ margin: "10px", padding: "10px", width: "200px" }}
        >
          View Employees
        </button>

        <button
          onClick={() => this.props.navigate("/teams")}
          style={{ margin: "10px", padding: "10px", width: "200px" }}
        >
          Teams
        </button>

        <button
          onClick={() => this.props.navigate("/logs")}
          style={{ margin: "10px", padding: "10px", width: "200px" }}
        >
          View Logs
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            this.props.navigate("/");
          }}
          style={{ 
            marginTop: "20px", 
            padding: "10px", 
            width: "200px",
            backgroundColor: "red",
            color: "white"
          }}
        >
          Logout
        </button>
      </div>
    );
  }
}

export default withRouter(Home);
