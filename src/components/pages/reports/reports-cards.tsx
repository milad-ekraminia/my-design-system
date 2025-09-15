import "./reports.scss";
import { ReportCard } from "./report-card";
import { ReportFileSvg } from "@/assets/icons/report-file-svg";
import { ReportFileOutageSvg } from "@/assets/icons/report-file-outage-svg";
import { ReportFileOutageGlobeSvg } from "@/assets/icons/report-file-outage-globe-svg";
import { ReportsHandInHandSvg } from "@/assets/icons/reports-hand-in-hand-svg";
import { ReportsWarningSvg } from "@/assets/icons/reprots-warning-svg";
export const reportsCards = [
  {
    id: 1,
    title: "Tablo-1 Raporları",
    info: "Tablo-1 raporu kesinti kodu, kademe, kesintinin yeri,kesintinin sınıfı, kesinti süresi,kesintinin nedeni, kesintinin bölgesi,etkilenen kullanıcı sayısı ve toplam etkilenme süresi hakkında bilgileri tutar. Kapanan kesintilerin tamamı ile ilgili ilk bilgiyi veren tablodur.",
    Icon: ReportFileSvg,
  },
  {
    id: 2,
    title: "Tablo-5 Raporları",
    info: "Tablo-1 raporu kesinti kodu, kademe, kesintinin yeri,kesintinin sınıfı, kesinti süresi,kesintinin nedeni, kesintinin bölgesi,etkilenen kullanıcı sayısı ve toplam etkilenme süresi hakkında bilgileri tutar. Kapanan kesintilerin tamamı ile ilgili ilk bilgiyi veren tablodur.",
    Icon: ReportFileSvg,
  },
  {
    id: 3,
    title: "Tablo-3 Raporları",
    info: "Tablo-1 raporu kesinti kodu, kademe, kesintinin yeri,kesintinin sınıfı, kesinti süresi,kesintinin nedeni, kesintinin bölgesi,etkilenen kullanıcı sayısı ve toplam etkilenme süresi hakkında bilgileri tutar. Kapanan kesintilerin tamamı ile ilgili ilk bilgiyi veren tablodur.",
    Icon: ReportFileSvg,
  },
  {
    id: 9,
    title: "Tablo-4 Raporları",
    info: "Tablo-1 raporu kesinti kodu, kademe, kesintinin yeri,kesintinin sınıfı, kesinti süresi,kesintinin nedeni, kesintinin bölgesi,etkilenen kullanıcı sayısı ve toplam etkilenme süresi hakkında bilgileri tutar. Kapanan kesintilerin tamamı ile ilgili ilk bilgiyi veren tablodur.",
    Icon: ReportFileSvg,
  },
  {
    id: 4,
    title: "Uzun Süreli Kesinti Tazminat Raporları",
    info: "Tablo-1 raporu kesinti kodu, kademe, kesintinin yeri,kesintinin sınıfı, kesinti süresi,kesintinin nedeni, kesintinin bölgesi,etkilenen kullanıcı sayısı ve toplam etkilenme süresi hakkında bilgileri tutar. Kapanan kesintilerin tamamı ile ilgili ilk bilgiyi veren tablodur.",
    Icon: ReportFileOutageSvg,
  },
  {
    id: 5,
    title: "Yıllık Kesinti Tazminat Raporları",
    info: "Tablo-1 raporu kesinti kodu, kademe, kesintinin yeri,kesintinin sınıfı, kesinti süresi,kesintinin nedeni, kesintinin bölgesi,etkilenen kullanıcı sayısı ve toplam etkilenme süresi hakkında bilgileri tutar. Kapanan kesintilerin tamamı ile ilgili ilk bilgiyi veren tablodur.",

    Icon: ReportFileOutageGlobeSvg,
  },
  {
    id: 6,
    title: "Mutabakatı Yapılan  Kesinti Raporları",
    info: "Tablo-1 raporu kesinti kodu, kademe, kesintinin yeri,kesintinin sınıfı, kesinti süresi,kesintinin nedeni, kesintinin bölgesi,etkilenen kullanıcı sayısı ve toplam etkilenme süresi hakkında bilgileri tutar. Kapanan kesintilerin tamamı ile ilgili ilk bilgiyi veren tablodur.",

    Icon: ReportsHandInHandSvg,
  },
  {
    id: 7,
    title: "CBS Bağlantısallık Raporları",
    info: "Tablo-1 raporu kesinti kodu, kademe, kesintinin yeri,kesintinin sınıfı, kesinti süresi,kesintinin nedeni, kesintinin bölgesi,etkilenen kullanıcı sayısı ve toplam etkilenme süresi hakkında bilgileri tutar. Kapanan kesintilerin tamamı ile ilgili ilk bilgiyi veren tablodur.",

    Icon: ReportsWarningSvg,
  },
];
export const ReportsCards = ({
  setTableData,
}: {
  setTableData: (data: any) => void;
}) => {
  return (
    <div className="reports-cards">
      {reportsCards?.map((item) => (
        <ReportCard key={item.id} item={item} setTableData={setTableData} />
      ))}
    </div>
  );
};
