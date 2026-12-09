import { BrowserRouter, Route, Routes } from 'react-router-dom';

function Inicio() {
  return (
    <main className="container py-4">
      <h1 className="h3">Cartelera</h1>
      <p>Qué hacer en Montevideo.</p>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
      </Routes>
    </BrowserRouter>
  );
}
