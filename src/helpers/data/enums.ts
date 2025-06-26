export const StationSubType = [
  {
    id: 1,
    eng: "Stepdown Substation(SS)",
    tr: "İndirici Merkez (IM)",
  },
  {
    id: 2,
    eng: "Distribution Substation(DS)",
    tr: "Dağıtıcı Merkez (DM)",
  },
  {
    id: 3,
    eng: "Substation",
    tr: "Trafo Merkezi (TM)",
  },
  {
    id: 4,
    eng: "KOK",
    tr: "KÖK",
  },
];

export const OutageTypesEnum = [
  {
    id: 1,
    eng: "Planned",
    tr: "Planlı",
  },
  {
    id: 2,
    eng: "Unplanned",
    tr: "Plansız",
  },
];
export const SubjectTypes = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Subscriber Cable Fault",
    tr: "Abone Kablo Arızası",
  },
  {
    id: 2,
    eng: "Wire Break From Pole To House",
    tr: "Direkten Haneye Giden Tel Kopuk",
  },
  {
    id: 3,
    eng: "Cable Fault",
    tr: "Kablo Arızası",
  },
  {
    id: 4,
    eng: "Large Scale Failures",
    tr: "Büyük Kapsam Arızalar",
  },
  {
    id: 5,
    eng: "Meter Arc Smoke",
    tr: "Sayaçta Ark Duman Oluşması",
  },
  {
    id: 6,
    eng: "No Electricity In Building",
    tr: "Binada Elektrik Yok",
  },
  {
    id: 7,
    eng: "Object Fell On Wires",
    tr: "Tellerin Üzerine Cisim Düştü",
  },
  {
    id: 8,
    eng: "Fire From Transformer",
    tr: "Trafodan Ateş Çıkıyor",
  },
  {
    id: 9,
    eng: "Arc On Pole",
    tr: "Direkte Ark Oluşması",
  },
  {
    id: 10,
    eng: "General Fault",
    tr: "Genel Arıza",
  },
  {
    id: 11,
    eng: "Conductor Entanglement",
    tr: "İletken Dolanması",
  },
  {
    id: 12,
    eng: "Insulator Explosion",
    tr: "İzolatör Patladı",
  },
  {
    id: 13,
    eng: "Pole Damage Or Bent",
    tr: "Direkte Hasar-Eğilme Olması",
  },
  {
    id: 14,
    eng: "Arc In Panel",
    tr: "Panoda Ark Oluşması",
  },
  {
    id: 15,
    eng: "Fire From Panel",
    tr: "Panodan Ateş Çıkıyor",
  },
  {
    id: 16,
    eng: "Transformer Fault",
    tr: "Trafo Arızası",
  },
  {
    id: 17,
    eng: "Tsuis",
    tr: "Tsuis",
  },
  {
    id: 18,
    eng: "Voltage Drop",
    tr: "Gerilim Düştü",
  },
  {
    id: 19,
    eng: "Phase Loss Single Phase",
    tr: "Faz Eksikliği Tek Faz",
  },
  {
    id: 20,
    eng: "Wire Explosion",
    tr: "Tellerde Patlama Oldu",
  },
  {
    id: 21,
    eng: "Partial Electricity In Building",
    tr: "Binanın Bir Kısmında Elektrik Yok",
  },
  {
    id: 22,
    eng: "Transformer Explosion",
    tr: "Trafoda Patlama Oldu",
  },
  {
    id: 23,
    eng: "Pole Collapsed",
    tr: "Direk Devrilmesi",
  },
  {
    id: 24,
    eng: "No Electricity At Home",
    tr: "Evde Elektrik Yok",
  },
  {
    id: 25,
    eng: "Voltage Rise",
    tr: "Gerilim Yükseldi",
  },
  {
    id: 26,
    eng: "Wire Break",
    tr: "Tel Kopuk",
  },
  {
    id: 27,
    eng: "Theft",
    tr: "Hırsızlık",
  },
  {
    id: 28,
    eng: "Other Fault",
    tr: "Diğer-Arıza",
  },
  {
    id: 29,
    eng: "No Electricity In Area",
    tr: "Çevrede Elektrik Yok",
  },
  {
    id: 30,
    eng: "No Electricity In Neighborhood",
    tr: "Mahallede Elektrik Yok",
  },
];

