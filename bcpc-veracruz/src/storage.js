// Shim que reemplaza la API window.storage (solo disponible dentro de artifacts de Claude)
// por localStorage del navegador, para que el proyecto funcione de forma independiente.
// IMPORTANTE: localStorage es propio de cada navegador/dispositivo — los datos NO se
// comparten automáticamente entre el celular de un capturista y la computadora de un
// administrador. Para eso se necesita un backend real (ver README.md, Etapa 2).

const PREFIX = 'bcpc_ver_'

function keyFor(key, shared) {
  return `${PREFIX}${shared ? 'shared_' : ''}${key}`
}

export const storage = {
  async get(key, shared = false) {
    try {
      const raw = window.localStorage.getItem(keyFor(key, shared))
      if (raw === null) return null
      return { key, value: raw, shared }
    } catch (e) {
      console.error('storage.get error', e)
      return null
    }
  },
  async set(key, value, shared = false) {
    try {
      window.localStorage.setItem(keyFor(key, shared), value)
      return { key, value, shared }
    } catch (e) {
      console.error('storage.set error', e)
      return null
    }
  },
  async delete(key, shared = false) {
    try {
      window.localStorage.removeItem(keyFor(key, shared))
      return { key, deleted: true, shared }
    } catch (e) {
      console.error('storage.delete error', e)
      return null
    }
  },
  async list(prefix = '', shared = false) {
    try {
      const fullPrefix = keyFor(prefix, shared)
      const keys = []
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i)
        if (k && k.startsWith(fullPrefix)) {
          keys.push(k.slice(PREFIX.length + (shared ? 7 : 0)))
        }
      }
      return { keys, prefix, shared }
    } catch (e) {
      console.error('storage.list error', e)
      return null
    }
  },
}
