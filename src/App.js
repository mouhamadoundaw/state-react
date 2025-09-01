// App.js
import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Mouhamadou Ndaw",
        bio: "Développeur full-stack passionné par React et Node.js.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Développeur Web"
      },
      shows: true,
      timeSinceMount: 0 // compteur en secondes
    };
  }

  componentDidMount() {
    // Démarre un intervalle qui incrémente timeSinceMount chaque seconde
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Nettoie l'intervalle pour éviter des fuites de mémoire
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button
          onClick={this.toggleShow}
          style={{ padding: "10px 20px", marginBottom: "20px" }}
        >
          {this.state.shows ? "Cacher" : "Afficher"} la personne
        </button>

        {this.state.shows && (
          <div>
            <h1>{this.state.Person.fullName}</h1>
            <p>{this.state.Person.bio}</p>
            <img
              src={this.state.Person.imgSrc}
              alt={this.state.Person.fullName}
              style={{ width: "150px", borderRadius: "8px" }}
            />
            <h3>{this.state.Person.profession}</h3>
          </div>
        )}

        {/* Affiche le temps écoulé */}
        <p style={{ marginTop: "20px" }}>
          ⏱ Temps écoulé depuis le montage : {this.state.timeSinceMount} secondes
        </p>
      </div>
    );
  }
}

export default App;
