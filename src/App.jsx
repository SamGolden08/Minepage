import './App.css'
import Cartas from './Components/Cartas'

function App() {

  return (
    <>
      <main>
        <header>
          <img src="./public/MinecraftLogo.png" alt="Minecraft logo" />
          <ul>
            <li>Mods</li>
            <li>Bloques</li>
            <li>Biomas</li>
            <li className='ImgLogIn'>Log In<span><img src="../public/LogIn.png" alt=""  /></span> </li>
          </ul>
        </header>

        <section></section>

        <section className='SectCartas'>
          <Cartas></Cartas>
          <Cartas></Cartas>
          <Cartas></Cartas>
          <Cartas></Cartas>
          <Cartas></Cartas>
          <Cartas></Cartas>
          <Cartas></Cartas>
          <Cartas></Cartas>
          <Cartas></Cartas>
          <Cartas></Cartas>
        </section>
      </main>
    </>
  )
}

export default App