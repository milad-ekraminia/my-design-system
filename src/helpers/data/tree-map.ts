export const treeMapProvinces = [
  {
    x: "Diyarbakır(8k)",
    y: 600,
  },
  {
    x: "Batman(120)",
    y: 149,
  },
  {
    x: "Siirt(100)",
    y: 184,
  },
  {
    x: "Şırnak(8k)",
    y: 55,
  },
  {
    x: "Mardin(2k)",
    y: 84,
  },
  {
    x: "Şanlıurfa(2k)",
    y: 31,
  },
];

export const sanliurfaDistricts = [
  { x: "Akçakale(5k)", y: 320 },
  { x: "Birecik(3k)", y: 210 },
  { x: "Bozova(2k)", y: 180 },
  { x: "Ceylanpınar(4k)", y: 275 },
  { x: "Eyyübiye(6k)", y: 450 },
  { x: "Halfeti(1k)", y: 95 },
  { x: "Haliliye(7k)", y: 510 },
  { x: "Harran(2k)", y: 160 },
  { x: "Hilvan(1k)", y: 120 },
  { x: "Karaköprü(5k)", y: 330 },
  { x: "Siverek(8k)", y: 600 },
  { x: "Suruç(3k)", y: 200 },
  { x: "Viranşehir(7k)", y: 520 },
];

export const diyarbakirDistricts = [
  { x: "Bağlar(10k)", y: 750 },
  { x: "Bismil(7k)", y: 520 },
  { x: "Çermik(3k)", y: 250 },
  { x: "Çınar(4k)", y: 310 },
  { x: "Çüngüş(1k)", y: 120 },
  { x: "Dicle(2k)", y: 180 },
  { x: "Eğil(2.5k)", y: 190 },
  { x: "Ergani(6k)", y: 480 },
  { x: "Hani(2k)", y: 175 },
  { x: "Hazro(1.5k)", y: 140 },
  { x: "Kayapınar(8k)", y: 600 },
  { x: "Kocaköy(1k)", y: 100 },
  { x: "Kulp(3k)", y: 260 },
  { x: "Lice(2.5k)", y: 210 },
  { x: "Silvan(5k)", y: 400 },
  { x: "Sur(9k)", y: 680 },
  { x: "Yenişehir(10k)", y: 750 },
];

export const mardinDistricts = [
  { x: "Artuklu(12k)", y: 850 },
  { x: "Dargeçit(4k)", y: 310 },
  { x: "Derik(3k)", y: 250 },
  { x: "Kızıltepe(15k)", y: 1100 },
  { x: "Mazıdağı(2k)", y: 170 },
  { x: "Midyat(6k)", y: 460 },
  { x: "Nusaybin(8k)", y: 600 },
  { x: "Ömerli(1.5k)", y: 130 },
  { x: "Savur(1k)", y: 95 },
  { x: "Yeşilli(3k)", y: 220 },
];

export const batmanDistricts = [
  { x: "Beşiri(4k)", y: 310 },
  { x: "Gercüş(2k)", y: 180 },
  { x: "Hasankeyf(1k)", y: 120 },
  { x: "Kozluk(3k)", y: 230 },
  { x: "Sason(2k)", y: 150 },
  { x: "Merkez(18k)", y: 1350 },
];

export const siirtDistricts = [
  { x: "Baykan(3k)", y: 220 },
  { x: "Eruh(2k)", y: 170 },
  { x: "Kurtalan(6k)", y: 460 },
  { x: "Pervari(1.5k)", y: 130 },
  { x: "Şirvan(3.5k)", y: 260 },
  { x: "Tillo(1k)", y: 90 },
  { x: "Merkez(10k)", y: 750 },
];

export const sirnakDistricts = [
  { x: "Beytüşşebap(2k)", y: 150 },
  { x: "Cizre(10k)", y: 750 },
  { x: "Güçlükonak(1k)", y: 90 },
  { x: "İdil(4k)", y: 300 },
  { x: "Silopi(7k)", y: 520 },
  { x: "Uludere(2k)", y: 180 },
  { x: "Merkez(15k)", y: 1100 },
];
export const orgChart = {
  name: "BABH",
  type: "main",
  typeName: "OG",
  attributes: {
    orgStatus: "active",
    energyType: "pending",
  },
  children: [
    {
      name: "BABH3",
      type: "main",
      typeName: "OG",
      attributes: {
        orgStatus: "active",
        energyType: "off",
      },
      children: [
        {
          name: "BABH2",
          type: "primary",
          typeName: "OG",
          attributes: {
            orgStatus: "active",
            energyType: "on",
          },
          children: [
            {
              name: "BABH2",
              type: "primary",
              typeName: "OG",
              attributes: {
                orgStatus: "active",
                energyType: "pending",
              },
            },
            {
              name: "BABH2",
              type: "primary",
              typeName: "OG",
              attributes: {
                orgStatus: "active",
                energyType: "pending",
              },
            },
          ],
        },
        {
          name: "BABH1",
          type: "primary",
          typeName: "OG",
          attributes: {
            orgStatus: "active",
            energyType: "pending",
          },
        },
        {
          name: "BABH3",
          type: "primary",
          typeName: "OG",
          attributes: {
            orgStatus: "active",
            energyType: "pending",
          },
        },
        {
          name: "BABH6",
          type: "primary",
          typeName: "OG",
          attributes: {
            orgStatus: "deactive",
            energyType: "pending",
          },
          children: [
            {
              name: "TAD593H3",
              type: "secondary",
              typeName: "AG",
              attributes: {
                orgStatus: "active",
                energyType: "off",
              },
            },
          ],
        },
        {
          name: "BABH4",
          type: "primary",
          typeName: "OG",
          attributes: {
            orgStatus: "deactive",
            energyType: "pending",
          },
          children: [
            {
              name: "BABH4",
              type: "primary",
              typeName: "OG",
              attributes: {
                orgStatus: "active",
                energyType: "on",
              },
            },
            {
              name: "BABH4",
              type: "primary",
              typeName: "OG",
              attributes: {
                orgStatus: "active",
                energyType: "on",
              },
              children: [
                {
                  name: "BABH4",
                  type: "primary",
                  typeName: "OG",
                  attributes: {
                    orgStatus: "active",
                    energyType: "on",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
