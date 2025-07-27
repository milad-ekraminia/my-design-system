export const getNodesByMonitoringSystem = (
  tree: any[],
  targetSystem: string
): string[] => {
  const result: string[] = [];

  const traverse = (nodes: any[]) => {
    for (const node of nodes) {
      const details =
        node?.monitoringSystemInfoList?.monitoringSystemInfoDetails || [];

      const hasSystem = details.some(
        (item: any) =>
          item.monitoringSystemName === targetSystem ||
          item.monitoringSystemPrefix === targetSystem
      );

      if (hasSystem) {
        result.push(node.name); // or node.nodeName or whatever is used as the node identifier
      }

      if (node.children && node.children.length > 0) {
        traverse(node.children);
      }
    }
  };

  traverse(tree);

  return result;
};
