import { useState } from "react";

const User = () => {
  const [count, setCount] = useState(0);
  const [count1] = useState(1);

  return (
    <div className="user-card">
      <h1>Count = {count}</h1>
      <h1>Count1 = {count1}</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Click Me
      </button>
      <h1>Name : Anagha S Nair</h1>
      <h2>Location : Trivandrum</h2>
      <h3>Contact : anaghaznair@gmail.com</h3>
    </div>
  );
};
export default User;
