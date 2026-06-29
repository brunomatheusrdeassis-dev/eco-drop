import { useState, useEffect } from "react";
import Home from "./Home";
import Login from "./Login";
import Cadastro from "./Cadastro";

export default function App() {
  // Estado para armazenar a rota atual baseada no caminho da URL
  const [currentRoute, setCurrentRoute] = useState(window.location.pathname);

  useEffect(() => {
    // Função para escutar as mudanças de navegação caso ocorram
    const handleLocationChange = () => {
      setCurrentRoute(window.location.pathname);
    };

    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  // Sistema de renderização condicional puro (Sem bibliotecas externas)
  const renderView = () => {
    switch (currentRoute) {
      case "/Login.jsx":
      case "/Login":
        return <Login />;
      case "/Cadastro.jsx":
      case "/Cadastro":
        return <Cadastro />;
      default:
        return <Home />;
    }
  };

  return (
    <div>
      {renderView()}
    </div>
  );
}