## Stack

Angular 19 (standalone components sin ngModules) que consuma un endpoint REST y renderice los datos en una tabla simple. NO crear una subcarpeta nueva con el nombre del proyecto. El proyecto debe crearse en el directorio actual.

## Endpoint

GET {BASE_URL}/api/v1/elements

Debe soportar apuntar a dos servidores distintos (Servidor A: Express, Servidor B: NestJS). Usar un unico archivo de configuracion src/environments/environment.ts con una constante apiBaseUrl que contenga la URL base, ejemplo http://localhost:PORT Este es un proyecto que corre en local con ng serve. En ambos servidores tanto A y B el resultaod debe ser exactamente el mismo hacia el FrontEnd. NO generar environment.development.ts y environment.production.ts


## Estructura de datos que retorna la API

[
  {
    "id": 1,
    "name": "Tony Stark",
    "alias": "Iron Man",
    "description": "Genius billionaire who built a powered armor suit to fight evil.",
    "category": "hero"
  }
]

Es un listado que puede contener uno o mas elementos.

## Skills

Usa las skills de "angular-developer" y "angular-new-app" para crear el proyecto

## Requerimientos funcionales

- El servicio debe usar HttpClient para consumir el endpoint  
- El Componente que muestre id, name, alias, descripcion y category, para la categoria si es "hero" debe destacar con colos verde si es "villain" debe destacar con color rojo.
- Manejar el estado mientras realiza la consulta al endpoint
- Manejo de errores en caso que no responda el endpoint o si lo que retorna no cumple. Mostrar un mensaje visible al usuario.
- El diseño debe ser simple y limpio. NO USAR librerias externas de UI


## Documentacion

Generar un README.md con:
- Como instalar dependencias 
- Levantar el proyecto
- Como cambiar entre servidor A y B (variable de entorno)
- Estructura general del proyecto.

## Importante

- No modificar la estructura de datos del endpoint.
