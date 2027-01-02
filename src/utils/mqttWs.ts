/**
 * Minimal zero-dependency MQTT 3.1.1 over WebSocket client for browser multiplayer.
 * Avoids Node polyfills and Vite dep-optimizer issues completely.
 */

export interface SimpleMqttClient {
  readonly connected: boolean;
  publish: (topic: string, message: string) => void;
  end: () => void;
}

interface ConnectOpts {
  clientId: string;
  onConnect: () => void;
  onMessage: (topic: string, payload: string) => void;
  onError: () => void;
}

function encodeRemLen(len: number): number[] {
  const out: number[] = [];
  let x = len;
  do {
    let d = x % 128;
    x = Math.floor(x / 128);
    if (x > 0) d |= 0x80;
    out.push(d);
  } while (x > 0);
  return out;
}

function decodeRemLen(buf: Uint8Array, offset: number): { len: number; bytes: number } | null {
  let mult = 1;
  let val = 0;
  let i = 0;
  while (i < 4) {
    if (offset + i >= buf.length) return null;
    const b = buf[offset + i];
    val += (b & 127) * mult;
    i++;
    if ((b & 128) === 0) return { len: val, bytes: i };
    mult *= 128;
  }
  return null;
}

function utf8Field(str: string): Uint8Array {
  const bytes = new TextEncoder().encode(str);
  const out = new Uint8Array(2 + bytes.length);
  out[0] = (bytes.length >> 8) & 0xff;
  out[1] = bytes.length & 0xff;
  out.set(bytes, 2);
  return out;
}

function buildPacket(headerByte: number, bodyParts: Uint8Array[]): Uint8Array {
  let bodyLen = 0;
  for (const p of bodyParts) bodyLen += p.length;
  const rem = encodeRemLen(bodyLen);
  const pkt = new Uint8Array(1 + rem.length + bodyLen);
  pkt[0] = headerByte;
  pkt.set(rem, 1);
  let pos = 1 + rem.length;
  for (const p of bodyParts) {
    pkt.set(p, pos);
    pos += p.length;
  }
  return pkt;
}

export function connectMqttWs(url: string, topic: string, opts: ConnectOpts): SimpleMqttClient {
  let ws: WebSocket | null = null;
  let isConnected = false;
  let closed = false;
  let pingTimer: number | null = null;
  let rxBuf = new Uint8Array(0);

  const cleanup = () => {
    isConnected = false;
    if (pingTimer !== null) {
      window.clearInterval(pingTimer);
      pingTimer = null;
    }
  };

  try {
    ws = new WebSocket(url, 'mqtt');
    ws.binaryType = 'arraybuffer';
  } catch {
    opts.onError();
    return {
      get connected() {
        return false;
      },
      publish: () => {},
      end: () => {},
    };
  }

  ws.onopen = () => {
    if (closed || !ws) return;
    const varHead = new Uint8Array([0x00, 0x04, 0x4d, 0x51, 0x54, 0x54, 0x04, 0x02, 0x00, 0x3c]);
    const pkt = buildPacket(0x10, [varHead, utf8Field(opts.clientId)]);
    ws.send(pkt.buffer as ArrayBuffer);
  };

  ws.onmessage = (ev) => {
    if (closed) return;
    const chunk = new Uint8Array(ev.data as ArrayBuffer);
    const merged = new Uint8Array(rxBuf.length + chunk.length);
    merged.set(rxBuf, 0);
    merged.set(chunk, rxBuf.length);
    rxBuf = merged;

    while (rxBuf.length >= 2) {
      const rem = decodeRemLen(rxBuf, 1);
      if (!rem) break;
      const total = 1 + rem.bytes + rem.len;
      if (rxBuf.length < total) break;
      const pkt = rxBuf.subarray(0, total);
      rxBuf = rxBuf.subarray(total);

      const pType = pkt[0] & 0xf0;
      const body = pkt.subarray(1 + rem.bytes);

      if (pType === 0x20 && body.length >= 2 && body[1] === 0x00) {
        // CONNACK OK -> Subscribe immediately!
        const subPkt = buildPacket(0x82, [
          new Uint8Array([0x00, 0x01]),
          utf8Field(topic),
          new Uint8Array([0x00]),
        ]);
        ws?.send(subPkt.buffer as ArrayBuffer);
      } else if (pType === 0x90) {
        // SUBACK -> Ready!
        if (!isConnected) {
          isConnected = true;
          pingTimer = window.setInterval(() => {
            if (ws && ws.readyState === WebSocket.OPEN) {
              ws.send(new Uint8Array([0xc0, 0x00]));
            }
          }, 25000);
          opts.onConnect();
        }
      } else if (pType === 0x30 && body.length >= 2) {
        // PUBLISH (QoS 0/1)
        const qos = (pkt[0] >> 1) & 0x03;
        const tLen = (body[0] << 8) | body[1];
        const tStart = 2;
        const tEnd = tStart + tLen;
        if (tEnd <= body.length) {
          const msgTopic = new TextDecoder().decode(body.subarray(tStart, tEnd));
          const pStart = tEnd + (qos > 0 ? 2 : 0);
          const payloadStr = new TextDecoder().decode(body.subarray(pStart));
          opts.onMessage(msgTopic, payloadStr);
        }
      }
    }
  };

  ws.onerror = () => {
    cleanup();
    if (!closed) opts.onError();
  };

  ws.onclose = () => {
    cleanup();
  };

  return {
    get connected() {
      return isConnected && ws !== null && ws.readyState === WebSocket.OPEN;
    },
    publish(t: string, message: string) {
      if (!ws || ws.readyState !== WebSocket.OPEN || !isConnected) return;
      const pkt = buildPacket(0x30, [utf8Field(t), new TextEncoder().encode(message)]);
      ws.send(pkt.buffer as ArrayBuffer);
    },
    end() {
      closed = true;
      cleanup();
      try {
        ws?.close();
      } catch {
        // Ignore
      }
      ws = null;
    },
  };
}
