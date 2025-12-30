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
const buildDir = path.join(__dirname, `../dist-${version}`);
if (!fs.existsSync(buildDir)) {
  fs.mkdirSync(buildDir, { recursive: true });
}

// Ortamlar
const environments = ["dev", "test", "prod"];

// .env dosyasını oku
const envPath = path.join(__dirname, "../.env");
const originalEnvContent = fs.readFileSync(envPath, "utf-8");

// Common bloğunu ayır (dokunulmaz alan)
const commonRegex = /# Common\n[\s\S]*$/;
const commonMatch = originalEnvContent.match(commonRegex);
const commonBlock = commonMatch ? commonMatch[0] : "";

// Common hariç kısım
const baseEnvContent = originalEnvContent.replace(commonRegex, "").trim();

environments.forEach((env) => {
  console.log(`\nBuilding for ${env.toUpperCase()}...`);

  let updatedEnv = baseEnvContent;

  // Tüm VITE_ satırlarını comment yap
  updatedEnv = updatedEnv
    .split("\n")
    .map((line) => {
      if (line.trim().startsWith("VITE_")) {
        return "#" + line;
      }
      return line;
    })
    .join("\n");

  // Ortam blokları
  const envSections = {
    dev: /# Dev\n([\s\S]*?)(?=\n# |$)/,
    test: /# Test\n([\s\S]*?)(?=\n# |$)/,
    prod: /# Prod\n([\s\S]*?)(?=\n# |$)/,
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

    updatedEnv = updatedEnv.replace(sectionContent, uncommentedSection);
  }

  // Common bloğunu aynen geri ekle
  updatedEnv = `${updatedEnv}\n\n${commonBlock}`;

  // Güncellenmiş .env'i yaz
  fs.writeFileSync(envPath, updatedEnv);

  try {
    // Build al
    execSync("vite build", { stdio: "inherit" });

    // dist klasörünü kopyala
    const distPath = path.join(__dirname, "../dist");
    const targetPath = path.join(buildDir, env);

    if (fs.existsSync(targetPath)) {
      fs.rmSync(targetPath, { recursive: true });
    }

    fs.cpSync(distPath, targetPath, { recursive: true });

    console.log(`${env.toUpperCase()} build completed.`);
  } catch (error) {
    console.error(`Error building ${env}:`, error.message);
    process.exit(1);
  }
});

// Orijinal .env'i geri yükle
fs.writeFileSync(envPath, originalEnvContent);

console.log(`\nAll builds completed successfully in dist-${version}/`);
