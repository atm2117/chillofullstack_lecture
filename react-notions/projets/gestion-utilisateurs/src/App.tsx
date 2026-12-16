import Messages from './pages/Messages';
import Users from './pages/Users';
import { MESSAGES, USERS } from './utils/data';


function App() {
  return (
    <main className='container mx-auto'>
      {/* <h1>Formation React</h1>
      <Messages messages={MESSAGES} /> */}
      <Users users={USERS} />
    </main>
  );
}

export default App
