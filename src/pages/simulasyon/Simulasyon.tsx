import { useState, useCallback } from "react";
import MainLayout from "@/components/layouts/page-layout/main-layout";
import TreeChart from "@/components/ui/tree-chart/tree-chart";
import { Input } from "@/components/ui/input/Input";
import { Button } from "@/components/ui/button/button";
import { fetchTreeNodes } from "@/services/tree/treeNodes";
import "./simulasyon.scss";

interface TreeNode {
  [key: string]: any;
}

const Simulation = () => {
  const [gisId, setGisId] = useState<number>();
  const [treeData, setTreeData] = useState<TreeNode | null>(null);
  const [formMessage, setFormMessage] = useState("");

  const handleSearch = useCallback(async () => {
    try {
      const data = await fetchTreeNodes({
        gisId,
        requestReason: 0,
      });

      setTreeData(data);
      if (data.length > 0) {
        setFormMessage("");
      } else {
        setFormMessage("Sonuç Bulunamadı.");
      }
    } catch (error: any) {
      console.log("Fetch error:", error);
      setTreeData(null);
      setFormMessage(error.response.data.error.details ?? "Bir hata oluştu.");
    }
  }, [gisId]);

  return (
    <MainLayout hasNotification={false} title="Simulasyon">
      <div className="simulation__container">
        <div className="simulation__form">
          <Input
            type="number"
            placeholder="GIS Numarası"
            value={gisId}
            onChange={(e) => setGisId(Number(e.target.value))}
          />
          <Button onClick={handleSearch}>Ara</Button>
        </div>
        {treeData?.length > 0 && (
          <div className="simulation__tree">
            <TreeChart title="" type="simulation" data={treeData} />
          </div>
        )}
        {formMessage && (
          <div className="simulation__form__message">{formMessage}</div>
        )}
      </div>
    </MainLayout>
  );
};

export default Simulation;
