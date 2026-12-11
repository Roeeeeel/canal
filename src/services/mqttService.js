// PLACEHOLDER (Stage 2). No connection is made.
export class MqttService {
  constructor() {
    this.topics = Object.freeze({
      telemetry: 'canal/001/telemetry',
      status: 'canal/001/status',
      events: 'canal/001/events',
      alerts: 'canal/001/alerts'
    })
  }

  connect() {
    throw new Error('MQTT is not implemented in Stage 1.')
  }
}

export const mqttService = new MqttService()
export const TOPICS = mqttService.topics
export const connect = () => mqttService.connect()
