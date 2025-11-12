
// Cria um objeto com as propriedades (titulo e texto)
interface homeProps{
  titulo: string;
  texto: string;
}



function Home(props: homeProps) {
  return (
    <div>
      {/* Recebe os valores e exibe na tela */}
      <h1>Componente Home</h1>
      <h2>{props.titulo}</h2>
      <p>{props.texto}</p>
      </div>

  )
}

export default Home