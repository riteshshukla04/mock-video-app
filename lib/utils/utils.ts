export function smartTrim(string: string, maxLength: number) {
  if (!string) return string;
  if (maxLength < 1) return string;
  if (string.length <= maxLength) return string;
  if (maxLength == 1) return string.substring(0, 1) + "...";

  var midpoint = Math.ceil(string.length / 2);
  var toremove = string.length - maxLength;
  var lstrip = Math.ceil(toremove / 2);
  var rstrip = toremove - lstrip;
  return string.substring(0, midpoint - lstrip) + "..." + string.substring(midpoint + rstrip);
}

export function formatTimer(seconds: number): string {
  const totalMs = Math.max(0, Math.round(seconds * 1000));
  const mm = Math.floor(totalMs / 60000);
  const ss = Math.floor((totalMs % 60000) / 1000);
  const ms = totalMs % 1000;
  return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}:${String(ms).padStart(3, "0")}`;
}

export function parseTimer(input: string): number {
  const trimmed = input.trim();
  if (!trimmed) return 0;
  if (trimmed.includes(":")) {
    const parts = trimmed.split(":");
    const nums = parts.map((p) => (p === "" ? 0 : parseInt(p, 10)));
    if (nums.some((n) => Number.isNaN(n))) return 0;
    if (parts.length === 3) return nums[0] * 60 + nums[1] + nums[2] / 1000;
    if (parts.length === 2) return nums[0] * 60 + nums[1];
    return 0;
  }
  const n = parseFloat(trimmed);
  return Number.isNaN(n) ? 0 : n;
}
