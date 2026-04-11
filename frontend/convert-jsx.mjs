import fs from 'fs';
import path from 'path';

const htmlDir = path.resolve('./src/pages-html');
const outDir = path.resolve('./src/pages');

if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

function convertHtmlToJsx(htmlStr) {
    // Extract everything inside body tags
    const bodyMatch = htmlStr.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    let bodyContent = bodyMatch ? bodyMatch[1] : htmlStr;
    
    // Remove scripts if any
    bodyContent = bodyContent.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

    // Convert class to className
    bodyContent = bodyContent.replace(/class=/g, 'className=');
    // Convert for to htmlFor
    bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
    // Convert attributes like disabled="" to disabled
    bodyContent = bodyContent.replace(/disabled=""/g, 'disabled');
    bodyContent = bodyContent.replace(/selected=""/g, 'selected');
    bodyContent = bodyContent.replace(/readonly=""/g, 'readOnly');
    bodyContent = bodyContent.replace(/readonly/g, 'readOnly');

    // Convert HTML comments to JSX comments
    bodyContent = bodyContent.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');

    // Replace <input ... > with <input ... /> if not already closed
    bodyContent = bodyContent.replace(/<input([^>]*[^\/])>/g, '<input$1 />');
    bodyContent = bodyContent.replace(/<img([^>]*[^\/])>/g, '<img$1 />');
    bodyContent = bodyContent.replace(/<br>/g, '<br />');
    bodyContent = bodyContent.replace(/<hr([^>]*[^\/])>/g, '<hr$1 />');
    bodyContent = bodyContent.replace(/<meta([^>]*[^\/])>/g, '<meta$1 />');
    bodyContent = bodyContent.replace(/<link([^>]*[^\/])>/g, '<link$1 />');
    
    // some style attributes if present
    bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, p1) => {
        // Simple conversion for style inline string to react object.
        // It's brittle but works for simple cases. Let's just remove them or do rudimentary transform
        const parts = p1.split(';').filter(Boolean);
        const obj = {};
        for(let part of parts) {
            let [k, v] = part.split(':').map(s => s.trim());
            if (!k || !v) continue;
            // camel case key
            k = k.replace(/-([a-z])/g, g => g[1].toUpperCase());
            obj[k] = v;
        }
        return `style={${JSON.stringify(obj)}}`;
    });

    return bodyContent;
}

const files = fs.readdirSync(htmlDir);

for (const file of files) {
    if (!file.endsWith('.html')) continue;
    
    const content = fs.readFileSync(path.join(htmlDir, file), 'utf8');
    const jsxContent = convertHtmlToJsx(content);
    const componentName = file.replace('.html', '');
    
    const componentStr = `import React from 'react';\nimport { Link } from 'react-router-dom';\n\nexport default function ${componentName}() {\n  return (\n    <div className="bg-background text-on-surface min-h-screen selection:bg-primary selection:text-on-primary">\n      ${jsxContent}\n    </div>\n  );\n}\n`;
    
    fs.writeFileSync(path.join(outDir, `${componentName}.jsx`), componentStr);
    console.log(`Created ${componentName}.jsx`);
}
