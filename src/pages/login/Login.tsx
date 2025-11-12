import { useState } from "react";
import Home from "../home/Home";

function Login() {

  // Cria Estado:
  const [isLogged, setIsLogged] = useState(false);


  return (
    // Cria o fragment - div fantasma
    <>
      {
        isLogged ? (
          <Home
            titulo="Título da Postagem"
            texto="Texto da Postagem."
          />

        ) : (
          <div>
            <h1>Componente Login</h1>
            <button onClick={() => setIsLogged(true)}>Entrar</button>
          </div>
        )
      }

    </>
  )
}

export default Login