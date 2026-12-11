// C.A.N.A.L. bench test: ultrasonic + 2 limit switches + load cell (HX711). Prints to Serial Monitor (115200). No Wi-Fi.
// Library: "HX711" by Bogdan Necula (Library Manager). PINS ARE PLACEHOLDERS: match your wiring.
// Many ultrasonic modules output a 5 V ECHO: use a voltage divider/level shifter before the ESP32 pin.
#include <HX711.h>
const int TRIG_PIN = 5, ECHO_PIN = 18, UPPER_PIN = 32, LOWER_PIN = 33, HX_DOUT = 16, HX_SCK = 17;
const float SENSOR_HEIGHT_CM = 30.0;   // sensor-to-empty-bottom distance
const float CAL_FACTOR = 1.0;          // CALIBRATE: = (tare-adjusted raw with known weight) / (known weight in kg)
HX711 scale;

void setup() {
  Serial.begin(115200);
  pinMode(TRIG_PIN, OUTPUT); pinMode(ECHO_PIN, INPUT);
  pinMode(UPPER_PIN, INPUT_PULLUP); pinMode(LOWER_PIN, INPUT_PULLUP);
  scale.begin(HX_DOUT, HX_SCK);
  scale.set_scale(CAL_FACTOR);
  Serial.println("Taring load cell: keep it EMPTY...");
  delay(1500);
  if (scale.is_ready()) scale.tare(); else Serial.println("Load cell not ready: check wiring.");
}

void loop() {
  digitalWrite(TRIG_PIN, LOW); delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10); digitalWrite(TRIG_PIN, LOW);
  long us = pulseIn(ECHO_PIN, HIGH, 30000);
  Serial.print("Ultrasonic: ");
  if (us == 0) Serial.print("no echo");
  else { float d = us * 0.0343 / 2.0; Serial.printf("%.1f cm away, water %.1f cm", d, max(0.0f, SENSOR_HEIGHT_CM - d)); }
  Serial.printf(" | Upper: %s | Lower: %s | ", digitalRead(UPPER_PIN) == LOW ? "PRESSED" : "open",
                digitalRead(LOWER_PIN) == LOW ? "PRESSED" : "open");
  if (scale.is_ready()) Serial.printf("Load cell: raw %.0f, %.3f kg\n", scale.get_value(3), scale.get_units(3));
  else Serial.println("Load cell: not ready");
  delay(500);
}
