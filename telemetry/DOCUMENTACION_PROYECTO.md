# 🚀 UAX-Eats Telemetry Pipeline — Guía del Proyecto para el Equipo

¡Hola equipo! Este documento está creado para que todos entendamos exactamente qué contiene nuestro proyecto, cómo funciona la arquitectura de telemetría, para qué sirve cada archivo y qué muestran nuestras herramientas de monitorización. 

Esto es todo lo que necesitáis saber para comprender y defender la práctica.

---

## 🏗️ 1. Arquitectura General y Tecnologías Usadas

El objetivo principal de esta práctica ha sido desarrollar un **Payment Service (Microservicio de pagos)** y conectarlo a un *Pipeline de Telemetría* profesional para monitorizar todo lo que ocurre en tiempo real, dividiendo la información en dos grandes ramas: **Métricas** (números y estadísticas) y **Logs** (registros de eventos en texto).

Herramientas que hemos utilizado y su función exacta:
- **Docker Compose:** El director de orquesta. Levanta todas las herramientas a la vez conectadas en la misma red virtual.
- **FastAPI (Python):** El framework ligero con el que hemos programado el microservicio de pagos (`payment-service`).
- **Fluent Bit:** El "cartero". Es un procesador muy ligero que lee el archivo de logs que genera Python y los reparte a dos destinos diferentes: InfluxDB y Elasticsearch.
- **InfluxDB:** Una base de datos especializada en series temporales (guardar números a lo largo del tiempo). Aquí enviamos la latencia, consumo de CPU y cantidad de peticiones por segundo.
- **Grafana:** Pinta las gráficas bonitas y coloridas leyendo los datos matemáticos que hay en InfluxDB.
- **Elasticsearch:** Un motor de búsqueda masivo. Aquí se guardan los "Logs" literales (los textos de qué usuario ha comprado qué cosa y a qué hora).
- **Kibana:** La interfaz visual de Elasticsearch. Nos sirve para buscar textos concretos y programar **Alertas** si detectamos palabras como "ERROR".

---

## 📂 2. Estructura de Carpetas y Archivos

El proyecto ha sido completamente limpiado de archivos residuales para la entrega final. Esta es la estructura que le entregamos al profesor:

### `docker-compose.yml`
El archivo maestro. Define cómo se levantan el microservicio, las bases de datos (Elasticsearch / InfluxDB), los visualizadores (Kibana / Grafana) y el recolector (Fluent Bit). También configura los volúmenes para que Fluent Bit pueda leer el log que genera Python.

### 📁 Directorio `payment-service/`
Contiene el corazón de nuestra aplicación.
- **`main.py`:** Es el código del microservicio. Recibe peticiones HTTP, simula si una tarjeta pasa o falla (y además hemos arreglado un bug crítico para que no duplique registros de logs al arrancar). También exporta las métricas de InfluxDB y escribe los datos en un archivo `.log`.
- **`Dockerfile` & `requirements.txt`:** Instrucciones de instalación para encapsular nuestro código Python en un contenedor aislado.

### 📁 Directorio `fluent-bit/`
- Alberga los archivos `.conf` (como `fluent-bit.conf` o los *parsers*). Aquí le decimos al "cartero" cómo tiene que leer el formato JSON de los logs de Python, cómo trocearlos y a dónde enviarlos.

### 📁 Directorio `grafana/`
- Aquí hemos inyectado la configuración automática ("Provisioning"). Gracias a esto, los Dashboards complejos (como el que tiene áreas de colores apiladas) se cargan permanentemente sin perderse aunque se reinicien o destruyan los contenedores. ¡Todo por código!

---

## 🐍 3. Los Scripts de Pruebas (.py)

Para demostrar que nuestro sistema de telemetría funciona y que las gráficas hacen cosas, creamos tres scripts simuladores. **Cada uno tiene un propósito completamente distinto:**

1. **`load_test.py` (Benchmark Diario):** 
   * Simula el tráfico "normal" de clientes en la plataforma. Manda 5000 peticiones con probabilidades realistas (aprox. 55% de éxitos, 30% de fallos de tarjeta, 15% sin fondos).
   * **¿Para qué sirve?** Para ver cómo las gráficas de Grafana se dibujan con colores proporcionados en un entorno de negocio estándar.

2. **`stress_test.py` (Prueba de Saturación):** 
   * Lanza peticiones masivas y descontroladas para intentar "ahogar" el servidor.
   * **¿Para qué sirve?** Sirve para demostrar que nuestro panel de Grafana detecta el peligro: veréis cómo el panel de "CPU Simulada" se dispara hacia la zona roja y cómo las curvas de "Latencia" suben porque el servidor tarda más en procesar todo.

3. **`force_alerts.py` (Disparador de Alarmas):** 
   * A diferencia del `load_test` (que es aleatorio), este script está trucado. Coge una misma tarjeta inválida y manda 50 errores graves continuos.
   * **¿Para qué sirve?** Diseñado puramente para provocar **Alertas Críticas**. Si el profesor quiere saber si hemos configurado bien Kibana para que nos avise por correo/Discord cuando hay desgracias, este script garantiza que la alerta se dispare en 2 segundos.

---

## 📊 4. ¿Qué estamos monitorizando visualmente?

### En Grafana (Métricas Matemáticas)
Acceso: `http://localhost:3001`
Hemos construido el Dashboard **UAX-Eats Payment Benchmark** con 4 paneles clave:
- **Requests/s por Estado de Pago:** Una gráfica de áreas apiladas (verde/naranja/rojo). Muestra **el caudal** de peticiones. Modificamos la query Flux desde la base para que separara por etiquetas y dibujara cada tipo de respuesta como una capa geológica.
- **Error Rate %:** Un porcentaje gigante que se calcula con la expresión: `(Errores tarjeta + Sin Fondos) / (Peticiones Totales)`. Indica en tiempo real qué nota estamos sacando.
- **CPU Simulada:** Un velocímetro para controlar el sobrecalentamiento de la máquina.
- **Latencia P50/P95/P99:** Curvas temporales que nos chivan cuántos milisegundos estamos tardando en responder a los usuarios (vital para cumplir SLAs).

### En Kibana (Logs de Eventos)
Acceso: `http://localhost:5601`
- Vamos aquí cuando la gráfica de Grafana marca un "Pico Rojo" de Errores. En Kibana podemos meter la lupa y leer exactamente qué identificador de cliente (`customer_id`) ha fallado y qué mensaje de error exacto soltó el servidor (ej: *"Tarjeta caducada"* o *"Timeout"*).

Con todo esto logramos **Observabilidad Total**. ¡Gran trabajo equipo!
