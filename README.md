# Cup World 2022 ⚽🏆

Una aplicación web interactiva diseñada para explorar la información técnica y las estadísticas clave de la Copa Mundial de la FIFA Qatar 2022.

## 📸 Vistas
1. Países Clasificados (/): Explora las selecciones nacionales que compitieron en la fase final del torneo.

2. Top 10 Goleadores (/players): Ranking de los máximos anotadores del Mundial, mostrando goles marcados.

## 🛠️ Tecnologias 

- [React](https://react.dev/) v19.2 — Biblioteca de UI.

- [Vite](https://vite.dev/) v8.1 — Empaquetador y entorno de desarrollo rápido.

- [Tailwind CSS](https://tailwindcss.com/)  v4.3 — Framework de estilos utilitarios.

- [React Router](https://reactrouter.com/) v8.2 — Enrutamiento y navegación entre vistas.

- [API-Football](https://www.api-football.com/documentation-v3) — API REST externa para obtener datos reales del torneo mundialista.


 ## 🚀 Instalación y Configuración Local 
### 1. Clonar el repositorio
    git clone https://github.com/tu-usuario/cup-world-app-2022.git
cd cup-world-app-2022`
### 2.  npm install ( instalar dependencias)
    npm install
### 3. Configurar variables de entorno
Crea un archivo .env en la raíz del proyecto y añade tu API Key de API Football:
    `VITE_API_FOOTBALL_KEY=tu_api_key_aqui`

Nota: Puedes obtener tu API Key registrandote gratis en [API-Sports Dashboard](https://dashboard.api-football.com/)

### 4. Iniciar servidor de desarrollo
    npm run dev