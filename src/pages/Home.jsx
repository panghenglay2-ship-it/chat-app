import ChatWindow from './ChatWindow';
import Sidebar from './Sidebar';

const Home = () => {
  return (
    <div className='flex h-screen overflow-hidden'>
      <Sidebar />
      <ChatWindow />
    </div>
  );
};

export default Home;
