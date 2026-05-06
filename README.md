# ❤️ LoveGuessr

> ¿Podrás adivinar nuestro próximo destino secreto de viaje?

Un juego estilo GeoGuessr personalizado para adivinar rincones de nuestro próximo destino soñado.

---

## 📖 Guía

### ¿Cómo empezar?

1. **Accede a la app** a través del enlace que te hayan compartido
2. **Introduce la palabra secreta** para desbloquear el juego
3. ¡Listo! El juego comenzará automáticamente

### Cómo jugar

- Verás una **foto** de un lugar misterioso
- En la esquina inferior tienes un **mapa interactivo** (toca para ampliar)
- **Haz clic en el mapa** donde creas que está el lugar
- Cuando estés listo, pulsa **¡Confirmar!**
- Verás tu **porcentaje de precisión** y la **distancia en km** al objetivo
- Tras 5 rondas, se revela el destino con un carrusel de fotos

### Consejo

Observa bien cada foto en busca de pistas: vegetación, tipo de edificios, relieve...

---

## 🛠️ Desarrollo

### Tech Stack

| Tecnología | Propósito |
|---|---|
| **React** + **TypeScript** | UI Framework |
| **Vite** | Build tool & dev server |
| **TailwindCSS** | Styling |
| **Framer Motion** | Animations |
| **Leaflet** + **React Leaflet** | Interactive maps |

### Estructura de src/

```
src/
├── components/
│   ├── Login.tsx           # Autenticación con palabra secreta
│   ├── Game.tsx            # Pantalla de juego (foto + mapa)
│   ├── ScoreScreen.tsx     # Resultado tras cada ronda
│   ├── RevealScreen.tsx    # Revelación del destino
│   └── FinalResults.tsx    # Pantalla final con carrusel
├── data/
│   └── locations.ts        # Fotos y palabra secreta
├── types/
│   └── index.ts            # Interfaces TypeScript
├── App.tsx                 # Estado principal y lógica
├── main.tsx                # Entry point
└── index.css               # Estilos globales
```

### Añadir fotos

Edita `src/data/locations.ts`. Cada entrada es simplemente:

```typescript
{ id: '1', photo: 'https://tu-enlace-directo-a-la-foto.jpg' }
```

Los enlaces deben ser **directos a la imagen** (que terminen en `.jpg`, `.png`, etc.) y accesibles públicamente.

### Cambiar la palabra secreta

Edita `src/data/locations.ts`:

```typescript
export const SECRET_WORD = 'TuPalabraSecreta';
```

### Despliegue

#### GitHub Pages

El workflow en `.github/workflows/deploy.yml` despliega automáticamente al hacer push a `main`. En `vite.config.ts` ajusta el `base` al nombre de tu repositorio.

#### Local

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # Producción
npm run preview   # Vista previa
```

---

<div align="center">

Hecho con ❤️ para adivinar nuestro próximo viaje 🏝️

</div>
