import {
  SCENE_REGISTRY,
  getLocationBySlug,
  type LocationMetadata,
  type WorldState,
} from "./world";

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

  // State state updater helper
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

  // Getters
  public getCurrentLocation(): LocationMetadata | undefined {
    return getLocationBySlug(this.state.currentLocation);
  }

  public getVisitedLocations(): string[] {
    return [...this.state.visitedLocations];
  }

  public getState(): WorldState {
    return { ...this.state };
  }

  // Event Pub/Sub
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

  // Preloading System
  public preloadLocation(slug: string) {
    if (this.preloadedLocations.has(slug)) return;

    const location = getLocationBySlug(slug);
    if (!location) return;

    this.preloadedLocations.add(slug);
    
    // Lifecycle invoke placeholder
    if (location.onPreload) {
      location.onPreload();
    }
    
    console.log(`[World Engine] Asynchronously preloading assets for: ${slug}`);
  }

  private preloadAdjacentLocations(currentSlug: string) {
    const location = getLocationBySlug(currentSlug);
    if (!location) return;

    // Preload next and adjacent locations defined in scene graph
    location.nextLocations.forEach((nextSlug) => this.preloadLocation(nextSlug));
    location.previousLocations.forEach((prevSlug) => this.preloadLocation(prevSlug));
  }

  // Transition Lifecycle Actions
  public async changeLocation(destinationSlug: string) {
    const currentLocation = this.getCurrentLocation();
    const destination = getLocationBySlug(destinationSlug);

    if (!destination || destinationSlug === this.state.currentLocation) return;

    // 1. Lock state & start transitions
    this.updateState(() => ({ transitionInProgress: true }));
    this.dispatchEvent("TRANSITION_STARTED", {
      from: this.state.currentLocation,
      to: destinationSlug,
    });

    // 2. Trigger exit lifecycle on active location
    if (currentLocation) {
      this.dispatchEvent("LOCATION_EXIT", currentLocation);
      if (currentLocation.onExit) {
        currentLocation.onExit();
      }
    }

    // 3. Simulate short exit phase timing delay (milestone placeholder)
    await new Promise((resolve) => setTimeout(resolve, 400));

    // 4. Update core state variables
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

    // 5. Trigger enter lifecycle on destination location
    this.dispatchEvent("LOCATION_ENTER", destination);
    if (destination.onEnter) {
      destination.onEnter();
    }

    // 6. Preload new adjacent paths
    this.preloadAdjacentLocations(destinationSlug);

    // 7. Settle transitions
    this.updateState(() => ({ transitionInProgress: false }));
    this.dispatchEvent("TRANSITION_FINISHED", destination);
  }

  // Manual lifecycle triggers for future milestones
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
