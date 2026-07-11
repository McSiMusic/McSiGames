import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './pages/Layout';
import Games from './pages/Games';
import About from './pages/About';
import GameDetails from './pages/GameDetails';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route
          index
          element={
            <Suspense
              fallback={
                <div className="suspense-fallback">
                  <div className="spinner" />
                  <div>Loading games…</div>
                </div>
              }
            >
              <Games />
            </Suspense>
          }
        />
        <Route path="about" element={<About />} />
        <Route
          path="game/:id"
          element={
            <Suspense
              fallback={
                <div className="suspense-fallback">
                  <div className="spinner" />
                  <div>Loading game details…</div>
                </div>
              }
            >
              <GameDetails />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
