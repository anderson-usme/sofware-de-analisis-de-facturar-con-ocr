# 🚀 Opp-Cartera FullStack AI

<p align="center">
  Plataforma SaaS moderna para automatización de cartera empresarial mediante inteligencia artificial.
</p>

---

# 📌 Descripción

**Opp-Cartera FullStack AI** es un MVP SaaS inspirado en plataformas modernas tipo:

- Stripe
- Linear
- Notion
- Vercel
- dashboards fintech

El proyecto fue diseñado para automatizar procesos de cartera mediante:
- OCR
- IA
- dashboards empresariales
- gestión documental
- automatización operativa

Actualmente incluye:
- Frontend React moderno
- Backend Express.js
- Registro de usuarios
- Login funcional
- Base de datos SQLite
- Navegación SPA
- Dashboard empresarial
- Sistema visual de carga de facturas

---

# 🧠 Tecnologías

## 🎨 Frontend

- React
- Vite
- React Router DOM
- Axios
- Lucide React

---

## ⚙️ Backend

- Node.js
- Express.js
- SQLite
- CORS

---

# 🏗️ Arquitectura

```bash
opp-cartera-fullstack/
│
├── frontend/
│
├── backend/
│
├── README.md
└── .gitignore
```

---

# ✨ Características

✅ Registro de usuarios  
✅ Inicio de sesión  
✅ Base de datos SQLite  
✅ Dashboard moderno  
✅ Sidebar funcional  
✅ Navegación React Router  
✅ KPIs empresariales  
✅ Área visual de upload  
✅ Responsive  
✅ Arquitectura escalable  

---

# 📊 Módulos del Sistema

## 📌 Dashboard

- KPIs
- Métricas
- Indicadores
- Resumen operativo

---

## 📄 Facturas

- Tabla visual
- Estados de validación
- Upload visual PDF/JPG/PNG

---

## 📈 Reportes

- Estadísticas
- Métricas empresariales
- Datos simulados

---

## ⚙️ Configuración

- Preferencias
- Configuración visual
- Ajustes de usuario

---

# 🗄️ Base de Datos

El sistema utiliza:

```bash
SQLite
```

Tabla principal:

```sql
CREATE TABLE users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT,
  password TEXT
)
```

---

# 🔐 Sistema de Autenticación

El proyecto incluye:

- Registro de usuarios
- Login funcional
- Validación backend
- Persistencia en SQLite

---

# 📂 Estructura Frontend

```bash
frontend/
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Facturas.jsx
│   │   ├── Reportes.jsx
│   │   └── Configuracion.jsx
│   │
│   └── components/
│       └── Sidebar.jsx
```

---

# 📂 Estructura Backend

```bash
backend/
│
├── server.js
├── package.json
└── users.db
```

---

# ⚡ Instalación

# 1️⃣ Clonar repositorio

```bash
git clone TU_REPOSITORIO
```

---

# 2️⃣ Abrir proyecto

```bash
cd opp-cartera-fullstack
```

---

# 🎨 Instalar Frontend

```bash
cd frontend
npm install
```

---

# ▶️ Ejecutar Frontend

```bash
npm run dev
```

Frontend disponible en:

```bash
http://localhost:5173
```

---

# ⚙️ Instalar Backend

Abrir otra terminal:

```bash
cd backend
npm install
```

---

# ▶️ Ejecutar Backend

```bash
npm start
```

Backend disponible en:

```bash
http://localhost:3001
```

---

# 🚀 Inicio del Sistema

## Terminal 1

```bash
cd frontend
npm run dev
```

---

## Terminal 2

```bash
cd backend
npm start
```

---

# 🌐 Acceso Web

Abrir:

```bash
http://localhost:5173
```

---

# 📱 Vista Responsive

Para probar desde celular:

```bash
npm run dev -- --host
```

Luego abrir la IP local desde el dispositivo móvil.

---

# 🔌 API Endpoints

## Registro

```http
POST /register
```

---

## Login

```http
POST /login
```

---

# 📤 Flujo del Sistema

```text
Usuario
   ↓
Frontend React
   ↓
Axios
   ↓
Express Backend
   ↓
SQLite
```

---

# 🧩 Funcionalidades Futuras

## OCR

- Tesseract.js
- Google Vision

---

## IA

- OpenAI API
- análisis inteligente
- validación documental

---

## Automatización

- clasificación automática
- alertas
- métricas operativas

---

# 🛡️ Buenas Prácticas

✅ Arquitectura separada  
✅ Frontend modular  
✅ Backend escalable  
✅ Componentes reutilizables  
✅ Navegación SPA  
✅ Código limpio  

---

# 🚀 Deploy Recomendado

## Frontend

Vercel

---

## Backend

Render

---

# 📌 Estado del Proyecto

```text
MVP FullStack funcional
```

Incluye:
- autenticación
- SQLite
- dashboard SaaS
- navegación funcional
- upload visual

---

# 👨‍💻 Autor

Proyecto académico/demo empresarial inspirado en soluciones modernas de automatización documental e inteligencia artificial.

---

# ⭐ Opp-Cartera AI

Automatización inteligente de cartera empresarial.