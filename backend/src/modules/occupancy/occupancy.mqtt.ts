import mqtt from "mqtt";
import { env } from "../../shared/config.js";
import type { OccupancyService } from "./occupancy.service.js";

export function connectOccupancyMqtt(service: OccupancyService) {
  const client = mqtt.connect(env.MQTT_URL);

  client.on("connect", () => {
    client.subscribe([env.MQTT_TOPIC_DETECTIONS, env.MQTT_TOPIC_HEALTH]);
    console.log(`MQTT conectado en ${env.MQTT_URL}`);
  });

  client.on("message", async (topic, payload) => {
    if (!topic.endsWith("/detections")) {
      service.reportDeviceHealth(topic, payload.toString());
      return;
    }

    try {
      await service.registerDetection(JSON.parse(payload.toString()));
    } catch (error) {
      console.error("Payload MQTT invalido", error);
    }
  });

  return client;
}
