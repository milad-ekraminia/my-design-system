// // CONSIDER IGONRING THE LINT ERRORS SINCE THIS COMPONENT IS NOT
// // FINISHED YET AND HAVE BEEN DEVELOPED FOR TESTING AND ANALYZING PURPOSES
// import "./tree-chart.scss";
// import Tree from "react-d3-tree";
// import { useCenteredTree } from "@/hooks/useCenteredTree";
// import { EnergySvg } from "@/assets/icons/energy-svg";
// import { DbSvg } from "@/assets/icons/db-svg";

// const orgChart = {
//   name: "CEO",
//   children: [
//     {
//       name: "Manager",
//       attributes: {
//         orgStatus: "active",
//         energyType: "off",
//       },
//       children: [
//         {
//           name: "Foreman",
//           attributes: {
//             orgStatus: "active",
//             energyType: "on",
//           },
//           children: [
//             {
//               name: "Worker",
//               attributes: {
//                 orgStatus: "deactive",
//                 energyType: "pending",
//               },
//             },
//           ],
//         },
//         {
//           name: "Foreman",
//           attributes: {
//             orgStatus: "deactive",
//             energyType: "pending",
//           },
//           children: [
//             {
//               name: "Worker",
//               attributes: {
//                 orgStatus: "active",
//                 energyType: "pending",
//               },
//             },
//           ],
//         },
//       ],
//     },
//   ],
// };

// const renderEnergyStatus = (nodeDatum: any) => {
//   let energyTypeTitle = "Enerji Var";
//   let energyTypeIconStroke = "#079455";
//   let energyTypeIconClass = "";
//   if (nodeDatum?.attributes?.energyType === "off") {
//     energyTypeTitle = "Enerji Yok";
//     energyTypeIconStroke = "#D92D20";
//     energyTypeIconClass = "no-eng";
//   }
//   if (nodeDatum?.attributes?.energyType === "pending") {
//     energyTypeTitle = "Etkilenen Nokta";
//     energyTypeIconStroke = "#F79009";
//     energyTypeIconClass = "affected-point";
//   }
//   return (
//     <div className="node-item">
//       <span className={`node-icon node-icon-${energyTypeIconClass}`}>
//         <EnergySvg stroke={energyTypeIconStroke} />
//       </span>
//       <h3 className="node-title">{energyTypeTitle}</h3>
//     </div>
//   );
// };

// const renderForeignObjectNode = ({
//   nodeDatum,
//   toggleNode,
//   foreignObjectProps,
// }: any) => (
//   <g>
//     {/* `foreignObject` requires width & height to be explicitly set. */}
//     <foreignObject className="" {...foreignObjectProps}>
//       <button onClick={toggleNode} className="node-box">
//         <div className="node-item">
//           <span className="node-icon node-icon-no-bg">
//             <DbSvg />
//           </span>
//           <h3 className="node-title">{nodeDatum.name}</h3>
//         </div>
//         <div className="node-item">
//           <span className="node-icon node-icon-org-bg"></span>
//           <h3 className="node-title">KÖK</h3>
//         </div>
//         {renderEnergyStatus(nodeDatum)}
//       </button>
//     </foreignObject>
//   </g>
// );

// const TreeChart = () => {
//   const [translate, containerRef] = useCenteredTree();
//   const nodeSize = { x: 200, y: 200 };
//   const foreignObjectProps = {
//     width: nodeSize.x,
//     height: nodeSize.y,
//     x: -80,
//     y: -80,
//   };
//   return (
//     <div className="tree" ref={containerRef}>
//       <h3 className="tree-title">Tek Hat Gösterimi</h3>
//       <Tree
//         data={orgChart}
//         translate={translate}
//         nodeSize={nodeSize}
//         renderCustomNodeElement={(rd3tProps) =>
//           renderForeignObjectNode({ ...rd3tProps, foreignObjectProps })
//         }
//         orientation="vertical"
//       />
//     </div>
//   );
// };

// export default TreeChart;
