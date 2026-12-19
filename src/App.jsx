import { Component } from "react";
import PortfolioSite from "./PortfolioSite";

export default class App extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error, info) {
    console.error("Portfolio render failed", error, info);
  }
  render() {
    if (this.state.failed)
      return (
        <main role="alert" className="p-8">
          The portfolio couldn’t load.{" "}
          <button
            className="underline"
            onClick={() => window.location.reload()}
          >
            Reload page
          </button>
        </main>
      );
    return <PortfolioSite />;
  }
}
