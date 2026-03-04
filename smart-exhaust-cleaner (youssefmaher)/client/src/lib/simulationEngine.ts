import { useSensorStore } from './sensorStore';

export class SimulationEngine {
  private animationFrameId: number | null = null;
  private lastUpdateTime: number = 0;
  private updateInterval: number = 100; // milliseconds

  start() {
    const store = useSensorStore.getState();
    if (store.isSimulating) return;

    store.startSimulation();
    this.lastUpdateTime = Date.now();
    this.animate();
  }

  stop() {
    const store = useSensorStore.getState();
    store.stopSimulation();
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  private animate = () => {
    const currentTime = Date.now();
    if (currentTime - this.lastUpdateTime >= this.updateInterval) {
      this.updateSimulation();
      this.lastUpdateTime = currentTime;
    }

    const store = useSensorStore.getState();
    if (store.isSimulating) {
      this.animationFrameId = requestAnimationFrame(this.animate);
    }
  };

  private updateSimulation() {
    const store = useSensorStore.getState();
    const { sensorData, simulationSpeed } = store;

    // Simulate realistic gas fluctuations
    const noxVariation = (Math.sin(Date.now() / 3000) * 20 + Math.random() * 10) * simulationSpeed;
    const coVariation = (Math.cos(Date.now() / 2500) * 15 + Math.random() * 8) * simulationSpeed;
    const co2Variation = (Math.sin(Date.now() / 4000) * 100 + Math.random() * 50) * simulationSpeed;

    // Calculate new values with some randomness
    const newNoxInput = Math.max(400, sensorData.noxInput + noxVariation);
    const newCoInput = Math.max(250, sensorData.coInput + coVariation);
    const newCo2Input = Math.max(4000, sensorData.co2Input + co2Variation);

    // Output values are based on input with filter efficiency
    const filterEfficiency = 0.9 + Math.random() * 0.05;
    const noxOutput = newNoxInput * (1 - filterEfficiency);
    const coOutput = newCoInput * (1 - filterEfficiency);
    const co2Output = newCo2Input * (1 - filterEfficiency);

    // Calculate overall efficiency
    const totalInput = newNoxInput + newCoInput + newCo2Input;
    const totalOutput = noxOutput + coOutput + co2Output;
    const efficiency = Math.round(((totalInput - totalOutput) / totalInput) * 100);

    // Temperature and pressure variations
    const temperature = 340 + Math.sin(Date.now() / 5000) * 20 + Math.random() * 10;
    const pressure = 1.15 + Math.sin(Date.now() / 4000) * 0.1 + Math.random() * 0.05;
    const flowRate = 80 + Math.sin(Date.now() / 3500) * 10 + Math.random() * 5;

    store.updateSensorData({
      noxInput: Math.round(newNoxInput),
      noxOutput: Math.round(noxOutput),
      coInput: Math.round(newCoInput),
      coOutput: Math.round(coOutput),
      co2Input: Math.round(newCo2Input),
      co2Output: Math.round(co2Output),
      temperature: Math.round(temperature * 10) / 10,
      pressure: Math.round(pressure * 100) / 100,
      flowRate: Math.round(flowRate * 10) / 10,
      efficiency: Math.max(0, Math.min(100, efficiency)),
    });

    // Update component statuses based on system state
    this.updateComponentStatuses();
  }

  private updateComponentStatuses() {
    const store = useSensorStore.getState();
    const { sensorData, components } = store;

    components.forEach((component) => {
      let status: 'active' | 'inactive' | 'warning' = 'active';
      let efficiency = component.efficiency;

      // Determine status based on sensor readings
      if (sensorData.temperature > 400) {
        status = 'warning';
        efficiency = Math.max(70, efficiency - 5);
      } else if (sensorData.efficiency < 80) {
        status = 'warning';
        efficiency = Math.max(75, efficiency - 2);
      }

      // Simulate slight efficiency degradation over time
      efficiency = Math.max(50, efficiency - 0.1);

      // Add some randomness to temperature
      const tempVariation = (Math.random() - 0.5) * 10;

      store.updateComponent(component.filterId, {
        status,
        efficiency: Math.round(efficiency * 10) / 10,
        temperature: Math.round((component.temperature + tempVariation) * 10) / 10,
      });
    });
  }

  reset() {
    this.stop();
    useSensorStore.getState().resetSystem();
  }
}

// Create singleton instance
export const simulationEngine = new SimulationEngine();
