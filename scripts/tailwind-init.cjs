const fs = require('fs');
const path = require('path');

const root = process.cwd();

// Create postcss.config.js if missing
const postcssPath = path.join(root, 'postcss.config.js');
if (!fs.existsSync(postcssPath)) {
  fs.writeFileSync(postcssPath, `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
`);
  console.log('Created postcss.config.js');
} else {
  console.log('postcss.config.js already exists');
}

// Create tailwind.config.js if missing
const tailwindPath = path.join(root, 'tailwind.config.js');
if (!fs.existsSync(tailwindPath)) {
  fs.writeFileSync(tailwindPath, `module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
};
`);
  console.log('Created tailwind.config.js');
} else {
  console.log('tailwind.config.js already exists');
}

// Ensure src/index.css has tailwind directives
const cssPath = path.join(root, 'src', 'index.css');
if (fs.existsSync(cssPath)) {
  const content = fs.readFileSync(cssPath, 'utf8');
  if (!content.includes('@tailwind base')) {
    const newContent = `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n` + content;
    fs.writeFileSync(cssPath, newContent, 'utf8');
    console.log('Prepended Tailwind directives to src/index.css');
  } else {
    console.log('src/index.css already contains Tailwind directives');
  }
} else {
  fs.mkdirSync(path.join(root, 'src'), { recursive: true });
  fs.writeFileSync(cssPath, `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n`, 'utf8');
  console.log('Created src/index.css with Tailwind directives');
}

console.log('Done. You can now run your dev server (npm run dev).');
