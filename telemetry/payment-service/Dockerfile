# ── UAX-Eats Payment Service ──────────────────────────────────────────────────
FROM python:3.12-slim

LABEL maintainer="UAX-Eats DevOps Team"
LABEL description="Payment microservice with JSON logging and Prometheus metrics"

WORKDIR /app

# Instalar dependencias
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copiar fuente
COPY main.py .

# Crear directorio de logs (montado como volumen en docker-compose)
RUN mkdir -p /app/logs

EXPOSE 8080

# Variable de entorno para la ruta del fichero de log
ENV LOG_FILE=/app/logs/payment-service.log

CMD ["python", "main.py"]
