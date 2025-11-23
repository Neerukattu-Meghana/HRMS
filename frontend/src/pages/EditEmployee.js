import React, { Component } from "react";
import axios from "axios";
import { withRouter } from "../withRouter";

class EditEmployee extends Component {
  state = {
    first_name: "",
    last_name: "",
    email: "",
    phone: ""
  };

  async componentDidMount() {
    const token = localStorage.getItem("token");
    const id = this.props.params.id;

    try {
      const res = await axios.get(`/employees`, {
        headers: { Authorization: "Bearer " + token }
      });

      const emp = res.data.find((e) => e.id == id);

      if (!emp) {
        alert("Employee not found");
        this.props.navigate("/employees");
        return;
      }

      this.setState({
        first_name: emp.first_name,
        last_name: emp.last_name,
        email: emp.email,
        phone: emp.phone
      });

    } catch (err) {
      alert("Error loading employee");
    }
  }

  handleFname = (e) => this.setState({ first_name: e.target.value });
  handleLname = (e) => this.setState({ last_name: e.target.value });
  handleEmail = (e) => this.setState({ email: e.target.value });
  handlePhone = (e) => this.setState({ phone: e.target.value });

  handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const id = this.props.params.id;

    try {
      await axios.put(
        `/employees/${id}`,
        this.state,
        { headers: { Authorization: "Bearer " + token } }
      );

      alert("Employee updated!");
      this.props.navigate("/employees");

    } catch (err) {
      alert("Error updating employee");
    }
  };

  render() {
    return (
      <div style={{ width: "300px", margin: "30px auto" }}>
        <h1>Edit Employee</h1>

        <form onSubmit={this.handleSubmit}>
          <input
            placeholder="First Name"
            value={this.state.first_name}
            onChange={this.handleFname}
          />

          <input
            placeholder="Last Name"
            value={this.state.last_name}
            onChange={this.handleLname}
          />

          <input
            placeholder="Email"
            value={this.state.email}
            onChange={this.handleEmail}
          />

          <input
            placeholder="Phone"
            value={this.state.phone}
            onChange={this.handlePhone}
          />

          <button type="submit" style={{ marginTop: 10 }}>
            Update
          </button>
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
          Back
        </button>
      </div>
    );
  }
}

export default withRouter(EditEmployee);
