// CONSIDER IGONRING THE LINT ERRORS SINCE THIS COMPONENT IS NOT
// FINISHED YET AND HAVE BEEN DEVELOPED FOR TESTING AND ANALYZING PURPOSES
import "./tree-chart.scss";
import Tree from "react-d3-tree";
import { useCenteredTree } from "@/hooks/useCenteredTree";
import { EnergySvg } from "@/assets/icons/energy-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { useEffect, useRef } from "react";
import { Button } from "../button/button";
import { ArrowUpSvg } from "@/assets/icons/arrow-up-svg";

const orgChart = {
  name: "BABH3",
  type: "primary",
  typeName: "OG",
  attributes: {
    orgStatus: "active",
    energyType: "pending",
  },
  children: [
    {
      name: "BABH2",
      type: "primary",
      typeName: "OG",
      attributes: {
        orgStatus: "active",
        energyType: "on",
      },
      children: [
        {
          name: "BABH2",
          type: "primary",
          typeName: "OG",
          attributes: {
            orgStatus: "active",
            energyType: "pending",
          },
        },
        {
          name: "BABH2",
          type: "primary",
          typeName: "OG",
          attributes: {
            orgStatus: "active",
            energyType: "pending",
          },
        },
      ],
    },
    {
      name: "BABH1",
      type: "primary",
      typeName: "OG",
      attributes: {
        orgStatus: "active",
        energyType: "pending",
      },
    },
    {
      name: "BABH3",
      type: "primary",
      typeName: "OG",
      attributes: {
        orgStatus: "active",
        energyType: "pending",
      },
    },
    {
      name: "BABH6",
      type: "primary",
      typeName: "OG",
      attributes: {
        orgStatus: "deactive",
        energyType: "pending",
      },
      children: [
        {
          name: "TAD593H3",
          type: "secondary",
          typeName: "AG",
          attributes: {
            orgStatus: "active",
            energyType: "on",
          },
        },
      ],
    },
    {
      name: "BABH4",
      type: "primary",
      typeName: "OG",
      attributes: {
        orgStatus: "deactive",
        energyType: "pending",
      },
      children: [
        {
          name: "BABH4",
          type: "primary",
          typeName: "OG",
          attributes: {
            orgStatus: "active",
            energyType: "on",
          },
        },
      ],
    },
  ],
};

const renderEnergyStatus = (nodeDatum: any) => {
  let energyTypeTitle = "Enerji Var";
  let energyTypeIconStroke = "#079455";
  let energyTypeIconClass = "";
  if (nodeDatum?.attributes?.energyType === "off") {
    energyTypeTitle = "Enerji Yok";
    energyTypeIconStroke = "#D92D20";
    energyTypeIconClass = "no-eng";
  }
  if (nodeDatum?.attributes?.energyType === "pending") {
    energyTypeTitle = "Etkilenen Nokta";
    energyTypeIconStroke = "#F79009";
    energyTypeIconClass = "affected-point";
  }
  return (
    <>
      <div className="node-item">
        <span className={`node-icon node-icon-${energyTypeIconClass}`}>
          <EnergySvg stroke={energyTypeIconStroke} />
        </span>
        <h3 className="node-secondary-title">{energyTypeTitle}</h3>
      </div>
      <div className="node-footer">
        {[1, 2, 3].map((item) => (
          <span className="node-footer-item" key={item}>
            OS
          </span>
        ))}
      </div>
    </>
  );
};

const renderForeignObjectNode = ({
  nodeDatum,
  toggleNode,
  foreignObjectProps,
}: any) => (
  <g>
    {/* `foreignObject` requires width & height to be explicitly set. */}
    <foreignObject className="" {...foreignObjectProps}>
      <button onClick={toggleNode} className="node-box">
        <div className="node-item ">
          <span
            className={`${getClassNames("node-icon-name", [
              [nodeDatum?.type && nodeDatum?.type == "secondary", "secondary"],
            ])} node-icon`}
          >
            {nodeDatum?.typeName}
          </span>
          <h3 className="node-title">{nodeDatum.name}</h3>
        </div>
        <div className="node-item">
          <span className="node-icon node-icon-org-bg"></span>
          <h3 className="node-secondary-title">KÖK</h3>
        </div>
        {renderEnergyStatus(nodeDatum)}
      </button>
    </foreignObject>
  </g>
);
// const generateCurvePath = (linkData: any) => {
//   const { source, target } = linkData;
//   const isJunction = source.children && source.children.length > 1;

//   if (isJunction) {
//     // Apply curve only at junctions
//     const midX = (source.x + target.x) / 2;
//     const midY = (source.y + target.y) / 2;
//     return `M ${source.x},${source.y}
//             Q ${midX},${source.y} ${midX},${midY}
//             T ${target.x},${target.y}`;
//   } else {
//     // Keep straight lines for normal connections
//     return `M ${source.x},${source.y} L ${target.x},${target.y}`;
//   }
// };

const generateElbowPath = ({
  source,
  target,
}: {
  source: any;
  target: any;
}) => {
  return `M ${source.x},${source.y} 
          V ${(source.y + target.y) / 2} 
          H ${target.x} 
          V ${target.y}`;
};

const TreeChart = ({ title }: any) => {
  const [translate, containerRef] = useCenteredTree();
  const treeContainerRef = useRef<HTMLDivElement | null>(null);
  const nodeSize = { x: 200, y: 200 };
  const foreignObjectProps = {
    width: nodeSize.x,
    height: nodeSize.y,
    x: -80,
    y: -80,
  };
  useEffect(() => {
    if (treeContainerRef.current) {
      const svg = treeContainerRef.current.querySelector("svg");
      if (!svg) return;

      const defs = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "defs"
      );
      defs.innerHTML = `
        <marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5"
          markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#98a2b3"/>
        </marker>
      `;
      svg.prepend(defs);
    }
  }, []);

  return (
    <div className="tree" ref={containerRef}>
      <div className="tree-header">
        <h3 className="tree-header__title">{title}</h3>
        <div className="tree-header__actions">
          <Button variant="secondary" leftIcon={<ArrowUpSvg />}>
            <span className="">Bir Üste Çık</span>
          </Button>
          <Button variant="secondary" leftIcon={<ArrowUpSvg />}>
            <span className="">Yatay Göster</span>
          </Button>
          <Button variant="secondary" leftIcon={<ArrowUpSvg />}>
            <span className="">Tam Ekran</span>
          </Button>
        </div>
      </div>

      <Tree
        data={orgChart}
        translate={translate}
        nodeSize={nodeSize}
        renderCustomNodeElement={(rd3tProps) =>
          renderForeignObjectNode({ ...rd3tProps, foreignObjectProps })
        }
        orientation="vertical"
        // pathFunc={"step"}
        pathFunc={generateElbowPath}
        initialDepth={200}
        pathClassFunc={() => "rd3t-link"}
      />
    </div>
  );
};

export default TreeChart;
