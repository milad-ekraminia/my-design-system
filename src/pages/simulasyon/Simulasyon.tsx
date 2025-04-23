import MainLayout from "@/components/layouts/page-layout/main-layout";
import TreeChart from "@/components/ui/tree-chart/tree-chart";
import "./simulasyon.scss";
import { Input } from "@/components/ui/input/Input";
import { Button } from "@/components/ui/button/button";
import { HTMLAttributeAnchorTarget, useState } from "react";

const Simulation = () => {
  const [gisId, setGisId] = useState<HTMLAttributeAnchorTarget>();
  return (
    <MainLayout hasNotification={false} title="Simulasyon">
      <div className="simulation__container">
        <div className="simulation__form">
          <Input
            placeholder="GIS Numarası"
            onChange={(e) => setGisId(e.target.value)}
          />
          <Button>Ara</Button>
        </div>
        {gisId && (
          <div className="simulation__tree">
            <TreeChart title="" type="simulation" />
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Simulation;
