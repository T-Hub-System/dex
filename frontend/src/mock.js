// Mock data for the script website

export const scriptInfo = {
  name: "Junkie Development Script",
  version: "v1.0.0",
  description: "Premium quality script with advanced features",
  scriptCode: 'loadstring(game:HttpGet("https://api.junkie-development.de/api/v1/luascripts/public/30f96952420470b956c621a517de0a8eb01aecf3e79e8deb90e9c3fc9526132c/download"))()',
  discordLink: "https://discord.gg/RPuVZkRQys",
  features: [
    "Advanced ESP",
    "Auto Farm",
    "Speed Boost",
    "Teleport System",
    "Anti-Ban Protection",
    "Regular Updates"
  ]
};

export const mockLogs = [
  {
    id: "1",
    version: "v1.0.0",
    date: "2025-01-15",
    title: "Initial Release",
    changes: [
      "Added ESP feature",
      "Implemented auto farm",
      "Added speed boost functionality"
    ]
  },
  {
    id: "2",
    version: "v0.9.5",
    date: "2025-01-10",
    title: "Beta Release",
    changes: [
      "Fixed stability issues",
      "Improved performance",
      "Added teleport system"
    ]
  },
  {
    id: "3",
    version: "v0.9.0",
    date: "2025-01-05",
    title: "Alpha Release",
    changes: [
      "Initial testing phase",
      "Core features implemented",
      "Bug fixes and optimizations"
    ]
  }
];

// Store logs in localStorage for persistence
export const saveLogs = (logs) => {
  localStorage.setItem('scriptLogs', JSON.stringify(logs));
};

export const loadLogs = () => {
  const stored = localStorage.getItem('scriptLogs');
  return stored ? JSON.parse(stored) : mockLogs;
};