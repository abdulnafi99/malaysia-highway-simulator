export class InputController {
  constructor() {
    this.keys = new Set();
    this.pointers = new Map();
    addEventListener("keydown", e => this.keys.add(e.code));
    addEventListener("keyup", e => this.keys.delete(e.code));
    addEventListener("blur", () => { this.keys.clear(); this.pointers.clear(); });
    document.querySelectorAll("[data-control]").forEach(button => {
      const name = button.dataset.control;
      const down = e => { e.preventDefault(); button.setPointerCapture?.(e.pointerId); this.pointers.set(e.pointerId, name); };
      const up = e => { e.preventDefault(); this.pointers.delete(e.pointerId); };
      button.addEventListener("pointerdown", down);
      button.addEventListener("pointerup", up);
      button.addEventListener("pointercancel", up);
      button.addEventListener("lostpointercapture", up);
    });
  }
  value(name) {
    const active = [...this.pointers.values()];
    if (name === "throttle") return Number(this.keys.has("KeyW") || this.keys.has("ArrowUp") || active.includes("throttle"));
    if (name === "brake") return Number(this.keys.has("KeyS") || this.keys.has("ArrowDown") || active.includes("brake"));
    const left = this.keys.has("KeyA") || this.keys.has("ArrowLeft") || active.includes("left");
    const right = this.keys.has("KeyD") || this.keys.has("ArrowRight") || active.includes("right");
    return name === "steer" ? Number(right) - Number(left) : 0;
  }
}