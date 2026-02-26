import './App.css'
// no react componentes criados sao funcoes que retornam um pedaço de codigo html, o que chamamos de JSX

function  FormularioDeEvento(){
  return (
    <form className="form-evento">
        <h2>Preencha para cria um evento</h2>
        <fieldset>
            <label htmlFor="nome">Nome do evento</label>
            <input type="text" id="nome" name="nome" placeholder="Digite o nome do evento"/>
        </fieldset>
    </form>
  )
}

function App() {
  return (
    <main>
      <header>
        <img src="/logo.png" alt="Logo da TecBoard" />
      </header>
      <section>
        <img src="/banner.png" alt="Banner da TecBoard" />
      </section>
      <FormularioDeEvento />
    </main>
  )
}

export default App
