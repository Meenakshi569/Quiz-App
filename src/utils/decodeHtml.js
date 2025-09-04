export function decodeUrl3986(str) {
  try {
    return decodeURIComponent(str)
  } catch {
    return str
  }
}
