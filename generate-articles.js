const fs = require('fs');
const path = require('path');
const xml2js = require('xml2js');

// Carpetas a procesar (lee del config.json)
const config = JSON.parse(fs.readFileSync('./config.json', 'utf-8'));

async function processFolder(folder) {
    const folderPath = path.join(__dirname, folder.id);
    
    // Verificar que la carpeta existe
    if (!fs.existsSync(folderPath)) {
        console.log(`❌ Carpeta ${folder.id} no encontrada`);
        return;
    }
    
    // Leer todos los archivos XML
    const files = fs.readdirSync(folderPath).filter(f => f.endsWith('.xml'));
    const articles = [];
    const parser = new xml2js.Parser();
    
    for (const file of files) {
        try {
            const content = fs.readFileSync(path.join(folderPath, file), 'utf-8');
            const result = await parser.parseStringPromise(content);
            const article = result.article;
            
            articles.push({
                title: article.title[0],
                date: article.date[0],
                author: article.author[0],
                readTime: parseInt(article.readTime[0]),
                type: article.type[0],
                summary: article.summary[0],
                fileName: article.fileName[0],
                // Puedes agregar más campos si los necesitas:
                category: article.category ? article.category[0] : null,
                difficulty: article.difficulty ? article.difficulty[0] : null,
                coverImage: article.coverImage ? article.coverImage[0] : null
                // Los tags y sections son arrays, necesitarías procesarlos de manera especial
            });
            
            console.log(`  ✅ ${file}`);
        } catch (e) {
            console.log(`  ❌ Error en ${file}: ${e.message}`);
        }
    }
    
    // Guardar articles.json
    fs.writeFileSync(
        path.join(folderPath, 'articles.json'),
        JSON.stringify(articles, null, 2)
    );
    
    console.log(`📁 ${folder.id}: ${articles.length} artículos`);
}

// Procesar todas las carpetas
(async () => {
    console.log('Generando articles.json...');
    for (const folder of config.folders) {
        await processFolder(folder);
    }
    console.log('✅ Listo');
})();