import requests
import time

URL = "http://localhost:8080/pay"
HIGH_LATENCY_CARD = "5555555555555555"

print("🚀 Iniciando Stress Test de Alerta de Grafana (Forzando >500ms de latencia)...")
print("Ve a Grafana inmediatamente para ver cómo la línea sube y cambia a rojo.")

# Enviamos 30 peticiones cada 2 segundos para dar tiempo a que Grafana lo pinte
# y el prometheus scrape (que es cada 10s) lo recoja.
for i in range(1, 31):
    payload = {
        "amount": 99.99,
        "card": HIGH_LATENCY_CARD,
        "customer_id": f"stress_tester_{i:02d}"
    }
    
    try:
        resp = requests.post(URL, json=payload, timeout=5)
        if resp.status_code == 200:
            print(f"⚠️ [{i:02d}/30] Petición enviada (Latencia forzada en servidor: {resp.json().get('latency_ms')} ms)")
        else:
            print(f"❌ Error HTTP: {resp.status_code}")
    except Exception as e:
        print(f"❌ Error de conexión: {e}")
    
    time.sleep(2)  # Pausa para que el threshold en Grafana se mantenga alto durante 1 minuto

print("\n✅ Stress Test completado. Revisa tus alertas/dashboards.")
