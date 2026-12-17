# Portafolio · Mauricio Arcani

Sitio personal en Next.js 16 con dos diseños que comparten contenido y cotizador:

- **Índice** (`/es/indice`): oscuro, tipografía grande, proyectos como índice con vista previa.
- **Expediente** (`/es/expediente`): papel, ficha personal, carpetas con pestañas y orden de trabajo.

Español en `/es` e inglés en `/en`. La raíz `/` redirige a `/es`.

## Correr en local

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # pruebas del cotizador
npm run build
```

## Elegir el diseño publicado

La portada (`/es`, `/en`) usa el diseño de `NEXT_PUBLIC_DISENO`:

```bash
NEXT_PUBLIC_DISENO=indice      # por defecto
NEXT_PUBLIC_DISENO=expediente
```

En Vercel se configura en *Settings → Environment Variables*. Las rutas `/indice` y `/expediente` siempre muestran cada diseño, para comparar.

## Editar contenido

Todo el texto está en `lib/contenido.ts`: perfil, servicios, proyectos y textos del cotizador, en español e inglés.

Las preguntas del cotizador y el mensaje de WhatsApp están en `lib/cotizador.ts`.

### Capturas de los proyectos

1. Guarda la imagen en `public/proyectos/`, por ejemplo `public/proyectos/cuadra.webp` (4:3, unos 1200×900).
2. Añade `imagen: '/proyectos/cuadra.webp'` al proyecto en `lib/contenido.ts`.

Mientras no haya imagen se muestra un panel con el nombre y el stack del proyecto.

## Estructura

```
app/[lang]/            rutas por idioma (portada, /indice, /expediente)
components/indice/     diseño Índice
components/expediente/ diseño Expediente
components/            cotizador (hook), animación al hacer scroll, capturas
lib/                   contenido y lógica del cotizador
public/                foto, CV y capturas
```
