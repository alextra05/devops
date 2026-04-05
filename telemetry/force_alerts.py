#!/usr/bin/env python3
"""
UAX-Eats Payment Service — Force Alerts Script
==============================================
Envía 50 peticiones seguidas con una tarjeta que siempre devuelve "Card declined"
provocando un log nivel ERROR en el microservicio.
Esto sirve para disparar la Alerta de Kibana requerida en el punto 5.8 del PDF.
"""

import requests
import time

URL = "http://localhost:8080/pay"
ERROR_CARD = "4000000000000002"

print(f"🚨 Iniciando generación de Errores para forzar Alerta de Logs...")
print(f"   Destino: {URL}")

errores = 0
for i in range(1, 51):
    payload = {
        "amount": 10.99,
        "card": ERROR_CARD,
        "customer_id": f"alert_tester_{i:02d}"
    }

    try:
        resp = requests.post(URL, json=payload, timeout=5)
        if resp.status_code == 200:
            data = resp.json()
            if data.get("status") == "card_error":
                errores += 1
                print(f"🔴 [{i:02d}/50] ERROR generado con éxito ({data.get('message')})")
            else:
                print(f"⚠️ [{i:02d}/50] Petición exitosa inesperada: {data}")
        else:
            print(f"❌ [{i:02d}/50] Ocurrió un error HTTP: {resp.status_code}")
    except Exception as e:
        print(f"❌ [{i:02d}/50] Error de conexión: {e}")
        time.sleep(1)

print(f"\n✅ Proceso completado. Se generaron {errores} errores en los logs.")
print(f"   Revisa Kibana en 1 minuto para ver si la alarma ha sido disparada.")
