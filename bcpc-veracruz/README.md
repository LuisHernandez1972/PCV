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

La app viene precargada con **2,148 brigadas reales** de tu base de datos
(`BD_BC_SPC_BASE_2018-2025.xlsx`) y el catálogo completo de **212 municipios /
19,845 localidades** de Veracruz (`BD_BC_SPC_ITER_2020.xlsx`).

**Aviso importante:** por protección de datos personales, este prototipo **no**
incluye nombres, teléfonos ni correos de coordinadores, brigadistas o vocales —
esas columnas existían en tu Excel original pero las excluí a propósito antes
de generar el proyecto, porque el código se sube a un repositorio de GitHub y,
potencialmente, a un sitio web público. Publicar ahí los datos de contacto de
más de 2,000 personas sería una violación real a la Ley General de Protección
de Datos Personales en Posesión de Sujetos Obligados. El formulario de captura
sí tiene esos campos para las brigadas nuevas que captures tú mismo, con el
consentimiento correspondiente.

Cuando tengan un backend real (ver Etapa 2 abajo), ahí sí tiene sentido migrar
la base completa con datos de contacto, porque quedaría protegida por
autenticación en vez de visible en el código fuente.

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
usuarios se necesita una base de datos real (Supabase o Firebase para algo
rápido sin programar servidor desde cero, o un desarrollo a la medida con el
equipo de TI del estado). Esto también es el momento de:
- Reemplazar el login de prueba por autenticación real.
- Migrar los datos de contacto completos (nombres/teléfonos) protegidos por esa autenticación.

## Etapa 3 — Google Play / App Store (opcional)

Requiere envolver el proyecto con Capacitor, cuenta de Google Play (~25 USD,
pago único), cuenta de Apple Developer (~99 USD/año), una Mac con Xcode, y
pasar la revisión de cada tienda. Normalmente lo hace alguien con experiencia
en desarrollo móvil — no es algo que se genere desde un chat.

## Estructura del proyecto

```
src/
  data/           catálogos (municipios, localidades, riesgos, recursos) y datos semilla
  components/     pantallas y componentes de la app
  App.jsx         enrutamiento y estado principal
  storage.js      guardado local (localStorage) — ver Etapa 2 para guardado compartido real
public/logos/     coloca aquí los 2 logos oficiales (ver sección 1)
```
