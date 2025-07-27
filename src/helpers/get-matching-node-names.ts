export const getMatchingNodeNames = (nodes:any, targetNodeName:any) => {
  let matched: string[] = [];

  for (const node of nodes) {
    if (
      String(node.nodeName) === String(targetNodeName) ||
      String(node.ompStationName) === String(targetNodeName)
    ) {
      matched.push(node.nodeName); // or `ompStationName`, depending on what you're displaying
    }

    if (node.children?.length > 0) {
      matched = [
        ...matched,
        ...getMatchingNodeNames(node.children, targetNodeName),
      ];
    }
  }

  return matched;
};
