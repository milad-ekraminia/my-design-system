// CONSIDER IGNORING THE LINT ERRORS SINCE THIS COMPONENT IS NOT
// FINISHED YET AND HAVE BEEN DEVELOPED FOR TESTING AND ANALYZING PURPOSES
import "./tree-chart.scss";
import Tree from "react-d3-tree";
import { useCenteredTree } from "@/hooks/useCenteredTree";
import { EnergySvg } from "@/assets/icons/energy-svg";
import { getClassNames } from "@/helpers/get-class-names";
import { useEffect, useState } from "react";
import { Button } from "../button/button";
import FullScreenSvg from "@/assets/icons/full-screen-svg";
import RotateSvg from "@/assets/icons/rotate-svg";
import CircledArrowTopSvg from "@/assets/icons/circled-arrow-top-svg";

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
    <foreignObject {...foreignObjectProps}>
      <button onClick={toggleNode} className="node-box">
        <div className="node-item">
          <span
            className={`${getClassNames("node-icon-name", [
              [nodeDatum?.type && nodeDatum?.type === "secondary", "secondary"],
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

interface TreeChartProps {
  title: string;
  modalSizeHanlder: () => void;
}

const TreeChart = ({ title, modalSizeHanlder }: TreeChartProps) => {
  // Use the hook to get a centered translate and container ref.
  const [translate, containerRef] = useCenteredTree();
  const [orientation, setOrientation] = useState("vertical");
  const [zoomLevel, setZoomLevel] = useState(1);
  const nodeSize = { x: 200, y: 200 };
  const foreignObjectProps = {
    width: nodeSize.x,
    height: nodeSize.y,
    x: -80,
    y: -80,
  };

  // Add arrow marker definitions to the SVG.
  useEffect(() => {
    if (containerRef.current) {
      const svg = containerRef.current.querySelector("svg");
      if (!svg) return;

      // Only add the marker if it doesn't exist.
      if (!svg.querySelector("defs")) {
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
    }
  }, [containerRef]);

  const rotateHandler = () => {
    setOrientation((prev) => (prev === "vertical" ? "horizontal" : "vertical"));
  };

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.7, 5));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.4, 0.2));

  return (
    <div className="tree" ref={containerRef}>
      <div className="tree-header">
        <h3 className="tree-header__title">{title}</h3>
        <div className="tree-header__actions">
          <Button variant="secondary" leftIcon={<CircledArrowTopSvg />}>
            <span>Bir Üste Çık</span>
          </Button>
          <Button
            variant="secondary"
            leftIcon={<RotateSvg />}
            onClick={rotateHandler}
          >
            <span>Yatay Göster</span>
          </Button>
          <Button
            variant="secondary"
            leftIcon={<FullScreenSvg />}
            onClick={modalSizeHanlder}
          >
            <span>Tam Ekran</span>
          </Button>
          {/* <Button variant="secondary" onClick={handleZoomIn}>
            <span>🔍 Zoom In</span>
          </Button>
          <Button variant="secondary" onClick={handleZoomOut}>
            <span>🔎 Zoom Out</span>
          </Button> */}
        </div>
      </div>

      <Tree
        key={zoomLevel} // Changing the key forces the Tree to re-render when zoom changes.
        data={orgChart}
        translate={translate}
        nodeSize={nodeSize}
        renderCustomNodeElement={(rd3tProps) =>
          renderForeignObjectNode({ ...rd3tProps, foreignObjectProps })
        }
        orientation={orientation}
        pathFunc={"step"}
        zoom={zoomLevel}
        initialDepth={200}
        
        pathClassFunc={() => "rd3t-link"}
      />
    </div>
  );
};

export default TreeChart;
