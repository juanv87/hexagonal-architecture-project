# Notas de Arquitectura — Sistema de Reservas

## Acoplamiento actual vs. Clean/Hexagonal Architecture

### Grafo de dependencias (estado actual)

```
page.tsx
  └── lib/products.ts           ← import concreto
        └── fetch('localhost:3000/api/products')   ← HTTP hardcodeado
              └── route.ts
                    └── fetch('fakestoreapi.com/products')  ← HTTP hardcodeado
```

Cada flecha es acoplamiento. Cuanto más profundo, más difícil de cambiar, testear o reemplazar.

---

### Problemas en términos de Clean/Hexagonal

**1. No hay inversión de dependencias (DIP)**

`page.tsx` importa directamente `getProducts` — una función concreta. Si mañana cambia la fuente de datos (otra API, una DB), hay que modificar `lib/products.ts` y asegurarse de que el contrato no rompió.

En Hexagonal, `page.tsx` dependería de un **puerto** (una interfaz), no de la implementación:

```
page.tsx → IProductRepository (interfaz/puerto)
                ↑
        FakestoreAdapter (implementación concreta, intercambiable)
```

**2. No existe capa de dominio**

El tipo `Product` está definido en `lib/products.ts` — el mismo archivo que sabe cómo hacer fetch. Eso mezcla dos responsabilidades:

- **Dominio**: qué es un `Product` para el negocio
- **Infraestructura**: cómo obtener productos de una API externa

El tipo hoy refleja exactamente la forma que devuelve fakestoreapi (`rating.rate`, `rating.count`, etc.). Si esa API cambia su esquema, hay que actualizar el tipo de dominio — un detalle de infraestructura que "filtra" hacia arriba.

**3. URL hardcodeada en `lib/products.ts`**

No se puede testear `getProducts()` sin levantar el servidor. Un puerto abstracto permitiría inyectar un doble de test.

---

### Cómo mapea Hexagonal al caso concreto

```
┌─────────────────────────────────────────────────────┐
│  DOMINIO                                            │
│  types/product.ts  ← qué es Product para tu app    │
└──────────────────────────┬──────────────────────────┘
                           │ solo hacia adentro
┌──────────────────────────▼──────────────────────────┐
│  APLICACIÓN (puertos)                               │
│  ports/product-repository.ts                        │
│  interface IProductRepository {                     │
│    getAll(): Promise<Product[]>                     │
│  }                                                  │
└──────────────────────────┬──────────────────────────┘
          ↑ implementa      │ usa
┌─────────┴────────┐   ┌───▼──────────────────────────┐
│  INFRAESTRUCTURA │   │  PRESENTACIÓN                │
│  FakestoreAdapter│   │  page.tsx                    │
│  (fetch externo) │   │  (Server Component)          │
└──────────────────┘   └──────────────────────────────┘
```

**La Regla de Dependencia**: las flechas siempre apuntan hacia adentro. El dominio no sabe que existe fakestoreapi. La presentación no sabe cómo se obtienen los datos.

---

### Lo que es práctico en Next.js (sin DI container)

Next.js no tiene un contenedor de inyección de dependencias. Pero se puede aplicar parcialmente:

**Paso 1 — Separar el tipo de dominio del adaptador:**

```
app/
  domain/
    product.ts      ← type Product (lo que el negocio necesita)
  infrastructure/
    fakestoreapi.ts ← sabe cómo hablar con esa API específica
  lib/
    products.ts     ← orquesta: usa el adaptador, devuelve dominio
```

**Paso 2 — El tipo dominio no debería ser el tipo de la API:**

```ts
// domain/product.ts — lo que la app necesita
export type Product = {
  id: number
  name: string   // ← no "title" como lo llama fakestoreapi
  price: number
}
```

