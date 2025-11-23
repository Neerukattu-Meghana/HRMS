import React, { Component } from "react";
import axios from "axios";
import { withRouter } from "../withRouter";

class EditTeam extends Component {
  state = {
    name: "",
    description: ""
  };

  async componentDidMount() {
    const token = localStorage.getItem("token");
    const id = this.props.params.id;

    try {
      const teamRes = await axios.get("/teams", {
        headers: { Authorization: "Bearer " + token }
      });

      const team = teamRes.data.find((t) => t.id == id);

      if (!team) {
        alert("Team not found");
        this.props.navigate("/teams");
        return;
      }

      this.setState({
        name: team.name,
        description: team.description
      });

    } catch (err) {
      alert("Error loading team");
      this.props.navigate("/teams");
    }
  }

  handleName = (e) => this.setState({ name: e.target.value });
  handleDescription = (e) => this.setState({ description: e.target.value });

  handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const id = this.props.params.id;

    try {
      await axios.put(
        `/teams/${id}`,
        {
          name: this.state.name,
          description: this.state.description
        },
        { headers: { Authorization: "Bearer " + token } }
      );

      alert("Team updated!");
      this.props.navigate("/teams");

    } catch (err) {
      alert("Error updating team");
    }
  };

  render() {
    return (
      <div style={{ width: "300px", margin: "30px auto" }}>
        <h1>Edit Team</h1>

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
            Update
          </button>
        </form>

        <button
          onClick={() => this.props.navigate("/teams")}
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

export default withRouter(EditTeam);
