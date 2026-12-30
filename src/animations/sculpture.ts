// Orthographic sections in local space, projected from a moving perspective camera.
export function sculpture(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { sin, cos, PI, pow, sign } = Math;
  let last = -1;
  return (t: number) => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const d = Math.min(devicePixelRatio, 1.65, 2050 / w);
    if (
      canvas.width !== Math.round(w * d) ||
      canvas.height !== Math.round(h * d)
    ) {
      canvas.width = Math.round(w * d);
      canvas.height = Math.round(h * d);
    } else if (last === t) return;
    last = t;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const smooth = t * t * (3 - 2 * t);
    const yaw = 0.22 + smooth * 2.3,
      pitch = -0.26 + 0.73 * sin(t * PI);
    const size = Math.min(w * 0.306, h * 0.282) * (1 + 0.18 * sin(PI * t));
    const cx = w * (w > h ? 0.65 - 0.3 * smooth : 0.5);
    const cy = h * (w > h ? 0.48 : 0.45);
    const camera = 5.8;
    function project(x: number, y: number, z: number) {
      const ax = x * cos(yaw) - z * sin(yaw),
        az = z * cos(yaw) + x * sin(yaw);
      const depth = az * cos(pitch) - y * sin(pitch);
      const k = (size * camera) / (camera - depth);
      return [cx + ax * k, cy + (y * cos(pitch) + az * sin(pitch)) * k, depth];
    }
    const faces: { p: number[][]; z: number; fill: string }[] = [];
    const count = w < 700 ? 28 : 38,
      segments = w < 700 ? 48 : 64;
    for (let j = 0; j < count; j++) {
      const u = j / (count - 1),
        z = (u - 0.5) * (2.2 - 1.42 * smooth);
      const twist = (u - 0.5) * sin(t * PI) * 2.65;
      const radius = 1 - 0.28 * smooth + 0.26 * smooth * sin(u * PI);
      const curve = (a: number) =>
        sign(a) * pow(Math.abs(a), 0.18 + 0.82 * smooth);
      const section = (i: number, r: number) => {
        const a = (2 * PI * i) / segments;
        const x = curve(cos(a)) * r,
          y = curve(sin(a)) * r;
        return project(
          x * cos(twist) - y * sin(twist),
          x * sin(twist) + y * cos(twist),
          z,
        );
      };
      const outer = [],
        inner = [];
      for (let i = 0; i <= segments; i++) {
        outer.push(section(i, radius));
        inner.push(section(i, radius - (0.068 + 0.22 * smooth)));
      }
      for (let i = 0; i < segments; i++) {
        const p = [outer[i], outer[i + 1], inner[i + 1], inner[i]];
        const angle = Math.atan2(p[1][1] - p[0][1], p[1][0] - p[0][0]);
        const glint = pow(0.5 + 0.5 * cos(angle * 2 + u * 5 - 6 * t), 6);
        const light =
          0.12 + 0.35 * (0.5 + 0.5 * sin(u * 5 + angle + 3 * t)) + 0.53 * glint;
        const c = Math.floor(35 + light * 220);
        const fill =
          Math.abs(u - (0.18 + 0.64 * t)) < 0.035
            ? "rgb(255,87,36)"
            : "rgb(" + c + "," + (c - 2) + "," + (c - 8) + ")";
        faces.push({ p, z: (p[0][2] + p[1][2]) / 2, fill });
      }
    }
    faces.sort((a, b) => a.z - b.z);
    for (const { p, fill } of faces) {
      ctx.beginPath();
      ctx.moveTo(p[0][0], p[0][1]);
      for (let i = 1; i < 4; i++) ctx.lineTo(p[i][0], p[i][1]);
      ctx.closePath();
      ctx.fillStyle = ctx.strokeStyle = fill;
      ctx.lineWidth = 0.72;
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(p[0][0], p[0][1]);
      ctx.lineTo(p[1][0], p[1][1]);
      ctx.strokeStyle = "rgba(255,250,231,.54)";
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
  };
}
