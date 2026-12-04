# Tarea de Base-de-Datos

```
    ____  ___   _____ ______   ____  ______   ____  ___  __________  _____
   / __ )/   | / ___// ____/  / __ \/ ____/  / __ \/   |/_  __/ __ \/ ___/
  / __  / /| | \__ \/ __/    / / / / __/    / / / / /| | / / / / / /\__ \ 
 / /_/ / ___ |___/ / /___   / /_/ / /___   / /_/ / ___ |/ / / /_/ /___/ / 
/_____/_/  |_/____/_____/  /_____/_____/  /_____/_/  |_/_/  \____//____/  
```                                                                          
Base de datos y aplicación web para **Texas Camba BBQ**, un restaurante de carnes ahumadas.
```
  _____ _______  __    _    ____     ____    _    __  __ ____    _      ____  ____   ___  
 |_   _| ____\ \/ /   / \  / ___|   / ___|  / \  |  \/  | __ )  / \    | __ )| __ ) / _ \ 
   | | |  _|  \  /   / _ \ \___ \  | |     / _ \ | |\/| |  _ \ / _ \   |  _ \|  _ \| | | |
   | | | |___ /  \  / ___ \ ___) | | |___ / ___ \| |  | | |_) / ___ \  | |_) | |_) | |_| |
   |_| |_____/_/\_\/_/   \_\____/   \____/_/   \_\_|  |_|____/_/   \_\ |____/|____/ \__\_\
  _______  ___  / _(_) __ _         ___  __ _ _ __   __| | _____   ____ _| |              
 |_  / __|/ _ \| |_| |/ _` |_____  / __|/ _` | '_ \ / _` |/ _ \ \ / / _` | |              
  / /\__ \ (_) |  _| | (_| |_____| \__ \ (_| | | | | (_| | (_) \ V / (_| | |              
 /___|___/\___/|_| |_|\__,_|       |___/\__,_|_| |_|\__,_|\___/ \_/ \__,_|_|              
                                                                                 
```
## ¿Qué hace?

La aplicación permite registrar y consultar la operación diaria del restaurante, respetando las reglas de negocio definidas en `docs/ReglasDelNegocio.docx`:

- **Ventas con carrito de compras:** se eligen productos del catálogo, se ve en tiempo real qué se lleva el cliente y cuánto cuesta, y se cobra con efectivo, tarjeta o QR. Cada venta genera un comprobante imprimible.
- **Clientes registrados y no registrados:** se puede vender a ambos. La dirección solo se guarda cuando un cliente registrado pide envío a domicilio.
- **Panel de inicio con estadísticas:** gráfico de tarta con el porcentaje de ventas por categoría (con cantidades y montos), barras con los productos más vendidos y una línea con las ventas diarias del último mes.
- **Historial de ventas:** las ventas registradas no se pueden cancelar ni modificar.
- **Compras a proveedores:** se registran los productos comprados, su precio de compra y los lotes que se generan con sus fechas de elaboración y vencimiento.
- **Inventario:** gestión de productos, categorías y lotes. Solo se vende de lotes que no están vencidos.
- **Personas:** gestión de clientes, empleados (con su cargo) y proveedores.

## Estructura del repositorio

| Carpeta | Contenido |
| --- | --- |
| `sql/` | Scripts de la base de datos: tablas, datos de prueba, consultas, manipulación de datos, integridad y vistas |
| `docs/` | Documentación del análisis: reglas y preguntas del negocio, diagrama entidad-relación, entidades y tablas |
| `texas-app/` | Aplicación web |
| `docker-compose.yml` | Base de datos PostgreSQL local |

## Cómo ejecutar el proyecto

### Requisitos
- Docker
- Node.js y npm

### 1. Levantar la base de datos
Desde la raíz del repositorio:

```bash
docker compose up -d
```

La base queda disponible en `localhost:5433` (base `texas_db`). Si es la primera vez, cargue las tablas y los datos de prueba:

```bash
docker exec -i texas_postgres_container psql -U postgres -d texas_db < sql/01_ddl.sql
docker exec -i texas_postgres_container psql -U postgres -d texas_db < sql/02_datos.sql
```

### 2. Configurar la aplicación
Dentro de `texas-app/`, cree un archivo `.env` con la conexión a la base de datos:

```
DATABASE_URL="postgresql://postgres:mypassword@localhost:5433/texas_db?schema=public"
```

### 3. Instalar y ejecutar

```bash
cd texas-app
npm install
npx prisma generate
npm run dev
```

Abra <http://localhost:3000> en el navegador.

### Primer uso
Los lotes de los datos de prueba ya están vencidos, por lo que al inicio ningún producto se puede vender. Registre primero una compra en **Compras → Nueva compra**: esto crea un lote vigente y habilita la venta de ese producto.

## Tecnologías utilizadas

- **PostgreSQL**, ejecutado con **Docker**, como base de datos
- **Next.js** y **React** para la aplicación web
- **TypeScript** como lenguaje
- **Prisma** para conectar la aplicación con la base de datos
- **Tailwind CSS** y **shadcn/ui** para el diseño de la interfaz
- **Zod** para validar los datos ingresados
