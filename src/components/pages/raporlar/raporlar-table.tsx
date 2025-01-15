import React, { useCallback } from "react";
const data = [
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
  {
    id: 1,
    name: "John Doe",
    age: 28,
    occupation: "Software Engineer",
    location: "New York",
    department: "Development",
    salary: "$100,000",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    startDate: "2020-01-15",
    status: "Active",
    status1: "Active",
    status2: "Active",
    status3: "Active",
    status4: "Active",
  },
];
const columns = [
  { header: "Name", accessorKey: "name" },
  { header: "Age", accessorKey: "age" },
  { header: "Occupation", accessorKey: "occupation" },
  { header: "Location", accessorKey: "location" },
  { header: "Department", accessorKey: "department" },
  { header: "Salary", accessorKey: "salary" },
  { header: "Email", accessorKey: "email" },
  { header: "Phone", accessorKey: "phone" },
  { header: "Start Date", accessorKey: "startDate" },
  { header: "Status", accessorKey: "status" },
  { header: "Status1", accessorKey: "status1" },
  { header: "Status2", accessorKey: "status2" },
  { header: "Status3", accessorKey: "status3" },
  { header: "Status34", accessorKey: "status4" },
];
export const RaporlarTable = () => {
  //   const tableHeader = useCallback(
  //     () => (
  //       <div className="table-wrapper__header">
  //         <span className="table-wrapper__header-title">Bildirimlar listesi</span>

  //         <div className="table-wrapper__header-actions">
  //           <Operations />
  //           <Button onClick={() => {}} leftIcon={<DownloadSvg />}>
  //             <span className="">Dışa Aktar</span>
  //           </Button>
  //           <DropdownWrapper
  //             title="Listelenecek Sütunlar"
  //             toggleBtn={<Button leftIcon={<SettingSvg />} variant="secondary" />}
  //             closeButton={true}
  //             leftOffset="-250px"
  //             bottomButtons={
  //               <div>
  //                 <Button variant="primary">Filtre</Button>
  //                 <Button variant="secondary">Sil</Button>
  //               </div>
  //             }
  //           >
  //             {searchContent}
  //           </DropdownWrapper>
  //         </div>
  //       </div>
  //     ),
  //     []
  //   );
  return (
    <div className="raporlar-table-wrapper">
      {/* <Table
        data={data}
        columns={columns}
        rowBgColor="bg-light"
        headerBgColor="bg-dark"
        headerTextColor="text-white"
        hideHeader={false}
        openmasterdetail={false}
        isLoading={false}
        renderLoading={() => <div>Loading...</div>}
        maxHeight="400px"
        headerChildren={tableHeader()}
      /> */}
    </div>
  );
};
