import './App.css';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Productos from './sections/Productos';
import Nosotros from './sections/Nosotros';
import Talleres from './sections/Talleres';
import Contacto from './sections/Contacto';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Productos />
        <Nosotros />
        <Talleres />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
}

export default App;
