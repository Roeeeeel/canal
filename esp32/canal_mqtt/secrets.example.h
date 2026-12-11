// Copy this file to secrets.h (same folder) and fill it in. Never commit secrets.h.
#define WIFI_SSID  "your-2.4GHz-wifi"
#define WIFI_PASS  "your-wifi-password"
#define MQTT_HOST  "xxxxxxxx.s1.eu.hivemq.cloud"   // host only, no wss:// and no port
#define MQTT_USE_TLS 1   // 1 = cloud broker (port 8883). 0 = local HiveMQ on your PC (plain, port 1883)
#define MQTT_PORT  8883
#define MQTT_USER  "canal-device"                   // publish-capable credential
#define MQTT_PASS  "device-password"
