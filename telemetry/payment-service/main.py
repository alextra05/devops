"""
UAX-Eats Payment Service
========================
Microservicio de pagos con:
  - Logs JSON estructurados (INFO / WARN / ERROR)
  - Métricas Prometheus (Counter, Histogram, Gauge)
  - POST /pay   → simula 3 escenarios de pago
  - GET  /metrics → formato Prometheus text
  - GET  /health  → healthcheck básico
"""

import json
import logging
import os
import random
import time
import uuid
from datetime import datetime, timezone

# Variable global para trackear la última vez que recibimos tráfico
last_request_time = 0.0

from fastapi import FastAPI, Response
from pydantic import BaseModel
from prometheus_client import (
    Counter,
    Histogram,
    Gauge,
    generate_latest,
    CONTENT_TYPE_LATEST,
    CollectorRegistry,
)

# ──────────────────────────────────────────────────────────────────────────────
# Logging JSON estructurado (sin dependencias externas)
# ──────────────────────────────────────────────────────────────────────────────

LOG_FILE = os.getenv("LOG_FILE", "/app/logs/payment-service.log")
os.makedirs(os.path.dirname(LOG_FILE), exist_ok=True)


class JSONFormatter(logging.Formatter):
    """Formatea cada línea de log como un objeto JSON."""

    def format(self, record: logging.LogRecord) -> str:
        log_obj = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "level":     record.levelname,
            "service":   "payment-service",
            "message":   record.getMessage(),
        }
        # Añadir campos extra si vienen en el 'extra={}' de la llamada
        for key, value in record.__dict__.items():
            if key not in (
                "args", "asctime", "created", "exc_info", "exc_text",
                "filename", "funcName", "id", "levelname", "levelno",
                "lineno", "module", "msecs", "message", "msg", "name",
                "pathname", "process", "processName", "relativeCreated",
                "stack_info", "thread", "threadName",
            ):
                log_obj[key] = value
        return json.dumps(log_obj, ensure_ascii=False, default=str)


logger = logging.getLogger("payment-service")
logger.setLevel(logging.DEBUG)
logger.propagate = False

fmt = JSONFormatter()

file_handler = logging.FileHandler(LOG_FILE, encoding="utf-8")
file_handler.setFormatter(fmt)
logger.addHandler(file_handler)

stream_handler = logging.StreamHandler()
stream_handler.setFormatter(fmt)
logger.addHandler(stream_handler)


# ──────────────────────────────────────────────────────────────────────────────
# Métricas Prometheus
# ──────────────────────────────────────────────────────────────────────────────

REGISTRY = CollectorRegistry()

payment_request_count = Counter(
    "payment_request_count",
    "Total number of payment requests received",
    ["status"],
    registry=REGISTRY,
)

payment_latency_ms = Histogram(
    "payment_latency_ms",
    "Payment processing latency in milliseconds",
    buckets=[50, 100, 200, 300, 500, 750, 1000, 1500, 2000],
    registry=REGISTRY,
)

simulated_cpu_usage = Gauge(
    "simulated_cpu_usage",
    "Simulated CPU usage percentage (0-100)",
    registry=REGISTRY,
)

memory_usage_mb = Gauge(
    "memory_usage_mb",
    "Simulated RAM usage in MB",
    registry=REGISTRY,
)


# ──────────────────────────────────────────────────────────────────────────────
# FastAPI
# ──────────────────────────────────────────────────────────────────────────────

app = FastAPI(
    title="UAX-Eats Payment Service",
    description="Microservicio de pagos con telemetría completa",
    version="1.0.0",
)


class PaymentRequest(BaseModel):
    amount: float
    card: str
    customer_id: str = "anonymous"


class PaymentResponse(BaseModel):
    payment_id: str
    status: str
    message: str
    latency_ms: float


def _simulate_payment(amount: float, card: str) -> dict:
    """70% éxito | 20% fondos insuficientes | 10% tarjeta declinada."""
    base_latency = random.uniform(40, 300)

    # Forzar fallo para la alerta de Kibana si es la tarjeta específica
    if card == "4000000000000002":
        return {"status": "card_error", "error_code": "CARD_DECLINED", "latency": base_latency + random.uniform(50, 150)}

    # Forzar latencia alta para la alerta de Grafana (>500ms)
    if card == "5555555555555555":
        return {"status": "success", "error_code": None, "latency": 1000.0}

    roll = random.random()
    if roll < 0.70:
        if random.random() < 0.15:
            logger.warning(
                "Transient connection retry to payment gateway",
                extra={"retry_attempt": 1, "card_last4": card[-4:]},
            )
            base_latency += random.uniform(100, 400)
        return {"status": "success", "error_code": None, "latency": base_latency}
    elif roll < 0.90:
        return {"status": "insufficient_funds", "error_code": "INSUF_FUNDS", "latency": base_latency}
    else:
        return {"status": "card_error", "error_code": "CARD_DECLINED", "latency": base_latency + random.uniform(50, 150)}


@app.get("/health")
async def health():
    return {"status": "ok", "service": "payment-service", "version": "1.0.0"}


@app.post("/pay", response_model=PaymentResponse)
async def process_payment(req: PaymentRequest):
    global last_request_time
    last_request_time = time.time()
    payment_id = str(uuid.uuid4())
    simulated_cpu_usage.set(random.uniform(60, 95))
    memory_usage_mb.set(random.uniform(150, 200))

    result = _simulate_payment(req.amount, req.card)
    elapsed_ms = random.uniform(40, 300) + result["latency"]

    payment_request_count.labels(status=result["status"]).inc()
    payment_latency_ms.observe(elapsed_ms)

    log_extra = {
        "payment_id":  payment_id,
        "customer_id": req.customer_id,
        "amount":      req.amount,
        "card_last4":  req.card[-4:] if len(req.card) >= 4 else "****",
        "latency_ms":  round(elapsed_ms, 2),
        "status":      result["status"],
        "error_code":  result["error_code"],
    }

    if result["status"] == "success":
        logger.info("Payment processed successfully", extra=log_extra)
        message = "Payment approved"
    elif result["status"] == "insufficient_funds":
        logger.error("Payment failed: insufficient funds", extra=log_extra)
        message = "Insufficient funds"
    else:
        logger.error("Payment failed: card declined", extra=log_extra)
        message = "Card declined"

    return PaymentResponse(
        payment_id=payment_id,
        status=result["status"],
        message=message,
        latency_ms=round(elapsed_ms, 2),
    )


@app.get("/metrics")
async def metrics():
    # Si han pasado más de 3 segundos sin tráfico, bajar CPU.
    if time.time() - last_request_time > 3.0:
        simulated_cpu_usage.set(random.uniform(1, 5))
        memory_usage_mb.set(random.uniform(80, 100))
    else:
        simulated_cpu_usage.set(random.uniform(60, 95))
        memory_usage_mb.set(random.uniform(150, 200))

    return Response(content=generate_latest(REGISTRY), media_type=CONTENT_TYPE_LATEST)


if __name__ == "__main__":
    import uvicorn
    logger.info("Starting UAX-Eats Payment Service", extra={"port": 8080})
    uvicorn.run(app, host="0.0.0.0", port=8080, log_level="warning")
