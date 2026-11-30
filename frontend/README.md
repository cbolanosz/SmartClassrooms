# Frontend

Dashboard web de EAFIT Smart Campus construido con React, Vite, TypeScript, Tailwind, Radix UI, Recharts, Zustand y Socket.IO client.

La interfaz esta basada en el borrador visual original del dashboard y contiene vistas para:

- Dashboard en tiempo real.
- Detalle de aula.
- Alertas.
- Horarios.
- Reportes.

## Configuracion

Copia variables de entorno:

```bash
cp .env.example .env
```

En PowerShell:

```powershell
Copy-Item .env.example .env
```

Variables:

```env
VITE_API_URL=http://localhost:4000
VITE_SOCKET_URL=http://localhost:4000
```

## Ejecutar

Desde la raiz del proyecto:

```bash
pnpm --filter frontend dev
```

O desde esta carpeta:

```bash
pnpm dev
```

URL local:

```text
http://localhost:5173
```

## Compilar

```bash
pnpm --filter frontend build
```

La salida queda en:

```text
frontend/dist
```

## Archivos importantes

Organizado por feature: cada pantalla vive en `src/app/features/<feature>/` y lo comun en `src/app/shared/`.

- `src/app/features/dashboard/Dashboard.tsx`: vista principal.
- `src/app/features/aulas/AulaDetalle.tsx` y `AulaCard.tsx`: detalle y tarjeta de aula.
- `src/app/features/alertas/Alertas.tsx`: alertas del sistema.
- `src/app/features/horarios/Horarios.tsx`: horarios.
- `src/app/features/reportes/Reportes.tsx`: reportes.
- `src/app/shared/layout/RootLayout.tsx`: layout y navegacion.
- `src/app/shared/ui/`: componentes UI (shadcn).
- `src/app/shared/mocks/mockData.ts`: datos simulados usados mientras se conecta la API real.
- `src/app/shared/realtime/socket.ts`: cliente Socket.IO.
- `src/app/shared/realtime/realtimeStore.ts`: estado de eventos en tiempo real.

## Integracion con backend

El frontend esta preparado para recibir eventos Socket.IO:

```text
occupancy:updated
```

Payload esperado:

```json
{
  "id": "reading-id",
  "classroomId": "38-101",
  "peopleCount": 24,
  "confidence": 0.87,
  "occupied": true,
  "source": "yolo",
  "detectedAt": "2026-05-23T22:30:00.000Z"
}
```

Actualmente varias vistas siguen usando `mockData.ts`, lo cual permite presentar el dashboard aunque el backend no este levantado.
