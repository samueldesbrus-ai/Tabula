import * as THREE from 'three';
import { clamp, lerp } from './util.js';
import { stripeTexture } from './textures.js';

// Tissu qui ondule : l'ourlet bouge avec le vent et la marche.
function clothMaterial(params, u) {
  const m = new THREE.MeshStandardMaterial(params);
  m.onBeforeCompile = sh => {
    sh.uniforms.uTime = u.uTime;
    sh.uniforms.uMove = u.uMove;
    sh.vertexShader = 'uniform float uTime;\nuniform float uMove;\n' + sh.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float k = 1.0 - smoothstep(0.15, 1.15, position.y);
      float ang = atan(position.x, position.z);
      transformed.x += sin(uTime * 2.1 + ang * 3.0) * 0.012 * k + sin(uTime * 8.0 + ang * 2.0) * 0.022 * k * uMove;
      transformed.z += cos(uTime * 1.7 + ang * 2.0) * 0.012 * k - 0.11 * k * uMove;
      transformed.y += sin(uTime * 9.0 + ang * 4.0) * 0.014 * k * uMove;`
    );
  };
  return m;
}

export class Character {
  constructor() {
    this.root = new THREE.Group();
    this.body = new THREE.Group();
    this.root.add(this.body);
    this.u = { uTime: { value: 0 }, uMove: { value: 0 } };
    this.phase = 0;
    this.move = 0;
    this.sitting = false;
    this.onStep = null;

    const V = (x, y) => new THREE.Vector2(x, y);
    const linen = clothMaterial({ color: '#ebe1cd', roughness: 1, side: THREE.DoubleSide }, this.u);
    const mantle = clothMaterial({ color: '#ffffff', map: stripeTexture(), roughness: 0.95, side: THREE.DoubleSide }, this.u);
    const sleeve = new THREE.MeshStandardMaterial({ color: '#e4d9c3', roughness: 1 });
    const skin = new THREE.MeshStandardMaterial({ color: '#a26b47', roughness: 0.75 });
    const leather = new THREE.MeshStandardMaterial({ color: '#5a3b24', roughness: 0.9 });
    const sash = new THREE.MeshStandardMaterial({ color: '#b4532d', roughness: 0.9 });
    const cord = new THREE.MeshStandardMaterial({ color: '#2b2220', roughness: 0.9 });
    const add = (parent, geo, mat, x = 0, y = 0, z = 0) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.castShadow = true;
      parent.add(m);
      return m;
    };

    // jambes (on voit surtout les pieds et sandales sous l'ourlet)
    this.legs = [-1, 1].map(s => {
      const p = new THREE.Group();
      p.position.set(0.09 * s, 0.92, 0);
      add(p, new THREE.CapsuleGeometry(0.065, 0.7, 4, 8), skin, 0, -0.45, 0);
      add(p, new THREE.BoxGeometry(0.12, 0.05, 0.27), leather, 0, -0.885, 0.05);
      this.body.add(p);
      return p;
    });

    // tunique de lin
    const robe = [V(0.33, 0.1), V(0.31, 0.35), V(0.265, 0.75), V(0.235, 1.0), V(0.25, 1.2), V(0.26, 1.36), V(0.2, 1.47), V(0.085, 1.53)];
    add(this.body, new THREE.LatheGeometry(robe, 22), linen);
    // manteau indigo drapé sur le dos et une épaule
    const cloak = [V(0.36, 0.42), V(0.32, 0.72), V(0.285, 1.02), V(0.292, 1.25), V(0.297, 1.38), V(0.228, 1.5), V(0.1, 1.555)];
    add(this.body, new THREE.LatheGeometry(cloak, 24, Math.PI * 0.62, Math.PI * 1.06), mantle);
    const belt = add(this.body, new THREE.TorusGeometry(0.248, 0.032, 6, 24), sash, 0, 1.0, 0);
    belt.rotation.x = Math.PI / 2;

    // tête, voile et cordelette
    add(this.body, new THREE.CylinderGeometry(0.05, 0.06, 0.12, 8), skin, 0, 1.56, 0);
    add(this.body, new THREE.SphereGeometry(0.118, 16, 12), skin, 0, 1.68, 0.01);
    add(this.body, new THREE.SphereGeometry(0.145, 18, 12, Math.PI * 0.85, Math.PI * 1.3, 0, Math.PI * 0.62), linen, 0, 1.69, -0.005);
    add(this.body, new THREE.CylinderGeometry(0.14, 0.25, 0.38, 16, 1, true, Math.PI * 0.55, Math.PI * 0.9), linen, 0, 1.5, -0.02);
    const band = add(this.body, new THREE.TorusGeometry(0.142, 0.014, 6, 24), cord, 0, 1.735, 0);
    band.rotation.x = Math.PI / 2;

    // bras
    this.arms = [-1, 1].map(s => {
      const p = new THREE.Group();
      p.position.set(0.255 * s, 1.41, 0);
      p.rotation.z = 0.09 * s;
      add(p, new THREE.CylinderGeometry(0.06, 0.1, 0.6, 10), sleeve, 0, -0.28, 0);
      add(p, new THREE.SphereGeometry(0.047, 10, 8), skin, 0, -0.6, 0);
      this.body.add(p);
      return p;
    });

    // seau porté
    const wood = new THREE.MeshStandardMaterial({ color: '#6e4a2c', roughness: 0.85 });
    this.bucket = new THREE.Group();
    add(this.bucket, new THREE.CylinderGeometry(0.15, 0.12, 0.24, 14), wood, 0, -0.2, 0);
    const water = add(this.bucket, new THREE.CircleGeometry(0.14, 14), new THREE.MeshStandardMaterial({ color: '#2d6a7a', roughness: 0.15 }), 0, -0.09, 0);
    water.rotation.x = -Math.PI / 2;
    const handle = add(this.bucket, new THREE.TorusGeometry(0.15, 0.01, 4, 16, Math.PI), cord, 0, -0.08, 0);
    handle.rotation.y = Math.PI / 2;
    this.bucket.position.set(0, -0.62, 0);
    this.bucket.visible = false;
    this.arms[1].add(this.bucket);
  }

  setCarry(v) { this.bucket.visible = v; }
  gesture() {}

  update(dt, speed, time) {
    this.u.uTime.value = time;
    const m = clamp(speed / 4.4, 0, 1);
    this.move = lerp(this.move, m, 1 - Math.exp(-dt * 6));
    this.u.uMove.value = this.move;
    if (this.sitting) {
      this.body.position.y = lerp(this.body.position.y, -0.44, 1 - Math.exp(-dt * 8));
      this.body.rotation.x = 0;
      this.legs.forEach(l => (l.rotation.x = lerp(l.rotation.x, -1.45, 1 - Math.exp(-dt * 8))));
      this.arms.forEach(a => (a.rotation.x = lerp(a.rotation.x, -0.55, 1 - Math.exp(-dt * 8))));
      return;
    }
    const prev = Math.sin(this.phase);
    this.phase += dt * (1.6 + speed * 2.4) * (speed > 0.1 ? 1 : 0);
    const s = Math.sin(this.phase);
    if (speed > 0.3 && Math.sign(s) !== Math.sign(prev) && this.onStep) this.onStep(speed);
    const amp = clamp(speed / 2.6, 0, 1);
    const swing = s * 0.55 * amp;
    this.legs[0].rotation.x = swing;
    this.legs[1].rotation.x = -swing;
    const carry = this.bucket.visible;
    this.arms[0].rotation.x = -swing * 0.8;
    this.arms[1].rotation.x = carry ? 0.1 + swing * 0.15 : swing * 0.8;
    const breath = Math.sin(time * 1.6) * 0.006;
    this.body.position.y = lerp(this.body.position.y, Math.abs(s) * 0.035 * amp + breath, 1 - Math.exp(-dt * 12));
    this.body.rotation.x = lerp(this.body.rotation.x, 0.07 * this.move, 1 - Math.exp(-dt * 6));
  }
}
