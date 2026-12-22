import { useEffect, useState } from "react";
import User from "../User";

type User = {
  id: string;
  name: string;
  gender: string;
  company: string;
  email?: string;
  phone: string;
  address: string;
};

type Props = {
  users: User[];
};

const Users = ({ users }: Props) => {
  let [sortedUsers, setSortedUsers] = useState(users);
  let [alphabetically, setAlphabetically] = useState(1);

  const getUsers = async () => {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let users = await response.json();
    setSortedUsers(users);
  };

  useEffect(() => {
    getUsers();
  }, []);

  const sortBy = (field: string, value: string) => {
    let result = sortedUsers.sort((firstUser: User, secondUser: User) => {
      let firstUserField = firstUser[field as keyof User] || "";
      let secondUserField = secondUser[field as keyof User] || "";

      let order = 1;
      if (value === "male") order = -1;

      if (firstUserField.toLowerCase() > secondUserField.toLowerCase())
        return 1 * order;
      if (firstUserField.toLowerCase() < secondUserField.toLowerCase())
        return -1 * order;
      return 0;
    });
    setSortedUsers([...result]);
  };

  const sortAlphabetically = () => {
    let result = sortedUsers.sort((firstUser: User, secondUser: User) => {
      let firstUserField = firstUser["name"].toLowerCase() || "";
      let secondUserField = secondUser["name"].toLowerCase() || "";

      let order = alphabetically === 1 ? -1 : 1;
      setAlphabetically(order);

      if (firstUserField > secondUserField) return 1 * order;
      if (firstUserField < secondUserField) return -1 * order;
      return 0;
    });
    setSortedUsers([...result]);
  };

  return (
    <section>
      <div className="flex justify-end items-center gap-2 m-2">
        <p>Trier Par:</p>
        <button
          type="button"
          className="px-2 py-2 bg-gray-50 border-2 border-gray-100"
          onClick={() => sortBy("gender", "male")}
        >
          Hommes
        </button>
        <button
          type="button"
          className="px-2 py-2 bg-gray-50 border-2 border-gray-100"
          onClick={() => sortBy("gender", "female")}
        >
          Femmes
        </button>
        <button
          type="button"
          className="px-2 py-2 bg-gray-50 border-2 border-gray-100"
          onClick={() => sortAlphabetically()}
        >
          A-Z | Z-A
        </button>
      </div>
      <article className="grid grid-cols-2 gap-5 m-4">
        {sortedUsers.map(
          ({ id, name, gender, company, email, phone, address }: User) => (
            <User
              name={name}
              gender={gender}
              company={JSON.stringify(company)}
              email={email}
              phone={phone}
              address={JSON.stringify(address)}
              id={id}
              key={id}
            />
          ),
        )}
      </article>
    </section>
  );
};

export default Users;
