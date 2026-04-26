# 🛡️ Crisis SOC — Sistema de Gestión de Crisis Asimétrico

Sistema de juego cooperativo en tiempo real para gestión de crisis de **Ciberseguridad (SOC/Ransomware)**.

## 👥 Integrantes
- Maicol Castillo
- Jairo Otero

## 🏗️ Arquitectura

```
crisis-soc-manager-main/
├── server.js              # Servidor principal (Express + Socket.io)
├── swagger.json           # Definición OpenAPI 3.0 de la REST API
├── package.json           # Dependencias del servidor
├── frontend/              # Aplicación React + Vite
│   ├── src/
│   │   ├── App.jsx        # Componente principal con rutas
│   │   ├── store/
│   │   │   └── gameStore.js  # Estado global con Zustand + Socket
│   │   ├── components/
│   │   │   └── Layout.jsx    # Layout con Navbar
│   │   └── pages/
│   │       ├── Lobby.jsx     # Página de entrada
│   │       ├── Monitor.jsx   # Vista del Monitor
│   │       └── Technician.jsx # Vista del Técnico
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── public/                # Vistas HTML originales (legacy)
    ├── index.html
    ├── monitor.html
    └── technician.html
```

## ⚙️ Instalación

### Servidor Backend

```bash
# En la raíz del proyecto
cd crisis-soc-manager-main
npm install
npm start
```

El servidor arranca en **http://localhost:3000** (o puerto 3001 si el 3000 está en uso)

### Frontend React

```bash
# En la carpeta frontend
cd frontend
npm install
npm run dev
```

El frontend arranca en **http://localhost:5173**

## 🚀 Cómo Jugar

1. Inicia el servidor: `npm start` (en la raíz)
2. Inicia el frontend: `npm run dev` (en la carpeta frontend)
3. Abre **http://localhost:5173** en dos navegadores diferentes
4. **Jugador 1**: Ingresa tu nombre, crea/genera un código de sala y selecciona **Monitor**
5. **Jugador 2**: Ingresa tu nombre, usa el mismo código de sala y selecciona **Técnico**
6. Cuando ambos estén conectados, la crisis comienza automáticamente
7. El **Monitor** ve las métricas y los códigos de acción
8. El **Técnico** ejecuta las acciones usando los códigos que el Monitor le comunica

## 🎮 Roles

### Monitor (Solo lectura)
- Ve el nivel de crisis en tiempo real
- Observa métricas: tráfico malicioso, archivos encriptados, logins fallidos
- Visualiza los códigos de acción disponibles
- Debe comunicar los códigos verbalmente al Técnico

### Técnico (Acciones)
- Tiene una terminal para ingresar códigos
- Botones de acciones rápidas
- Ejecuta contramedidas para reducir la crisis
- Cada acción afecta las métricas del sistema

## 📝 Tecnologías Usadas

- **Frontend**: React 18 + Vite
- **Routing**: React Router v7
- **Estado**: Zustand
- **Estilos**: Tailwind CSS
- **Backend**: Express + Socket.io
- **Tiempo Real**: WebSocket via Socket.io

## 🔧 Scripts Disponibles

### Raíz (Backend)
- `npm start` - Iniciar servidor
- `npm run dev` - Iniciar con nodemon

### Frontend
- `npm run dev` - Desarrollo
- `npm run build` - Producción
- `npm run preview` - Previsualizar build

## 📡 Eventos Socket.io

| Evento | Dirección | Payload | Descripción |
|--------|-----------|---------|-------------|
| `join-room` | Cliente → Servidor | `{ roomId, role }` | Unirse a una sala como monitor o technician |
| `state-update` | Servidor → Cliente | `{ metrics, phase, logs, actionCodes }` | Actualización de estado (cada segundo) |
| `action` | Cliente → Servidor | `{ roomId, code }` | Técnico ejecuta una acción con código |
| `action-result` | Servidor → Técnico | `{ success, message, action }` | Resultado de la acción ejecutada |
| `game-start` | Servidor → Sala | `{ message }` | Ambos jugadores conectados, crisis inicia |
| `game-over` | Servidor → Sala | `{ message }` | Crisis llegó al 100%, derrota |
| `game-won` | Servidor → Sala | `{ message }` | Crisis neutralizada, victoria |
| `update-state` | Cliente → Servidor | `{ roomId }` | Solicitar actualización manual de estado |

## 🌐 REST API

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/rooms` | Listar todas las salas activas |
| `POST` | `/api/rooms` | Crear nueva sala (body: `{ roomId? }`) |
| `GET` | `/api/rooms/:roomId` | Estado detallado de una sala |
| `DELETE` | `/api/rooms/:roomId` | Eliminar una sala |
| `POST` | `/api/rooms/:roomId/reset` | Reiniciar métricas de una sala |

📚 **Swagger UI**: http://localhost:3000/api-docs

## 🎮 Mecánica de Juego

### Métricas del Sistema (Monitor las ve)
| Métrica | Inicio | Crecimiento | Crítico |
|---------|--------|-------------|---------|
| Tráfico Malicioso | 12% | +0.6-1.2%/seg | > 80% |
| Archivos Encriptados | 8% | +0.4-0.9%/seg | > 80% |
| Intentos Fallidos | 180 | +4-12/seg | > 800 |

### Acciones Disponibles (Técnico las ejecuta)
| Código | Acción | Efecto |
|--------|--------|--------|
| `ISO-####` | Aislar Red | Tráfico -28%, Logins -100 |
| `DEC-####` | Desencriptar | Archivos -35% |
| `BLK-####` | Bloquear Puertos | Logins -600 |
| `EMR-####` | Apagado Emergencia | Tráfico -45%, Archivos -20%, Logins -300 |

> Cada código es de **un solo uso**. Al ejecutarse, el Monitor verá un nuevo código.

### Condición de Victoria
Llevar simultáneamente:
- Tráfico Malicioso < 5%
- Archivos Encriptados < 5%
- Intentos Fallidos < 50

### Condición de Derrota
El Nivel de Crisis global llega al **100%**

## 🧪 Pruebas

### Swagger (REST)
Accede a **http://localhost:3000/api-docs** para probar todos los endpoints.

### Socket Tester (Postman / wscat)
```bash
# Instalar wscat
npm install -g wscat

# Conectar
wscat -c ws://localhost:3000/socket.io/?EIO=4&transport=websocket

# Enviar evento join-room
42["join-room", {"roomId": "TEST01", "role": "monitor"}]

# Enviar acción (como técnico)
42["action", {"roomId": "TEST01", "code": "ISO-1234"}]
```

## 🛠️ Tecnologías
- **Node.js** + **Express 4** — Servidor HTTP
- **Socket.io 4** — Comunicación en tiempo real bidireccional
- **Swagger UI Express** — Documentación interactiva de la API REST
- **HTML5 / CSS3 / Vanilla JS** — Frontends (sin frameworks)
