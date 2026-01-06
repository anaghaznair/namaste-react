import React from "react";
import UserContext from "../utils/UserContext";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    // console.log(props);

    this.state = {
      userData: {
        name: "Anagha",
        location: "Trivandrum",
        blog: "anaghaznair@gmail.com",
        avatar_url:
          "https://www.cielhr.com/wp-content/uploads/2020/10/dummy-image.jpg",
      },
    };
    console.log(this.props.name + " Child Constructor");
  }

  async componentDidMount() {
    const data = await fetch("https://api.github.com/users/akshaymarch7");
    const json = await data.json();
    console.log(json);
    this.setState({
      userData: json,
    });
  }
  componentDidUpdate() {
    console.log("Updated Successfully");
  }

  render() {
    console.log("Child Render");
    const { name, location, blog, avatar_url } = this.state.userData;
    return (
      <div className="user-card">
        <img src={avatar_url} />
        <h1>Name : {name}</h1>
        <h2>Location : {location}</h2>
        <h3>Contact : {blog}</h3>
        <div>
          <UserContext.Consumer>
            {({ loggedInUser }) => (
              <h1 className="font-bold">Logged Name : {loggedInUser} </h1>
            )}
          </UserContext.Consumer>
        </div>
      </div>
    );
  }
}

export default UserClass;
