import fs from 'fs';
import path from 'path';

const urls = {
  'Login.html': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzA1NzQwOTk0MTEzNzQ0ZTZhNWE3YTYyMmQ1YzdiYjUzEgsSBxC-r8_RnRcYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDUxMjg3NDU3NDY4MjIzNTYx&filename=&opi=89354086',
  'AdminDashboard.html': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzYxMzQ1ZDU1N2EzZjQxMGE5NTIzZTU1NzQyYmVlNjdhEgsSBxC-r8_RnRcYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDUxMjg3NDU3NDY4MjIzNTYx&filename=&opi=89354086',
  'StudentInfoDashboard.html': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzhiMTdkNTVmZTBjNDQ5YTY5NTg2OWU0MjhjMzk1ODQwEgsSBxC-r8_RnRcYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDUxMjg3NDU3NDY4MjIzNTYx&filename=&opi=89354086',
  'AttendanceFacultyDashboard.html': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2E4MTA3ZGVmMjZiMzRmZmM4MjQ3OWY2MzAwNDYxYTVhEgsSBxC-r8_RnRcYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDUxMjg3NDU3NDY4MjIzNTYx&filename=&opi=89354086',
  'FeeFacultyDashboard.html': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2NkNWJkMTNjZTE3NDQ3ZGRiNDhiNjBiMTdkMjdiMjJmEgsSBxC-r8_RnRcYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDUxMjg3NDU3NDY4MjIzNTYx&filename=&opi=89354086',
  'AccessDeniedScreen.html': 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzJhMmIwZTBmNzVmNTRlMDM5YWYzYjdkY2FhYWUxYmI0EgsSBxC-r8_RnRcYAZIBIwoKcHJvamVjdF9pZBIVQhM4MDUxMjg3NDU3NDY4MjIzNTYx&filename=&opi=89354086'
};

const outDir = path.resolve('./src/pages-html');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function downloadAll() {
  for (const [name, url] of Object.entries(urls)) {
    const res = await fetch(url);
    const text = await res.text();
    fs.writeFileSync(path.join(outDir, name), text);
    console.log(`Downloaded ${name}`);
  }
}

downloadAll();
