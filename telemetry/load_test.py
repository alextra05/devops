#!/usr/bin/env python3
"""
UAX-Eats Payment Service — Load Test Script
============================================
Genera tráfico masivo hacia el microservicio de pagos para el benchmark.

Uso:
    python load_test.py [--url URL] [--requests N] [--workers W]

Defaults:
    URL      = http://localhost:8080/pay
    requests = 500   (por worker)
    workers  = 10    (hilos concurrentes)

Total peticiones = workers × requests = 5 000

Dependencias: solo stdlib + requests
    pip install requests
"""

import argparse
import json
import random
import sys
import threading
import time
from dataclasses import dataclass, field
from typing import List

try:
    import requests
except ImportError:
    print("[ERROR] Instala requests: pip install requests")
    sys.exit(1)


# ── Datos de prueba ────────────────────────────────────────────────────────────

CARDS = [
    "4111111111111111",  # Visa test (éxito base)
    "5500005555555559",  # Mastercard test
    "378282246310005",   # Amex test
    "4000000000000002",  # Siempre declina (provoca error)
    "4000000000009995",  # Fondos insuficientes
]

CUSTOMERS = [f"customer_{i:03d}" for i in range(1, 51)]   # 50 clientes ficticios

AMOUNTS_EUR = [5.99, 9.99, 12.49, 15.99, 24.99, 35.50, 49.99, 89.99, 120.00]


def _random_payload() -> dict:
    return {
        "amount":      random.choice(AMOUNTS_EUR),
        "card":        random.choice(CARDS),
        "customer_id": random.choice(CUSTOMERS),
    }


# ── Resultado acumulado (thread-safe) ──────────────────────────────────────────

@dataclass
class Stats:
    lock:              threading.Lock = field(default_factory=threading.Lock)
    total:             int = 0
    success:           int = 0
    insufficient:      int = 0
    card_error:        int = 0
    http_errors:       int = 0
    latencies_ms:      List[float] = field(default_factory=list)

    def record(self, status: str, latency_ms: float):
        with self.lock:
            self.total += 1
            self.latencies_ms.append(latency_ms)
            if status == "success":
                self.success += 1
            elif status == "insufficient_funds":
                self.insufficient += 1
            elif status == "card_error":
                self.card_error += 1

    def record_http_error(self):
        with self.lock:
            self.total += 1
            self.http_errors += 1

    def summary(self) -> str:
        if not self.latencies_ms:
            return "No data"
        sorted_lat = sorted(self.latencies_ms)
        n = len(sorted_lat)
        avg = sum(sorted_lat) / n
        p50 = sorted_lat[int(n * 0.50)]
        p95 = sorted_lat[int(n * 0.95)]
        p99 = sorted_lat[int(n * 0.99)]
        return (
            f"\n{'='*60}\n"
            f"  UAX-Eats Payment Service — Benchmark Results\n"
            f"{'='*60}\n"
            f"  Total requests  : {self.total}\n"
            f"  ✅ Success       : {self.success}  ({self.success/self.total*100:.1f}%)\n"
            f"  ⚠️  Insuf. funds : {self.insufficient}  ({self.insufficient/self.total*100:.1f}%)\n"
            f"  ❌ Card error   : {self.card_error}  ({self.card_error/self.total*100:.1f}%)\n"
            f"  🔴 HTTP errors  : {self.http_errors}\n"
            f"  --- Latency (service-reported) ---\n"
            f"  Avg             : {avg:.1f} ms\n"
            f"  P50             : {p50:.1f} ms\n"
            f"  P95             : {p95:.1f} ms\n"
            f"  P99             : {p99:.1f} ms\n"
            f"{'='*60}\n"
        )


# ── Worker ─────────────────────────────────────────────────────────────────────

