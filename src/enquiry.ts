// HTML pattern attributes match the entire value. Only a single leading
// international prefix is allowed; optional single spaces separate digits.
export const phonePattern = String.raw`\+?[0-9](?: ?[0-9]){6,14}`;
