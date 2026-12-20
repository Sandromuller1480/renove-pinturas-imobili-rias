import { mkdir, readdir, stat } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import sharp from "sharp";
import ffmpegPath from "ffmpeg-static";

const sourceRoot = process.argv[2];
if (!sourceRoot) {
  console.error("Uso: node scripts/prepare-media.mjs <raiz-das-imagens>");
  process.exit(1);
}

const root = path.resolve(sourceRoot);
const out = path.resolve("public/media");
const siteMedia = path.join(root, "imagens para o site");
const folders = ["marca", "hero", "portfolio", "sobre", "contato", "inspiracoes", "drywall"];

async function ensureSource(file) {
  const info = await stat(file);
  if (!info.isFile()) throw new Error(`Arquivo inválido: ${file}`);
}

async function runFfmpeg(args) {
  if (!ffmpegPath) throw new Error("ffmpeg-static não está disponível.");
  await new Promise((resolve, reject) => {
    const child = spawn(ffmpegPath, args, { stdio: ["ignore", "ignore", "pipe"] });
    let stderr = "";
    child.stderr.on("data", (chunk) => (stderr += chunk));
    child.on("error", reject);
    child.on("close", (code) => code === 0 ? resolve() : reject(new Error(stderr.slice(-2000))));
  });
}

await Promise.all(folders.map((folder) => mkdir(path.join(out, folder), { recursive: true })));

const assets = [
  [path.join(root, "marca", "RENOVE PINTURA IMOBILIÁRIA SEM FUNDO.png"), "marca/logo-renove.png", 900],
  [path.join(root, "marca", "ICONE RENOVE PINTURA IMOBILIÁRIA SEM FUNDO.png"), "marca/simbolo-renove.png", 512],
  [path.join(siteMedia, "icone-do-design-whatsapp.png"), "contato/whatsapp.png", 256],
];

for (const [input, relative, width] of assets) {
  await ensureSource(input);
  await sharp(input).rotate().resize({ width, withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(path.join(out, relative));
}

await sharp(path.join(root, "marca", "ICONE RENOVE PINTURA IMOBILIÁRIA SEM FUNDO.png")).rotate().resize(256, 256, { fit: "contain", background: { r: 247, g: 245, b: 239, alpha: 1 } }).png().toFile(path.resolve("src/app/icon.png"));

const portrait = path.join(siteMedia, "Sandro Müller em obra.png");
await ensureSource(portrait);
await sharp(portrait).rotate().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 84 }).toFile(path.join(out, "sobre/sandro-muller.webp"));

const textureRoot = path.join(siteMedia, "TEXTURAS");
const textures = [
  ["CIMENTO QUEIMADO.jpeg", "cimento-queimado.webp"],
  ["MARMORE.png", "marmore.webp"],
  ["PEDRAS NATURAIS 01.png", "pedras-naturais-01.webp"],
  ["PEDRAS NATURAIS 02.png", "pedras-naturais-02.webp"],
  ["TEXTURA COM ROLO CABELO DE ANJO.png", "textura-rolo-cabelo-de-anjo.webp"],
  ["TEXTURA PROJETADA.png", "textura-projetada.webp"],
  ["Parede marmorizada dourada em sala brasileira.png", "parede-marmorizada-dourada.webp"],
];
for (const [source, target] of textures) {
  const input = path.join(textureRoot, source);
  await ensureSource(input);
  await sharp(input).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 84 }).toFile(path.join(out, "inspiracoes", target));
}

const drywallRoot = path.join(siteMedia, "DRYWALL");
const drywallImages = [
  ["DIVISÕES INTERNAS EM DRYWALL.png", "divisoes-internas-em-drywall.webp"],
  ["INTERIOR DA CASA DIVIDIDO EM DRYWALL.png", "interior-da-casa-dividido-em-drywall.webp"],
  ["MÓVEIS E NICHOS EM DRYWALL.png", "moveis-e-nichos-em-drywall.webp"],
  ["SANCAS E FORROS.png", "sancas-e-forros.webp"],
];
for (const [source, target] of drywallImages) {
  const input = path.join(drywallRoot, source);
  await ensureSource(input);
  await sharp(input).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 84 }).toFile(path.join(out, "drywall", target));
}

const portfolioRoot = path.join(siteMedia, "CASAS PARA PORTFÓLIO");
const houses = (await readdir(portfolioRoot, { withFileTypes: true })).filter((entry) => entry.isDirectory()).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
for (const [houseIndex, house] of houses.entries()) {
  const files = (await readdir(path.join(portfolioRoot, house.name), { withFileTypes: true })).filter((entry) => entry.isFile() && /\.jpe?g$/i.test(entry.name)).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  for (const [fileIndex, file] of files.entries()) {
    const name = `casa-${String(houseIndex + 1).padStart(2, "0")}-${String(fileIndex + 1).padStart(2, "0")}.webp`;
    await sharp(path.join(portfolioRoot, house.name, file.name)).rotate().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(out, "portfolio", name));
  }
}

const heroRoot = path.join(siteMedia, "VÍDEOS PARA O HERO");
const videos = (await readdir(heroRoot, { withFileTypes: true })).filter((entry) => entry.isFile() && /\.mp4$/i.test(entry.name)).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
for (const [index, video] of videos.entries()) {
  const id = String(index + 1).padStart(2, "0");
  const input = path.join(heroRoot, video.name);
  await runFfmpeg(["-y", "-i", input, "-an", "-vf", "scale=trunc(min(1920\\,iw)/2)*2:-2", "-c:v", "libx264", "-preset", "medium", "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.join(out, "hero", `obra-${id}.mp4`)]);
  await runFfmpeg(["-y", "-ss", "0.4", "-i", input, "-frames:v", "1", "-vf", "scale=1600:-2", "-q:v", "3", path.join(out, "hero", `obra-${id}.jpg`)]);
}
console.log(`Mídias preparadas em ${out}: ${houses.length} obras e ${videos.length} vídeos.`);
