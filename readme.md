# Proyecto: Gift Event

## Descripción General
Este proyecto es una aplicación interactiva que permite a los usuarios seleccionar regalos de una lista predefinida. La aplicación incluye un temporizador, una animación de selección de regalos, y una configuración personalizable para ajustar el tiempo del contador y los regalos disponibles.

---

## Dependencias

### React
- **Uso:** React es la biblioteca principal utilizada para construir la interfaz de usuario del proyecto. Se utiliza para manejar el estado y renderizar componentes dinámicos.
- **Componentes:** `useState`, `useEffect`.

### TailwindCSS
- **Uso:** TailwindCSS se utiliza para el diseño y estilización de la interfaz. Proporciona clases utilitarias para crear un diseño responsivo y moderno.
- **Configuración:** El archivo `tailwind.config.js` extiende las configuraciones predeterminadas para incluir propiedades como `transformStyle`.

### CSS Personalizado
- **Uso:** Se utiliza CSS personalizado para animaciones y estilos específicos que no están cubiertos por TailwindCSS.
- **Archivos:** 
    - `contador.css`: Estiliza el temporizador con animaciones de "flip".
    - `SeleccionRegalos.css`: Estiliza la interfaz de selección de regalos con efectos de "flip" y diseño responsivo.
    - `index.css`: Contiene estilos globales y ajustes básicos.

---

## Funcionalidades

### 1. Temporizador (Componente: `Contador`)
- **Descripción:** Muestra un temporizador con una animación de "flip" que cuenta hacia atrás desde un número inicial.
- **Propiedades:**
    - `tiempo`: Tiempo inicial en segundos.
    - `onFinish`: Función que se ejecuta cuando el temporizador llega a 0.
- **Animaciones:** Utiliza animaciones CSS para simular un efecto de volteo en los números.

### 2. Selección de Regalos (Componente: `SeleccionRegalos`)
- **Descripción:** Permite a los usuarios seleccionar regalos de una lista. Los regalos seleccionados se muestran con una animación de "flip".
- **Propiedades:**
    - `regalos`: Lista de regalos disponibles.
    - `maxSeleccion`: Número máximo de regalos que el usuario puede seleccionar.
    - `onFinish`: Función que se ejecuta cuando el usuario selecciona el número máximo de regalos.
- **Funcionalidad Adicional:**
    - Genera un archivo de texto (`regalos_para_el_8.txt`) con los regalos no seleccionados.

### 3. Configuración (Componente: `Configuracion`)
- **Descripción:** Permite a los usuarios personalizar el tiempo del temporizador y la lista de regalos.
- **Propiedades:**
    - `config`: Objeto que contiene la configuración actual (tiempo y regalos).
    - `setConfig`: Función para actualizar la configuración.
- **Interfaz:** Incluye campos de entrada para modificar el tiempo y los regalos.

### 4. Navegación entre Páginas (Componente: `App`)
- **Descripción:** Controla la navegación entre las diferentes vistas de la aplicación (`contador`, `seleccion`, `config`).
- **Estado:**
    - `pagina`: Determina qué vista se muestra actualmente.
    - `config`: Almacena la configuración global de la aplicación.
- **Funciones:**
    - `shuffleArray`: Baraja aleatoriamente la lista de regalos antes de mostrarlos.

---

