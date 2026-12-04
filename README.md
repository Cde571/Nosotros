# NOSOTROS. 0.4

Un espacio privado para dos: agenda, compras, viajes, estados de ánimo, notas, ideas, películas y un widget para Windows. Interfaz oscura basada en la imagen de referencia y el HTML facilitado, con tipografía editorial, corcho y tonos terracota y oliva. Ambas ventanas de escritorio usan controles propios, sin barra blanca de Windows.

La [descarga de Nosotros para Windows x64](https://github.com/Cde571/Nosotros/releases/latest/download/Nosotros-Windows-x64.zip) incluye la conexión a Supabase. Extrae el ZIP completo y abre `Nosotros.exe`. Si ya usabas Nosotros, cierra la copia anterior desde la bandeja del sistema y abre la nueva con la misma cuenta de Windows para conservar tu perfil.

## Usar Nosotros en el celular

Abre [Nosotros para celular](https://cde571.github.io/Nosotros/) en el navegador. En Android puedes instalarla desde el menú de Chrome. En el iPhone, ábrela en Safari, toca **Compartir** y elige **Agregar a Inicio**.

Si ya tienes pareja vinculada, asocia tu correo y contraseña en **Ajustes → Recuperar o proteger mi acceso** desde el equipo donde ya tienes sesión. Luego usa **Iniciar sesión** con ese mismo acceso en el celular. Cada persona recupera su propio perfil. Si van a vincularse por primera vez, pueden hacerlo por código desde el celular.

![Tablero de Nosotros en la vista de ejemplo, con agenda, estados de ánimo, lista de compras, planes y buzón de notas](docs/nosotros-interfaz.png)

## Conectar la pareja

1. Abran Nosotros en sus equipos. Si están viendo el tablero de la captura, pulsen **Volver a mi espacio** para salir de la vista de ejemplo.
2. Cada persona entra en **Ajustes** y escribe su nombre. También puede elegir una foto y guardar su perfil.
3. Solo una persona pulsa **Crear nuestro espacio y obtener código**. Luego pulsa **Copiar** y le pasa el código en privado a su pareja.
4. La otra persona pega el código en **Código de pareja** y pulsa **Vincularme**. En **Ajustes** aparecerá **Espacio privado · 2/2 integrantes** cuando estén juntos en el mismo espacio.

El código es de un solo uso y vence en 30 minutos. Si caduca, quien creó el espacio puede pulsar **Generar otro código**. Pueden vincularse usando solo el código.

Las fotos se recortan a JPEG de 160 × 160. Cada persona elige su propia foto desde su equipo. Los datos locales se copian al espacio al vincularse. Los cambios pendientes se conservan y se reintentan al reconectar. Realtime actualiza el tablero; la consulta periódica de respaldo ocurre cada 15 segundos mientras la ventana está visible. Las ediciones simultáneas se señalan para revisión, en lugar de sobrescribirse silenciosamente.

El acceso rápido usa una identidad anónima autenticada de Supabase guardada en este dispositivo. **Recuperar o proteger mi acceso** permite asociar un correo y contraseña a esa misma identidad, o iniciar sesión desde otro dispositivo. Si se elimina el perfil del dispositivo antes de asociar un correo, ese acceso no se podrá recuperar desde la app.

## Ver el diseño en local

```powershell
npm ci
npm run dev
```

Abre [http://127.0.0.1:4173](http://127.0.0.1:4173). Usa **Ver ejemplo**, o abre [la vista ilustrativa](http://127.0.0.1:4173/?demo=1), para ver las tarjetas con contenido. Los datos del ejemplo no se guardan ni se envían a Supabase. **Mi espacio** vuelve a tus datos. El servidor solo escucha en este equipo y sirve la interfaz y sus assets, no el código de administración o los archivos SQL.

En **Buzón de notas**, **Añadir nota** abre el editor. También puedes partir de una nota de ejemplo y cambiar el título y el mensaje. Cada nota se edita desde el tablero o desde **Buzón** en la barra lateral, donde aparecen todas.

## De una idea a un recuerdo

Con la pareja vinculada, agrega una propuesta en **Ideas**. La otra persona puede elegir **Me apunto** y cualquiera puede pulsar **Poner fecha** para crear el plan en la agenda. Una vez completado, **Guardar recuerdo** permite escribir una nota, añadir una foto o guardar ambas cosas. Ambos integrantes pueden editarlo desde **Recuerdos**.

En Inicio, **Hoy y lo próximo** enlaza el siguiente plan, una propuesta por responder y la última nota de tu pareja cuando están disponibles.

## Leer, escuchar y ver juntos

Desde **Backlog / Ver juntos**, pulsa **+** para buscar una película o serie en Cinemeta, ver su portada y guardar una ficha con enlace a IMDb. En **Próximos viajes y planes**, puedes elegir una ciudad o municipio de API Colombia. La ficha muestra una foto de Wikimedia Commons y sus créditos cuando encuentra una imagen disponible.

En las fichas de películas y viajes, abre **Tráiler** o **Videos** para buscar en YouTube o pegar un enlace. **Guardar video en la ficha** conserva ese video para ambos integrantes. Los accesos del tablero abren el mismo reproductor dentro de Nosotros para explorar sin asociar el video a una ficha.

En **Ver juntos → Biblioteca**, abre un PDF de hasta 20 MB. Con la pareja vinculada, el archivo queda en su biblioteca privada. Activa **Compartir mi página** y haz que tu pareja pulse **Seguir a mi pareja**. El buscador de Open Library permite guardar enlaces para consultar, leer o pedir prestados los títulos disponibles.

En **YouTube**, busca por canción o artista desde un espacio vinculado y selecciona un resultado para abrirlo en el reproductor. También puedes pegar un enlace y compartir el video con tu pareja. El botón **Buscar en YouTube** está disponible cuando la búsqueda interna no puede mostrar resultados.

En **Netflix**, comparte el enlace de un título y arranca la cuenta regresiva cuando ambos tengan el video abierto. La app coordina el inicio. El enlace a Teleparty permite usar su propia extensión para sincronizar los controles del reproductor.

## Preparación única del servicio

La compilación de este repositorio incluye la conexión pública al proyecto **Nosotros** mediante `cloud-config.js`. Para vincular la pareja desde una instalación, basta con usar el flujo por código. Si necesitas configurar otro proyecto Supabase, usa el conector de Codex o un token de administración autorizado para aplicar el esquema. No compartas tokens administrativos.

Para automatizar la preparación, define `SUPABASE_PROJECT_REF` y `SUPABASE_ACCESS_TOKEN` en tu terminal y ejecuta:

```powershell
npm run setup:cloud
npm run build:native
```

El script comprueba las tablas existentes, aplica el esquema o la actualización, activa los accesos anónimos, verifica RLS y escribe únicamente URL y clave **públicas** en `cloud-config.js`. Nunca incluye el token de administración en el instalador. Se ejecuta una sola vez por el responsable del proyecto, no por cada integrante de la pareja.

Si usas SQL Editor en un proyecto nuevo, ejecuta `schema.sql` y `migration-0.2.sql`. A continuación, ejecuta las migraciones de `supabase/migrations` en orden. En un proyecto existente, aplica las migraciones que falten desde su versión actual. Activa los accesos anónimos en Supabase Auth y configura la URL y clave pública en `cloud-config.js` antes de compilar. Realtime avisa a los dos integrantes cuando alguien se vincula o actualiza una nota, foto o estado.

Para activar la búsqueda musical, habilita [YouTube Data API v3](https://console.cloud.google.com/apis/library/youtube.googleapis.com) en Google Cloud y crea una clave restringida a esa API. Guarda la clave como `YOUTUBE_API_KEY` en [Edge Function Secrets](https://supabase.com/dashboard/project/_/functions/secrets) del proyecto. Despliega `supabase/functions/youtube-search` con `supabase functions deploy youtube-search --project-ref <proyecto>` después de aplicar las migraciones. La función verifica el token con Supabase Auth y limita la búsqueda a parejas vinculadas. La clave permanece en Supabase.

## Compilar Windows

Requiere Node.js, .NET Framework 4.x y WebView2 Runtime. Las dependencias de compilación WebView2 1.0.2903.40 deben estar extraídas en `webview2/` desde el [paquete oficial NuGet](https://www.nuget.org/packages/Microsoft.Web.WebView2/1.0.2903.40).

```powershell
npm ci
npm run build:native
```

El instalador queda en `dist-native/Nosotros-Setup.exe`; no está firmado digitalmente. También puedes ejecutar `native-payload/Nosotros.exe --preview` para ver el diseño con datos ilustrativos en un perfil de prueba independiente. `--smoke` verifica la carga, un guardado local, la agenda y el control del widget, y escribe `native-payload/smoke-result.json`.

La variante Electron reutiliza el mismo cliente y funciona con `npm start` después de instalar su binario. En entornos que desactivan los scripts de instalación de npm, ejecuta `node node_modules/electron/install.js` para descargarlo desde el proveedor oficial. El instalador nativo no depende de Electron.

## Validación y límites

`npm test` ejecuta PostgreSQL en memoria con PGlite y comprueba vinculación, invitaciones vencidas y consumidas, límite de dos personas, acceso por pareja, privacidad de fotos, votos, cambios simultáneos y reintentos tras respuestas interrumpidas. También comprueba restauración de tokens y paginación del cliente. La prueba contra el proyecto real validó vinculación por código, avisos de Realtime, actualización de foto y estado, edición de notas en ambos sentidos y aislamiento de un tercer perfil.

La app guarda datos y sesión en el perfil de Windows. Quien tenga acceso a ese perfil puede acceder a su almacenamiento. El esquema limita la lectura a integrantes de la pareja y las escrituras pasan por funciones validadas. Las fotos de perfil se guardan en la base de datos del espacio. No hay cifrado de extremo a extremo. Los [assets y su procedencia](assets/README.md) se incluyen sin depender de servicios externos de imágenes o fuentes.
