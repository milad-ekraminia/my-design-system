import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Komut satırından versiyon al
const newVersion = process.argv[2];

if (!newVersion) {
  console.error("❌ Hata: Versiyon numarası belirtilmedi!");
  console.log("Kullanım: pnpm run update-version <version>");
  console.log("Örnek: pnpm run update-version 1.18.0");
  process.exit(1);
}

// Versiyon formatını kontrol et (x.x.x)
const versionRegex = /^\d+\.\d+\.\d+$/;
if (!versionRegex.test(newVersion)) {
  console.error("❌ Hata: Geçersiz versiyon formatı!");
  console.log("Versiyon formatı: x.x.x (örnek: 1.18.0)");
  process.exit(1);
}

try {
  // 1. package.json'ı güncelle
  const packageJsonPath = path.join(__dirname, "../package.json");
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf-8"));
  const oldVersion = packageJson.version;

  packageJson.version = newVersion;
  fs.writeFileSync(
    packageJsonPath,
    JSON.stringify(packageJson, null, 2) + "\n"
  );

  console.log(`✅ package.json güncellendi: ${oldVersion} → ${newVersion}`);

  // 2. footer.tsx'ı güncelle
  const footerPath = path.join(
    __dirname,
    "../src/components/layouts/footer/footer.tsx"
  );
  let footerContent = fs.readFileSync(footerPath, "utf-8");

  // Versiyon satırını bul ve güncelle
  const versionLineRegex =
    /<h5 className="footer__year">versiyon \d+\.\d+\.\d+<\/h5>/;
  const newVersionLine = `<h5 className="footer__year">versiyon ${newVersion}</h5>`;

  if (versionLineRegex.test(footerContent)) {
    footerContent = footerContent.replace(versionLineRegex, newVersionLine);
    fs.writeFileSync(footerPath, footerContent);
    console.log(`✅ footer.tsx güncellendi: versiyon ${newVersion}`);
  } else {
    console.warn("⚠️  Uyarı: footer.tsx içinde versiyon satırı bulunamadı!");
  }

  console.log("\n🎉 Versiyon güncelleme tamamlandı!");
  console.log(`📦 Yeni versiyon: ${newVersion}`);
} catch (error) {
  console.error("❌ Hata:", error.message);
  process.exit(1);
}
