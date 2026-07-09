export function onSocketPreError(e: Error) {
  console.error("Socket pre-upgrade error:", e.message);
}

export function onSocketPostError(e: Error) {
  console.error("Socket post-upgrade error:", e.message);
}