export const PriorityTypes = [
  {
    id: 1,
    eng: "Critical",
    tr: "Kritik",
  },
  {
    id: 2,
    eng: "High",
    tr: "Yüksek",
  },
  {
    id: 3,
    eng: "Medium",
    tr: "Orta",
  },
  {
    id: 4,
    eng: "Low",
    tr: "Düşük",
  },
];

export const PlannedStatusTypes = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Pending Approval",
    tr: "Onay Bekliyor",
  },
  {
    id: 2,
    eng: "Approved",
    tr: "Onaylandı",
  },
  {
    id: 3,
    eng: "Started",
    tr: "Basladı",
  },
  {
    id: 4,
    eng: "Completed",
    tr: "Tamamlandı",
  },
  {
    id: 5,
    eng: "Canceled",
    tr: "İptal Edildi",
  },
];

export const PlannedReasonTypes = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "First And Second Level Maintenance",
    tr: "Birinci Ve İkinci Seviye Bakim",
  },
  {
    id: 2,
    eng: "Third Level Maintenance",
    tr: "Üçüncü Seviye Bakım",
  },
  {
    id: 3,
    eng: "Contractor Facility Works",
    tr: "Yüklenici Tesis İşleri ",
  },
  {
    id: 4,
    eng: "TEİAS Company Outage Requests",
    tr: "TEIAŞ Kesinti Talepleri",
  },
  {
    id: 5,
    eng: "Substation Ket Works",
    tr: "Trafo Alet İşleri",
  },
  {
    id: 6,
    eng: "Third Party Outage Requests",
    tr: "Üçüncü Şahıs Kesinti Talepleri",
  },
  {
    id: 7,
    eng: "Relay Automation Works",
    tr: "Röle Otomasyon İşleri",
  },
  {
    id: 8,
    eng: "OSOS Field Operation Requests",
    tr: "OSOS Saha Operasyon Talepleri",
  },
];

export const WorkForceStatusTypes = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Work Order Opened",
    tr: "İş Emri Açıldı",
  },
  {
    id: 2,
    eng: "Undertaken",
    tr: "Üstlenildi",
  },
  {
    id: 3,
    eng: "On The Road",
    tr: "Yolda",
  },
  {
    id: 4,
    eng: "Started",
    tr: "Başladı",
  },
  {
    id: 5,
    eng: "Completed",
    tr: "Tamamlandı",
  },
  {
    id: 6,
    eng: "Canceled",
    tr: "İptal Edildi",
  },
];

export const MessageChannelTypes = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "SMS",
    tr: "SMS",
  },
  {
    id: 2,
    eng: "Mail",
    tr: "E-mail",
  },
  {
    id: 3,
    eng: "PushNotification",
    tr: "Bildirim",
  },
];

export const OutageCauseTypes = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Network Operator",
    tr: "Şebeke Operatörü",
  },
  {
    id: 2,
    eng: "Force Majeure",
    tr: "Mücbir Sebep",
  },
  {
    id: 3,
    eng: "Security",
    tr: "Güvenlik",
  },
  {
    id: 4,
    eng: "External",
    tr: "Harici",
  },
];

