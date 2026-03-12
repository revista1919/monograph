// script.js - The Monograph: Generación Automática de Índices

const MONOGRAPH = {
    // Configuración
    config: {
        repoName: 'the-monograph',
        siteTitle: 'The Monograph',
        siteSubtitle: 'Un sitio para aprender de variados temas'
    },

    // Metadatos de las carpetas (títulos, descripciones, imágenes)
    folders: {
        'matematicas': {
            title: 'Ciencias Exactas',
            description: 'De la geometría euclidiana a la topología algebraica. Teoremas, demostraciones y fundamentos.',
            image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1770&auto=format&fit=crop',
            color: '#1a1a1a'
        },
        'economia': {
            title: 'Teoría Económica',
            description: 'Análisis profundo de praxeología, ciclos económicos y modelos de equilibrio general.',
            image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1770&auto=format&fit=crop',
            color: '#2a2a2a'
        },
        'filosofia': {
            title: 'Filosofía de la Ciencia',
            description: 'Epistemología, falsacionismo y la estructura de las revoluciones científicas.',
            image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=1780&auto=format&fit=crop',
            color: '#3a3a3a'
        }
    },

    // Inicialización
    init: function() {
        // Detectar en qué página estamos
        const path = window.location.pathname;
        const isRoot = path.endsWith('/') || path.endsWith('index.html') || path.split('/').length <= 2;
        
        if (isRoot) {
            this.generateRootIndex();
        } else {
            // Estamos en una subcarpeta
            const folderName = path.split('/').filter(p => p.length > 0).pop() || 
                              path.split('/').filter(p => p.length > 0).slice(-1)[0];
            this.generateFolderIndex(folderName);
        }
    },

    // GENERAR ÍNDICE PRINCIPAL (RAÍZ)
    generateRootIndex: function() {
        const mainElement = document.querySelector('main');
        if (!mainElement) return;

        // Limpiar el main
        mainElement.innerHTML = '';

        // 1. Generar grid de categorías
        const gridSection = document.createElement('section');
        gridSection.className = 'category-grid';
        
        Object.keys(this.folders).forEach(folderName => {
            const folder = this.folders[folderName];
            const card = document.createElement('a');
            card.href = `/${folderName}/`;
            card.className = 'folder-card';
            
            card.innerHTML = `
                <img src="${folder.image}" class="folder-image" alt="${folder.title}" loading="lazy">
                <h2>${folder.title}</h2>
                <p>${folder.description}</p>
            `;
            
            gridSection.appendChild(card);
        });
        
        mainElement.appendChild(gridSection);

        // 2. Generar artículos recientes (de todas las carpetas)
        this.generateRecentPosts(mainElement);
    },

    // Generar sección de artículos recientes
    generateRecentPosts: async function(mainElement) {
        const recentSection = document.createElement('section');
        recentSection.className = 'recent-posts';
        recentSection.innerHTML = '<h3>Últimas Publicaciones</h3>';

        // Obtener todos los artículos de todas las carpetas
        const allArticles = await this.getAllArticles();
        
        // Ordenar por fecha (simulada - en realidad deberías tener metadatos)
        const recentArticles = allArticles.slice(0, 5);
        
        recentArticles.forEach(article => {
            const articleElement = document.createElement('article');
            articleElement.innerHTML = `
                <a href="${article.path}">${article.title}</a>
                <span>${article.date || 'Marzo 2026'}</span>
            `;
            recentSection.appendChild(articleElement);
        });

        mainElement.appendChild(recentSection);
    },

    // GENERAR ÍNDICE DE CARPETA
    generateFolderIndex: function(folderName) {
        const header = document.querySelector('.category-header');
        const articleList = document.getElementById('articleList');
        
        if (!header || !articleList) return;

        const folder = this.folders[folderName];
        if (!folder) return;

        // Actualizar cabecera
        const headerContent = header.querySelector('.header-content') || header;
        header.innerHTML = `
            <img src="${folder.image || 'header.jpg'}" alt="${folder.title}">
            <div class="header-content">
                <a href="../" class="back-link">← Volver al Archivo</a>
                <h1>${folder.title}</h1>
                <p>${folder.description}</p>
            </div>
        `;

        // Obtener y mostrar artículos de esta carpeta
        this.getFolderArticles(folderName).then(articles => {
            articleList.innerHTML = '';
            
            articles.forEach(article => {
                const articleDiv = document.createElement('div');
                articleDiv.className = 'article-item';
                articleDiv.innerHTML = `
                    <span class="article-meta">${article.type || 'Ensayo'} / ${article.readTime || '10'} Min Lectura</span>
                    <h2><a href="${article.file}">${article.title}</a></h2>
                    <p>${article.description || ''}</p>
                    <a href="${article.file}" class="read-more">Leer artículo →</a>
                `;
                articleList.appendChild(articleDiv);
            });
        });

        // Configurar buscador
        this.setupSearch();
    },

    // OBTENER ARTÍCULOS DE UNA CARPETA (Leyendo del repositorio)
    getFolderArticles: async function(folderName) {
        // En un entorno real, esto podría leer un archivo JSON o los metadatos
        // Por ahora, simulamos la detección basada en los archivos .html
        
        const articles = [];
        
        // Estos son los artículos que detectamos automáticamente
        // En una implementación real, esto vendría de un sitemap o archivo de metadatos
        const articleMap = {
            'matematicas': [
                { file: 'teorema-incompletitud.html', title: 'El Teorema de Incompletitud de Gödel', type: 'Ensayo', readTime: '12', date: '2026-03-15' },
                { file: 'infinitud-primos.html', title: 'La Infinitud de los Números Primos', type: 'Demostración', readTime: '8', date: '2026-02-20' },
                { file: 'teoria-conjuntos.html', title: 'Introducción a la Teoría de Conjuntos', type: 'Monografía', readTime: '20', date: '2026-01-10' }
            ],
            'economia': [
                { file: 'escuela-austriaca.html', title: 'La Escuela Austriaca y el Ciclo Económico', type: 'Ensayo', readTime: '15', date: '2026-03-10' },
                { file: 'keynes-vs-hayek.html', title: 'Keynes vs Hayek: El Debate del Siglo', type: 'Análisis', readTime: '18', date: '2026-02-05' }
            ],
            'filosofia': [
                { file: 'popper.html', title: 'Popper y el Problema de la Demarcación', type: 'Ensayo', readTime: '14', date: '2026-03-01' },
                { file: 'kuhn.html', title: 'Kuhn: Paradigmas y Revoluciones Científicas', type: 'Análisis', readTime: '16', date: '2026-01-25' }
            ]
        };
        
        return articleMap[folderName] || [];
    },

    // Obtener todos los artículos de todas las carpetas
    getAllArticles: async function() {
        let allArticles = [];
        
        for (const folderName of Object.keys(this.folders)) {
            const articles = await this.getFolderArticles(folderName);
            articles.forEach(article => {
                allArticles.push({
                    ...article,
                    path: `/${folderName}/${article.file}`,
                    folder: folderName
                });
            });
        }
        
        // Ordenar por fecha (más reciente primero)
        return allArticles.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    },

    // Configurar el buscador en vivo
    setupSearch: function() {
        const searchBox = document.getElementById('searchBox');
        if (!searchBox) return;

        searchBox.addEventListener('keyup', function() {
            const filter = this.value.toLowerCase();
            const articles = document.querySelectorAll('#articleList .article-item');
            
            articles.forEach(item => {
                const title = item.querySelector('h2 a').innerText.toLowerCase();
                item.style.display = title.includes(filter) ? 'block' : 'none';
            });
        });
    }
};

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    MONOGRAPH.init();
});