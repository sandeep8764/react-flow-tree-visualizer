export function layoutTree(
  node,
  x = 400,
  levelGap = 120,
  siblingGap = 150,
  search = ""
) {
  const nodes = [];
  const edges = [];

  function traverse(current, depth, posX) {
    // Search match
    const isHighlighted =
      current.label
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      search !== "";

    const currentNode = {
      id: current.id,

      data: {
        label: `
${current.label}

Role: ${current.metadata?.role || ""}
Status: ${current.metadata?.status || ""}
        `,
        onClick: current.onClick,
      },

      position: {
        x: posX,
        y: depth * levelGap,
      },

      style: {
        padding: "12px 18px",

        border: isHighlighted
          ? "3px solid orange"
          : "2px solid #222",

        borderRadius: "12px",

        background: isHighlighted
          ? "#ffe082"
          : "#ffffff",

        fontWeight: "600",

        cursor: "pointer",

        transition: "all 0.3s ease",

        boxShadow: isHighlighted
          ? "0 0 20px rgba(255,165,0,0.7)"
          : "0 2px 5px rgba(0,0,0,0.1)",

        whiteSpace: "pre-line",

        minWidth: "160px",

        textAlign: "center",
      },
    };

    nodes.push(currentNode);

    // Stop recursion if collapsed
    if (
      current.collapsed ||
      !current.children ||
      current.children.length === 0
    ) {
      return posX;
    }

    let childX =
      posX -
      ((current.children.length - 1) *
        siblingGap) /
        2;

    const childPositions = [];

    current.children.forEach((child) => {
      const finalX = traverse(
        child,
        depth + 1,
        childX
      );

      childPositions.push(finalX);

      edges.push({
        id: `${current.id}-${child.id}`,

        source: current.id,

        target: child.id,

        type: "smoothstep",

        animated: true,

        style: {
          strokeWidth: 2,
          stroke: "#444",
        },

        markerEnd: {
          type: "arrowclosed",
        },
      });

      childX += siblingGap;
    });

    // Center parent above children
    currentNode.position.x =
      (childPositions[0] +
        childPositions[
          childPositions.length - 1
        ]) /
      2;

    return currentNode.position.x;
  }

  traverse(node, 0, x);

  return { nodes, edges };
}