import { TFunction } from "i18next";
import { dateFormater } from "../format-data";
import { SourceSystems } from "@/definitions/enum";

export const outageTreeDetailsTabs = [
  {
    title: "DETAY",
    value: "data",
    id: 1,
  },
  {
    title: "BİRLEŞTİRİLMİŞ KESİNTİLER",
    value: "interruptions",
    id: 2,
  },
  {
    title: "BİLDİRİMLER",
    value: "notifications",
    id: 3,
  },
  {
    title: "İZLEYEN CİHAZLAR",
    value: "devices",
    id: 4,
  },
];
export const detailInteruptionColumn = (
  handleRowClick: (rowData: number, type: string) => void,
  NodeElementHandler: (rowData: number, type: string) => void,
  sliceData: any
) => [
  {
    header: "Kesinti Numarası",
    accessorKey: "outageId",
    flex: "unset",
    size: 200,
    cell: ({ getValue }: any) => (
      <button
        className="outage-document-cell"
        onClick={() => handleRowClick(getValue(), "outage")}
        style={{
          cursor: "pointer",
          color: "blue",
          background: "none",
          fontSize: "16px",
          textDecorationLine: "underline",
        }}
      >
        <span>{getValue()}</span>
      </button>
    ),
  },

  {
    header: "Birleştiği Kesinti Numarası",
    accessorKey: "mergedOutageId",
    flex: "unset",
    size: 200,
  },

  {
    header: "Başlangıç Zamanı",
    accessorKey: "startDateTime",
    flex: "unset",
    size: 150,
    cell: (info: any) => {
      const raw = info.getValue();
      if (!raw) return "-";

      return dateFormater(raw);
    },
  },
  {
    header: "Bitiş Tarihi",
    accessorKey: "endDateTime",
    flex: "unset",
    size: 150,
    cell: (info: any) => {
      const raw = info.getValue();
      if (!raw) return "-";

      return dateFormater(raw);
    },
  },
  {
    header: "OMP Numarası",
    accessorKey: "ompId",
    flex: "unset",
    size: 100,
  },
  {
    header: "OMP Adı",
    accessorKey: "ompName",
    flex: "unset",
    size: 100,
  },
  {
    header: "Birleşme Tipi",
    accessorKey: "outageStatusType",
    flex: "unset",
    size: 100,
  },
  {
    header: "CBS ID",
    accessorKey: "cbsId",
    flex: "unset",
    size: 150,
  },
  {
    header: "",
    accessorKey: "action",
    flex: "unset",
    size: 150,
    cell: ({ row }: any) => {
      const rowData = row.original;
      return (
        <button
          className="outage-document-cell"
          onClick={() => {
            NodeElementHandler(rowData.outageId, "markedOutage");
          }}
          style={{
            cursor: "pointer",
            color: "#175CD3",
            background: "none",
            fontSize: "14px",
            fontWeight: "600",
          }}
          disabled={sliceData?.find((item: any) => {
            return item == row.ompName;
          })}
        >
          Kesintiyi göster
        </button>
      );
    },
  },
];
export const notificationTabColumn = (
  handleRowClick: (id: any, rowData: any, type: string) => void,
  t: TFunction,
  NodeElementHandler: (rowData: number, type: string) => void,
  sliceData: any
) => [
  {
    header: "Bildirim Numarası",
    accessorKey: "notificationId",
    flex: "unset",
    cell: ({ row }: any) => {
      const info = row.original;

      return (
        <button
          className="outage-document-cell"
          onClick={() =>
            handleRowClick(info?.notificationId, info, "notification")
          }
          style={{
            cursor: "pointer",
            color: "blue",
            background: "none",
            fontSize: "16px",
            textDecorationLine: "underline",
          }}
        >
          <span>{info?.notificationId}</span>
        </button>
      );
    },
  },

  {
    header: "Kesinti Numarası",
    accessorKey: "outageId",
    flex: "unset",
    cell: ({ row }: any) => {
      const info = row.original;

      return (
        <button
          className="outage-document-cell"
          onClick={() => handleRowClick(info, info, "outage")}
          style={{
            cursor: "pointer",
            color: "blue",
            background: "none",
            fontSize: "16px",
            textDecorationLine: "underline",
          }}
        >
          <span>{info?.outageId}</span>
        </button>
      );
    },
  },

  {
    header: "Bildirim Zamanı",
    accessorKey: "startDateTime",
    flex: "unset",
    size: 150,
    cell: (info: any) => {
      const raw = info.getValue();
      if (!raw) return "-";

      return dateFormater(raw);
    },
  },
  {
    header: "Bildirimin Kaynağı",
    accessorKey: "sourceSystemId",
    flex: "unset",
    size: 150,
    cell: ({ row }: any) => {
      const sourceSystem = SourceSystems[row.original.sourceSystemId];
      return (
        <>
          {sourceSystem
            ? t(`Enum.${sourceSystem}`, { defaultValue: sourceSystem })
            : "-"}
        </>
      );
    },
  },
  // {
  //   header: "İl",
  //   accessorKey: "city",
  //   flex: "unset",
  //   size: 100,
  // },
  // {
  //   header: "İlçe",
  //   accessorKey: "district",
  //   flex: "unset",
  //   size: 100,
  // },
  // {
  //   header: "Mahalle ",
  //   accessorKey: "neighborhood",
  //   flex: "unset",
  //   size: 100,
  // },

  {
    header: "OMP Adı",
    accessorKey: "ompName",
    flex: "unset",
    size: 200,
  },
  {
    header: "Tesisat Numarası",
    accessorKey: "installationId",
    flex: "unset",
    size: 200,
  },
  {
    header: "Enerji Durumu",
    accessorKey: "energyState",
    flex: "unset",
    size: 100,
  },
  {
    header: "CBS ID",
    accessorKey: "cbsId",
    flex: "unset",
    size: 250,
  },
  {
    header: "",
    accessorKey: "action",
    flex: "unset",
    size: 150,
    cell: ({ row }: any) => {
      const rowData = row.original;
      return (
        <button
          className="outage-document-cell"
          onClick={() => NodeElementHandler(rowData, "markedNotification")}
          style={{
            cursor: "pointer",
            color: "#175CD3",
            background: "none",
            fontSize: "14px",
            fontWeight: "600",
          }}
          disabled={sliceData?.find((item: any) => {
            return item == row.ompName;
          })}
        >
          Bildirimi Göster
        </button>
      );
    },
  },
];
export const devicesTabColumn = (
  NodeElementHandler: (rowData: number, type: string) => void,
  sliceData: any
) => [
  {
    header: "Cihaz Seri Numarası",
    accessorKey: "sourceSystemDeviceId",
    flex: "unset",
    size: 200,
  },

  {
    header: "OMP Numarası",
    accessorKey: "ompId",
    flex: "unset",
    size: 200,
  },

  {
    header: "OMP Adı",
    accessorKey: "ompName",
    flex: "unset",
    size: 150,
  },
  {
    header: "CBS ID",
    accessorKey: "cbsId",
    flex: "unset",
    size: 150,
  },
  {
    header: "Kaynak Sistem",
    accessorKey: "sourceSystemId",
    flex: "unset",
    size: 150,
  },
  {
    header: "Enerji Gitti Bildirimi",
    accessorKey: "isIncomingFalse",
    flex: "unset",
    size: 150,
  },
  {
    header: "Enerji Geldi Bildirimi",
    accessorKey: "isIncomingTrue",
    flex: "unset",
    size: 150,
  },
  {
    header: "Periyodik Sorgu",
    accessorKey: "isCesData",
    flex: "unset",
    size: 150,
  },
  {
    header: "",
    accessorKey: "action",
    flex: "unset",
    size: 150,
    cell: ({ row }: any) => {
      const rowData = row.original;
      return (
        <button
          className="outage-document-cell"
          onClick={() => NodeElementHandler(rowData, "markedDevice")}
          style={{
            cursor: "pointer",
            color: "#175CD3",
            background: "none",
            fontSize: "14px",
            fontWeight: "600",
          }}
          disabled={sliceData?.find((item: any) => {
            return item == row.ompName;
          })}
        >
          Cihazı Göster
        </button>
      );
    },
  },
];
export const detailControllsColumn = (
  NodeElementHandler: (rowData: number, type: string) => void,
  sliceData: any
) => [
  {
    header: "Cihaz Seri Numarası",
    accessorKey: "sourceSystemDeviceId",
    flex: "unset",
    // size: 200,
  },

  {
    header: "Isteğin Atıldığı zaman",
    accessorKey: "ompId",
    flex: "unset",
    // size: 200,
  },

  {
    header: "Cevabın Alındığı zaman",
    accessorKey: "ompName",
    flex: "unset",
    size: 170,
  },
  {
    header: "Durum",
    accessorKey: "cbsId",
    flex: "unset",
    size: 50,
  },
  {
    header: "Açıklama",
    accessorKey: "sourceSystemId",
    flex: "unset",
    size: 50,
  },
  {
    header: "Bildirim Numarası",
    accessorKey: "isIncomingFalse",
    flex: "unset",
    // size: 150,
  },
  {
    header: "Geliş Kanalı",
    accessorKey: "isIncomingTrue",
    flex: "unset",
    size: 80,
  },
  {
    header: "Bildirim Tipi",
    accessorKey: "isCesData",
    flex: "unset",
    size: 80,
  },
  {
    header: "",
    accessorKey: "action",
    flex: "unset",
    size: 80,
    cell: ({ row }: any) => {
      const rowData = row.original;
      return (
        <button
          className="outage-document-cell"
          onClick={() => NodeElementHandler(rowData, "markedDevice")}
          style={{
            cursor: "pointer",
            color: "#175CD3",
            background: "none",
            fontSize: "14px",
            fontWeight: "600",
          }}
          disabled={sliceData?.find((item: any) => {
            return item == row.ompName;
          })}
        >
          Noktayı göster
        </button>
      );
    },
  },
];
