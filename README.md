# Blog WordPress Frontend

Una aplicación React que consume la API REST de WordPress para mostrar posts de blog con un diseño moderno y responsivo.

## 🚀 Características

- **Frontend React moderno** con Vite para desarrollo rápido
- **Integración con WordPress REST API** para obtener posts dinámicamente
- **Diseño responsivo** optimizado para todos los dispositivos
- **Interfaz atractiva** con gradientes y animaciones CSS
- **Manejo de estados** (loading, error, datos vacíos)
- **Componentes reutilizables** (PostCard, Blog)

## 🛠️ Tecnologías

- **React 19** - Framework principal
- **Vite** - Build tool y dev server
- **Axios** - Cliente HTTP para consumir la API
- **CSS3** - Estilos modernos con Flexbox/Grid
- **ESLint** - Linting y calidad de código

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/blog-wordpress-frontend.git
cd blog-wordpress-frontend
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura tu WordPress local:
   - Asegúrate de tener WordPress ejecutándose en `http://pruebawp.local`
   - O modifica la URL en `vite.config.js` para apuntar a tu instalación de WordPress

4. Ejecuta el proyecto:
```bash
npm run dev
```

## ⚙️ Configuración

Para conectar con una instalación diferente de WordPress, edita el archivo `vite.config.js`:

```javascript
server: {
  proxy: {
    '/wp-json': {
      target: 'http://tu-wordpress-local.com', 
      changeOrigin: true,
      secure: false,
    }
  }
}
```

## 🎨 Capturas de pantalla

La aplicación muestra:
- Header atractivo con gradiente
- Grid responsivo de posts
- Cards de posts con imagen destacada
- Meta información (autor, fecha)
- Botones de "Leer más" que enlazan al post original

## 🚀 Scripts disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build para producción
- `npm run preview` - Preview del build
- `npm run lint` - Ejecutar ESLint

## 📝 Estructura del proyecto

```
src/
├── components/
│   ├── Blog.jsx          # Componente principal del blog
│   └── PostCard.jsx      # Componente para cada post individual
├── styles/
│   ├── Blog.css          # Estilos del componente Blog
│   └── PostCard.css      # Estilos del componente PostCard
├── App.jsx
├── main.jsx
└── index.css
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.
