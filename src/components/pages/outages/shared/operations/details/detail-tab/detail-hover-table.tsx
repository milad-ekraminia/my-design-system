export const DetailHoverTable = ({ item, data }: { item: any; data: any }) => {
  const tableData = [
    {
      type: "Kentsel",
      rows: [
        { gerilim: "OG", sayi: data?.kentselOgCount ?? 0 },
        { gerilim: "AG", sayi: data?.kentselAgCount ?? 0 },
      ],
    },
    {
      type: "Kentaltı",
      rows: [
        { gerilim: "OG", sayi: data?.kentaltiOgCount ?? 0 },
        { gerilim: "AG", sayi: data?.kentaltiAgCount ?? 0 },
      ],
    },
    {
      type: "Kırsal",
      rows: [
        { gerilim: "OG", sayi: data?.kirsalOgCount ?? 0 },
        { gerilim: "AG", sayi: data?.kirsalAgCount ?? 0 },
      ],
    },
    {
      type: "Toplam",
      rows: [
        { gerilim: "OG", sayi: data?.toplamOgCount ?? 0 },
        { gerilim: "AG", sayi: data?.toplamAgCount ?? 0 },
      ],
      isTotal: true,
    },
  ];
  return (
    <div className="hover-table-wrapper">
      <span className="hover-trigger">{item?.Icon}</span>

      <div className="hover-table">
        {" "}
        <table className="custom-table">
          <thead>
            <tr>
              <th>Tip</th>
              <th>Gerilim</th>
              <th>Sayı</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((group, groupIndex) =>
              group.rows.map((row, rowIndex) => (
                <tr
                  key={`${group.type}-${row.gerilim}`}
                  className={`${group.isTotal ? "total-row" : ""} ${
                    groupIndex % 2 === 0 ? "group-even" : "group-odd"
                  }`}
                >
                  {rowIndex === 0 && (
                    <td
                      rowSpan={group.rows.length}
                      className={
                        group?.rows?.length > 1 ? "merged-cell" : "simple-cell"
                      }
                    >
                      {group.type}
                    </td>
                  )}
                  <td>{row.gerilim}</td>
                  <td>{row.sayi}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
