import { readdir, mkdir, rename, access } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const publicDir = path.resolve("public")
const projectsDir = path.join(publicDir, "projects done")
const outputDir = path.join(publicDir, "images")
const originalsDir = path.resolve("../denwa-originals")
const projectImages = []
const rootImages = [
  ["construction-site-with-cranes-and-buildings-under-.jpg", "hero.webp"],
  ["professional-construction-team-at-work-site-wearin.jpg", "about.webp"],
]

function slugify(value) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

async function exists(filePath) {
  try {
    await access(filePath)
    return true
  } catch {
    return false
  }
}

async function sourceImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  return entries
    .filter((entry) => entry.isFile() && /\.(jpe?g|png)$/i.test(entry.name))
    .map((entry) => path.join(directory, entry.name))
    .sort((left, right) => path.basename(left).localeCompare(path.basename(right), undefined, { numeric: true }))
}

async function optimize(source, destination) {
  await mkdir(path.dirname(destination), { recursive: true })
  let result = { size: Infinity }
  for (let width = 1600; width >= 800 && result.size > 300_000; width -= 100) {
    for (let quality = 75; quality >= 30 && result.size > 300_000; quality -= 5) {
      result = await sharp(source)
        .rotate()
        .resize({ width, height: width, fit: "inside", withoutEnlargement: true })
        .webp({ quality, effort: 6 })
        .toFile(destination)
    }
  }
  if (result.size > 300_000) {
    throw new Error(`Could not reduce ${source} below 300 KB`)
  }
}

const projectDirectories = (await readdir(projectsDir, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => path.join(projectsDir, entry.name))
  .sort()

for (const directory of projectDirectories) {
  const files = await sourceImages(directory)
  const slug = slugify(path.basename(directory))
  for (const [index, source] of files.entries()) {
    const destination = path.join(outputDir, "projects", slug, `${String(index + 1).padStart(2, "0")}.webp`)
    projectImages.push({ source, destination })
  }
}

for (const [sourceName, outputName] of rootImages) {
  projectImages.push({
    source: path.join(publicDir, sourceName),
    destination: path.join(outputDir, outputName),
  })
}

const videos = []
for (const directory of projectDirectories) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isFile() && /\.mp4$/i.test(entry.name)) {
      videos.push(path.join(directory, entry.name))
    }
  }
}

for (const file of [...projectImages.map(({ source }) => source), ...videos]) {
  const destination = path.join(originalsDir, path.relative(publicDir, file))
  if (await exists(destination)) {
    throw new Error(`Refusing to overwrite existing original: ${destination}`)
  }
}

for (const { source, destination } of projectImages) {
  await optimize(source, destination)
}

for (const source of [...projectImages.map(({ source }) => source), ...videos]) {
  const destination = path.join(originalsDir, path.relative(publicDir, source))
  await mkdir(path.dirname(destination), { recursive: true })
  await rename(source, destination)
}

for (const video of videos) {
  console.log(`Moved video: ${path.relative(publicDir, video)}`)
}

console.log(`Optimized ${projectImages.length} images; originals and videos moved to ${originalsDir}`)
