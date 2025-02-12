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

  // Use a MutationObserver to wait for the SVG to be rendered and then inject the marker
  useEffect(() => {
    if (containerRef.current) {
      const observer = new MutationObserver(() => {
        const svg = containerRef.current?.querySelector("svg");
        if (svg) {
          let defs = svg.querySelector("defs");
          if (!defs) {
            defs = document.createElementNS(
              "http://www.w3.org/2000/svg",
              "defs"
            );
            svg.prepend(defs);
          }
          if (!svg.querySelector("#arrow")) {
            defs.innerHTML += `
              <marker id="arrow" viewBox="0 0 10 10" refX="12" refY="5"
                markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto">
                <path d="M0 0 L10 5 L0 10 Z" fill="#98a2b3" />
              </marker>
            `;
          }
          observer.disconnect();
        }
      });
      observer.observe(containerRef.current, {
        childList: true,
        subtree: true,
      });
      return () => observer.disconnect();
    }
  }, [containerRef, orientation, zoomLevel]);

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
        </div>
      </div>

      <Tree
        key={zoomLevel} // Forces re-render when zoom changes
        data={orgChart}
        translate={translate}
        nodeSize={nodeSize}
        renderCustomNodeElement={(rd3tProps) =>
          renderForeignObjectNode({ ...rd3tProps, foreignObjectProps })
        }
        orientation={orientation}
        pathFunc={"diagonal"}
        zoom={zoomLevel}
        initialDepth={200}
        pathClassFunc={() => "rd3t-link"} // Your SCSS should define marker-end: url("#arrow")
      />
    </div>
  );
};

export default TreeChart;
