import { EditTextSvg } from "@/assets/icons/edit-text-svg";
import { TrashSvg } from "@/assets/icons/trash-svg";
import { Button } from "@/components/ui/button/button";
import Table from "@/components/ui/Table/table";
import { ayarlarRolesTableData } from "@/helpers/data/ayarlar";

const ayarlarTableColumn = [
  {
    header: "Rol Adı",
    accessorKey: "adi",
    flex: "unset",
    size: 150,
  },

  {
    header: "Yetki Sayısı ",
    accessorKey: "soyadı",
    flex: "unset",
    size: 150,
  },
  {
    header: "Kullanıcı Sayısı",
    accessorKey: "kullanıcıAdı",
    flex: "unset",
    size: 150,
  },
  {
    header: "Oluşturma Tarihi",
    accessorKey: "ePosta",
    flex: "unset",
    size: 150,
  },
  {
    header: "Statü",
    accessorKey: "statü",
    flex: "unset",
    size: 150,
    // will fix after api
    cell: ({ row }) => (
      <span
        style={{
          fontSize: "14px",
          padding: "2px 8px",
          borderRadius: "16px",
          width: "55px",
          height: "22px",
          backgroundColor:
            row.original.statü === "Aktif" ? "#ECFDF3" : "#FEF3F2",
          color: row.original.statü === "Aktif" ? "#067647" : "#B42318",
          border:
            row.original.statü === "Aktif"
              ? "1px solid #ABEFC6 "
              : "1px solid #FECDCA ",
          fontWeight: "500",
        }}
      >
        {row.original.statü}
      </span>
    ),
  },
  {
    header: "Güncelle",
    accessorKey: "actions",
    flex: "unset",
    size: 150,
    cell: ({ row }) => {
      const handleEdit = () => {
        console.log("Edit clicked for:", row.original);
        // Implement your edit logic here
      };

      const handleDelete = () => {
        console.log("Delete clicked for:", row.original);
        // Implement your delete logic here
      };

      return (
        <div style={{ display: "flex", gap: "8px" }}>
          <Button variant="primary" onClick={handleEdit}>
            <TrashSvg />
          </Button>
          <Button variant="secondary" onClick={handleDelete}>
            <EditTextSvg />
          </Button>
        </div>
      );
    },
  },
];
export const AyarlarRolesTable = () => {
  return (
    <Table
      data={ayarlarRolesTableData}
      columns={ayarlarTableColumn}
      rowBgColor="bg-light"
      headerBgColor="bg-dark"
      headerTextColor="text-white"
      hideHeader={false}
      openmasterdetail={false}
      isLoading={false}
      renderLoading={() => <div>Loading...</div>}
      maxHeight="400px"
    />
  );
};