export const OutageReasonTypes = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Disconnect Mechanism Adjustment",
    tr: "Ayırıcı Arkı Mekanizma Ayarı",
  },
  {
    id: 2,
    eng: "Capacitor Failure Operation",
    tr: "Kapasitör Arızası Manevra",
  },
  {
    id: 3,
    eng: "High Voltage Conductor Break",
    tr: "OG İletken Kopması",
  },
  {
    id: 4,
    eng: "Low Voltage Conductor Twist",
    tr: "AG İletken Dolanması",
  },
  {
    id: 5,
    eng: "Lighting Ballast Failure Replacement",
    tr: "Aydınlatma Balats Arıza Değişim",
  },
  {
    id: 6,
    eng: "Lighting Fixture Installation Removal",
    tr: "Aydınlatma Armatür Montaj Demontaj",
  },
  {
    id: 7,
    eng: "High Voltage Subscription Connection Cancellation",
    tr: "OG Abonelik Bağlantısı İptali",
  },
  {
    id: 8,
    eng: "Cell Failure",
    tr: "Hücre Arızası",
  },
  {
    id: 9,
    eng: "Low Voltage Terminal Break",
    tr: "AG Klemensten Kopma",
  },
  {
    id: 10,
    eng: "Transformer Switch Operation",
    tr: "TMŞ Açma ",
  },
  {
    id: 11,
    eng: "Busbar Failure",
    tr: "Bara Arızası",
  },
  {
    id: 12,
    eng: "Neutral Fault",
    tr: "Nötr Arızası",
  },
  {
    id: 13,
    eng: "High Voltage Terminal Break",
    tr: "OG Klemensten Kopma",
  },
  {
    id: 14,
    eng: "Circuit Breaker Failure",
    tr: "Kesici Arızalanması",
  },
  {
    id: 15,
    eng: "Low Voltage Sag",
    tr: "AG Sehim Alma",
  },
  {
    id: 16,
    eng: "Low Voltage Subscription Connection Cancellation",
    tr: "AG Abonelik Bağlantısı İptali",
  },
  {
    id: 17,
    eng: "Panel Frame Repair",
    tr: "Pano Karkas Onarımı",
  },
  {
    id: 18,
    eng: "Current Transformer Failure",
    tr: "Akım Transformatörü Arızası ",
  },
  {
    id: 19,
    eng: "High Voltage Cable Head Explosion",
    tr: "OG Kablo Başlık Patlaması",
  },
  {
    id: 20,
    eng: "Current Transformer Replacement Installation Removal",
    tr: "Akım Transformatörü Değişim-Montaj-Demontaj ",
  },
  {
    id: 21,
    eng: "High Voltage Physical Connection Disconnection",
    tr: "OG’de Fiziki Olarak Ayırma Bağlama",
  },
  {
    id: 22,
    eng: "Third Party Interruption Requests",
    tr: "3.Şahıs Kesinti Talepleri",
  },
  {
    id: 23,
    eng: "Panel Short Circuit",
    tr: "Pano Kısa Devre Oluşması",
  },
  {
    id: 24,
    eng: "High Voltage Jumper Break Damage",
    tr: "OG jumper (canper) Kopma-Hasar ",
  },
  {
    id: 25,
    eng: "Conductor Entering Object Clearance",
    tr: "İletken Cisim Mesafesine Girmesi ",
  },
  {
    id: 26,
    eng: "Lighting Contactor Failure Replacement",
    tr: "Aydınlatma Kontaktör Arıza-Değişim ",
  },
  {
    id: 27,
    eng: "Surge Protector Failure",
    tr: "Parafudr Arızalanması",
  },
  {
    id: 28,
    eng: "High Voltage Conductor Twist",
    tr: "OG İletken Dolanması",
  },
  {
    id: 29,
    eng: "Tree Pruning",
    tr: "Ağaç Budaması",
  },
  {
    id: 30,
    eng: "Voltage Transformer Installation Replacement",
    tr: "Gerilim Transformatörü Montaj-Değişim ",
  },
  {
    id: 31,
    eng: "Building Entrance Cable Damage",
    tr: "Yapı Giriş Kablo Hasarı",
  },
  {
    id: 32,
    eng: "High Voltage Fuse Blow Replacement",
    tr: "OG Sigorta Atma Değişim",
  },
  {
    id: 33,
    eng: "Distribution Transformer Failure",
    tr: "Dağıtım Transformatörü Arızalanması ",
  },
  {
    id: 34,
    eng: "High Voltage Conductor Loose Connection Drop",
    tr: "OG İletken Sıkı Bağdan Düşmesi ",
  },
  {
    id: 35,
    eng: "Astronomical Time Relay Installation Removal",
    tr: "Astronomik Zaman Rölesi Montaj-Demontaj",
  },
  {
    id: 36,
    eng: "Adverse Weather Conditions",
    tr: "Elverişsiz Hava Koşulları",
  },
  {
    id: 37,
    eng: "Facility Contractor Works Request",
    tr: "Tesis – Müteahit Çalışmaları ",
  },
  {
    id: 38,
    eng: "External Theft",
    tr: "Dışsal Hırsızlık",
  },
  {
    id: 39,
    eng: "Feed Source Switching",
    tr: "Manevra-Besleme Kaynağının Değiştirilmesi ",
  },
  {
    id: 40,
    eng: "Security",
    tr: "Güvenlik",
  },
  {
    id: 41,
    eng: "Facility Substation Works Request",
    tr: "Tesis- Ket Çalışmaları ",
  },
  {
    id: 42,
    eng: "Vertical Fuse Load Disconnect Failure",
    tr: "Dikey Tip Sigortalı Yük Ayırıcı Arızası ",
  },
  {
    id: 43,
    eng: "OSOS Site Operations Request",
    tr: "OSOS Saha Operasyonları Talepleri ",
  },
  {
    id: 44,
    eng: "Insulator Failure Replacement",
    tr: "İzolatör Hasarı-Değişimi ",
  },
  {
    id: 45,
    eng: "Pole Toppling",
    tr: "Direk Devrilmesi",
  },
  {
    id: 46,
    eng: "Relay Automation Works Request",
    tr: "Röle Otomasyon Çalışmaları ",
  },
  {
    id: 47,
    eng: "External Vehicle Collision",
    tr: "Dışsal Araç Çarpışması",
  },
  {
    id: 48,
    eng: "Disconnect Switch Replacement Installation Removal",
    tr: "Ayırıcı Değişim-Montaj- Demontaj ",
  },
  {
    id: 49,
    eng: "External Third Party Intervention",
    tr: "Dışsal 3.Şahıs Müdahalesi",
  },
  {
    id: 50,
    eng: "Internal Unit Work Requests",
    tr: "Kurum içi diğer Birimler Kesinti Talepleri ",
  },
  {
    id: 51,
    eng: "Transmission System Failures",
    tr: "İletim Sistemi ( TEİAŞ ) Arızaları ",
  },
  {
    id: 52,
    eng: "Observation Detection Data Collection",
    tr: "Gözlem-Tespit-Veri Toplama ",
  },
  {
    id: 53,
    eng: "Surge Protector New Installation Removal",
    tr: "Yeni Parafudr Montajı-Demontajı ",
  },
  {
    id: 54,
    eng: "Low Voltage Conductor Termination Failure",
    tr: "AG Papuçtan Kopma-Papuç Hasarı ",
  },
  {
    id: 55,
    eng: "Lighting Conductor Cable Fault Break",
    tr: "Aydınlatma Kablo-İletken Arızası-Kopması ",
  },
  {
    id: 56,
    eng: "Pole Damage",
    tr: "Direk Hasarı",
  },
  {
    id: 57,
    eng: "Transmission Company Outage Requests",
    tr: "TEİAŞ kesinti talepleri ",
  },
  {
    id: 58,
    eng: "Automatic Fuse Replacement",
    tr: "W-Otomatik Sigorta Değişimi ",
  },
  {
    id: 59,
    eng: "Lighting Pole Installation Removal",
    tr: "Aydınlatma Direk Montaj- Demontaj ",
  },
  {
    id: 60,
    eng: "Special Facility Fault",
    tr: "Özel Tesis Arızası ",
  },
  {
    id: 61,
    eng: "First Second Level Maintenance",
    tr: "1. veya 2. Seviye Bakım",
  },
  {
    id: 62,
    eng: "Lighting Ignitor Failure Replacement",
    tr: "Aydınlatma İgnitör Arızası veya Değişim ",
  },
  {
    id: 63,
    eng: "External CropFires",
    tr: "Dışsal Anız Yangınları",
  },
  {
    id: 64,
    eng: "Panel Replacement",
    tr: "Pano Değişimi",
  },
  {
    id: 65,
    eng: "Transformer Switch Failure Replacement",
    tr: "TMŞ Arızası veya Değişim ",
  },
  {
    id: 66,
    eng: "Cell Replacement Installation Removal",
    tr: "Hücre Değişimi-Montaj-Demontaj ",
  },
  {
    id: 67,
    eng: "Third Level Maintenance Works",
    tr: "3. Seviye Bakım Çalışmaları",
  },
  {
    id: 68,
    eng: "Fault And Risk Preventive Activities",
    tr: "Arıza ve Tehlike Önleyici Faaliyetler ",
  },
  {
    id: 69,
    eng: "Low Voltage Conductor Loose Connection Drop",
    tr: "AG İletken Sıkı Bağdan Düşmesi ",
  },
  {
    id: 70,
    eng: "NH Fuse Blow Replacement",
    tr: "NH Sigorta Atma-Değişim",
  },
  {
    id: 71,
    eng: "High Voltage Sag",
    tr: "OG Sehim Alma ",
  },
  {
    id: 72,
    eng: "Building Cable Damage",
    tr: "Bina Kablo Hasarları",
  },
  {
    id: 73,
    eng: "Facility Failure",
    tr: "Yapı İçi ( Mesken,Ticarethane,Şantiye vs.) Arızalar ",
  },
  {
    id: 74,
    eng: "High Voltage Cable Explosion",
    tr: "OG Kablo Patlaması",
  },
  {
    id: 75,
    eng: "AGC Installation Removal Failure",
    tr: "AGC Montaj-Demontaj Arızalanması",
  },
  {
    id: 76,
    eng: "Low Voltage Conductor Break",
    tr: "AG İletken Kopması ",
  },
  {
    id: 77,
    eng: "Relay Failure",
    tr: "Röle Arızası",
  },
  {
    id: 78,
    eng: "Excavation Road Damage",
    tr: "Kazı Yol Hasarları",
  },
  {
    id: 79,
    eng: "Recloser Replacement Installation Removal",
    tr: "Recloser  Değişim-Montaj-Demontaj ",
  },
  {
    id: 80,
    eng: "High Voltage Connection Disconnection",
    tr: "AG’de Fiziki olarak Bağlama-Ayırma ",
  },
  {
    id: 81,
    eng: "Automatic Fuse Opening",
    tr: "W-Otomatik Sigorta Açma ",
  },
  {
    id: 82,
    eng: "Recloser Temporary Failure",
    tr: "Recloser Geçici Arıza",
  },
  {
    id: 83,
    eng: "Pole Damage Passive Parts",
    tr: "Direk Travers-Konsol vs. Pasif Bölüm Arızaları ",
  },
  {
    id: 84,
    eng: "Circuit Breaker Replacement Installation Removal",
    tr: "Kesici Değişim-Montaj-Demontaj ",
  },
  {
    id: 85,
    eng: "Electrical Leakage In Passive Parts",
    tr: "SDK-Direk- Pasif Bölümler Elekrik Kaçağı olması ",
  },
  {
    id: 86,
    eng: "Low Voltage Terminal Damage",
    tr: "AG Klemens Hasarı ",
  },
  {
    id: 87,
    eng: "Recloser Fault",
    tr: "Recloser Arızası",
  },
  {
    id: 88,
    eng: "Voltage Transformer Failure",
    tr: "Gerilim Transformatörü Arızası ",
  },
  {
    id: 89,
    eng: "Circuit Breaker Temporary Failure",
    tr: "Kesici Geçici Arıza ",
  },
  {
    id: 90,
    eng: "Transformer Load Balancing",
    tr: "Trafo Yük Dengeleme",
  },
];

