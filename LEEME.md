# Entrenamiento normativo

Simulador de evaluador psicológico para estudiar **Psicodiagnóstico Aplicado** (UFLO 2026). Todo pasa dentro de una
computadora de los 80: la terminal DH-77 de la Dirección de Homologación. Se instalan rutinas con ejercicios cortos,
legajos y expedientes, hasta la homologación final. Funciona en el celular y en la compu, se puede instalar como app
y, una vez abierta, anda sin conexión.

## Cómo subirla a GitHub Pages

1. Entrá a github.com y creá un repositorio nuevo (por ejemplo, `entrenamiento-normativo`). Puede ser público.
2. En el repositorio, tocá **Add file → Upload files** y arrastrá **todo el contenido de esta carpeta** (no la carpeta
   entera): `index.html`, `banco.json`, `retratos.json`, `qr.js`, `manifest.webmanifest`, `sw.js`, `.nojekyll` y las carpetas
   `fuentes` e `iconos`. Tocá **Commit changes**.
3. Andá a **Settings → Pages**. En **Source** elegí **Deploy from a branch**, la rama **main** y la carpeta **/ (root)**.
   Guardá.
4. En uno o dos minutos la app queda en `https://TU-USUARIO.github.io/entrenamiento-normativo/`.

## Instalarla en el celular

- **Android (Chrome):** abrí la dirección, tocá el menú ⋮ y **Instalar app** (o **Agregar a la pantalla principal**).
- **iPhone (Safari):** abrí la dirección, tocá **Compartir** y **Agregar a inicio**.

En **Opciones** (arriba a la derecha) también está **Instalar la app**, con los pasos para cada dispositivo.

Ojo en el iPhone: la app instalada guarda su avance aparte del de Safari.

## Pasar el avance del celu a la compu (o al revés)

El progreso se guarda en cada dispositivo por separado: GitHub Pages no tiene servidor ni cuentas que lo sincronicen.
Para llevarlo de uno a otro:

1. En el dispositivo donde avanzaste: **Opciones → Pasar el avance**.
2. Desde el celu, **Compartir el link** (por ejemplo, por WhatsApp a vos misma) y abrilo en la compu. Desde la compu,
   escaneá el código QR con la cámara del celu.
3. En el otro dispositivo aparece **Llegó un avance**: tocá **Sumar el avance**. Se suma a lo que ya haya ahí, sin
   borrar nada.

Si el link no abre la app (por ejemplo, en el iPhone con la app instalada), copialo y pegalo en **Opciones → Pasar el
avance → Traer el avance de otro dispositivo**. El link es de esta versión: si después cambia el banco de ejercicios,
hay que generar uno nuevo.

En las opciones también están **Bienvenida** (vuelve a mostrar la presentación), **Consola** (los aparatos
instalados), **Sonido** (prende o apaga los clics) y **Revisión** (habilita todo para repasar).

## Si cambiás algo

Después de subir una versión nueva, la app la toma sola la próxima vez que se abra con conexión.

---
Fuentes: VT323 e IBM Plex Mono (licencia SIL Open Font, en `fuentes/`). Código QR: qrcode-generator de Kazuhiko Arase (licencia MIT, en `qr.js`).
