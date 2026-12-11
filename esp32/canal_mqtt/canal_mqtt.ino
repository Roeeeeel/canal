// C.A.N.A.L. test: ultrasonic + 2 limit switches -> MQTT (Wi-Fi, TLS) AND USB serial at the same time.
// Library needed: "PubSubClient" (Arduino Library Manager). PINS ARE PLACEHOLDERS: match your wiring.
// Many ultrasonic modules output a 5 V ECHO: use a voltage divider/level shifter before the ESP32 pin.
#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include "secrets.h"

const int TRIG_PIN = 5, ECHO_PIN = 18, UPPER_PIN = 32, LOWER_PIN = 33;  // limit switch to GND, pressed = LOW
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
unsigned long lastSample = 0, lastPub = 0, lastTry = 0;

void setup() {
  Serial.begin(115200);
  pinMode(TRIG_PIN, OUTPUT); pinMode(ECHO_PIN, INPUT);
  pinMode(UPPER_PIN, INPUT_PULLUP); pinMode(LOWER_PIN, INPUT_PULLUP);
  WiFi.mode(WIFI_STA); WiFi.setAutoReconnect(true); WiFi.begin(WIFI_SSID, WIFI_PASS);
#if MQTT_USE_TLS
  net.setInsecure();                      // TEST ONLY: skips certificate check. Use the broker's root CA for real use.
#endif
  mqtt.setServer(MQTT_HOST, MQTT_PORT);
  mqtt.setBufferSize(256);
}

void ensureMqtt() {
  if (WiFi.status() != WL_CONNECTED || mqtt.connected() || millis() - lastTry < 5000) return;
  lastTry = millis();
  String id = "canal-esp32-" + String((uint32_t)ESP.getEfuseMac(), HEX);
  if (mqtt.connect(id.c_str(), MQTT_USER[0] ? MQTT_USER : NULL, MQTT_USER[0] ? MQTT_PASS : NULL, T_STATUS, 1, true, "{\"online\":false}"))
    mqtt.publish(T_STATUS, "{\"online\":true}", true);   // retained; broker sends the offline message if we vanish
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

  char json[96];
  snprintf(json, sizeof json, "{\"water_cm\":%s,\"upper\":%d,\"lower\":%d}", w,
           digitalRead(UPPER_PIN) == LOW, digitalRead(LOWER_PIN) == LOW);
  Serial.println(json);                                           // USB path stays active
  if (mqtt.connected() && millis() - lastPub >= PUBLISH_MS) { mqtt.publish(T_TEL, json); lastPub = millis(); }
}
