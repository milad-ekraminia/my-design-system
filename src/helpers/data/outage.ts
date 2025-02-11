export const outageData = [
  {
    id: 1,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 2,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 3,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 4,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 5,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 6,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 7,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
  {
    id: 8,
    outageNumber: "56525583",
    status: "Açık ",
    outageStartTime: "2024-10-22 14:00",
    estimatedOutageEndTime: "2024-10-22 18:00",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
    faultType: "Otomatik",
    installationNo: "5678901234",
  },
];
export const outageColumns = [
  {
    header: "Kesinti Numarası",
    accessorKey: "outageNumber",
    flex: "unset",
    size: 150,
    sortType: "numeric", // Sort behavior
    // filterComponent: (onFilterChange: (value: string) => void) => (
    //   <Input
    //     placeholder="Numara Girin"
    //     onChange={(e) => onFilterChange(e.target.value)}
    //   />
    // ),
  },
  {
    header: "Durum Statü",
    accessorKey: "status",
    flex: "unset",
    size: 150,
  },
  {
    header: "Kesinti Başlangıç Zamanı",
    accessorKey: "outageStartTime",
    flex: "unset",
    size: 250,
  },
  {
    header: "Tahmini Kesinti Bitiş Zamanı",
    accessorKey: "outageStartTime",
    flex: "unset",
    size: 250,
  },
  { header: "İl", accessorKey: "province", flex: "unset" },
  { header: "İlçe", accessorKey: "district", flex: "unset" },
  { header: "Mahalle", accessorKey: "neighbourhood", flex: "unset" },
  { header: "Sokak/Cadde", accessorKey: "street", flex: "unset" },
  { header: "Arıza Tipi", accessorKey: "faultType", flex: "unset" },
  { header: "Tesisat No", accessorKey: "installationNo" },
];
// export const outageColumns = [
//   {
//     header: "Kesinti Numarası",
//     accessorKey: "outageNumber",
//     flex: "unset",
//     size: 150,
//     sortType: "numeric", // Sort behavior
//     filterComponent: (onFilterChange: (value: string) => void) => (
//       <Input
//         placeholder="Numara Girin"
//         onChange={(e) => onFilterChange(e.target.value)}
//       />
//     ),
//   },
//   {
//     header: "Kesinti Başlangıç Zamanı",
//     accessorKey: "outageStartTime",
//     flex: "unset",
//     size: 250,
//     sortType: "datetime",
//     filterComponent: (onFilterChange: (value: string) => void) => (
//       <div className="filter-container">
//         <Input
//           type="date"
//           placeholder="Başlangıç"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//         <Input
//           type="date"
//           placeholder="Bitiş"
//           onChange={(e) => onFilterChange(e.target.value)}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Arıza Tipi",
//     accessorKey: "faultType",
//     flex: "unset",
//     size: 200,
//     sortType: "alphabetical",
//     filterComponent: (onFilterChange: (value: number) => void) => (
//       <SelectInput
//         placeholder="Seçiniz"
//         options={[
//           { id: 1, displayName: "Elektrik Kesintisi", value: 1 },
//           { id: 2, displayName: "Su Kesintisi", value: 2 },
//         ]}
//         setValue={(value: number) => onFilterChange(value)}
//       />
//     ),
//   },
// ];

export const outageOperationColumns = [
  {
    header: "Kesinti Numarası",
    accessorKey: "outageNumber",
    flex: "unset",
    size: 150,
  },
  { header: "İl", accessorKey: "province", flex: "unset" },
  { header: "İlçe", accessorKey: "district", flex: "unset" },
  { header: "Mahalle", accessorKey: "neighbourhood", flex: "unset" },
  { header: "Sokak/Cadde", accessorKey: "street", flex: "unset" },
];
export const outageOperationData = [
  {
    id: 1,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 2,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 3,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 4,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 5,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 6,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 7,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
  {
    id: 8,
    outageNumber: "56525583",
    province: "Şırnak",
    district: "Uludere",
    neighbourhood: "Aktepe",
    street: "Sumbül Sk",
  },
];
