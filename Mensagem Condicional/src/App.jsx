// src/App.jsx
import MensagemStatus from "./components/MensagemStatus";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Exercício 4 - Mensagem Condicional</h1>

      <div>
        <h3>Exemplo 1: mostraMensagem={true}</h3>
        <MensagemStatus mostraMensagem={true} />
      </div>

      <div>
        <h3>Exemplo 2: mostraMensagem={false}</h3>
        <MensagemStatus mostraMensagem={false} />
      </div>
    </div>
  );
}

export default App;
