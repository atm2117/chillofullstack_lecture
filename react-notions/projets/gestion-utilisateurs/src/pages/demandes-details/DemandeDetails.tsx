import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";

type Demande = {
  body?: string;
  id?: string;
  title?: string;
  userId?: string;
};

const DemandeDetails = () => {
  let [demande, setDemande] = useState<Demande>();
  const { demandeId } = useParams();

  const getPostById = async () => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${demandeId}`,
    );
    let demande = await response.json();
    setDemande(demande);
  };

  useEffect(() => {
    getPostById();
  }, [demandeId]);

  return (
    <article className="flex justify-between m-4">
      <div className="grid grid-cols-2 gap-5">
        <div className="bg-[#e3dddd] p-6 rounded-md border-2 border-solid border-[#cdcdcd]">
          <h3>
            <strong>{demande?.title}</strong>
          </h3>
          <p>{demande?.body}</p>
        </div>
      </div>

      <div className="shrink-0">
        <Link to="/demandes" className="text-blue-700">
          Les demandes
        </Link>
      </div>
    </article>
  );
  //   <div>{JSON.stringify(demande, null, 2)}</div>);
};

export default DemandeDetails;
