export default function formatPKR(value) {
  if (value == null) return "₨ 0";
  return "₨ " + Number(value).toLocaleString();
}
