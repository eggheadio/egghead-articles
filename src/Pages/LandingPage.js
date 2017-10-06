import React, { Component } from "react";
import Header from "./../Components/Header";
import SmallCardPost from "./../Components/SmallCardPost";

class LandingPage extends Component {
  render() {
    return (
      <div>
        <Header />
        <SmallCardPost />
      </div>
    );
  }
}

export default LandingPage;
