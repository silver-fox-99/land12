import { mkdir, readdir, stat, copyFile } from 'fs/promises'
import path from 'path'
import sharp from 'sharp'

const SOURCE_DIR = path.resolve('public/images/source')
const OUTPUT_DIR = path.resolve('public/images/optimized')
const SUPPORTED = /\.(jpe?g|png|tiff|webp)$/i

async function ensureDir(dir) {
  await mkdir(dir, { recursive: true })
}

async function getImages(dir) {
  const entries = await readdir(dir)
  const files = []

  for (const entry of entries) {
    const fullPath = path.join(dir, entry)
    const entryStat = await stat(fullPath)

    if (entryStat.isFile() && SUPPORTED.test(entry)) {
      files.push(fullPath)
    }
  }

  return files
}

async function optimizeImage(filePath) {
  const fileName = path.basename(filePath)
  const baseName = fileName.replace(/\.[^.]+$/, '')

  const webpOut = path.join(OUTPUT_DIR, `${baseName}.webp`)
  const avifOut = path.join(OUTPUT_DIR, `${baseName}.avif`)
  const fallbackOut = path.join(OUTPUT_DIR, fileName)

  await Promise.all([
    sharp(filePath)
      .webp({ quality: 82, effort: 5 })
      .toFile(webpOut),
    sharp(filePath)
      .avif({ quality: 78, effort: 5 })
      .toFile(avifOut),
    copyFile(filePath, fallbackOut),
  ])
}

async function main() {
  await ensureDir(OUTPUT_DIR)
  const files = await getImages(SOURCE_DIR)

  if (!files.length) {
    console.log('No source images found in public/images/source')
    return
  }

  console.log(`Optimizing ${files.length} image(s)...`)
  await Promise.all(files.map(optimizeImage))
  console.log(`Done. Optimized assets are in ${OUTPUT_DIR}`)
}

main().catch((err) => {
  console.error(err)
  if (globalThis.process) {
    globalThis.process.exit(1)
  }
})