```ts
// infrastructure/fakestoreapi.ts — transforma la respuesta externa
type FakestoreProduct = { id: number; title: string; price: number; ... }

export async function fetchFromFakestore(): Promise<Product[]> {
  const res = await fetch('https://fakestoreapi.com/products')
  const data: FakestoreProduct[] = await res.json()
  return data.map(p => ({ id: p.id, name: p.title, price: p.price }))
  //                        ↑ mapeo explícito: infraestructura → dominio
}
```

Si fakestoreapi cambia `title` por `name`, solo se actualiza el adaptador. El dominio y la UI no se tocan.

**Paso 3 — El puerto como convención (sin DI real):**

```ts
// ports/product-repository.ts
export interface IProductRepository {
  getAll(): Promise<Product[]>
}
```

```ts
// lib/products.ts — recibe el adaptador como parámetro
export async function getProducts(repo: IProductRepository): Promise<Product[]> {
  return repo.getAll()
}
```

En producción se llama con el adaptador real. En tests, se pasa un mock sin HTTP.

---

### Resumen de acoplamiento actual vs. mejorado

| | Hoy | Con separación parcial |
|---|---|---|
| `Product` type | acoplado a la forma de fakestoreapi | independiente, dominio propio |
| `getProducts` | depende de fetch+URL concretos | depende de una interfaz |
| Testabilidad | requiere servidor levantado | mockeable con cualquier implementación |
| Cambio de fuente de datos | modifica type + función + posible UI | solo cambia el adaptador |
| Complejidad | baja | media (pero justificada si crece) |

---

### La tensión real

En un sistema chico, aplicar Hexagonal completo es sobreingeniería. El valor aparece cuando:
- Hay múltiples fuentes de datos intercambiables (REST, GraphQL, DB)
- Se necesita testear sin levantar servicios externos
- El equipo crece y se necesitan contratos explícitos entre capas

**Lo mínimo que siempre vale la pena**: separar el tipo de dominio del tipo de la API externa, y mover la URL + transformación a un adaptador dedicado.


## Decisión 1 — ¿Qué campos necesita TU dominio?

### Aclaración: 
- Abrí app/lib/products.ts y mirá el Product type actual. Tiene todos los campos de fakestoreapi: title, description, image, rating.rate, rating.count.

### Preguntate:
- ¿qué campos necesita realmente tu sistema de reservas? ¿rating tiene sentido en tu dominio, o es un detalle de ese proveedor específico?
- Anotá cuáles campos querés conservar y cómo los llamarías en tus propios términos (por ejemplo, title podría ser name si así lo llamas en tu negocio).

## Paso 1 — Crear el archivo de dominio

- Creá app/domain/product.ts. Ese archivo solo debe contener el type con los campos que decidiste en el punto anterior. Sin imports, sin lógica, sin fetch — solo el tipo.

## Paso 2 — Crear el adaptador de infraestructura

- Creá app/infrastructure/fakestoreapi.ts. Ese archivo tiene dos responsabilidades:
- Definir un type interno que represente exactamente lo que devuelve fakestoreapi (podés llamarlo FakestoreProduct). Mirá la respuesta real de https://fakestoreapi.com/products para saber la forma exacta.
- Escribir una función que haga el fetch a fakestoreapi directamente (no a localhost) y transforme cada FakestoreProduct al Product de tu dominio usando .map().
- Este archivo importa desde domain/product.ts, pero domain/product.ts no importa nada de infraestructura — esa dirección de dependencia es la que queremos mantener.

## Paso 3 — Actualizar lib/products.ts

- El archivo lib/products.ts ya no necesita hacer fetch ni conocer URLs. Ahora solo importa la función del adaptador y la re-exporta (o la llama). También eliminás el Product type de acá — ahora viene de domain/product.ts.

## Paso 4 — Actualizar route.ts

- route.ts actualmente llama directamente a fakestoreapi. Con el adaptador listo, puede simplemente importar la función de infrastructure/fakestoreapi.ts — un lugar centralizado para esa lógica.