export const MessageCategorieses = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Planned Planned",
    tr: "Planlı Planlandı",
  },
  {
    id: 2,
    eng: "Planned Started",
    tr: "Planlı Başladı",
  },
  {
    id: 3,
    eng: "Planned Completed",
    tr: "Planlı Tamamlandı",
  },
  {
    id: 4,
    eng: "Planned Updated",
    tr: "Planlı Güncellendi",
  },
  {
    id: 5,
    eng: "Planned Cancelled",
    tr: "Planlı İptal Edildi",
  },
  {
    id: 6,
    eng: "UnPlanned Started",
    tr: "Plansız Başladı",
  },
  {
    id: 7,
    eng: "UnPlanned Completed",
    tr: "Plansız Tamamlandı",
  },
  {
    id: 8,
    eng: "UnPlanned Updated",
    tr: "Plansız Güncellendi",
  },
];

export const TriggerTypes = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Automatic",
    tr: "Otomatik",
  },
  {
    id: 2,
    eng: "Manuel",
    tr: "Manuel",
  },
];

export const OutageStatusTypesEnum = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Open",
    tr: "Açık",
  },
  {
    id: 2,
    eng: "Energized",
    tr: "Enerjilendirildi",
  },
  {
    id: 3,
    eng: "Closed",
    tr: "Kapalı",
  },
  {
    id: 4,
    eng: "Merged To Upper Parent",
    tr: "Üst Atayla Birleştirildi",
  },
  {
    id: 5,
    eng: "Merged To Common Parent",
    tr: "Ortak Atayla Birleştirildi",
  },
  {
    id: 6,
    eng: "Merged By Sub Outage",
    tr: "Alt Kesinti Tarafından Birleştirildi",
  },
  {
    id: 7,
    eng: "Closed By System",
    tr: "Sistem Tarafından Kapatıldı",
  },
  {
    id: 8,
    eng: "Cancelled By User",
    tr: "Kullanıcı Tarafından İptal Edildi",
  },
];