def _worker(worker_id: int, url: str, n_requests: int, stats: Stats, session: requests.Session):
    for i in range(n_requests):
        payload = _random_payload()
        try:
            t0 = time.perf_counter()
            resp = session.post(url, json=payload, timeout=10)
            wall_ms = (time.perf_counter() - t0) * 1000

            if resp.status_code == 200:
                data = resp.json()
                stats.record(data.get("status", "unknown"), data.get("latency_ms", wall_ms))
            else:
                stats.record_http_error()
                print(f"[W{worker_id:02d}] HTTP {resp.status_code}: {resp.text[:80]}")

        except requests.exceptions.ConnectionError:
            stats.record_http_error()
            print(f"[W{worker_id:02d}] Connection error — ¿está el servicio corriendo?")
            time.sleep(0.5)

        except Exception as exc:  # noqa: BLE001
            stats.record_http_error()
            print(f"[W{worker_id:02d}] Error: {exc}")

        # Pequeña pausa aleatoria para simular usuarios reales
        time.sleep(random.uniform(0.01, 0.05))


# ── Main ───────────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="UAX-Eats Payment Load Test")
    parser.add_argument("--url",      default="http://localhost:8080/pay",   help="Endpoint URL")
    parser.add_argument("--profile",  choices=["low", "high", "custom"], default="custom", help="Perfil de carga: 'low' (100 req) o 'high' (2000 req)")
    parser.add_argument("--requests", type=int, default=500,                 help="Requests per worker (if profile=custom)")
    parser.add_argument("--workers",  type=int, default=10,                  help="Concurrent workers (if profile=custom)")
    args = parser.parse_args()

    if args.profile == "low":
        args.requests = 20
        args.workers = 5
    elif args.profile == "high":
        args.requests = 100
        args.workers = 20

    total_requests = args.workers * args.requests
    print(f"\n🚀 UAX-Eats Payment Benchmark")
    print(f"   Target  : {args.url}")
    print(f"   Workers : {args.workers}")
    print(f"   Req/w   : {args.requests}")
    print(f"   Total   : {total_requests}")
    print(f"   Starting...\n")

    # Health-check previo
    try:
        health_url = args.url.rsplit("/", 1)[0] + "/health"
        r = requests.get(health_url, timeout=5)
        print(f"✅ Health check OK: {r.json()}\n")
    except Exception as exc:
        print(f"❌ Health check FAILED: {exc}")
        print("   Asegúrate de que el servicio está corriendo antes de ejecutar el test.")
        sys.exit(1)

    stats = Stats()
    threads: List[threading.Thread] = []
    t_start = time.perf_counter()

    for w in range(args.workers):
        session = requests.Session()   # cada worker tiene su propia sesión HTTP
        t = threading.Thread(
            target=_worker,
            args=(w, args.url, args.requests, stats, session),
            daemon=True,
        )
        threads.append(t)

    for t in threads:
        t.start()

    # Progreso en tiempo real
    while any(t.is_alive() for t in threads):
        time.sleep(2)
        with stats.lock:
            done = stats.total
        pct = done / total_requests * 100
        bar_len = 30
        filled = int(bar_len * done / total_requests)
        bar = "█" * filled + "░" * (bar_len - filled)
        print(f"\r  [{bar}] {done:>5}/{total_requests} ({pct:5.1f}%)", end="", flush=True)

    for t in threads:
        t.join()

    elapsed = time.perf_counter() - t_start
    print(f"\n\n⏱  Completed in {elapsed:.1f}s  ({total_requests / elapsed:.0f} req/s)")
    print(stats.summary())

    print(f"📊 ANÁLISIS DE PÉRDIDA DE DATOS (DATA LOSS)")
    print(f"===========================================")
    print(f" El script ha enviado exactamente: {total_requests} peticiones web.")
    print(f" Instrucciones para el Informe:")
    print(f"   1. Entra en Kibana -> Selecciona tu periodo de tiempo.")
    print(f"   2. Mira el total de 'Hits' para ese periodo.")
    print(f"   3. Si Hits < {total_requests}, calcula tu pérdida:")
    print(f"      Pérdida (%) = (( {total_requests} - Hits ) / {total_requests} ) * 100")
    print(f"===========================================\n")


if __name__ == "__main__":
    main()
