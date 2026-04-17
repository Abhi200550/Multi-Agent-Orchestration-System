import Header from './components/Header';
import ArchitectXDashboard from './components/ArchitectXDashboard';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-architect-950 font-sans antialiased selection:bg-cyan-500/30">
      <div className="ambient-bg">
        <div className="ambient-blob top-[-10%] left-[-10%]" />
        <div className="ambient-blob bottom-[-10%] right-[-10%] animation-delay-2000" />
      </div>
      <Header />
      <main>
        <ArchitectXDashboard />
      </main>
      <Footer />
    </div>
  );
}
