// Mock data for Texe-Ware-Dev Dashboard

export const mockScripts = [
  {
    id: "1",
    name: "Texe-Ware-AI",
    service: "Premium-Service",
    description: "Advanced AI-powered script with multiple features",
    obfuscation: "Extreme",
    code: "-- Advanced Script\nprint('Hello World')",
    link: "https://api.texe-ware.dev/scripts/abc123def456",
    createdAt: "2025-01-15",
    status: "active"
  },
  {
    id: "2",
    name: "Basic-Farm-Script",
    service: "Free-Service",
    description: "Simple farming automation",
    obfuscation: "Luraph",
    code: "-- Farm Script\nwhile true do\n  wait(1)\nend",
    link: "https://api.texe-ware.dev/scripts/xyz789ghi012",
    createdAt: "2025-01-14",
    status: "active"
  }
];

export const mockHWIDs = [
  {
    id: "1",
    hwid: "HWID-ABC-123-DEF-456",
    username: "User123",
    service: "Premium-Service",
    status: "active",
    expiresAt: "2025-06-15",
    createdAt: "2025-01-10"
  },
  {
    id: "2",
    hwid: "HWID-XYZ-789-GHI-012",
    username: "TestUser",
    service: "Free-Service",
    status: "active",
    expiresAt: "2025-03-15",
    createdAt: "2025-01-12"
  }
];

export const mockAPIKeys = [
  {
    id: "1",
    name: "Production API Key",
    key: "texe_prod_abc123def456xyz789",
    permissions: ["scripts.read", "scripts.write", "hwid.read"],
    createdAt: "2025-01-01",
    lastUsed: "2025-01-15"
  },
  {
    id: "2",
    name: "Development API Key",
    key: "texe_dev_xyz789abc123def456",
    permissions: ["scripts.read"],
    createdAt: "2025-01-05",
    lastUsed: "2025-01-14"
  }
];

export const mockStats = {
  totalScripts: 15,
  activeHWIDs: 234,
  apiCalls: 12453,
  activeServices: 8
};

// LocalStorage helpers
export const loadScripts = () => {
  const stored = localStorage.getItem('texeScripts');
  return stored ? JSON.parse(stored) : mockScripts;
};

export const saveScripts = (scripts) => {
  localStorage.setItem('texeScripts', JSON.stringify(scripts));
};

export const loadHWIDs = () => {
  const stored = localStorage.getItem('texeHWIDs');
  return stored ? JSON.parse(stored) : mockHWIDs;
};

export const saveHWIDs = (hwids) => {
  localStorage.setItem('texeHWIDs', JSON.stringify(hwids));
};

export const loadAPIKeys = () => {
  const stored = localStorage.getItem('texeAPIKeys');
  return stored ? JSON.parse(stored) : mockAPIKeys;
};

export const saveAPIKeys = (keys) => {
  localStorage.setItem('texeAPIKeys', JSON.stringify(keys));
};