// Dynamic JSON schema: categories contain widgets.
export const SEVERITY_COLORS = {
  Critical: "#6b1208",
  High: "#c8201f",
  Medium: "#f0932b",
  Low: "#f2c23f",
  Unknown: "#a9adb5",
};

export const CONFIG = {
  name: "CNAPP Dashboard",
  categories: [
    {
      id: "cspm",
      name: "CSPM Executive Dashboard",
      widgets: [
        {
          id: "w1", name: "Cloud Accounts", type: "donut", active: true, total: 2,
          items: [
            { label: "Connected", value: 2, color: "#4f7cff" },
            { label: "Not Connected", value: 2, color: "#dfe7ff" },
          ],
        },
        {
          id: "w2", name: "Cloud Account Risk Assessment", type: "donut", active: true, total: 9659,
          items: [
            { label: "Failed", value: 1689, color: "#c0171b" },
            { label: "Warning", value: 681, color: "#f5c722" },
            { label: "Not available", value: 36, color: "#cfd3dc" },
            { label: "Passed", value: 7253, color: "#1fa35a" },
          ],
        },
        {
          id: "w3", name: "Misconfigurations by Severity", type: "text", active: false,
          text: "Misconfigurations grouped by severity across connected accounts.",
        },
      ],
    },
    {
      id: "cwpp",
      name: "CWPP Dashboard:",
      widgets: [
        { id: "w4", name: "Top 5 Namespace Specific Alerts", type: "empty", active: true },
        { id: "w5", name: "Workload Alerts", type: "empty", active: true },
        {
          id: "w6", name: "Runtime Anomalies", type: "text", active: false,
          text: "Unusual process and network activity in running workloads.",
        },
      ],
    },
    {
      id: "registry",
      name: "Registry Scan",
      widgets: [
        {
          id: "w7", name: "Image Risk Assessment", type: "bar", active: true,
          total: 1470, label: "Total Vulnerabilities",
          items: [
            { label: "Critical", value: 9 }, { label: "High", value: 150 },
            { label: "Medium", value: 780 }, { label: "Low", value: 380 },
            { label: "Unknown", value: 151 },
          ],
        },
        {
          id: "w8", name: "Image Security Issues", type: "bar", active: true,
          total: 2, label: "Total Images",
          items: [
            { label: "Critical", value: 2 }, { label: "High", value: 2 },
            { label: "Medium", value: 2 }, { label: "Low", value: 1 },
            { label: "Unknown", value: 2 },
          ],
        },
        {
          id: "w9", name: "Image Scan Coverage", type: "text", active: false,
          text: "Share of registry images scanned in the selected period.",
        },
      ],
    },
  ],
};
