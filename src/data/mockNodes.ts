import { NodeMetric, SecurityAlert } from '../types';

export const mockNodes: NodeMetric[] = [
  {
    id: 'node-ch-01',
    name: 'Zurich Secure Relay',
    region: 'Europe (Switzerland)',
    country: 'Switzerland',
    flag: '🇨🇭',
    ipAddress: '185.112.92.14',
    status: 'ONLINE',
    latency: 18,
    bandwidth: '10 Gbps',
    activeSessions: 1420,
    encryption: 'AES-256-GCM',
    loadPercentage: 42
  },
  {
    id: 'node-is-02',
    name: 'Reykjavik Deep Shield',
    region: 'Europe (Iceland)',
    country: 'Iceland',
    flag: '🇮🇸',
    ipAddress: '193.107.85.201',
    status: 'ONLINE',
    latency: 24,
    bandwidth: '40 Gbps',
    activeSessions: 3890,
    encryption: 'ChaCha20-Poly1305',
    loadPercentage: 68
  },
  {
    id: 'node-sg-03',
    name: 'Singapore Offshore Transit',
    region: 'Asia Pacific (Singapore)',
    country: 'Singapore',
    flag: '🇸🇬',
    ipAddress: '103.253.144.88',
    status: 'ROUTING',
    latency: 35,
    bandwidth: '20 Gbps',
    activeSessions: 2150,
    encryption: 'AES-256-GCM',
    loadPercentage: 55
  },
  {
    id: 'node-pa-04',
    name: 'Panama Tunnel Vault',
    region: 'Americas (Panama)',
    country: 'Panama',
    flag: '🇵🇦',
    ipAddress: '190.10.32.112',
    status: 'DEGRADED',
    latency: 89,
    bandwidth: '10 Gbps',
    activeSessions: 840,
    encryption: 'AES-256-GCM',
    loadPercentage: 81
  }
];

export const mockAlerts: SecurityAlert[] = [
  {
    id: 'alt-101',
    timestamp: '2 mins ago',
    severity: 'CRITICAL',
    title: 'DDoS Mitigated on Zurich Relay',
    nodeName: 'Zurich Secure Relay'
  },
  {
    id: 'alt-102',
    timestamp: '15 mins ago',
    severity: 'HIGH',
    title: 'Encrypted Routing Switch Triggered',
    nodeName: 'Reykjavik Deep Shield'
  }
];
