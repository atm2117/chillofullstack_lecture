import { Link, Outlet } from 'react-router'

const Dashboard = () => {
  return (
    <section>
      <header>
          <Link to={"/"} className="text-2xl uppercase px-6">Les nouvelles vies</Link>
      </header>
      <main>
        <Outlet/>
      </main>
    </section>
  )
}

export default Dashboard
