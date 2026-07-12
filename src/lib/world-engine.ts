import {
  SCENE_REGISTRY,
  getLocationBySlug,
  type LocationMetadata,
  type WorldState,
} from "./world";
import { CameraDirector } from "./camera-director";

export type WorldEventType =
  | "LOCATION_ENTER"
  | "LOCATION_EXIT"
  | "MISSION_CHANGED"
  | "WORLD_READY"
  | "TRANSITION_STARTED"
  | "TRANSITION_FINISHED";

export type WorldEventListener = (data?: any) => void;

export class WorldEngine {
  private state: WorldState;
  private listeners: Map<WorldEventType, Set<WorldEventListener>>;
  private preloadedLocations: Set<string>;
  private onStateChangeCallback?: (state: WorldState) => void;

  constructor(initialState: WorldState, onStateChange?: (state: WorldState) => void) {
    this.state = initialState;
    this.listeners = new Map();
    this.preloadedLocations = new Set();
    this.onStateChangeCallback = onStateChange;

    // Trigger initial world ready event
    setTimeout(() => {
      this.dispatchEvent("WORLD_READY", this.state);
      this.preloadAdjacentLocations(this.state.currentLocation);
    }, 0);
  }

  private updateState(updater: (prev: WorldState) => Partial<WorldState>) {
    const nextState = {
      ...this.state,
      ...updater(this.state),
    };
    this.state = nextState;
    if (this.onStateChangeCallback) {
      this.onStateChangeCallback(nextState);
    }
  }

  public getCurrentLocation(): LocationMetadata | undefined {
    return getLocationBySlug(this.state.currentLocation);
  }

  public getVisitedLocations(): string[] {
    return [...this.state.visitedLocations];
  }

  public getState(): WorldState {
    return { ...this.state };
  }

  public addEventListener(event: WorldEventType, callback: WorldEventListener) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)?.add(callback);
  }

  public removeEventListener(event: WorldEventType, callback: WorldEventListener) {
    this.listeners.get(event)?.delete(callback);
  }

  private dispatchEvent(event: WorldEventType, data?: any) {
    this.listeners.get(event)?.forEach((callback) => {
      try {
        callback(data);
      } catch (err) {
        console.error(`Error in event listener for ${event}:`, err);
      }
    });
  }

  public preloadLocation(slug: string) {
    if (this.preloadedLocations.has(slug)) return;

    const location = getLocationBySlug(slug);
    if (!location) return;

    this.preloadedLocations.add(slug);
    
    if (location.onPreload) {
      location.onPreload();
    }
    
    console.log(`[World Engine] Asynchronously preloading assets for: ${slug}`);
  }

  private preloadAdjacentLocations(currentSlug: string) {
    const location = getLocationBySlug(currentSlug);
    if (!location) return;

    location.nextLocations.forEach((nextSlug) => this.preloadLocation(nextSlug));
    location.previousLocations.forEach((prevSlug) => this.preloadLocation(prevSlug));
  }

  // Promise-based Scene Transition Pipeline
  public async changeLocation(destinationSlug: string) {
    const currentLocation = this.getCurrentLocation();
    const destination = getLocationBySlug(destinationSlug);

    if (!destination || destinationSlug === this.state.currentLocation) return;

    // 1. HUD lock: Set transitionInProgress = true
    this.updateState(() => ({ transitionInProgress: true }));
    this.dispatchEvent("TRANSITION_STARTED", {
      from: this.state.currentLocation,
      to: destinationSlug,
    });

    // 2. Location Exit: Trigger onExit callback
    if (currentLocation) {
      this.dispatchEvent("LOCATION_EXIT", currentLocation);
      if (currentLocation.onExit) {
        currentLocation.onExit();
      }
    }

    // 3. Asset Preloading: Preload destination adjacent nodes during camera movement
    this.preloadAdjacentLocations(destinationSlug);

    // 4. Camera movement: Delegate transition type execution to CameraDirector
    try {
      const transitionType = destination.transitionType;
      if (transitionType === "orbit") {
        await CameraDirector.orbit(destination);
      } else if (transitionType === "zoom") {
        await CameraDirector.zoom(destination);
      } else if (transitionType === "portal") {
        await CameraDirector.portal(destination);
      } else if (transitionType === "fade") {
        await CameraDirector.fade(destination);
      } else {
        await CameraDirector.flyTo(destination);
      }
    } catch (err) {
      console.error("Camera transition animation failed:", err);
      // Fallback delay to maintain stability
      await new Promise((resolve) => setTimeout(resolve, 800));
    }

    // 5. Scene swap: Update currentLocation and visited registers
    const isNewLocation = !this.state.visitedLocations.includes(destinationSlug);
    const nextVisited = isNewLocation
      ? [...this.state.visitedLocations, destinationSlug]
      : this.state.visitedLocations;

    const nextDiscovered = this.state.discoveredLocations.includes(destinationSlug)
      ? this.state.discoveredLocations
      : [...this.state.discoveredLocations, destinationSlug];

    const missionChanged = this.state.activeMission !== destination.missionId;

    this.updateState(() => ({
      previousLocation: this.state.currentLocation,
      currentLocation: destinationSlug,
      visitedLocations: nextVisited,
      discoveredLocations: nextDiscovered,
      activeMission: destination.missionId,
    }));

    if (missionChanged) {
      this.dispatchEvent("MISSION_CHANGED", destination.missionId);
    }

    // 6. Camera settle: Trigger LOCATION_ENTER event
    this.dispatchEvent("LOCATION_ENTER", destination);
    if (destination.onEnter) {
      destination.onEnter();
    }

    // Short settle buffer
    await new Promise((resolve) => setTimeout(resolve, 300));

    // 7. HUD unlock: Set transitionInProgress = false
    this.updateState(() => ({ transitionInProgress: false }));
    this.dispatchEvent("TRANSITION_FINISHED", destination);
  }

  public enterLocation(slug: string) {
    const loc = getLocationBySlug(slug);
    if (loc && loc.onEnter) {
      loc.onEnter();
    }
  }

  public leaveLocation(slug: string) {
    const loc = getLocationBySlug(slug);
    if (loc && loc.onExit) {
      loc.onExit();
    }
  }
}
