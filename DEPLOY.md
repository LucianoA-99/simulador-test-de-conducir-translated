# Publicar la app en GitHub Pages

GitHub Pages esta sirviendo el README de `main`, no la app React.
Segui estos pasos en orden.

## 1. Permisos de Actions

Repo → **Settings** → **Actions** → **General** → **Workflow permissions**

- Elegi **Read and write permissions**
- Guarda

## 2. Origen de Pages = GitHub Actions

Repo → **Settings** → **Pages** → **Build and deployment**

- **Source:** `GitHub Actions` (no "Deploy from a branch")

Si ves "Deploy from a branch / main", esa es la causa del problema.

## 3. Subir el workflow

```powershell
git add .github/workflows/deploy.yml public/.nojekyll
git commit -m "fix: deploy React app via GitHub Actions Pages"
git push
```

## 4. Ejecutar el deploy

Repo → **Actions** → **Deploy to GitHub Pages** → **Run workflow**

Espera a que termine en verde (2-4 min).

## 5. Probar

Abri: https://lucianoa-99.github.io/simulador-test-de-conducir-translated/

Debe verse el simulador (logo CABA, "Configura tu examen"), **no** el texto del README.

---

## Alternativa manual (si Actions falla)

Desde la raiz del proyecto:

```powershell
npm run build
cd build
git init
git add .
git commit -m "Deploy"
git branch -M gh-pages
git push -f origin gh-pages
```

Luego en **Settings → Pages** elegi branch **gh-pages** / **root**.
