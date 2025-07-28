type MonitoringSystem = "OSOS" | "SCADA" | "YGVT";

export const getNodesByMonitoringSystems = (
  tree: any[],
  systems: MonitoringSystem[], // Selected systems, OR empty if fetching untracked
  isUntracked = false
): string[] => {
  const result: string[] = [];

  const traverse = (nodes: any[]) => {
    for (const node of nodes) {
      const details =
        node?.monitoringSystemInfoList?.monitoringSystemInfoDetails || [];

      const systemNames = details.map(
        (d: any) => d.monitoringSystemName || d.monitoringSystemPrefix
      );

      const hasMatch = systems.some((system) => systemNames.includes(system));
      const isNodeUntracked = systemNames.every(
        (name:any) => !["OSOS", "SCADA", "YGVT"].includes(name)
      );

      // Include node if it matches tracked OR untracked logic
      if ((isUntracked && isNodeUntracked) || (!isUntracked && hasMatch)) {
        result.push(node.name); // or node.nodeName if that's the actual ID
      }

      if (node.children?.length) {
        traverse(node.children);
      }
    }
  };

  traverse(tree);

  return result;
};
