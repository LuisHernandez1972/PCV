# BCPC Veracruz — Brigadas Comunitarias de Protección Civil

Sistema de captura, consulta y reportes para el programa de Brigadas Comunitarias
de Protección Civil del Estado de Veracruz.

## Qué incluye esta versión

- **Login** con logos institucionales (ver "Logos" abajo) y fondo temático de protección civil.
- **Captura**: formulario de 7 pasos (ubicación, brigada, integrantes, riesgos,
  recursos e infraestructura, contacto, revisión), con el catálogo real de
  municipios/localidades de Veracruz.
- **Consulta**: búsqueda y filtros por región, municipio, tipo de brigada y estatus,
  sobre las brigadas ya existentes en la base de datos estatal más las que captures aquí.
- **Multicomunitarias**: las 7 rutas que cubren varias localidades a la vez
  (75 localidades en total), con su diagnóstico de vulnerabilidad, alerta
  comunitaria, puntos de reunión y semáforo de violencia familiar.
- **Reportes**: estadísticas y gráficas con tres alcances — total estatal, por
  municipio o por localidad — listas para imprimir/guardar como PDF.
- **Usuarios** (solo Administrador Senior): alta y baja de cuentas.

Cuentas de prueba: `capturista1` / `Captura#2026` · `admin1` / `Admin#2026` · `senior1` / `Senior#2026`

## 1. Logos oficiales (pendiente de tu parte)

No pude descargar los logos yo mismo — mi entorno de código solo tiene acceso a
repositorios de paquetes (GitHub, npm), no a internet en general, así que no
puedo entrar a veracruz.gob.mx a bajar la imagen.

Es un paso de 2 minutos de tu lado:

1. Descarga el logo de Protección Civil desde `https://www.veracruz.gob.mx/proteccioncivil/`
   (o pídelo a comunicación social de la Secretaría para tener la versión en alta calidad).
2. Descarga el logo oficial del Gobierno del Estado (manual de identidad 2024-2030;
   también te lo puede dar comunicación social del gobierno estatal).
3. Guarda los dos archivos dentro de la carpeta `public/logos/` con estos nombres exactos:
   - `logo-proteccion-civil.png`
   - `logo-gobierno-veracruz.png`
4. Listo — no hay que tocar código. La app los toma automáticamente en el login,
   el menú lateral y los reportes impresos. Mientras no estén, se ve un ícono de
   relleno en su lugar (no se rompe la app).

## 2. Datos ya cargados

La app viene precargada con **2,148 brigadas reales**, reconciliadas contra
tu archivo más reciente (`BD_BC_SPC_BASE_2018-2025.xlsx`, 418 columnas) —
validé cada campo contra la versión anterior antes de reemplazarla, incluida
una corrección de formato en `claveMunicipio`, `ámbito` y `prioritario` para
que los registros importados y los capturados en el wizard se comporten
igual en Consulta y Reportes. También incluye el catálogo completo de **212
municipios / 19,845 localidades** (`BD_BC_SPC_ITER_2020.xlsx`) y las **7
rutas multicomunitarias** (`BD_BC_SPC_B__MULTICOMUNITARIAS.xlsx`, 75
localidades cubiertas).

`BD_BC_SPC_ITER.xlsx` (el catálogo de 27,590 localidades sin sufijo "_2020")
todavía no está incorporado — no me quedó claro qué representa frente al de
2020, así que lo dejé fuera hasta que me digas qué es. `BD_BC_SPC_LISTADO.xlsx`
parece una hoja de trabajo/cotejo, no una fuente adicional de datos.

**Aviso importante:** por protección de datos personales, este prototipo **no**
incluye nombres, teléfonos ni correos de coordinadores, brigadistas o vocales —
esas columnas existen en tu Excel original pero se excluyen a propósito antes
de generar el proyecto, porque el código se sube a un repositorio de GitHub y
se empaqueta dentro de un APK que va a circular en celulares de campo — en
ambos casos, cualquiera con el archivo puede extraer esos datos. El
formulario de captura sí tiene esos campos para las brigadas nuevas que
captures tú mismo.

El plan para esos datos de contacto ya no es solo una idea a futuro: ver
`supabase/` — ahí está el esquema listo para cuando crees el proyecto.

## 3. Cómo correrlo en tu computadora

```
npm install
npm run dev
```

Ábrelo en `http://localhost:5173`.

## 4. Subir a GitHub