export const OutageEndTypes = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Notification",
    tr: "Bildirim",
  },
  {
    id: 2,
    eng: "Check Energy State",
    tr: "Enerji Durumunu Kontrol Et",
  },
  {
    id: 3,
    eng: "WFM",
    tr: "İş Gücü Yönetimi",
  },
  {
    id: 4,
    eng: "Manuel",
    tr: "Manuel",
  },
];

export const SourceSystemsEnum = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "SCADA",
    tr: "SCADA",
  },
  {
    id: 2,
    eng: "YGVT",
    tr: "YGVT",
  },
  {
    id: 3,
    eng: "OSOS",
    tr: "OSOS",
  },
  {
    id: 4,
    eng: "TFI",
    tr: "TFI",
  },
  {
    id: 5,
    eng: "CALL CENTER",
    tr: "Çağrı Merkezi",
  },
  {
    id: 6,
    eng: "IOT",
    tr: "IOT",
  },
  {
    id: 7,
    eng: "Manual Notification",
    tr: "Manuel Bildirim",
  },
];

export const SourceSystemDeviceTypesEnum = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Customer OSOS",
    tr: "Müşteri OSOS",
  },
  {
    id: 2,
    eng: "Lightning OSOS",
    tr: "Aydınlatma OSOS",
  },
  {
    id: 3,
    eng: "Transformator OSOS",
    tr: "Trafo OSOS",
  },
  {
    id: 4,
    eng: "YGVT",
    tr: "YGVT",
  },
];
export const OsosDeviceType = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 0,
    eng: "Other",
    tr: "Diğer",
  },
  {
    id: 1,
    eng: "Customer OSOS",
    tr: "Müşteri OSOS",
  },
];
export const NotificationTypesEnum = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Notification",
    tr: "Bildirim",
  },
  {
    id: 2,
    eng: "Check Energy State",
    tr: "Enerji Durumunu Kontrol Et",
  },
  {
    id: 3,
    eng: "Sibling Status Check",
    tr: "Kardeşine Sor",
  },
  {
    id: 4,
    eng: "Ask Ancestor",
    tr: "Ataya Sor",
  },
  {
    id: 5,
    eng: "Notification From Frontend",
    tr: "Simülasyon Bildirimi",
  },
  {
    id: 6,
    eng: "Manuel Notification",
    tr: "Manuel Bildirim",
  },
];

