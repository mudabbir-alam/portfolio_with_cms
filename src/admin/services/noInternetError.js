export function requireInternet() {
  if (!navigator.onLine) {
    throw new Error("No internet connection");
  }
}