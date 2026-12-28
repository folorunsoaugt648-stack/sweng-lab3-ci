function isValidEmail(email) {
  if (typeof email !== "string") {
    return false;
  }
  const trimmed = email.trim();
  return (
    trimmed.length > 0 &&
    !trimmed.includes(" ") &&
    trimmed.includes("@") &&
    trimmed.includes(".")
  );
}

module.exports = { isValidEmail };
