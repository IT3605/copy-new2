export interface NodeMetric {
  id: string;
  name: string;
  region: string;
  country: string;
  flag: string;
  ipAddress: string;
  status: 'ONLINE' | 'DEGRADED' | 'OFFLINE' | 'ROUTING';
  latency: number;
  bandwidth: string;
  activeSessions: number;
  encryption: 'AES-256-GCM' | 'ChaCha20-Poly1305';
  loadPercentage: number;
}

export interface SecurityAlert {
  id: string;
  timestamp: string;
  severity: 'CRITICAL' | 'HIGH' | 'INFO';
  title: string;
  nodeName: string;
}
