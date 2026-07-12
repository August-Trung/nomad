import * as THREE from "three";
import gsap from "gsap";
import { type LocationMetadata } from "./world";

class CameraDirectorClass {
  private camera: THREE.Camera | null = null;
  private currentTween: gsap.core.Tween | gsap.core.Timeline | null = null;

  public registerCamera(camera: THREE.Camera) {
    this.camera = camera;
  }

  public unregisterCamera() {
    this.camera = null;
  }

  public async flyTo(location: LocationMetadata): Promise<void> {
    if (!this.camera) return;
    const { position, target, fov } = location.cameraPreset;
    const targetVector = new THREE.Vector3(...target);
    await this.animateCamera(position, targetVector, fov, 1.6, "power3.inOut");
  }

  public async orbit(location: LocationMetadata): Promise<void> {
    if (!this.camera) return;
    const { position, target, fov } = location.cameraPreset;
    const targetVector = new THREE.Vector3(...target);

    // Dynamic curve midpoint calculation
    const midPoint = [
      (this.camera.position.x + position[0]) / 2 + 6,
      (this.camera.position.y + position[1]) / 2 + 3,
      (this.camera.position.z + position[2]) / 2 + 6,
    ];

    await this.animateCamera(midPoint, targetVector, fov, 0.8, "power2.in");
    await this.animateCamera(position, targetVector, fov, 0.8, "power2.out");
  }

  public async zoom(location: LocationMetadata): Promise<void> {
    if (!this.camera) return;
    const { position, target, fov } = location.cameraPreset;

    const timeline = gsap.timeline();
    timeline.to(this.camera, {
      fov: 115,
      duration: 0.6,
      ease: "power2.in",
      onUpdate: () => {
        if (this.camera && "updateProjectionMatrix" in this.camera) {
          (this.camera as THREE.PerspectiveCamera).updateProjectionMatrix();
        }
      },
    });

    timeline.to(this.camera.position, {
      x: position[0],
      y: position[1],
      z: position[2],
      duration: 1.2,
      ease: "power3.inOut",
    }, 0);

    timeline.to(this.camera, {
      fov: fov,
      duration: 0.6,
      ease: "power3.out",
      onUpdate: () => {
        if (this.camera && "updateProjectionMatrix" in this.camera) {
          (this.camera as THREE.PerspectiveCamera).updateProjectionMatrix();
        }
      },
    }, 0.6);

    return new Promise((resolve) => {
      timeline.eventCallback("onComplete", resolve);
    });
  }

  public async portal(location: LocationMetadata): Promise<void> {
    if (!this.camera) return;
    const { position, target, fov } = location.cameraPreset;
    const targetVector = new THREE.Vector3(...target);

    // Zoom in deep
    await this.animateCamera(
      [this.camera.position.x * 0.1, this.camera.position.y * 0.1, 1.5],
      targetVector,
      12,
      0.8,
      "power4.in"
    );

    // Teleport position instantly
    this.camera.position.set(position[0], position[1], position[2]);
    if ("updateProjectionMatrix" in this.camera) {
      (this.camera as THREE.PerspectiveCamera).fov = 120;
      (this.camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    }

    // Ease back out
    await this.animateCamera(position, targetVector, fov, 0.8, "power3.out");
  }

  public async fade(location: LocationMetadata): Promise<void> {
    if (!this.camera) return;
    const { position, target, fov } = location.cameraPreset;
    const targetVector = new THREE.Vector3(...target);
    await this.animateCamera(position, targetVector, fov, 1.4, "power2.inOut");
  }

  public shake(intensity: number) {
    if (!this.camera) return;
    const originalPos = this.camera.position.clone();
    gsap.to(this.camera.position, {
      x: `+=${(Math.random() - 0.5) * intensity}`,
      y: `+=${(Math.random() - 0.5) * intensity}`,
      duration: 0.05,
      repeat: 5,
      yoyo: true,
      onComplete: () => {
        if (this.camera) {
          this.camera.position.copy(originalPos);
        }
      },
    });
  }

  public focus(target: [number, number, number]) {
    if (!this.camera) return;
    const targetVector = new THREE.Vector3(...target);
    const lookAtMatrix = new THREE.Matrix4().lookAt(
      this.camera.position,
      targetVector,
      new THREE.Vector3(0, 1, 0)
    );
    const targetRotation = new THREE.Quaternion().setFromRotationMatrix(lookAtMatrix);

    gsap.to(this.camera.quaternion, {
      x: targetRotation.x,
      y: targetRotation.y,
      z: targetRotation.z,
      w: targetRotation.w,
      duration: 1.0,
      ease: "power2.out",
    });
  }

  public reset() {
    if (this.currentTween) {
      this.currentTween.kill();
      this.currentTween = null;
    }
  }

  private animateCamera(
    position: [number, number, number] | number[],
    target: THREE.Vector3,
    fov: number,
    duration: number,
    ease: string
  ): Promise<void> {
    return new Promise((resolve) => {
      if (!this.camera) return resolve();

      if (this.currentTween) {
        this.currentTween.kill();
      }

      const tl = gsap.timeline({
        onComplete: resolve,
      });

      tl.to(
        this.camera.position,
        {
          x: position[0],
          y: position[1],
          z: position[2],
          duration,
          ease,
          onUpdate: () => {
            if (this.camera) this.camera.lookAt(target);
          },
        },
        0
      );

      if ("updateProjectionMatrix" in this.camera) {
        tl.to(
          this.camera,
          {
            fov,
            duration,
            ease,
            onUpdate: () => {
              (this.camera as THREE.PerspectiveCamera).updateProjectionMatrix();
            },
          },
          0
        );
      }

      this.currentTween = tl;
    });
  }
}

export const CameraDirector = new CameraDirectorClass();
