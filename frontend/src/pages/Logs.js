import React, { Component } from "react";
import axios from "axios";
import { withRouter } from "../withRouter";

class Logs extends Component {
  state = {
    logs: []
  };

  async componentDidMount() {
    const token = localStorage.getItem("token");

    try {
      const res = await axios.get("/logs", {
        headers: { Authorization: "Bearer " + token }
      });

      this.setState({ logs: res.data });
    } catch (err) {
      alert("Unable to load logs");
      this.props.navigate("/home");
    }
  }

  render() {
    return (
      <div style={{ width: "500px", margin: "30px auto", textAlign: "center" }}>
        <h1>System Logs</h1>

        <button
          onClick={() => this.props.navigate("/home")}
          style={{
            marginBottom: "15px",
            padding: "8px 16px",
            backgroundColor: "#333",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "4px"
          }}
        >
          Back to Home
        </button>

        {this.state.logs.length === 0 ? (
          <p>No logs found.</p>
        ) : (
          <ul style={{ textAlign: "left" }}>
            {this.state.logs.map((log) => (
              <li key={log.id} style={{ marginBottom: "12px" }}>
                <strong>{log.timestamp}</strong> — {log.action} — {log.details}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}

export default withRouter(Logs);
