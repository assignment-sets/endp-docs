export const base = import.meta.env.BASE_URL;
export const repo = "https://github.com/assignment-sets/endp-docs";
export const npm = "https://www.npmjs.com/package/endp-docs";
export const groups = {
  Product: [
    ["Overview", ""],
    ["How it works", "how-it-works/"],
    ["Output formats", "formats/"],
    ["AI agents", "agents/"],
    ["Examples", "examples/"],
  ],
  Docs: [
    ["Quick start", "quick-start/"],
    ["CLI reference", "cli/"],
    ["Configuration", "configuration/"],
    ["Examples", "examples/"],
  ],
  Project: [
    ["About", "about/"],
    ["Contact", "contact/"],
    ["Privacy", "privacy/"],
    ["License", "license/"],
    ["Releases ↗", repo + "/releases"],
    ["Contribute ↗", repo + "/issues"],
  ],
};
export const href = (path) => (path.startsWith("https:") ? path : base + path);
