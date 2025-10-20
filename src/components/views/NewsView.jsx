import { useState, useEffect } from 'react'

function NewsView() {
  const [news, setNews] = useState([])

  useEffect(() => {
    const mockNews = [
      {
        id: 1,
        title: 'Nueva actualización de la PWA',
        content: 'Se ha lanzado la versión 2.0 con mejoras en el rendimiento y nuevas funcionalidades.',
        date: '2024-01-15',
        author: 'Admin',
        category: 'Actualización'
      },
      {
        id: 2,
        title: 'Mantenimiento programado',
        content: 'El sistema estará en mantenimiento el próximo fin de semana para implementar mejoras de seguridad.',
        date: '2024-01-20',
        author: 'Soporte Técnico',
        category: 'Mantenimiento'
      },
      {
        id: 3,
        title: 'Nuevas funciones agregadas',
        content: 'Hemos agregado soporte offline completo y notificaciones push para una mejor experiencia de usuario.',
        date: '2024-01-25',
        author: 'Desarrollo',
        category: 'Novedad'
      },
      {
        id: 4,
        title: 'Incremento en el rendimiento',
        content: 'Optimizaciones realizadas en el Service Worker para un caching más eficiente.',
        date: '2024-01-30',
        author: 'DevOps',
        category: 'Mejora'
      }
    ]

    setTimeout(() => {
      setNews(mockNews)
    }, 500)
  }, [])

  return (
    <div className="view active">
      <h2>Últimas Noticias</h2>
      <div className="news-list">
        {news.length === 0 ? (
          <p>Cargando noticias...</p>
        ) : (
          news.map(item => (
            <article key={item.id} className="news-card">
              <div className="news-header">
                <h3>{item.title}</h3>
                <span className="news-category">{item.category}</span>
              </div>
              <p className="news-content">{item.content}</p>
              <div className="news-meta">
                <span className="news-date">{item.date}</span>
                <span className="news-author">Por: {item.author}</span>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  )
}

export default NewsView