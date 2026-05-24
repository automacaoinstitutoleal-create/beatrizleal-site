import { Link } from "react-router-dom";

const Paginas = () => (
  <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 gap-6">
    <h1 className="font-serif text-3xl font-bold text-foreground mb-4">Páginas</h1>
    <Link to="/" className="text-primary underline text-lg">Home</Link>
    <Link to="/desconto" className="text-primary underline text-lg">Desconto (20% off)</Link>
  </div>
);

export default Paginas;
