import Sidebar from './components/Sidebar';
import Statistics from './components/Statistics';
import TaskList from './components/TaskList';
function App(){
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-4">
        <h1>Welcome to TaskFlow</h1>
        <Statistics />
        <TaskList />
      </main>
    </div>
  );
}
export default App;