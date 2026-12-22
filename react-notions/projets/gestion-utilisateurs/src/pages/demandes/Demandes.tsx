import { useEffect, useState } from "react";
import { Link } from "react-router";

type Demande = {
  body: string;
  id: string;
  title: string;
  userId: string;
};

type Props = {
  demandes: Demande[];
};

const Demandes = () => {
  const [demandes, setDemandes] = useState<Demande[]>();
  const getDemandes = async () => {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts");
    let demandes = await response.json();
    setDemandes(demandes);
    console.log(demandes);
  };
  useEffect(() => {
    getDemandes();
  }, [demandes]);
  return (
    <div className="grid grid-cols-2 gap-5 m-4">
      {demandes?.map((demande) => {
        return (
          <Link
            to={`/demandes/${demande.id}`}
            className="bg-[#e3dddd] p-6 rounded-md border-2 border-solid border-[#cdcdcd]"
          >
            <h2>
              <strong>{demande.title}</strong>
            </h2>
            <p>{demande.body}</p>
          </Link>
        );
      })}
    </div>
  );
};

export default Demandes;
