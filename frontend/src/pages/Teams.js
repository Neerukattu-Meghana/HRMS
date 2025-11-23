import React, { Component } from "react";
import axios from "axios";
import { withRouter } from "../withRouter";

class Teams extends Component {
  state = {
    teams: [],
    name: "",
    description: "",
    selectedTeamId: "",
    selectedEmployeeId: "",
    employees: []
  };

  async componentDidMount() {
    const token = localStorage.getItem("token");
    try {
      const teamRes = await axios.get("/teams", {
        headers: { Authorization: "Bearer " + token }
      });

      const empRes = await axios.get("/employees", {
        headers: { Authorization: "Bearer " + token }
      });

      this.setState({
        teams: teamRes.data,
        employees: empRes.data
      });
    } catch (err) {
      alert("Error loading teams");
      this.props.navigate("/");
    }
  }

  handleName = (e) => this.setState({ name: e.target.value });
  handleDescription = (e) => this.setState({ description: e.target.value });

  handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "/teams",
        { name: this.state.name, description: this.state.description },
        { headers: { Authorization: "Bearer " + token } }
      );

      alert("Team added!");
      this.props.navigate("/teams");
    } catch (err) {
      alert("Error adding team");
    }
  };

  handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    if (!window.confirm("Are you sure?")) return;

    await axios.delete(`/teams/${id}`, {
      headers: { Authorization: "Bearer " + token }
    });

    alert("Team deleted!");
    this.props.navigate("/teams");
  };

  handleAssign = async () => {
    const token = localStorage.getItem("token");
    const { selectedTeamId, selectedEmployeeId } = this.state;

    if (!selectedTeamId || !selectedEmployeeId) {
      alert("Select both team and employee");
      return;
    }

    await axios.post(
      `/teams/${selectedTeamId}/assign`,
      { employeeId: selectedEmployeeId },
      { headers: { Authorization: "Bearer " + token } }
    );

    alert("Employee Assigned!");
    this.props.navigate("/teams");
  };

  toggleDetails = async (teamId) => {
    const token = localStorage.getItem("token");

    if (!this.state[`team_${teamId}_details`]) {
      const res = await axios.get(`/teams/${teamId}/employees`, {
        headers: { Authorization: "Bearer " + token }
      });

      this.setState({
        [`team_${teamId}_members`]: res.data,
        [`team_${teamId}_details`]: true
      });
    } else {
      this.setState({ [`team_${teamId}_details`]: false });
    }
  };

  handleUnassign = async (teamId, employeeId) => {
    const token = localStorage.getItem("token");

    await axios.post(
      `/teams/${teamId}/unassign`,
      { employeeId },
      { headers: { Authorization: "Bearer " + token } }
    );

    alert("Employee removed!");

    const refresh = await axios.get(`/teams/${teamId}/employees`, {
      headers: { Authorization: "Bearer " + token }
    });

    this.setState({
      [`team_${teamId}_members`]: refresh.data
    });
  };

  render() {
    return (
      <div style={{ width: "300px", margin: "30px auto" }}>
        <h1>Add Team</h1>

        <button
          onClick={() => this.props.navigate("/home")}
          style={{
            marginBottom: "10px",
            padding: "6px 12px",
            backgroundColor: "#333",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          Back to Home
        </button>

        <form onSubmit={this.handleSubmit}>
          <input
            placeholder="Team Name"
            value={this.state.name}
            onChange={this.handleName}
          />

          <input
            placeholder="Description"
            value={this.state.description}
            onChange={this.handleDescription}
          />

          <button type="submit" style={{ marginTop: 10 }}>
            Add Team
          </button>
        </form>

        <h2 style={{ marginTop: "20px" }}>Assign Employee</h2>

        <select
          value={this.state.selectedTeamId}
          onChange={(e) => this.setState({ selectedTeamId: e.target.value })}
        >
          <option value="">Select Team</option>
          {this.state.teams.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>

        <select
          value={this.state.selectedEmployeeId}
          onChange={(e) =>
            this.setState({ selectedEmployeeId: e.target.value })
          }
          style={{ marginLeft: "5px" }}
        >
          <option value="">Select Employee</option>
          {this.state.employees.map((e) => (
            <option key={e.id} value={e.id}>
              {e.first_name} {e.last_name}
            </option>
          ))}
        </select>

        <button onClick={this.handleAssign} style={{ marginTop: "10px" }}>
          Assign
        </button>

        <h2 style={{ marginTop: "20px" }}>Team List</h2>

        <ul>
          {this.state.teams.map((t) => (
            <li key={t.id} style={{ marginBottom: "15px" }}>
              <strong>{t.name}</strong>

              <button
                onClick={() => this.toggleDetails(t.id)}
                style={{ marginLeft: "10px" }}
              >
                Show Details
              </button>

              {this.state[`team_${t.id}_details`] && (
                <div style={{ marginTop: "10px", marginLeft: "20px" }}>
                  <p>
                    <strong>Description:</strong>{" "}
                    {t.description || "No description"}
                  </p>

                  <h4>Members:</h4>
                  <ul>
                    {this.state[`team_${t.id}_members`].length === 0 ? (
                      <li>No employees assigned</li>
                    ) : (
                      this.state[`team_${t.id}_members`].map((emp) => (
                        <li key={emp.id}>
                          {emp.first_name} {emp.last_name} ({emp.email})
                          <button
                            onClick={() =>
                              this.handleUnassign(t.id, emp.id)
                            }
                            style={{
                              marginLeft: "10px",
                              backgroundColor: "red",
                              color: "white",
                              border: "none",
                              padding: "3px 8px",
                              borderRadius: "4px",
                              cursor: "pointer"
                            }}
                          >
                            Remove
                          </button>
                        </li>
                      ))
                    )}
                  </ul>

                  <button
                    onClick={() => this.props.navigate(`/edit-team/${t.id}`)}
                    style={{ marginTop: "10px", marginRight: "10px" }}
                  >
                    Edit Team
                  </button>

                  <button
                    onClick={() => this.handleDelete(t.id)}
                    style={{
                      marginTop: "10px",
                      backgroundColor: "red",
                      color: "white"
                    }}
                  >
                    Delete Team
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default withRouter(Teams);
