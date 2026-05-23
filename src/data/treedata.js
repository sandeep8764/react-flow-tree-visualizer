const treeData = {
  id: "root",
  label: "Root",
  collapsed: false,

  metadata: {
    role: "Manager",
    status: "Active",
  },

  children: [
    {
      id: "a",
      label: "A",
      collapsed: false,

      metadata: {
        role: "Lead",
        status: "Active",
      },

      children: [
        {
          id: "a1",
          label: "A1",
          collapsed: false,

          metadata: {
            role: "Engineer",
            status: "Active",
          },

          children: [],
        },

        {
          id: "a2",
          label: "A2",
          collapsed: false,

          metadata: {
            role: "Engineer",
            status: "Inactive",
          },

          children: [],
        },
      ],
    },

    {
      id: "b",
      label: "B",
      collapsed: false,

      metadata: {
        role: "Lead",
        status: "Active",
      },

      children: [
        {
          id: "b1",
          label: "B1",
          collapsed: false,

          metadata: {
            role: "Engineer",
            status: "Active",
          },

          children: [],
        },

        {
          id: "b2",
          label: "B2",
          collapsed: false,

          metadata: {
            role: "Engineer",
            status: "Active",
          },

          children: [],
        },
      ],
    },
  ],
};

export default treeData;