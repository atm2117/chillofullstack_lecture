import { Link } from "react-router";

const Home = () => {
  return (
    <section className="container mx-auto px-4 py-8 flex flex-col justify-center items-center min-h-screen">
      <article className="bg-white text-center px-10 py-10 rounded-md shadow-md">
        <h2 className="text-3xl">Gestions des naissances</h2>
        <Link to="/private/declarations" className="text-blue-700">
          Declarations
        </Link>
      </article>
    </section>
  );
};

export default Home;
