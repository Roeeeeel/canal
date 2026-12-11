// C.A.N.A.L. test: ultrasonic + 2 limit switches -> MQTT (Wi-Fi, TLS) AND USB serial at the same time.
// Library needed: "PubSubClient" (Arduino Library Manager). PINS ARE PLACEHOLDERS: match your wiring.
// Many ultrasonic modules output a 5 V ECHO: use a voltage divider/level shifter before the ESP32 pin.
#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include <HX711.h>   // library "HX711" by Bogdan Necula
#include "secrets.h"

const int TRIG_PIN = 5, ECHO_PIN = 18, UPPER_PIN = 32, LOWER_PIN = 33, HX_DOUT = 16, HX_SCK = 17;
const float CAL_FACTOR = 1.0;   // calibrate with sensor_bench_test first  // limit switch to GND, pressed = LOW
const float SENSOR_HEIGHT_CM = 30.0;       // sensor-to-empty-bottom distance; water_cm = this - measured
const unsigned long SAMPLE_MS = 500, PUBLISH_MS = 2000;
const char* T_TEL = "canal/001/telemetry";
const char* T_STATUS = "canal/001/status";

#if MQTT_USE_TLS
WiFiClientSecure net;
#else
WiFiClient net;   // plain TCP for a local broker
#endif
PubSubClient mqtt(net);
HX711 scale;
unsigned long lastSample = 0, lastPub = 0, lastTry = 0;

void setup() {
  Serial.begin(115200);
  pinMode(TRIG_PIN, OUTPUT); pinMode(ECHO_PIN, INPUT);
  pinMode(UPPER_PIN, INPUT_PULLUP); pinMode(LOWER_PIN, INPUT_PULLUP);
  WiFi.mode(WIFI_STA); WiFi.setAutoReconnect(true); WiFi.begin(WIFI_SSID, WIFI_PASS);
  Serial.printf("[wifi] connecting to %s\n", WIFI_SSID);
#if MQTT_USE_TLS
  net.setInsecure();                      // TEST ONLY: skips certificate check. Use the broker's root CA for real use.
#endif
  mqtt.setServer(MQTT_HOST, MQTT_PORT);
  mqtt.setBufferSize(256);
  scale.begin(HX_DOUT, HX_SCK); scale.set_scale(CAL_FACTOR);
  delay(1500); if (scale.is_ready()) scale.tare();   // keep the load cell EMPTY at power-up
}

void ensureMqtt() {
  static wl_status_t lastW = WL_NO_SHIELD;
  wl_status_t w = WiFi.status();
  if (w != lastW) {
    lastW = w;
    if (w == WL_CONNECTED) { Serial.print("[wifi] connected, ESP32 IP: "); Serial.println(WiFi.localIP()); }
    else Serial.printf("[wifi] not connected (status %d)\n", w);
  }
  if (w != WL_CONNECTED || mqtt.connected() || millis() - lastTry < 5000) return;
  lastTry = millis();
  Serial.printf("[mqtt] connecting to %s:%d ... ", MQTT_HOST, MQTT_PORT);
  String id = "canal-esp32-" + String((uint32_t)ESP.getEfuseMac(), HEX);
  if (mqtt.connect(id.c_str(), MQTT_USER[0] ? MQTT_USER : NULL, MQTT_USER[0] ? MQTT_PASS : NULL, T_STATUS, 1, true, "{\"online\":false}")) {
    Serial.println("OK");
    mqtt.publish(T_STATUS, "{\"online\":true}", true);
  } else Serial.printf("FAILED, state=%d (-2 = cannot reach broker)\n", mqtt.state());
}

void loop() {
  ensureMqtt(); mqtt.loop();
  if (millis() - lastSample < SAMPLE_MS) return;
  lastSample = millis();

  digitalWrite(TRIG_PIN, LOW); delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10); digitalWrite(TRIG_PIN, LOW);
  long us = pulseIn(ECHO_PIN, HIGH, 30000);
  char w[12];
  if (us == 0) strcpy(w, "null");
  else { float v = SENSOR_HEIGHT_CM - us * 0.0343 / 2.0; snprintf(w, sizeof w, "%.1f", v < 0 ? 0 : v); }

  char wt[12];
  if (scale.is_ready()) { float kg = scale.get_units(1); snprintf(wt, sizeof wt, "%.2f", kg < 0 ? 0 : kg); }
  else strcpy(wt, "null");
  char json[128];
  snprintf(json, sizeof json, "{\"water_cm\":%s,\"weight_kg\":%s,\"upper\":%d,\"lower\":%d}", w, wt,
           digitalRead(UPPER_PIN) == LOW, digitalRead(LOWER_PIN) == LOW);
  Serial.println(json);                                           // USB path stays active
  if (mqtt.connected() && millis() - lastPub >= PUBLISH_MS) { mqtt.publish(T_TEL, json); lastPub = millis(); }
}
