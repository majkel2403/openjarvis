import { defineMessages } from "../../../message";

export const messages = defineMessages("status.host", {
  "status.host.registered": "Registered this OpenJarvis for WebRTC access.",
  "status.host.keyRotated": "Server key changed. Paired devices stay paired.",
  "status.host.identityUpdated": "Server identity updated.",
  "status.host.starting": "Starting the WebRTC host…",
  "status.host.ready": "This OpenJarvis is ready for WebRTC connections.",
  "status.host.signalLost": "Other devices cannot reach this OpenJarvis now. It connects again.",
  "status.host.stopping": "Making this OpenJarvis private…",
  "status.host.private": "This OpenJarvis is private.",
  "status.host.removed": "This OpenJarvis was removed from your account. Publish it again to share it.",
});
