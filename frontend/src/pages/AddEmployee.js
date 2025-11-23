import React, { Component } from "react";
import axios from "axios";
import { withRouter } from "../withRouter";

class AddEmployee extends Component {
  state = {
    id: "",
    first_name: "",
    last_name: "",
    email: "",
    phone: ""
  };

  handleId = (e) => { this.setState({ id: e.target.value }); };
  handleFname = (e) => { this.setState({ first_name: e.target.value }); };
  handleLname = (e) => { this.setState({ last_name: e.target.value }); };
  handleEmail = (e) => { this.setState({ email: e.target.value }); };
  handlePhone = (e) => { this.setState({ phone: e.target.value }); };

  handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "/employees",              
        this.state,
        { headers: { Authorization: "Bearer " + token } }
      );

      alert("Employee added!");
      this.props.navigate("/employees");

    } catch (err) {
      alert("Error adding employee");
    }
  };

  render() {
    return (
      <div style={{ width: "300px", margin: "30px auto" }}>
        <h1>Add Employee</h1>

        <form onSubmit={this.handleSubmit}>
          <input placeholder="ID" value={this.state.id} onChange={this.handleId} />

          <input placeholder="First Name" value={this.state.first_name} onChange={this.handleFname} />

          <input placeholder="Last Name" value={this.state.last_name} onChange={this.handleLname} />

          <input placeholder="Email" value={this.state.email} onChange={this.handleEmail} />

          <input placeholder="Phone" value={this.state.phone} onChange={this.handlePhone} />

          <button type="submit" style={{ marginTop: 10 }}>Add Employee</button>
        </form>

        <button
          onClick={() => this.props.navigate("/employees")}
          style={{
            marginTop: "20px",
            padding: "8px 20px",
            backgroundColor: "#555",
            color: "white"
          }}
        >
          Back to Employees
        </button>

      </div>
    );
  }
}

export default withRouter(AddEmployee);
