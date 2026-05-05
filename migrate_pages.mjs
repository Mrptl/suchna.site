import fs from 'fs';
import path from 'path';

const pages = ['portfolio', 'services', 'about', 'contact'];

pages.forEach(page => {
    const html = fs.readFileSync(`tmp_${page}.html`, 'utf8');
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    if (!mainMatch) return;
    
    let content = mainMatch[0];
    
    // React conversions
    content = content.replaceAll('class="', 'className="');
    content = content.replaceAll('for="', 'htmlFor="');
    
    // Self-closing tags
    content = content.replaceAll(/<img([^>]*?)>/g, (match, p1) => {
        if (!match.endsWith('/>')) {
            return `<img${p1} />`;
        }
        return match;
    });
    content = content.replaceAll(/<hr([^>]*?)>/g, (match, p1) => {
        if (!match.endsWith('/>')) {
            return `<hr${p1} />`;
        }
        return match;
    });
    content = content.replaceAll(/<br([^>]*?)>/g, (match, p1) => {
        if (!match.endsWith('/>')) {
            return `<br${p1} />`;
        }
        return match;
    });
    content = content.replaceAll(/<input([^>]*?)>/g, (match, p1) => {
        if (!match.endsWith('/>')) {
            return `<input${p1} />`;
        }
        return match;
    });

	// Inline Styles
	content = content.replaceAll(/style="([^"]*)"/g, (match, styles) => {
		if (styles.includes("font-variation-settings")) {
			return `style={{ fontVariationSettings: "'FILL' 1" }}`;
		}
		if (styles.includes("box-shadow")) {
            const shadow = styles.replace("box-shadow: ", "").replace(";", "").trim();
			return `style={{ boxShadow: "${shadow}" }}`;
		}
		return match;
	});

    // Handle any html comments <!-- --> by converting to {/* */}
    content = content.replaceAll(/<!--([\s\S]*?)-->/g, '{/* $1 */}');

    const pageContent = `export default function ${page.charAt(0).toUpperCase() + page.slice(1)}Page() {
  return (
    <div className="pt-24 pb-20 fade-in">
    ${content}
    </div>
  );
}`;

    const dir = `src/app/${page}`;
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    
    fs.writeFileSync(`${dir}/page.tsx`, pageContent);
    console.log(`Created ${dir}/page.tsx`);
});
