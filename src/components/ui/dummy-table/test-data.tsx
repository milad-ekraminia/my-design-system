import { ColumnDef } from "@tanstack/react-table";

export type KesintiRow = {
  kesintiKodu: string;
  kademe: string;
  il: string;
  ilce: string;
  sebekeTipi: string;
  sebekeKodu: string;
  kesintiKokNedeni: string;
  sinif_kaynağa: string;
  sinif_süreye: string;
  sinif_sebebe: string;
  sinif_bildirime: string;
  baslama: string; // ISO datetime or formatted
  sonaErme: string;
  kesintiSuresiSaat: number;

  // Affected users (9) — OG / AG × Mesken, Tarımsal Sulama, Ticarethane, Sanayi
  users_og_mesken: number;
  users_ag_mesken: number;
  users_og_tarim: number;
  users_ag_tarim: number;
  users_og_ticaret: number;
  users_ag_ticaret: number;
  users_og_sanayi: number;
  users_ag_sanayi: number;

  // Energy not delivered (10) — OG / AG × Mesken, Tarımsal Sulama, Ticarethane, Sanayi (kWh)
  energy_og_mesken: number;
  energy_ag_mesken: number;
  energy_og_tarim: number;
  energy_ag_tarim: number;
  energy_og_ticaret: number;
  energy_ag_ticaret: number;
  energy_og_sanayi: number;
  energy_ag_sanayi: number;

  // Total not delivered (11)
  total_not_delivered_kwh: number;
};

export const kesintiColumns: ColumnDef<KesintiRow>[] = [
  {
    header: "Kesinti Kodu (1)",
    accessorKey: "kesintiKodu",
    meta: { vertical: true },
  },
  { header: "KADEME (2)", accessorKey: "kademe", meta: { vertical: true } },
  {
    header: "Kesintinin Yeri (3)",
    columns: [
      { header: "İL (3A)", accessorKey: "il", meta: { vertical: true } },
      { header: "İLÇE (3B)", accessorKey: "ilce", meta: { vertical: true } },
      {
        header: "Şebeke Unsuru Tipi (3C)",
        accessorKey: "sebekeTipi",
        meta: { vertical: true },
      },
      {
        header: "Şebeke Unsuru Kodu (3D)",
        accessorKey: "sebekeKodu",
        meta: { vertical: true },
      },
    ],
  },
  {
    header: "Kesinti Kök Nedeni (4)",
    accessorKey: "kesintiKokNedeni",
    meta: { vertical: true },
  },
  {
    header: "Kesintinin Sınıfı (5)",
    columns: [
      {
        header: "Kaynağa Göre (5A)",
        accessorKey: "sinif_kaynağa",
        meta: { vertical: true },
      },
      {
        header: "Süreye Göre (5B)",
        accessorKey: "sinif_süreye",
        meta: { vertical: true },
      },
      {
        header: "Sebebe Göre (5C)",
        accessorKey: "sinif_sebebe",
        meta: { vertical: true },
      },
      {
        header: "Bildirime Göre (5D)",
        accessorKey: "sinif_bildirime",
        meta: { vertical: true },
      },
    ],
  },
  {
    header: "Kesintinin Başlama Tarih ve Zamanı (6)",
    accessorKey: "baslama",
    meta: { vertical: true },
  },
  {
    header: "Kesintinin Sona Erme Tarih ve Zamanı (7)",
    accessorKey: "sonaErme",
    meta: { vertical: true },
  },
  {
    header: "Kesinti Süresi (Saat) (8)",
    accessorKey: "kesintiSuresiSaat",
    meta: { vertical: true },
  },

  {
    header: "Kesintiden Etkilenen Kullanıcılar (9)",
    // two groups OG and AG, each with 4 categories
    columns: [
      {
        header: "OG", meta: { vertical: true },
        columns: [
          { header: "Mesken", accessorKey: "users_og_mesken" , meta: { vertical: true }},
          { header: "Tarımsal Sulama", accessorKey: "users_og_tarim", meta: { vertical: true } },
          { header: "Ticarethane", accessorKey: "users_og_ticaret", meta: { vertical: true } },
          { header: "Sanayi", accessorKey: "users_og_sanayi" , meta: { vertical: true }},
        ],
      },
      {
        header: "AG", meta: { vertical: true },
        columns: [
          { header: "Mesken", accessorKey: "users_ag_mesken", meta: { vertical: true } },
          { header: "Tarımsal Sulama", accessorKey: "users_ag_tarim", meta: { vertical: true } },
          { header: "Ticarethane", accessorKey: "users_ag_ticaret", meta: { vertical: true } },
          { header: "Sanayi", accessorKey: "users_ag_sanayi", meta: { vertical: true } },
        ],
      },
    ],
  },

  {
    header: "Dağıtılmayan Enerji (kWh) (10)",
    columns: [
      {
        header: "OG",
        columns: [
          { header: "Mesken", accessorKey: "energy_og_mesken", meta: { vertical: true } },
          { header: "Tarımsal Sulama", accessorKey: "energy_og_tarim", meta: { vertical: true } },
          { header: "Ticarethane", accessorKey: "energy_og_ticaret", meta: { vertical: true } },
          { header: "Sanayi", accessorKey: "energy_og_sanayi", meta: { vertical: true } },
        ],
      },
      {
        header: "AG",
        columns: [
          { header: "Mesken", accessorKey: "energy_ag_mesken", meta: { vertical: true } },
          { header: "Tarımsal Sulama", accessorKey: "energy_ag_tarim" , meta: { vertical: true }},
          { header: "Ticarethane", accessorKey: "energy_ag_ticaret", meta: { vertical: true } },
          { header: "Sanayi", accessorKey: "energy_ag_sanayi", meta: { vertical: true } },
        ],
      },
    ],
  },

  {
    header: "Toplam Dağıtılmayan Enerji (kWh) (11)",
    accessorKey: "total_not_delivered_kwh", meta: { vertical: true }
  },
];

