export const categoryClassMap = {
  "Web Design": "_orange",
  Research: "_green",
  Copywriting: "_purple",
};

export function getCategoryClass(name) {
  return categoryClassMap[name] || "";
}

export const categoryStyles = {
  _orange: { background: "#FFE4C2", color: "#FF6D00" },
  _green: { background: "#B4FDD1", color: "#06B16E" },
  _purple: { background: "#E9D4FF", color: "#9A48F1" },
};
