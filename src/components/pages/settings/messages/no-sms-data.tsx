import { AddPlusSvg } from "@/assets/icons/add-plus-svg";
import { Button } from "@/components/ui/button/button";
import noData from "@/assets/images/no-sms-data.png";

export const NoSmsData = ({ setShowAddNewMsg }: { setShowAddNewMsg: any }) => {
  return (
    <div className="no-sms-data">
      <img src={noData} alt={"noData"} className="" />
      <span className="">Hiçbir şablon kaydedilmemiştir</span>
      <Button
        variant="primary"
        leftIcon={<AddPlusSvg />}
        onClick={() => setShowAddNewMsg(true)}
      >
        Yeni Şablon
      </Button>
    </div>
  );
};