export const NotificationStatus = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 0,
    eng: "Unknown",
    tr: "Bilinmiyor",
  },
  {
    id: 1,
    eng: "Waiting",
    tr: "Bekleniyor",
  },
  {
    id: 2,
    eng: "Processing",
    tr: "İşleniyor",
  },
  {
    id: 3,
    eng: "Processed",
    tr: "İşlendi",
  },
  {
    id: 4,
    eng: "Installation Not Exists In Tree",
    tr: "Şebekede karşılığı bulunamadı",
  },
  {
    id: 5,
    eng: "Not Found In Comm Layer",
    tr: "İzleyen cihaz bulunamadı",
  },
  {
    id: 6,
    eng: "Cancel",
    tr: "İptal",
  },
  {
    id: 7,
    eng: "Seperate By User",
    tr: "Kullanıcı tarafından ayırıldı",
  },
];

export const OutageActivityTypes = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Waiting Approvement",
    tr: "Onay Bekleniyor",
  },
  {
    id: 2,
    eng: "Approved",
    tr: "Onaylandı",
  },
  {
    id: 3,
    eng: "Consensus Started",
    tr: "Mutabakat Başladı",
  },
  {
    id: 4,
    eng: "Consensus Finished",
    tr: "Mutabakat Bitti",
  },
  {
    id: 5,
    eng: "Archived",
    tr: "Arşivlendi",
  },
];

