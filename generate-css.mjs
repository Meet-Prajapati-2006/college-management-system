import fs from 'fs';

const config = {
  "on-error-container": "#410002",
  "primary-fixed": "#5e5e5e",
  "on-secondary": "#ffffff",
  "tertiary": "#3a3c3c",
  "surface-container-lowest": "#ffffff",
  "surface-container": "#eeeeee",
  "primary-container": "#3b3b3b",
  "on-tertiary-fixed": "#ffffff",
  "secondary-container": "#d5d4d4",
  "surface-container-high": "#e8e8e8",
  "on-error": "#ffffff",
  "secondary-fixed-dim": "#acabab",
  "on-background": "#1a1c1c",
  "inverse-primary": "#c6c6c6",
  "inverse-surface": "#2f3131",
  "on-tertiary-container": "#ffffff",
  "secondary-fixed": "#c7c6c6",
  "surface-dim": "#dadada",
  "primary": "#000000",
  "on-surface": "#1a1c1c",
  "outline-variant": "#c6c6c6",
  "on-primary": "#e2e2e2",
  "on-tertiary": "#e2e2e2",
  "surface-variant": "#e2e2e2",
  "on-secondary-container": "#1b1c1c",
  "error": "#ba1a1a",
  "on-primary-container": "#ffffff",
  "surface-container-highest": "#e2e2e2",
  "on-primary-fixed": "#ffffff",
  "tertiary-fixed": "#5d5f5f",
  "background": "#f9f9f9",
  "surface": "#f9f9f9",
  "surface-bright": "#f9f9f9",
  "surface-container-low": "#f3f3f3",
  "on-surface-variant": "#474747",
  "on-secondary-fixed": "#1b1c1c",
  "primary-fixed-dim": "#474747",
  "on-tertiary-fixed-variant": "#e2e2e2",
  "outline": "#777777",
  "error-container": "#ffdad6",
  "tertiary-container": "#737575",
  "surface-tint": "#5e5e5e",
  "inverse-on-surface": "#f1f1f1",
  "secondary": "#5e5e5e",
  "on-primary-fixed-variant": "#e2e2e2",
  "on-secondary-fixed-variant": "#3b3b3c",
  "tertiary-fixed-dim": "#454747"
};

let css = `@import "tailwindcss";

@theme {
`;

for (const [key, value] of Object.entries(config)) {
  css += `  --color-${key}: ${value};\n`;
}

css += `
  --font-headline: 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-label: 'Inter', sans-serif;

  --text-display-md: 2.25rem;
  --text-label-md: 0.875rem;
  --text-label-sm: 0.75rem;
  --text-body-lg: 1rem;
  --text-body-md: 0.875rem;

  --radius-DEFAULT: 0px;
  --radius-md: 0px;
  --radius-lg: 0px;
  --radius-xl: 0px;
  --radius-full: 0px;
}

body { font-family: 'Inter', sans-serif; }
.material-symbols-outlined {
    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
}
`;

fs.writeFileSync('./src/index.css', css);
