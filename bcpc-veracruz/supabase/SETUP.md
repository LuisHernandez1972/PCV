# Configurar Supabase para los datos de contacto

Esto es lo único que falta para que los datos sensibles (nombre/teléfono/
correo de coordinadores, brigadistas y vocales) dejen de estar excluidos y
pasen a consultarse en línea, protegidos por sesión y rol.

## 1. Crear el proyecto
1. Entra a https://supabase.com/dashboard y crea una cuenta / inicia sesión.
2. "New project" → elige un nombre (ej. `bcpc-veracruz`) y una contraseña
   para la base de datos (guárdala en un lugar seguro, no la necesitarás en
   el día a día).
3. Región sugerida: la más cercana a México disponible (normalmente
   `us-east-1` o similar en la lista).
4. Para uso real en campo, cambia al plan **Pro** (25 USD/mes) apenas
   puedas — el plan gratuito pausa el proyecto automáticamente tras 7 días
   sin actividad, lo cual sería un mal momento para descubrirlo durante una
   emergencia.

## 2. Cargar el esquema
1. Dentro del proyecto, ve a **SQL Editor** (ícono de terminal en el menú
   lateral).
2. Abre `supabase/schema.sql` de este repositorio, copia todo el contenido,
   pégalo en el editor, y dale **Run**.
3. Deberías ver 4 tablas nuevas en **Table Editor**: `perfiles`,
   `contactos`, `bitacora_accesos_contacto`.

## 3. Crear los usuarios reales
1. **Authentication → Users → Add user** — uno por cada persona que vaya a
   usar la app (no por rol; cada persona su propia cuenta, para que la
   bitácora sea confiable).
2. Por cada usuario creado, ve a **Table Editor → perfiles → Insert row** y
   captura: `id` (cópialo del usuario que acabas de crear), `nombre`, y
   `rol` (`capturista`, `administrador` o `senior`).

## 4. Conectar la app
1. **Project Settings → API** — copia la "Project URL" y la clave
   **`anon` `public`** (nunca la `service_role`, esa da acceso total sin
   pasar por las reglas de seguridad).
2. Crea un archivo `.env` en la raíz del proyecto (usa `.env.example` como
   plantilla) con esos dos valores.
3. Avísame cuando tengas esto listo y conecto el wizard de captura y las
   pantallas de consulta para que lean/escriban contactos ahí en vez de
   dejarlos fuera.

## Notas
- La clave `anon` es segura de incluir en el código de la app — no es un
  secreto; lo que protege los datos son las reglas (RLS) ya definidas en
  `schema.sql`, no la clave.
- Si en algún momento cambian los roles o quién debe ver qué, ajustamos las
  políticas en `schema.sql` sin tocar el resto de la app.
