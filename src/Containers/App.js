import React, { Component } from "react";
import SearchBox from "../Components/SearchBox.js";
// import { robots } from "./robots";
import Cardlist from "../Components/Cardlist.js";
// import "../index.js";
import "./App.css";
import "tachyons";
import Scroll from "../Components/Scroll.js";

class App extends Component {
  constructor() {
    super();
    this.state = {
      robots: [], // [8 robots]
      searchfield: "", //searchfield that empty at start
    }; //end of .this
  } //end of constructor

  componentDidMount() {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((Response) => {
        return Response.json();
      })
      .then((users) => {
        this.setState({ robots: users });
      });
  }

  onSearchChange = (event) => {
    this.setState({ searchfield: event.target.value });
  }; // this is a arrow func for

  render() {
    // console.log("App is rendering!");

    const filteredRobots = this.state.robots.filter((robot) => {
      return robot.name
        .toLowerCase()
        .includes(this.state.searchfield.toLowerCase());
    });

    // this is the RETURN(main part of action in component) of App component things before here just func and map..
    return (
      <div className="tc">
        <h1 className="f1">RoboFriends</h1>
        <SearchBox searchChange={this.onSearchChange} />
        <Scroll>
          <Cardlist robots={filteredRobots} />
        </Scroll>
      </div>
    ); //two type of props sending here 1: onSearch function. and 2:array of bots(objs)
  }
}

export default App;