export const kesintiData: KesintiRow[] = [
  {
    kesintiKodu: "K-0001",
    kademe: "1",
    il: "İstanbul",
    ilce: "Kadıköy",
    sebekeTipi: "OG",
    sebekeKodu: "OG-123",
    kesintiKokNedeni: "Hava Koşulları",
    sinif_kaynağa: "Kaynak-A",
    sinif_süreye: "Kısa",
    sinif_sebebe: "Ağaç Teması",
    sinif_bildirime: "Abone",
    baslama: "2025-10-18T08:20:00",
    sonaErme: "2025-10-18T12:30:00",
    kesintiSuresiSaat: 4.17,

    users_og_mesken: 120,
    users_ag_mesken: 200,
    users_og_tarim: 5,
    users_ag_tarim: 8,
    users_og_ticaret: 12,
    users_ag_ticaret: 15,
    users_og_sanayi: 2,
    users_ag_sanayi: 3,

    energy_og_mesken: 150.5,
    energy_ag_mesken: 220.0,
    energy_og_tarim: 12.3,
    energy_ag_tarim: 18.0,
    energy_og_ticaret: 45.0,
    energy_ag_ticaret: 60.0,
    energy_og_sanayi: 300.0,
    energy_ag_sanayi: 400.0,

    total_not_delivered_kwh: 1206.8,
  },
  {
    kesintiKodu: "K-0002",
    kademe: "2",
    il: "Ankara",
    ilce: "Çankaya",
    sebekeTipi: "AG",
    sebekeKodu: "AG-987",
    kesintiKokNedeni: "Ekip Çalışması",
    sinif_kaynağa: "Kaynak-B",
    sinif_süreye: "Orta",
    sinif_sebebe: "Arıza",
    sinif_bildirime: "Kurumsal",
    baslama: "2025-10-18T09:10:00",
    sonaErme: "2025-10-18T14:40:00",
    kesintiSuresiSaat: 5.5,

    users_og_mesken: 80,
    users_ag_mesken: 320,
    users_og_tarim: 0,
    users_ag_tarim: 10,
    users_og_ticaret: 6,
    users_ag_ticaret: 25,
    users_og_sanayi: 1,
    users_ag_sanayi: 5,

    energy_og_mesken: 110.0,
    energy_ag_mesken: 330.0,
    energy_og_tarim: 0,
    energy_ag_tarim: 25.0,
    energy_og_ticaret: 20.0,
    energy_ag_ticaret: 80.0,
    energy_og_sanayi: 50.0,
    energy_ag_sanayi: 200.0,

    total_not_delivered_kwh: 915.0,
  },
  {
    kesintiKodu: "K-0002",
    kademe: "2",
    il: "Ankara",
    ilce: "Çankaya",
    sebekeTipi: "AG",
    sebekeKodu: "AG-987",
    kesintiKokNedeni: "Ekip Çalışması",
    sinif_kaynağa: "Kaynak-B",
    sinif_süreye: "Orta",
    sinif_sebebe: "Arıza",
    sinif_bildirime: "Kurumsal",
    baslama: "2025-10-18T09:10:00",
    sonaErme: "2025-10-18T14:40:00",
    kesintiSuresiSaat: 5.5,

    users_og_mesken: 80,
    users_ag_mesken: 320,
    users_og_tarim: 0,
    users_ag_tarim: 10,
    users_og_ticaret: 6,
    users_ag_ticaret: 25,
    users_og_sanayi: 1,
    users_ag_sanayi: 5,

    energy_og_mesken: 110.0,
    energy_ag_mesken: 330.0,
    energy_og_tarim: 0,
    energy_ag_tarim: 25.0,
    energy_og_ticaret: 20.0,
    energy_ag_ticaret: 80.0,
    energy_og_sanayi: 50.0,
    energy_ag_sanayi: 200.0,

    total_not_delivered_kwh: 915.0,
  },
  {
    kesintiKodu: "K-0002",
    kademe: "2",
    il: "Ankara",
    ilce: "Çankaya",
    sebekeTipi: "AG",
    sebekeKodu: "AG-987",
    kesintiKokNedeni: "Ekip Çalışması",
    sinif_kaynağa: "Kaynak-B",
    sinif_süreye: "Orta",
    sinif_sebebe: "Arıza",
    sinif_bildirime: "Kurumsal",
    baslama: "2025-10-18T09:10:00",
    sonaErme: "2025-10-18T14:40:00",
    kesintiSuresiSaat: 5.5,

    users_og_mesken: 80,
    users_ag_mesken: 320,
    users_og_tarim: 0,
    users_ag_tarim: 10,
    users_og_ticaret: 6,
    users_ag_ticaret: 25,
    users_og_sanayi: 1,
    users_ag_sanayi: 5,

    energy_og_mesken: 110.0,
    energy_ag_mesken: 330.0,
    energy_og_tarim: 0,
    energy_ag_tarim: 25.0,
    energy_og_ticaret: 20.0,
    energy_ag_ticaret: 80.0,
    energy_og_sanayi: 50.0,
    energy_ag_sanayi: 200.0,

    total_not_delivered_kwh: 915.0,
  },
  {
    kesintiKodu: "K-0002",
    kademe: "2",
    il: "Ankara",
    ilce: "Çankaya",
    sebekeTipi: "AG",
    sebekeKodu: "AG-987",
    kesintiKokNedeni: "Ekip Çalışması",
    sinif_kaynağa: "Kaynak-B",
    sinif_süreye: "Orta",
    sinif_sebebe: "Arıza",
    sinif_bildirime: "Kurumsal",
    baslama: "2025-10-18T09:10:00",
    sonaErme: "2025-10-18T14:40:00",
    kesintiSuresiSaat: 5.5,

    users_og_mesken: 80,
    users_ag_mesken: 320,
    users_og_tarim: 0,
    users_ag_tarim: 10,
    users_og_ticaret: 6,
    users_ag_ticaret: 25,
    users_og_sanayi: 1,
    users_ag_sanayi: 5,

    energy_og_mesken: 110.0,
    energy_ag_mesken: 330.0,
    energy_og_tarim: 0,
    energy_ag_tarim: 25.0,
    energy_og_ticaret: 20.0,
    energy_ag_ticaret: 80.0,
    energy_og_sanayi: 50.0,
    energy_ag_sanayi: 200.0,

    total_not_delivered_kwh: 915.0,
  },
];
