import Messages from './pages/Messages';
import Users from './pages/Users';
import { MESSAGES, USERS } from './utils/data';


function App() {
  return (
    <div>
      <h1>Formation React</h1>
      <Messages messages={MESSAGES} />
      <Users users={USERS} />
    </div>
  );
}

export default App
