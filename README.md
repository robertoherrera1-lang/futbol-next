# FÚTBOL HUB ⚽

Aplicación móvil demostrativa construida con NativeScript + Angular. Permite buscar jugadores, consultar perfiles, explorar clubes y guardar favoritos. Los datos son locales e ilustrativos; no son resultados deportivos en tiempo real.

## Instalación y ejecución
Requiere Node.js 22 o compatible, NativeScript CLI, JDK y Android SDK/Build Tools.
```bash
npm install
ns build android
ns run android
```
La compilación depende de que JDK y Android SDK estén configurados. El repositorio contiene el código fuente.

## Los 10 criterios de Coursera
| # | Criterio | Evidencia |
|---|---|---|
|1|ListView con plantilla anidada y FlexboxLayout|`src/app/pages/players/players.component.html`|
|2|RouterExtensions y navigate a detalle|`players.component.ts`|
|3|Pull to refresh|`players.component.html` y `players.component.ts`|
|4|Action dialog que modifica posición|`players.component.ts`|
|5|Toast informativo|`players.component.ts`|
|6|Two-way binding `[(ngModel)]`|Búsqueda y formulario|
|7|Directiva validadora personalizada|`src/app/directives/valid-email.directive.ts`|
|8|Doble toque para favoritos|`players.component.html`|
|9|Animación de icono|`players.component.ts`|
|10|Splash Android personalizado|`App_Resources/Android/src/main/res/drawable/splash_screen.xml`|

## Secciones
Inicio, Jugadores, Detalle, Equipos, Favoritos y Acerca del proyecto.

## Nota académica
Los equipos, nombres y estadísticas son ficticios. Comprende y prueba el código antes de entregar. No afirmes que se compiló o ejecutó si no lo has probado en un dispositivo/emulador.