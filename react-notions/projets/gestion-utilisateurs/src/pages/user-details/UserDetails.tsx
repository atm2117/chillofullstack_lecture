import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

type User = {
  id?: string;
  name?: string;
  gender?: string;
  company?: string;
  email?: string;
  phone?: string;
  address?: string;
};

const UserDetails = () => {
  let [user, setUser] = useState<User>();
  let { userId } = useParams();

  const getUserById = async () => {
    console.log(userId);
    let response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId}`,
    );
    let user = await response.json();
    setUser(user);
    return user;
  };
  useEffect(() => {
    getUserById();
  }, []);
  return (
    <div className="flex justify-between m-4">
      <div className="grid grid-cols-2 gap-5">
        <div className="user bg-[#e3dddd] p-6 rounded-md border-2 border-solid border-[#cdcdcd]">
          <p>{user?.name}</p>
          <p>{user?.email}</p>
        </div>
      </div>
      <div className="shrink-0">
        <Link to="/users" className="text-blue-700">
          Les utilisateurs
        </Link>
      </div>
    </div>

    // <pre>{JSON.stringify(user, null, 2)}</pre>
  );
};

export default UserDetails;
