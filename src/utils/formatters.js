/**
 * Format numeric amount into compact currency (e.g. 1500000 -> "$1.5M")
 */
export const formatCurrency = (val) => {
  if (val === undefined || val === null) return "$0";
  const num = typeof val === "string" ? parseFloat(val.replace(/[^0-9.]/g, "")) : val;
  if (isNaN(num)) return "$0";
  if (num >= 1000000000) return `$${(num / 1000000000).toFixed(1)}B`;
  if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `$${(num / 1000).toFixed(0)}K`;
  return `$${num.toLocaleString()}`;
};

/**
 * Format date string into human readable format (e.g., "Aug 9, 2026")
 */
export const formatDate = (dateString) => {
  if (!dateString) return "";
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  } catch (e) {
    return dateString;
  }
};

/**
 * Format timestamp into relative time string (e.g. "10 mins ago", "2 hours ago")
 */
export const formatTimeAgo = (dateString) => {
  if (!dateString) return "";
  try {
    const now = new Date();
    const past = new Date(dateString);
    const diffMs = now - past;
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return formatDate(dateString);
  } catch (e) {
    return dateString;
  }
};
