import MainLayout from "@/components/layouts/page-layout/main-layout";
import FilterBox from "@/components/pages/yasam-dongusu/filter-box";

const YasamDongusu = () => {
  return (
    <MainLayout title="Yaşam Döngüsü" hasNotification={false}>
      <FilterBox />
    </MainLayout>
  );
};

export default YasamDongusu;
