import * as esbuild from 'esbuild'
import copyPlugin from "esbuild-plugin-copy-watch";

const prod = (process.argv[2] === "production");

const context = await esbuild.context({
    loader: {
        '.txt.js': 'text',
        '.txt.css': 'text',
        '.txt.html': 'text',
        '.png': 'binary',
    },
    entryPoints: ["src/background/background-script.ts", "src/content/content-script.ts", "src/popup/popup-script.ts"],
    bundle: true,
    minify: prod,
    outdir: prod ? "dist" : "dev_build",
    logLevel: "info",
    plugins: [
        copyPlugin({
            paths: [
                { from: 'src/content/*.css', to: 'content' },
                { from: 'src/popup/*.html', to: 'popup' },
                { from: 'src/popup/*.css', to: 'popup' },
                { from: 'src/manifest.json', to: '' },
                { from: 'src/icons/*.png', to: 'icons' },
            ],
            forceCopyOnRebuild: true
        })
    ]
})

if (prod) {
    await context.rebuild();
    process.exit(0);
} else {
    await context.watch();
    console.log('esbuild is watching for changes...');
}