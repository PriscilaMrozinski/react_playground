import { useState } from "react";


function Contador() {
  // Variável de Estado (como let contador: number = 0)
  const [contador, setContador] = useState(0);

  function incrementar() {
    // contador ++; console.log(contador);
    // Substitui por:
    setContador(contador + 1);
  }

  function decrementar() {
    setContador(contador - 1);
  }

  return (
    <div>
      <h1>Componente Contador</h1>
      <p>Contador: {contador}</p>
      <button onClick={incrementar}>Incrementar</button>
      <button onClick={decrementar}>Decrementar</button>


    </div>

  )
}

export default Contador