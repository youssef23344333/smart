import { create } from 'zustand';

export interface SensorData {
  noxInput: number;
  noxOutput: number;
  coInput: number;
  coOutput: number;
  co2Input: number;
  co2Output: number;
  temperature: number;
  pressure: number;
  flowRate: number;
  efficiency: number;
}

export interface ComponentStatus {
  filterId: string;
  name: string;
  status: 'active' | 'inactive' | 'warning';
  efficiency: number;
  temperature: number;
}

export interface SystemState {
  sensorData: SensorData;
  components: ComponentStatus[];
  selectedComponent: string | null;
  isSimulating: boolean;
  simulationSpeed: number;
}

interface SensorStore extends SystemState {
  updateSensorData: (data: Partial<SensorData>) => void;
  updateComponent: (id: string, status: Partial<ComponentStatus>) => void;
  selectComponent: (id: string | null) => void;
  startSimulation: () => void;
  stopSimulation: () => void;
  setSimulationSpeed: (speed: number) => void;
  resetSystem: () => void;
}

const initialSensorData: SensorData = {
  noxInput: 450,
  noxOutput: 45,
  coInput: 280,
  coOutput: 28,
  co2Input: 4200,
  co2Output: 3500,
  temperature: 350,
  pressure: 1.2,
  flowRate: 85,
  efficiency: 90,
};

const initialComponents: ComponentStatus[] = [
  {
    filterId: 'pre-filter',
    name: 'Pre-Filter',
    status: 'active',
    efficiency: 85,
    temperature: 280,
  },
  {
    filterId: 'scr-module',
    name: 'SCR Module',
    status: 'active',
    efficiency: 92,
    temperature: 350,
  },
  {
    filterId: 'particulate-filter',
    name: 'Particulate Filter',
    status: 'active',
    efficiency: 95,
    temperature: 320,
  },
  {
    filterId: 'nox-sensor',
    name: 'NOx Sensor',
    status: 'active',
    efficiency: 99,
    temperature: 150,
  },
  {
    filterId: 'co-sensor',
    name: 'CO Sensor',
    status: 'active',
    efficiency: 98,
    temperature: 150,
  },
  {
    filterId: 'co2-sensor',
    name: 'CO₂ Sensor',
    status: 'active',
    efficiency: 97,
    temperature: 150,
  },
  {
    filterId: 'pump-1',
    name: 'Pump 1 (Urea)',
    status: 'active',
    efficiency: 88,
    temperature: 45,
  },
  {
    filterId: 'pump-2',
    name: 'Pump 2 (Coolant)',
    status: 'active',
    efficiency: 90,
    temperature: 40,
  },
];

export const useSensorStore = create<SensorStore>((set) => ({
  sensorData: initialSensorData,
  components: initialComponents,
  selectedComponent: null,
  isSimulating: false,
  simulationSpeed: 1,

  updateSensorData: (data) =>
    set((state) => ({
      sensorData: { ...state.sensorData, ...data },
    })),

  updateComponent: (id, status) =>
    set((state) => ({
      components: state.components.map((comp) =>
        comp.filterId === id ? { ...comp, ...status } : comp
      ),
    })),

  selectComponent: (id) =>
    set(() => ({
      selectedComponent: id,
    })),

  startSimulation: () =>
    set(() => ({
      isSimulating: true,
    })),

  stopSimulation: () =>
    set(() => ({
      isSimulating: false,
    })),

  setSimulationSpeed: (speed) =>
    set(() => ({
      simulationSpeed: speed,
    })),

  resetSystem: () =>
    set(() => ({
      sensorData: initialSensorData,
      components: initialComponents,
      selectedComponent: null,
      isSimulating: false,
      simulationSpeed: 1,
    })),
}));
