export function logError(err) {
  console.error(err);
}

export function send500(res, message, err) {
  logError(err);
  res.status(500).json({ message });
}
