import ConnectionStatus from '../common/ConnectionStatus'

function HomeView() {
  return (
    <div className="view active">
      <h2>Bienvenido a la PWA con React</h2>
      <p>Esta es una aplicación web progresiva desarrollada con React y App Shell pattern.</p>
      
      <div className="features">
        <h3>Características implementadas:</h3>
        <ul>
          <li>✅ App Shell con componentes React</li>
          <li>✅ Service Worker para funcionamiento offline</li>
          <li>✅ Web App Manifest</li>
          <li>✅ Contenido dinámico simulado</li>
          <li>✅ Diseño responsive</li>
          <li>✅ Detección de estado de conexión</li>
        </ul>
      </div>
      
      <ConnectionStatus />
    </div>
  )
}

export default HomeView