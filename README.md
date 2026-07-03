# Challenge Angular 19 - Panel de Personajes (Héroes & Villanos)

Este proyecto es una aplicación frontend desarrollada en **Angular 19** que consume un endpoint REST de personajes (`/api/v1/elements`) y renderiza los datos en una tabla simple, limpia y moderna con estilos personalizados en CSS vainilla.

---

## 📋 Requisitos Previos

Asegúrate de tener instalados:
- **Node.js** (v18.x o superior recomendado)
- **npm** (v9.x o superior)

---

## 🛠️ Instalación de Dependencias

Para instalar las dependencias del proyecto, abre una terminal en el directorio raíz del proyecto y ejecuta:

```bash
npm install
```

---

## 🚀 Servidor de Desarrollo (Levantar el proyecto)

Para levantar el servidor de desarrollo local de Angular, ejecuta:

```bash
npm start
```
o alternativamente:
```bash
npx ng serve
```

Una vez levantado, navega en tu navegador web a la dirección:
👉 **[http://localhost:4200/](http://localhost:4200/)**

La aplicación se recargará automáticamente si realizas modificaciones en los archivos fuente.

---

## 🌐 Configuración y Cambio de Servidores (Servidor A y B)

El frontend está configurado para consumir los datos desde una URL base definida en el archivo de configuración de entornos. 

Para cambiar el servidor al que apunta la aplicación (Servidor A: Express o Servidor B: NestJS), debes modificar la propiedad `apiBaseUrl` en el archivo:
📄 **[src/environments/environment.ts](file:///home/jretamal/dev/sandbox/bci-challenge/challenge-angular/src/environments/environment.ts)**

```typescript
export const environment = {
  apiBaseUrl: 'http://localhost:PORT' // Modifica el puerto según corresponda
};
```

### Ejemplos de Configuración:

* **Servidor A (Express)** - Asumiendo que corre en el puerto `3000`:
  ```typescript
  apiBaseUrl: 'http://localhost:3000'
  ```

* **Servidor B (NestJS)** - Asumiendo que corre en el puerto `3001` (o el asignado por NestJS):
  ```typescript
  apiBaseUrl: 'http://localhost:3001'
  ```

> ⚠️ **Nota:** Asegúrate de guardar el archivo tras realizar el cambio. `ng serve` detectará la modificación y actualizará la aplicación automáticamente sin necesidad de reiniciar el comando. El formato y resultado de los datos devueltos hacia el FrontEnd debe ser el mismo en ambos servidores.

---

## 📂 Estructura General del Proyecto

La estructura clave del código fuente desarrollado en `src/app/` es la siguiente:

```text
src/
├── app/
│   ├── components/
│   │   └── elements-table/                  # Componente de la tabla de personajes
│   │       ├── elements-table.component.ts  # Lógica del componente, estados y validaciones
│   │       ├── elements-table.component.html # Maquetación HTML con flujos @if y @for
│   │       └── elements-table.component.css  # Estilos premium personalizados en CSS vainilla
│   ├── models/
│   │   └── element.ts                       # Interfaz TypeScript (Modelo de Datos)
│   ├── services/
│   │   └── elements.service.ts              # Servicio Angular que consume la API usando HttpClient
│   ├── app.component.html                   # Plantilla principal del componente raíz
│   ├── app.component.ts                     # Componente raíz (AppComponent)
│   └── app.config.ts                        # Configuración global de la app (proveedores como HttpClient)
├── environments/
│   └── environment.ts                       # Configuración de entorno único para producción y desarrollo (apiBaseUrl)
└── styles.css                               # Estilos globales y tipografía de la aplicación
```

### Funcionalidades y Detalles de Implementación:
1. **Reactividad moderna**: Se utilizan **Signals** (`signal`) en el controlador del componente para almacenar y manejar de forma eficiente el estado de la aplicación (`elements`, `isLoading`, `errorMessage`).
2. **Control de Estados**:
   - **Estado de Carga (`isLoading`)**: Muestra un spinner de carga y deshabilita el botón de refrescar mientras la consulta HTTP está en curso.
   - **Manejo de Errores (`errorMessage`)**: Controla de forma visible al usuario fallas de red/conexión y errores de validación de estructura de datos ("si lo recibido no cumple").
3. **Validación de Datos**: Al recibir la respuesta del servidor se valida que sea un array y que cada elemento contenga las propiedades obligatorias (`id`, `name`, `alias`, `description`, `category`) con sus tipos correctos.
4. **Diseño Visual**:
   - **Categorías Destacadas**: Las celdas de categoría se renderizan como etiquetas de color: verde claro con borde y texto verde oscuro para `"hero"`, y rojo claro con borde y texto rojo oscuro para `"villain"`.
   - **Botón de Refrescar**: Permite volver a gatillar la consulta al servidor de forma manual sin recargar la pestaña del navegador.
