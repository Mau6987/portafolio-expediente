# Portafolio · Mauricio Arcani (Expediente)

Sitio personal en Next.js 16. Diseño **Expediente**: papel y carpetas. Incluye ficha personal con firma, proyectos como expedientes con pestañas, historial, inventario de herramientas, certificados, procedimiento y un cotizador en forma de orden de trabajo que arma el mensaje de WhatsApp.

Español en `/es` e inglés en `/en`. La raíz `/` redirige a `/es`.

Otro diseño del mismo portafolio: [portafolio-indice](https://github.com/Mau6987/portafolio-indice).

## Correr en local

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # pruebas del cotizador
npm run build
```

## Publicar en Vercel

Importa el repo en https://vercel.com/new. No necesita configuración. Opcional: `NEXT_PUBLIC_SITIO` con la URL final (por ejemplo `https://portafolio-expediente.vercel.app`) para las vistas previas al compartir.

## Editar contenido

Todo el texto está en `lib/contenido.ts`: perfil, servicios, proyectos y textos del cotizador, en español e inglés.

Las preguntas del cotizador y el mensaje de WhatsApp están en `lib/cotizador.ts`.

### Capturas de los proyectos

1. Guarda la imagen en `public/proyectos/`, por ejemplo `public/proyectos/cuadra.webp` (4:3, unos 1200×900).
2. Añade `imagen: '/proyectos/cuadra.webp'` al proyecto en `lib/contenido.ts`.

Mientras no haya imagen se muestra un panel con el nombre y el stack del proyecto.

## Estructura

```
app/[lang]/            rutas por idioma
components/expediente/ diseño Expediente
components/            cotizador (hook), animación al hacer scroll, capturas
lib/                   contenido y lógica del cotizador
public/                foto, CV y capturas
```
