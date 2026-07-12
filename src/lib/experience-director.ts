import { type LocationMetadata } from "./world";
import { CameraDirector } from "./camera-director";
import {
  LightingManager,
  AmbientManager,
  ParticleManager,
  AudioManager,
  NomadManager,
} from "./experience-managers";

class ExperienceDirectorClass {
  public lighting = new LightingManager();
  public ambient = new AmbientManager();
  public particles = new ParticleManager();
  public audio = new AudioManager();
  public nomad = new NomadManager();

  // Unified Transition Experience Pipeline (Coordinated Flow)
  public async changeLocation(
    from: LocationMetadata | undefined,
    to: LocationMetadata
  ): Promise<void> {
    console.log(`[Experience Director] Transition sequence initiated: ${from?.slug || "none"} -> ${to.slug}`);

    // PHASE 1: EXIT SEQUENCE (Asynchronous & Coordinated)
    if (from) {
      const exitPromises: Promise<any>[] = [
        this.audio.fadeOut(0.4),
        this.nomad.triggerExitAnimation(from.exitAnimation),
        this.lighting.setPreset("transition-dark", 0.4),
      ];
      await Promise.all(exitPromises);
    }

    // PHASE 2: TRAVEL & TRANSIT SEQUENCE (Camera Movement + Asset Preload)
    const cameraPromise = this.executeCameraTransition(to);
    
    // Mid-transit configuration swaps (run in parallel with camera flight)
    const configPromises: Promise<any>[] = [
      this.ambient.setWeather(to.weather, to.fogDensity),
      this.particles.setPreset(to.particlePreset, 2.0), // Speed up particles during travel
    ];
    
    await Promise.all([cameraPromise, ...configPromises]);

    // PHASE 3: ENTRY SEQUENCE (Mount, Illuminate & Awaken)
    const entryPromises: Promise<any>[] = [
      this.lighting.setPreset(to.lightingPreset, 0.6),
      this.nomad.spawnAt(to.nomadSpawnPoint, to.nomadBehavior),
      this.nomad.triggerEntryAnimation(to.entryAnimation),
      this.audio.playSoundscape(to.soundscape, to.musicTheme),
      this.particles.setPreset(to.particlePreset, 1.0), // Restore normal speed
    ];
    
    await Promise.all(entryPromises);
    
    console.log(`[Experience Director] Transition complete. Scene Ready: ${to.title}`);
  }

  private async executeCameraTransition(to: LocationMetadata): Promise<void> {
    const transitionType = to.transitionType;
    if (transitionType === "orbit") {
      await CameraDirector.orbit(to);
    } else if (transitionType === "zoom") {
      await CameraDirector.zoom(to);
    } else if (transitionType === "portal") {
      await CameraDirector.portal(to);
    } else if (transitionType === "fade") {
      await CameraDirector.fade(to);
    } else {
      await CameraDirector.flyTo(to);
    }
  }
}

export const ExperienceDirector = new ExperienceDirectorClass();
