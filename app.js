const parent = React.createElement("div", { id: "parent" }, [
  React.createElement(
    "div",
    { id: "child" },
    [React.createElement("h1", {}, "H1 Tage")],
    React.createElement("h2", {}, "H2 Tage")
  ),
  React.createElement(
    "div",
    { id: "child2" },
    [React.createElement("h1", {}, "H1 Tage")],
    React.createElement("h2", {}, "H2 Tage")
  ),
]);

const heading = React.createElement(
  "h1",
  { id: "heading", xyz: "hello" },
  "Hello World from React!"
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
