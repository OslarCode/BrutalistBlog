# BrutalistBlog

**BrutalistBlog** es un portfolio tipo blog personal desarrollado como demo creativa para mostrar habilidades en diseño web, desarrollo frontend moderno y estilización brutalista.  
El proyecto es completamente estático, sin backend, y usa datos locales. Está construido con tecnologías modernas, animaciones suaves y un diseño minimalista, directo y tipográfico.

## Características

- **Lista de Posts**: Muestra una lista de posts en un formato de cuadrícula.
- **Filtrado por Etiquetas**: Filtra los posts basados en etiquetas seleccionadas.
- **Vista de Detalle del Post**: Muestra el contenido completo del post en una página dedicada.
- **Soporte para Markdown**: Los posts están escritos en archivos Markdown y se renderizan como HTML.
- **Estilos con Tailwind CSS**: Utiliza Tailwind CSS para un diseño moderno y receptivo.

## 🚀 Tecnologías utilizadas

- [Vite](https://vitejs.dev/) — Bundler ultrarrápido
- [React](https://reactjs.org/) — Librería frontend
- [React Router DOM](https://reactrouter.com/) — Navegación tipo SPA
- [Tailwind CSS](https://tailwindcss.com/) — Utilidades para estilos altamente personalizables
- [Framer Motion](https://www.framer.com/motion/) — Animaciones fluidas y controladas por componentes
- SCSS — Estilos personalizados para componentes concretos

## 🧱 Estructura del proyecto

El proyecto está organizado por componentes reutilizables, incluyendo:

- `Header` con menú animado tipo off-canvas
- `Hero` introductorio brutalista
- `PostItem` para mostrar cada entrada en forma de tarjeta con zoom y grayscale
- `PostDetail`, `TagList`, `Subscribe`, etc.

Los datos se mantienen de momento de forma local como arrays JS o JSON (sin markdown ni CMS).

## Instalación

Sigue estos pasos para configurar el proyecto en tu entorno local:

1. **Clona el Repositorio**

   ```bash
   git clone https://github.com/tu_usuario/tu_repositorio.git
   ```

2. **Navega al Directorio del Proyecto**

   ```bash
   cd tu_repositorio
   ```

3. **Instala las Dependencias**

   ```bash
   npm install
   ```

4. **Inicia el Servidor de Desarrollo**

   ```bash
   npm run dev
   ```

5. **Abre tu Navegador**

   Visita [http://localhost:3000](http://localhost:3000) para ver la aplicación en acción.

## Creación de Nuevos Posts

1. **Agrega un Archivo Markdown en `/content/posts`**

   Crea un archivo Markdown en la carpeta `/content/posts` con el siguiente formato:

   ```markdown
   ---
   title: "Título del Post"
   pubDate: "Fecha de Publicación"
   author: "Autor"
   tags:
     - Etiqueta1
     - Etiqueta2
   ---

   Contenido completo del post en formato Markdown.
   ```

2. **Actualiza el Componente `PostDetail`**

   El componente `PostDetail` renderiza el contenido del post basado en el archivo Markdown correspondiente.

## Contribuciones

¡Las contribuciones son bienvenidas! Si deseas contribuir al proyecto, por favor sigue estos pasos:

1. Haz un fork del repositorio.
2. Crea una rama para tu característica (`git checkout -b feature/nueva-caracteristica`).
3. Realiza tus cambios y haz commits (`git commit -am 'Añadir nueva característica'`).
4. Envía tu rama al repositorio remoto (`git push origin feature/nueva-caracteristica`).
5. Crea una solicitud de extracción (pull request).

## 📝 Licencia

Este proyecto está licenciado bajo la [MIT License](LICENSE).

## 👤 Autor

Proyecto desarrollado por [Óscar Lara](https://www.linkedin.com/in/oslar/).  
Frontend developer & creative web designer.

### Notas:

1. **URLs y Correos Electrónicos**: Asegúrate de reemplazar `https://github.com/tu_usuario/tu_repositorio.git` y `[tu_email@example.com](mailto:tu_email@example.com)` con tus propios detalles.
2. **Instrucciones de Instalación**: Asegúrate de que las instrucciones de instalación y los comandos sean correctos según tu configuración y entorno.
