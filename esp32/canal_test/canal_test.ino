// C.A.N.A.L. connection test: ultrasonic sensor + 2 limit switches -> USB serial JSON.
// PIN NUMBERS ARE PLACEHOLDERS: change them to match your wiring.
// Warning: many ultrasonic modules output a 5 V ECHO signal. Use a voltage divider or level shifter before the ESP32 pin.
const int TRIG_PIN = 5;
const int ECHO_PIN = 18;
const int UPPER_PIN = 32;   // limit switch between pin and GND (INPUT_PULLUP, pressed = LOW)
const int LOWER_PIN = 33;
const float SENSOR_HEIGHT_CM = 30.0;  // set: distance from sensor to the empty bottom. water_cm = this - measured distance

void setup() {
  Serial.begin(115200);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  pinMode(UPPER_PIN, INPUT_PULLUP);
  pinMode(LOWER_PIN, INPUT_PULLUP);
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long us = pulseIn(ECHO_PIN, HIGH, 30000);          // timeout 30 ms
  Serial.print("{\"water_cm\":");
  if (us == 0) Serial.print("null");                 // no echo
  else {
    float dist = us * 0.0343 / 2.0;
    float water = SENSOR_HEIGHT_CM - dist;
    Serial.print(water < 0 ? 0 : water, 1);
  }
  Serial.print(",\"upper\":"); Serial.print(digitalRead(UPPER_PIN) == LOW ? 1 : 0);
  Serial.print(",\"lower\":"); Serial.print(digitalRead(LOWER_PIN) == LOW ? 1 : 0);
  Serial.println("}");
  delay(500);
}
