import React, { Component } from "react";
import { css } from "glamor";
import Header from "./../Components/Header";
import SmallCardPost from "./../Components/SmallCardPost";

class LandingPage extends Component {
  render() {
    return (
      <div>
        <Header />
        <nav
          className={css({
            display: "flex",
            marginTop: "60px",
            justifyContent: "space-around"
          })}
        >
          All
        </nav>
        <section
          className={css({
            display: "flex",
            marginTop: "60px",
            justifyContent: "center",
            paddingRight: "180px",
            paddingLeft: "180px",
            flexWrap: "wrap"
          })}
        >
          <SmallCardPost />
          <SmallCardPost />
          <SmallCardPost />
          <SmallCardPost />
          <SmallCardPost />
        </section>
      </div>
    );
  }
}

export default LandingPage;
