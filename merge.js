const fs = require('fs');

try {
    const sourceFile = 'C:/Users/darsh/Downloads/lab_website (1).html';
    const content = fs.readFileSync(sourceFile, 'utf8');

    // Extract CSS
    const cssMatch = content.match(/<style>([\s\S]*?)<\/style>/);
    let css = cssMatch ? cssMatch[1] : '';

    // Remove dangerous global selectors that conflict with current styling
    css = css.replace(/body\s*\{[^}]+\}/g, '');
    css = css.replace(/\*\s*\{[^}]+\}/g, '');
    css = css.replace(/html\s*\{[^}]+\}/g, '');
    css = css.replace(/nav\s*\{[^}]+\}/g, '');
    css = css.replace(/nav ul\s*\{[^}]+\}/g, '');
    css = css.replace(/nav ul a\s*\{[^}]+\}/g, '');
    css = css.replace(/nav ul a:hover\s*\{[^}]+\}/g, '');
    css = css.replace(/\.logo\s*\{[^}]+\}/g, '');
    css = css.replace(/\.logo span\s*\{[^}]+\}/g, '');
    css = css.replace(/\.logo-icon\s*\{[^}]+\}/g, '');

    // Translate colors
    css = css.replace(/--navy:\s*[^;]+;/g, "--navy: #111827;");
    css = css.replace(/--teal:\s*[^;]+;/g, "--teal: #ed1c24;");
    css = css.replace(/--teal-light:\s*[^;]+;/g, "--teal-light: #ff4d6d;");
    css = css.replace(/--cream:\s*[^;]+;/g, "--cream: #f8fafc;");
    css = css.replace(/--light:\s*[^;]+;/g, "--light: #ffe4e6;");
    css = css.replace(/--accent:\s*[^;]+;/g, "--accent: #e41c38;");

    // Translate fonts
    css = css.replace(/'Playfair Display', serif/g, "'Outfit', sans-serif");
    css = css.replace(/'DM Sans', sans-serif/g, "'Outfit', sans-serif");

    // Fix some new overlapping styles dynamically if present
    css = css.replace(/\.nav-cta\s*\{[^}]+\}/g, ''); 

    // Extract HTML
    let topBannerMatch = content.match(/<!-- TOP BANNER -->\s*<div class="top-banner"[\s\S]*?<\/div>/);
    let topBannerHtml = topBannerMatch ? topBannerMatch[0] : '';
    
    let sectionsMatch = content.match(/<!-- HERO -->([\s\S]*?)<\/body>/);
    let sectionsHtml = sectionsMatch ? sectionsMatch[1] : '';

    // Transform Content Texts
    sectionsHtml = sectionsHtml.replace(/MediLab/g, 'Ayushman');
    sectionsHtml = sectionsHtml.replace(/Manipur/g, 'Pathsala');
    sectionsHtml = sectionsHtml.replace(/Imphal/g, 'Pathsala');
    sectionsHtml = sectionsHtml.replace(/Thoubal/g, 'Barpeta');
    sectionsHtml = sectionsHtml.replace(/Bishnupur/g, 'Pathsala');
    // Ensure "Ayushman<span>Lab</span>" doesn't look weird if they have inner spans
    sectionsHtml = sectionsHtml.replace(/Ayushman<span>Lab<\/span>/g, 'Ayushman <span>Care</span>');

    // Integrate into actual files
    fs.appendFileSync('e:/website/css/style.css', `\n\n/* IMPORTED MEDILAB CSS */\n${css}`);

    let indexHtml = fs.readFileSync('e:/website/index.html', 'utf8');
    
    // Inject Banner at top of body
    indexHtml = indexHtml.replace('<body>', `<body>\n${topBannerHtml}`);
    // Inject sections before body close
    indexHtml = indexHtml.replace('</body>', `\n<!-- ADDITIONAL IMPORTED SECTIONS -->\n${sectionsHtml}\n</body>`);

    fs.writeFileSync('e:/website/index.html', indexHtml);
    console.log('Successfully completed merge.');
} catch (err) {
    console.error('Failed:', err);
}
