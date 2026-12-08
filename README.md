# C.A.N.A.L. Dashboard — Stage 1 (simulated data)
## Run
    npm install
    npm run dev      # http://localhost:5173
    npm run build
All readings are SIMULATED (src/services/mockData.js). No hardware, MQTT, or backend is used.
## Stage 2 (ESP32) integration
ESP32 → Wi-Fi → MQTT broker → backend/API → database → dashboard.
1. Pages only call src/services/dataService.js, so they stay unchanged.
2. Replace the function bodies in dataService.js with fetch() calls to your backend (keep the return shapes from mockData.js).
3. Implement MQTT (src/services/mqttService.js, topics canal/001/telemetry, status, events, alerts), usually in the backend, and push updates to the UI via a subscribe function.
4. Map the ESP32's state IDs to the ids in STATES (mockData.js); sequence timing is configurable there.
5. Remove the DEMO DATA badges once real data is connected.
