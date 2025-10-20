import useOnlineStatus from '../../hooks/useOnlineStatus'

function ConnectionStatus() {
  const isOnline = useOnlineStatus()

  return (
    <div className={`connection-status ${isOnline ? 'online' : 'offline'}`}>
      {isOnline ? (
        <p>✅ Estás conectado a Internet</p>
      ) : (
        <p>⚠️ Estás en modo offline. Algunas funciones pueden no estar disponibles.</p>
      )}
    </div>
  )
}

export default ConnectionStatus