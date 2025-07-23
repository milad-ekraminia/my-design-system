import { TreeFilter } from "./tree-filter";

export const TreeContent = () => {
  return (
    <div className="tree-content">
      <TreeFilter />
      <div className="tree-content__wrapper">
        Lütfen sol taraftan bir kesinti seçiniz.
      </div>
    </div>
  );
};
