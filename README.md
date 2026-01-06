# Namaste React 🚀

<!-- /*
const heading = React.createElement(
  "h1",
  { id: "heading", xyz: "abc" },
  "Hello World from React!!"
);

const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child1" }, [
    React.createElement("h1", {}, "I'm H1 Tag"),
    React.createElement("h2", {}, "I'm H2 Tag"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "I'm H1 Tag"),
    React.createElement("h2", {}, "I'm H2 Tag"),
  ]),
]);

console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
*/

/*
React Element
const heading = React.createElement("h1", { id: "heading" }, "Namaste React🚀");
const root = ReactDOM.createRoot(document.getElementById("root"));

const jsxHeading = (
  <h1 className="header" tabIndex="4">
    "Namaste React using JSX🚀"
  </h1>
);
root.render(heading);
root.render(jsxHeading);
*/

/*
React Functional Components
const element = "React Element";
const Heading = () => (
  <div>
    <h1 className="heading" tabIndex="4">
      "Namaste React using JSX🚀"
    </h1>
    <h1>{element}</h1>
  </div>
);

const HeadingComponent = () => {
  return (
    <div className="container">
      <Heading />
      {Heading()}
      <Heading></Heading>
      <h1>"Namaste React Functional Component🚀"</h1>
    </div>
  );
};
const HeadingComponent2 = () => <h1>"Namaste React Functional Component🚀"</h1>;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
root.render(<HeadingComponent />);
*/

/*
const Logo = () => (
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
    alt="Logo"
  ></img>
);
const SearchBar = () => <input type="text" placeholder="Search..."></input>;
const UserIcon = () => (
  <img
    src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
    alt="User-Icon"
  ></img>
);

const Header = () => {
  return (
    <div className="d-flex">
      <Logo />
      <SearchBar />
      <UserIcon />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Header />);
*/ -->
