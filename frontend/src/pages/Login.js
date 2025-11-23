import React, { Component } from "react";
import axios from "axios";
import { withRouter } from "../withRouter";

class Login extends Component {
  state = {
    email: "",
    password: ""
  };

  handleEmail = (e) => {
    this.setState({ email: e.target.value });
  };

  handlePassword = (e) => {
    this.setState({ password: e.target.value });
  };

  handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/auth/login", {
        email: this.state.email,
        password: this.state.password
      });

      // Save token
      localStorage.setItem("token", response.data.token);

      alert("Login successful!");

      // Redirect to dashboard
      this.props.navigate("/home");

    } catch (error) {
      if (error.response) {
        alert("Login failed: " + error.response.data.error);
      } else {
        alert("Cannot reach backend.");
      }
    }
  };

  render() {
    return (
      <div style={{ width: "300px", margin: "50px auto" }}>
        <h1>Login</h1>

        <form onSubmit={this.handleLogin}>
          <label>Email:</label>
          <input
            type="email"
            value={this.state.email}
            onChange={this.handleEmail}
          />

          <label>Password:</label>
          <input
            type="password"
            value={this.state.password}
            onChange={this.handlePassword}
          />

          <button type="submit">Login</button>
        </form>
      </div>
    );
  }
}

export default withRouter(Login);