Ya tienes el repositorio `PCV` creado en tu cuenta, pero el intento anterior no
llegó a subir el proyecto completo — solo quedó el README que GitHub genera
automáticamente. Para reemplazarlo con este proyecto completo, dentro de la
carpeta del proyecto:

```
git init
git add .
git commit -m "Version completa: login con logos, captura, consulta y reportes"
git branch -M main
git remote add origin https://github.com/LuisHernandez1972/PCV.git
git push -u origin main --force
```

El `--force` es seguro aquí porque lo único que hay ahora en GitHub es ese
README vacío — no hay nada que perder. Si `git remote add origin` te dice que
el remoto ya existe, usa `git remote set-url origin https://github.com/LuisHernandez1972/PCV.git`
en su lugar y continúa con el `push`.

## 5. Publicarla para que cualquiera la use (Etapa 1)

1. Sube el proyecto a GitHub (paso anterior).
2. Conéctalo a Vercel o Netlify (gratis, cuenta en 2 minutos, "Import from GitHub").
3. Te dan una dirección tipo `bcpc-veracruz.vercel.app`, funcionando en
   cualquier celular o computadora — se puede "instalar" en la pantalla de
   inicio del celular sin pasar por las tiendas de apps.

## Etapa 2 — Backend real (necesario en cuanto la use más de una persona)

Ahora mismo cada dato capturado se guarda solo en el navegador de quien lo
captura — el celular de un capturista y la computadora de un administrador
**no se ven entre sí**. Para compartir información de verdad entre todos los
usuarios se necesita una base de datos real.

Ya está listo el esquema para la parte de datos de contacto sensibles —
ver `supabase/schema.sql` y sigue los pasos de `supabase/SETUP.md` para
crear el proyecto (25 USD/mes en el plan Pro; el gratuito se pausa tras 7
días sin uso, mal augurio para una herramienta de emergencias). El resto de
la información (municipio, riesgos, demografía, equipamiento) sigue
funcionando local y sin conexión — solo nombre/teléfono/correo de contactos
pasa a requerir sesión iniciada, para cumplir con la Ley General de
Protección de Datos Personales en Posesión de Sujetos Obligados.

Cuando tengas el proyecto de Supabase creado, aviso y conecto:
- El login real (reemplazando las 3 cuentas de prueba).
- El wizard de captura y las pantallas de consulta, para leer/escribir
  contactos ahí en vez de dejarlos fuera.

## Etapa 3 — Distribución nativa (Android / iOS, sin tiendas de apps)

Decisión ya tomada: sin autorización institucional para publicar en Google
Play / App Store, así que la app se distribuye directo.

**Android** es simple: un archivo APK, compartido e instalado manualmente en
cada tablet o celular ("instalar de origen desconocido").

**iOS** no tiene un equivalente tan directo — ahí conviene tener las
expectativas claras desde ahora. La opción que mejor encaja con "app interna
de gobierno, sin tienda pública" es **Apple Business Manager con distribución
de Custom Apps**: se distribuye de forma privada solo a los dispositivos de
la SPC, sin pasar por el App Store público, usando la cuenta estándar de
Apple Developer (99 USD/año) — no la Enterprise. Dos alternativas, con más
fricción:
- **Ad-Hoc**: hasta 100 dispositivos, cada uno registrado a mano por su
  identificador único (UDID) — funciona para un piloto chico, pesado para
  todo el estado.
- **Apple Developer Enterprise Program** (299 USD/año): pensado para esto,
  pero Apple exige que la organización tenga 100+ empleados y revisa cada
  solicitud para confirmar que Business Manager/Ad-Hoc no te alcanzan
  primero — es la ruta más pesada, no la primera opción.

Cualquiera de las tres requiere una Mac con Xcode para compilar y firmar —
no es algo que se genere desde este chat.

Esto es lo siguiente que voy a preparar (después de que el backend de
contactos esté funcionando): envolver el proyecto con Capacitor y dejar
listas las carpetas `android/` e `ios/` para que quien tenga el equipo Mac
+ Xcode + cuentas correspondientes haga la compilación final.

## Estructura del proyecto

```
src/
  data/           catálogos (municipios, localidades, riesgos, recursos) y datos semilla
                  (incluye multicomunitarias_seed.json y su loader)
  components/     pantallas y componentes de la app (incluye MulticomunitariasPage.jsx)
  App.jsx         enrutamiento y estado principal
  storage.js      guardado local (localStorage) — ver Etapa 2 para guardado compartido real
public/logos/     coloca aquí los 2 logos oficiales (ver sección 1)
supabase/         esquema SQL y guía de configuración para el backend de contactos (Etapa 2)
```
