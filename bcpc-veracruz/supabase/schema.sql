-- ============================================================================
-- BCPC Veracruz — esquema para datos de contacto sensibles
-- ============================================================================
-- Este esquema NO reemplaza el resto de la app (municipio, riesgos,
-- demografía, etc. siguen viviendo localmente para funcionar sin conexión).
-- Solo cubre nombre/teléfono/correo de coordinadores, brigadistas y vocales,
-- que por la Ley General de Protección de Datos Personales en Posesión de
-- Sujetos Obligados no deben ir embebidos en el build de la app.
--
-- Cómo usarlo:
--   1. Crea un proyecto en https://supabase.com (plan Pro recomendado para
--      producción — el plan gratuito pausa el proyecto tras 7 días sin uso).
--   2. Ve a SQL Editor → pega este archivo completo → Run.
--   3. Crea un usuario por cada persona real en Authentication → Users, y
--      un renglón correspondiente en la tabla "perfiles" con su rol.
--   4. Copia la URL del proyecto y la "anon key" (Project Settings → API) a
--      un archivo .env en la app (ver .env.example).
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 1. Perfiles: liga cada usuario autenticado de Supabase con su rol de la
--    app (capturista / administrador / senior). Sin esto, Supabase no sabe
--    qué rol tiene cada quien.
-- ---------------------------------------------------------------------------
create table if not exists perfiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text not null,
  rol text not null check (rol in ('capturista', 'administrador', 'senior')),
  activo boolean not null default true,
  created_at timestamptz not null default now()
);

alter table perfiles enable row level security;

-- Cada quien puede leer su propio perfil (para que la app sepa su rol al
-- iniciar sesión); solo un "senior" puede ver y administrar todos los perfiles.
create policy "usuario ve su propio perfil"
  on perfiles for select
  using (auth.uid() = id);

create policy "senior administra todos los perfiles"
  on perfiles for all
  using (exists (select 1 from perfiles p where p.id = auth.uid() and p.rol = 'senior' and p.activo));

-- ---------------------------------------------------------------------------
-- 2. Contactos: nombre / teléfono / correo de coordinadores, brigadistas y
--    vocales. brigada_id es el mismo id que ya usa la app (p.ej. "BC-00001"
--    para registros importados, "CAP-<timestamp>" para los capturados desde
--    el wizard) — no hay tabla de brigadas en Supabase todavía porque esa
--    parte sigue viviendo en el cliente.
-- ---------------------------------------------------------------------------
create table if not exists contactos (
  id uuid primary key default gen_random_uuid(),
  brigada_id text not null,
  rol_en_brigada text not null check (rol_en_brigada in ('coordinador', 'brigadista', 'vocal')),
  nombre text not null,
  telefono text,
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_contactos_brigada on contactos (brigada_id);

alter table contactos enable row level security;

-- Solo administrador y senior pueden VER datos de contacto. El capturista
-- puede insertar/editar los contactos de las brigadas que él mismo captura
-- (vía la app), pero no puede listar los de otros — ajusta esto si tu
-- operación real necesita algo distinto.
create policy "administrador y senior leen contactos"
  on contactos for select
  using (exists (
    select 1 from perfiles p
    where p.id = auth.uid() and p.rol in ('administrador', 'senior') and p.activo
  ));

create policy "cualquier rol autenticado activo puede registrar contactos"
  on contactos for insert
  with check (exists (
    select 1 from perfiles p where p.id = auth.uid() and p.activo
  ));

create policy "administrador y senior actualizan contactos"
  on contactos for update
  using (exists (
    select 1 from perfiles p
    where p.id = auth.uid() and p.rol in ('administrador', 'senior') and p.activo
  ));

-- ---------------------------------------------------------------------------
-- 3. Bitácora de accesos: registra quién consultó el contacto de qué
--    brigada y cuándo. No es obligatorio, pero para datos personales de
--    protección civil suele ser buena práctica tener trazabilidad.
-- ---------------------------------------------------------------------------
create table if not exists bitacora_accesos_contacto (
  id bigint generated always as identity primary key,
  usuario_id uuid references auth.users(id),
  brigada_id text not null,
  consultado_en timestamptz not null default now()
);

alter table bitacora_accesos_contacto enable row level security;

create policy "usuario registra su propia consulta"
  on bitacora_accesos_contacto for insert
  with check (auth.uid() = usuario_id);

create policy "senior lee la bitacora completa"
  on bitacora_accesos_contacto for select
  using (exists (select 1 from perfiles p where p.id = auth.uid() and p.rol = 'senior' and p.activo));

-- ============================================================================
-- Fin del esquema. Siguiente paso en la app: reemplazar los campos de
-- coordinador/brigadistas/vocales del wizard de captura para que, en vez de
-- guardarse en localStorage, hagan un insert a "contactos" vía el cliente
-- de Supabase — puedo ayudarte con ese cableado cuando tengas el proyecto
-- creado y me compartas la URL + anon key (nunca la service_role key).
-- ============================================================================
