import { Provider } from 'react-redux';
import { store } from './store';
import { TableGenerator } from './components';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <main className="app-main">
          <TableGenerator />
        </main>
      </div>
    </Provider>
  );
}

export default App;
