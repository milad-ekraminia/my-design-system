import { Checkbox } from "@/components/ui/input/check-box/check-box";
import { Input } from "@/components/ui/input/Input";

export const TreeFilter = () => {
  return (
    <div className="outage-tree-filter">
      <Input placeholder="Ağaçta Ara" />
      <div className="action-groups">
        <span className="title">İzleme Sistemleri:</span>
        <div className="action">
          <Checkbox onChange={() => {}} checked={false} />
          SCADA
        </div>
        <div className="action">
          <Checkbox onChange={() => {}} checked={false} />
          YGVT
        </div>
        <div className="action">
          <Checkbox onChange={() => {}} checked={false} />
          OSOS
        </div>
        <div className="action">
          <Checkbox onChange={() => {}} checked={false} />
          İzlenmeyenler
        </div>
      </div>
    </div>
  );
};
