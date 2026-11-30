# Pedidos de distribuidora

App web para registrar pedidos y consultar los listados, ocupando React, y Express para la API guardando los pedidos en el SQLite

## 1. Descargar el proyecto
```sh
git clone https://github.com/DanielAntonio8a/eva69DuranDaniel.git
cd eva69DuranDaniel
```

## 2. Instalar las dependencias y ejecutar

Desde la carpeta que contiene `package.json`, instalar las dependencias la primera vez.

```sh
npm ci
```

Iniciar la aplicación con este comando. Arranca la interfaz y la API de pedidos juntas.

```sh
npm run dev
```

Abre en el navegador la dirección que aparece junto a **Local** en la terminal. Normalmente es `http://localhost:5173`. Si ese puerto está ocupado, Vite mostrará otro. Mantén la terminal abierta mientras usas la aplicación.

## 3. Comprobar el funcionamiento

En **Registro de pedidos**, ingresa un código nuevo como `PED-123`, completa los demás campos y pulsa **Registrar pedido**. El pedido aparecerá en **Pedidos registrados** y seguirá allí al recargar la página. Los datos se guardan en `data/pedidos.sqlite`.

Para detener el programa, presiona **Ctrl+C** en la terminal. Para volver a abrirlo, ejecuta `npm run dev` desde la misma carpeta.


## 4. RESULTADOS
![Descripción](src/assets/resultado.png)