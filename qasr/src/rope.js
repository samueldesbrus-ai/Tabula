// ---------------------------------------------------------------
// Corde du grappin : un fil tendu de la main au crochet, et le
// crochet lui-même (trois griffes de fer).
// ---------------------------------------------------------------
import * as THREE from 'three';

const ropeGeo = new THREE.CylinderGeometry(0.03, 0.03, 1, 6, 1, true).translate(0, 0.5, 0).rotateX(Math.PI / 2);
const ropeMat = new THREE.MeshStandardMaterial({ color: '#e2c48c', roughness: 0.9, emissive: '#3a2a12' });
const ironMat = new THREE.MeshStandardMaterial({ color: '#3b3a38', roughness: 0.45, metalness: 0.6 });

export class Rope {
  constructor(scene) {
    this.line = new THREE.Mesh(ropeGeo, ropeMat);
    this.head = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.22, 6).rotateX(Math.PI / 2), ironMat);
    this.head.add(shaft);
    for (let i = 0; i < 3; i++) {
      const claw = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.016, 4, 8, Math.PI * 0.9), ironMat);
      claw.rotation.set(0, Math.PI / 2, (i / 3) * Math.PI * 2); claw.position.z = 0.1;
      const arm = new THREE.Group(); arm.rotation.z = (i / 3) * Math.PI * 2; arm.add(claw); this.head.add(arm);
    }
    this.line.visible = this.head.visible = false;
    this.line.frustumCulled = false;
    scene.add(this.line, this.head);
  }
  // a : la main, b : le crochet ; k (0..1) : part du trajet déjà faite par le crochet lancé
  show(a, b, k = 1) {
    const end = this.head.position.lerpVectors(a, b, k);
    const d = a.distanceTo(end);
    this.line.position.copy(a); this.line.lookAt(end); this.line.scale.set(1, 1, Math.max(d, 0.01));
    this.head.lookAt(end.clone().add(end.clone().sub(a)));
    this.line.visible = this.head.visible = true;
  }
  hide() { this.line.visible = this.head.visible = false; }
}
