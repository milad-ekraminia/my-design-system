import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// package.json'dan versiyonu oku
const packageJson = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../package.json"), "utf-8")
);
const version = packageJson.version;

// Ana build klasörünü oluştur
const buildDir = path.join(__dirname, `../build-${version}`);
if (!fs.existsSync(buildDir)) {
  fs.mkdirSync(buildDir, { recursive: true });
}

// Ortamlar
const environments = ["dev", "test", "prod"];

// .env dosyasını oku
const envPath = path.join(__dirname, "../.env");
const envContent = fs.readFileSync(envPath, "utf-8");

environments.forEach((env) => {
  console.log(`\n🔨 Building for ${env.toUpperCase()}...`);

  // .env dosyasını güncelle
  let updatedEnv = envContent;

  // Tüm satırları comment yap
  updatedEnv = updatedEnv
    .split("\n")
    .map((line) => {
      if (line.trim().startsWith("VITE_") && !line.trim().startsWith("#")) {
        return "#" + line;
      }
      return line;
    })
    .join("\n");

  // İlgili ortamın commentlerini kaldır
  const envSections = {
    dev: /# Dev\n((?:.*\n)*?)(?=\n# |$)/,
    test: /# Test\n((?:.*\n)*?)(?=\n# |$)/,
    prod: /# Prod\n((?:.*\n)*?)(?=\n# |$)/,
  };

  const match = updatedEnv.match(envSections[env]);
  if (match) {
    const sectionContent = match[1];
    const uncommentedSection = sectionContent
      .split("\n")
      .map((line) => {
        if (line.trim().startsWith("#VITE_")) {
          return line.replace(/^#/, "");
        }
        return line;
      })
      .join("\n");

    updatedEnv = updatedEnv.replace(match[1], uncommentedSection);
  }

  // Common kısmını uncomment yap
  updatedEnv = updatedEnv
    .split("\n")
    .map((line) => {
      if (
        line.includes("# Common") ||
        (line.trim().startsWith("#VITE_") && line.includes("${VITE_BASE_URL}"))
      ) {
        return line.replace(/^#/, "");
      }
      return line;
    })
    .join("\n");

  // Güncellenmiş .env'i yaz
  fs.writeFileSync(envPath, updatedEnv);

  try {
    // Build yap
    execSync("vite build", { stdio: "inherit" });

    // dist klasörünü kopyala
    const distPath = path.join(__dirname, "../dist");
    const targetPath = path.join(buildDir, env);

    if (fs.existsSync(targetPath)) {
      fs.rmSync(targetPath, { recursive: true });
    }

    fs.cpSync(distPath, targetPath, { recursive: true });

    console.log(`✅ ${env.toUpperCase()} build completed!`);
  } catch (error) {
    console.error(`❌ Error building ${env}:`, error.message);
    process.exit(1);
  }
});

// Orijinal .env'i geri yükle
fs.writeFileSync(envPath, envContent);

console.log(`\n✨ All builds completed successfully in build-${version}/`);
