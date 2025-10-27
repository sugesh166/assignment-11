import { useParams } from "react-router-dom";

const User = () => {
  const { id } = useParams();

  return (
    <div>
      <h1>User Page</h1>
      <p>Displaying details for user with ID: <strong>{id}</strong></p>
    </div>
  );
};

export default User;
