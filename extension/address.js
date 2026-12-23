// Turns the address the person pasted into the two forms claude.ai uses for the
// same artifact: the long id (a UUID) and the short id (the UUID in base58).
const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const SHORT = /\/artifact\/([1-9A-HJ-NP-Za-km-z]{20,22})(?=[/?#]|$)/;

function uuidToShort(uuid) {
  let n = BigInt("0x" + uuid.replace(/-/g, ""));
  let out = "";
  while (n > 0n) {
    out = B58[Number(n % 58n)] + out;
    n /= 58n;
  }
  return out;
}

function shortToUuid(short) {
  let n = 0n;
  for (const c of short) n = n * 58n + BigInt(B58.indexOf(c));
  const hex = n.toString(16).padStart(32, "0");
  if (hex.length > 32) return null;
  return hex.replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/, "$1-$2-$3-$4-$5");
}

const LOCAL = ["localhost", "127.0.0.1"];

// Returns { base, key } for an Argos on claude.ai or on this computer, or null for
// any other address. Two addresses with the same key are the same Argos.
export function parseHub(text) {
  let url;
  try {
    url = new URL(String(text || "").trim());
  } catch (e) {
    return null;
  }
  if (url.protocol === "http:" && LOCAL.includes(url.hostname)) {
    return { base: url.origin + "/", key: url.origin };
  }
  if (url.origin !== "https://claude.ai") return null;
  const long = url.pathname.match(UUID);
  const short = url.pathname.match(SHORT);
  const uuid = long ? long[0].toLowerCase() : short ? shortToUuid(short[1]) : null;
  if (!uuid) return null;
  return { base: "https://claude.ai/artifact/" + uuidToShort(uuid), key: uuid };
}

// True only for the address of this person's own Argos.
export function isHub(hub, text) {
  const other = parseHub(text);
  return !!(hub && other && hub.key === other.key);
}
