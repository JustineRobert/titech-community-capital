/**
 * Parsers for the supported POSIX listener-inspection tools used by safe-install.
 * The installer deliberately fails closed when a relevant listening socket
 * cannot be associated with a process identifier.
 */

function parsePort(endpoint) {
  const match = String(endpoint ?? '').trim().match(/:(\d+)$/);
  return match ? Number(match[1]) : null;
}

export function listSsListenerPorts(output, ports) {
  const allowedPorts = new Set(ports.map(Number));
  const listenerPorts = [];

  for (const line of String(output ?? '').split(/\r?\n/)) {
    const fields = line.trim().split(/\s+/);
    if (fields.length < 5 || fields[0] !== 'LISTEN') continue;
    const port = parsePort(fields[3]);
    if (allowedPorts.has(port)) listenerPorts.push(port);
  }

  return listenerPorts;
}

export function assertFallbackCoversPorts(requiredPorts, fallbackListeners) {
  const discovered = new Set(fallbackListeners.map((listener) => Number(listener.Port)));
  const missing = [...new Set(requiredPorts.map(Number))].filter((port) => !discovered.has(port));
  if (missing.length) {
    throw new Error(`lsof did not identify every protected listener reported by ss (ports: ${missing.join(', ')}).`);
  }
  return fallbackListeners;
}

export function parseSsListeners(output, ports) {
  const listeners = [];

  for (const line of String(output ?? '').split(/\r?\n/)) {
    const fields = line.trim().split(/\s+/);
    if (fields.length < 5 || fields[0] !== 'LISTEN') continue;

    const port = parsePort(fields[3]);
    if (!ports.map(Number).includes(port)) continue;

    const processMatch = line.match(/\bpid=(\d+)/);
    if (!processMatch) {
      throw new Error(`Cannot identify the owning PID for a TITech-protected port ${port} reported by ss.`);
    }

    const nameMatch = line.match(/users:\(\(\"([^\"]+)\"/);
    listeners.push({ Port: port, PID: Number(processMatch[1]), Name: nameMatch?.[1] ?? '' });
  }

  return listeners;
}

export function parseLsofListeners(output, ports) {
  const allowedPorts = new Set(ports.map(Number));
  const listeners = [];
  let pid = null;
  let name = '';

  for (const line of String(output ?? '').split(/\r?\n/)) {
    if (line.startsWith('p')) {
      pid = Number(line.slice(1));
      name = '';
      continue;
    }
    if (line.startsWith('c')) {
      name = line.slice(1);
      continue;
    }
    if (!line.startsWith('n')) continue;

    const endpoint = line.slice(1).replace(/\s+\(LISTEN\)$/, '').trim();
    const port = parsePort(endpoint);
    if (!allowedPorts.has(port)) continue;
    if (!Number.isInteger(pid) || pid <= 0) {
      throw new Error(`Cannot identify the owning PID for a TITech-protected port ${port} reported by lsof.`);
    }

    listeners.push({ Port: port, PID: pid, Name: name });
  }

  return listeners;
}
