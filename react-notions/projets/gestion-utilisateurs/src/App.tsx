import { Link } from 'react-router';


function App() {
  return (
    <section className='grid grid-cols-2 h-screen'>
      <div className="absolute top-5 left-10 text-2xl text-white uppercase px-6 py-3">
          <p>Les Nouvelles vies</p>
      </div>
      <div className='bg-blue-700 flex flex-col justify-center items-center text-white'>
        <Link to={"/users"} className="text-2xl border rounded-md border-white px-6 py-3">Les utilisateurs</Link>
      </div>
      <div className='flex flex-col justify-center items-center'>
        <Link to={"/demandes"} className="text-2xl border rounded-md border-blue-700 text-blue-700 px-6 py-3">Les demandes</Link>
      </div>  
    </section>
    
  );
}

export default App