export const SourceSystemCategoriesEnum = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "SCADA Systems",
    tr: "SCADA Sistemleri",
  },
  {
    id: 2,
    eng: "Modem Systems",
    tr: "Modem Sistemleri",
  },
  {
    id: 3,
    eng: "CRM Systems",
    tr: "CRM Sistemleri",
  },
  {
    id: 4,
    eng: "Manuel Notification",
    tr: "Manuel Bildirim",
  },
];

export const CheckEnergyStateReason = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Periodic Control",
    tr: "Periyodik Kontrol",
  },
  {
    id: 2,
    eng: "Sibling Status Check",
    tr: "Kardeşine Sor",
  },
  {
    id: 3,
    eng: "Check Manuever",
    tr: "Manevra Kontrol",
  },
  {
    id: 4,
    eng: "Ask Ancestor",
    tr: "Ataya Sor",
  },
];
export const EnergyStates = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: -1,
    eng: "Not Controlled Yet",
    tr: "Kontrol Edilmedi",
  },
  {
    id: 0,
    eng: "Has No Energy",
    tr: "Enerji Gitti",
  },
  {
    id: 1,
    eng: "Has Energy",
    tr: "Enerji Geldi",
  },
];

export const FeedingTypesEnum = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "OG",
    tr: "Orta Gerilim",
  },
  {
    id: 2,
    eng: "AG",
    tr: "Alçak Gerilim",
  },
];
export const OmpStatus = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Active",
    tr: "Aktif",
  },
  {
    id: 0,
    eng: "Passive",
    tr: "Pasif",
  },
];
export const MonitoringSystemStatus = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Active",
    tr: "Aktif",
  },
  {
    id: 0,
    eng: "Passive",
    tr: "Pasif",
  },
];
export const ModemDataType = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 0,
    eng: "Supply",
    tr: "Desteklendi",
  },
  {
    id: 1,
    eng: "Din1",
    tr: "Dijital Giriş 1",
  },
  {
    id: 2,
    eng: "Din2",
    tr: "Dijital Giriş 2",
  },
  {
    id: 3,
    eng: "Din3",
    tr: "Dijital Giriş 3",
  },
  {
    id: 4,
    eng: "Din4",
    tr: "Dijital Giriş 4",
  },
];
export const TreeRequestReason = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 0,
    eng: "Simulation",
    tr: "Simülasyon",
  },
  {
    id: 1,
    eng: "Outage",
    tr: "Kesinti",
  },
  {
    id: 2,
    eng: "Historical Tree",
    tr: "Tarihsel Şebeke",
  },
];
export const ModemEnergyCheckReq = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 0,
    eng: "Has No Energy",
    tr: "Enerji Yok",
  },
  {
    id: 1,
    eng: "Has Energy",
    tr: "Enerji Geldi",
  },
  {
    id: -1,
    eng: "Unknown",
    tr: "Belirsiz",
  },
  {
    id: -2,
    eng: "No Response From Api",
    tr: "Apiden Cevap Yok",
  },
];
export const StationTypeEnum = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Downstream Distribution Center",
    tr: "İndirici Dağıtıcı Merkez",
  },
  {
    id: 2,
    eng: "Transformer Building",
    tr: "Trafo Binası",
  },
  {
    id: 3,
    eng: "Pole Top Transformer",
    tr: "Direk Üstü Trafo",
  },
  {
    id: 4,
    eng: "Field Distribution Box ",
    tr: "Saha Dağıtım Kutusu (SDK)",
  },
  {
    id: 5,
    eng: "Building",
    tr: "Kofre",
  },
  {
    id: 6,
    eng: "Facility ",
    tr: "Tesisat",
  },
];
export const OmpValidity = [
  {
    id: "ıd",
    eng: "eng",
    tr: "tr",
  },
  {
    id: 1,
    eng: "Valid",
    tr: "Geçerli",
  },
  {
    id: 2,
    eng: "Invalid",
    tr: "Geçersiz",
  },
  {
    id: 3,
    eng: "Invalid Installation",
    tr: "GeçersizTesisat",
  },
  {
    id: 4,
    eng: "Equals Zero ",
    tr: "Abone yok",
  },
];
