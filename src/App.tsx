import './index.css'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Proyectos from './sections/Proyectos'
import Servicios from './sections/Servicios'
import Contacto from './sections/Contacto'
import Footer from './sections/Footer'

function App() {
	return (
		<div className="min-h-screen flex flex-col select-none">
			<Navbar />
			<main className="flex-grow">
				<Hero />
				<About />
				<Proyectos />
				<Servicios />
				<Contacto />
			</main>
			<Footer />
		</div>
	)
}

export default App
