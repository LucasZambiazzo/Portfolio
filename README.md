# Lucas Zambiazzo — Portfolio de Desarrollo Web Comercial

Portfolio personal con tres proyectos web interactivos diseñados para comercios reales, listos para desplegar en **Vercel** en un único repositorio.

## Proyectos incluidos

| Ruta | Proyecto | Descripción |
| :--- | :--- | :--- |
| `/` | **Portfolio Hub** | Presentación profesional, metodología de trabajo y acceso directo a las demos. |
| `/indumentaria/` | **NEPTUNE™ Streetwear Archive** | E-commerce full-stack con variantes de color/talle, calculadora de talle, Lookbook interactivo, checkout dedicado, rastreador con enlace a Andreani/Correo Argentino y API en Node.js. |
| `/indumentaria/admin.html` | **Panel de Administración NEPTUNE™** | Gestión de pedidos, códigos de seguimiento, stock por talle, aumentos masivos por `%`, alta/edición de prendas y clientes VIP. |
| `/restaurante/` | **Luzam Burgers & Pizzas** | Carta digital gastronómica con extras personalizables, cupones (`LUZAM10`), cálculo de envío/retiro y comanda estructurada por WhatsApp. |
| `/barberia/` | **Zambiazzo Barber Club** | Turnero online paso a paso con selección de servicio, profesional, bloqueo automático de horarios ocupados y confirmación por WhatsApp. |

## Ejecución local

```bash
npm install
npm start
```

El servidor unificado queda disponible en `http://localhost:8080`:
- Portfolio: `http://localhost:8080/`
- Indumentaria: `http://localhost:8080/indumentaria/`
- Panel Admin: `http://localhost:8080/indumentaria/admin.html`
- Restaurante: `http://localhost:8080/restaurante/`
- Barbería: `http://localhost:8080/barberia/`

## Deploy en Vercel

El proyecto incluye `vercel.json` y el entrypoint serverless `api/index.js` para servir tanto los sitios estáticos como la API REST bajo `/api/*` en un solo dominio.

Variables de entorno opcionales en Vercel:
- `MP_ACCESS_TOKEN`: Credencial de Mercado Pago (si no se define, el checkout funciona automáticamente en modo simulación de demostración).
- `BASE_URL`: URL pública del sitio en producción.
