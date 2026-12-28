function inValidEmail(email) {
  return typeof email === "string" && email.includes("@") && email.includes(".");
}

module.exports = {isValidEmail};
