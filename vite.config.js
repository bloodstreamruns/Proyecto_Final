import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import * as glob from 'glob';
import handlebars from 'vite-plugin-handlebars';

import getPageContext from './src/data/index.js';

const raiz = import.meta.dirname;
const paginasExcluidas = ['estilos.html'];

function obtenerHtmlFiles() {
    return Object.fromEntries(
        glob.sync('*.html', { cwd: raiz, ignore: paginasExcluidas }).map((archivo) => [
            archivo.replace(/\.html$/, ''),
            resolve(raiz, archivo)
        ])
    );
}

export default defineConfig({
    appType: 'mpa',
    base: './',
    build: {
        outDir: 'docs',
        rolldownOptions: {
            input: obtenerHtmlFiles()
        }
    },
    plugins: [
        handlebars({
            partialDirectory: resolve(raiz, 'src/components'),
            context: getPageContext
        })
    ]
});