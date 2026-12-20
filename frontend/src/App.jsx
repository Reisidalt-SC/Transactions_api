import "./App.scss";
import { Outlet } from "react-router-dom";
import { IS_DEMO_MODE } from "./api/api.js";
import { resetDemoData } from "./api/demoAdapter.js";
import Header from "./components/header/header.jsx";
import Footer from "./components/footer/footer.jsx";

export default function App() {
  function handleResetDemo() {
    resetDemoData();
    window.location.reload();
  }

  return (
    <div className="app_layout">
      <Header />
      {IS_DEMO_MODE && (
        <div className="demo_bar" role="status">
          <div className="demo_bar_inner">
            <div className="demo_text">
              <i className="bi bi-info-circle"></i>
              <span>
                Modo demonstração (GitHub Pages): você pode criar, editar e excluir registros
                livremente — os dados ficam salvos apenas no seu navegador.
              </span>
            </div>
            <button type="button" onClick={handleResetDemo}>
              Restaurar exemplo
            </button>
          </div>
        </div>
      )}
      <main className="main_content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
