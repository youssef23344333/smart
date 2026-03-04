import { useSensorStore } from '@/lib/sensorStore';
import { Card } from '@/components/ui/card';

interface ComponentInfo {
  id: string;
  name: string;
  description: string;
  function: string;
  specifications: Record<string, string>;
}

const componentDatabase: Record<string, ComponentInfo> = {
  'pre-filter': {
    id: 'pre-filter',
    name: 'Pre-Filter',
    description: 'First stage particulate filtration',
    function: 'Removes large particles and protects downstream components',
    specifications: {
      'Material': 'Synthetic fiber mesh',
      'Efficiency': '85-90%',
      'Replacement': 'Every 500 hours',
      'Pressure Drop': '< 5 mbar',
    },
  },
  'scr-module': {
    id: 'scr-module',
    name: 'SCR Module',
    description: 'Selective Catalytic Reduction system',
    function: 'Converts NOx to harmless nitrogen using urea injection',
    specifications: {
      'Technology': 'Catalytic reduction',
      'Efficiency': '90-95%',
      'Operating Temp': '320-400°C',
      'Urea Consumption': '5-8 L/hour',
    },
  },
  'particulate-filter': {
    id: 'particulate-filter',
    name: 'Particulate Filter',
    description: 'Advanced fine particle removal',
    function: 'Captures fine particles and soot from exhaust',
    specifications: {
      'Material': 'Silicon carbide',
      'Efficiency': '95-99%',
      'Replacement': 'Every 1000 hours',
      'Pressure Drop': '< 10 mbar',
    },
  },
  'nox-sensor': {
    id: 'nox-sensor',
    name: 'NOx Sensor',
    description: 'Nitrogen oxide concentration measurement',
    function: 'Continuously monitors NOx levels for system control',
    specifications: {
      'Range': '0-1000 ppm',
      'Accuracy': '± 5 ppm',
      'Response Time': '< 100 ms',
      'Output': 'Analog/Digital',
    },
  },
  'co-sensor': {
    id: 'co-sensor',
    name: 'CO Sensor',
    description: 'Carbon monoxide concentration measurement',
    function: 'Monitors CO levels for safety and efficiency',
    specifications: {
      'Range': '0-500 ppm',
      'Accuracy': '± 3 ppm',
      'Response Time': '< 100 ms',
      'Output': 'Analog/Digital',
    },
  },
  'co2-sensor': {
    id: 'co2-sensor',
    name: 'CO₂ Sensor',
    description: 'Carbon dioxide concentration measurement',
    function: 'Tracks CO₂ for environmental monitoring',
    specifications: {
      'Range': '0-20%',
      'Accuracy': '± 0.5%',
      'Response Time': '< 200 ms',
      'Output': 'Analog/Digital',
    },
  },
  'pump-1': {
    id: 'pump-1',
    name: 'Urea Injection Pump',
    description: 'Urea solution delivery system',
    function: 'Injects urea into SCR module for NOx reduction',
    specifications: {
      'Type': 'Positive displacement',
      'Flow Rate': '5-15 L/hour',
      'Pressure': '1-3 bar',
      'Accuracy': '± 2%',
    },
  },
  'pump-2': {
    id: 'pump-2',
    name: 'Coolant Pump',
    description: 'System cooling circulation',
    function: 'Maintains optimal operating temperature',
    specifications: {
      'Type': 'Centrifugal',
      'Flow Rate': '20-50 L/minute',
      'Pressure': '0.5-2 bar',
      'Power': '1.5 kW',
    },
  },
  'valve-1': {
    id: 'valve-1',
    name: 'Control Valve 1',
    description: 'Urea flow control',
    function: 'Regulates urea injection rate based on NOx levels',
    specifications: {
      'Type': 'Proportional solenoid',
      'Response Time': '< 50 ms',
      'Pressure Rating': '0-5 bar',
      'Flow Range': '0-15 L/hour',
    },
  },
  'valve-2': {
    id: 'valve-2',
    name: 'Control Valve 2',
    description: 'Bypass flow control',
    function: 'Manages bypass flow for system protection',
    specifications: {
      'Type': 'Check valve',
      'Cracking Pressure': '0.5 bar',
      'Flow Capacity': '50 L/minute',
      'Material': 'Stainless steel',
    },
  },
};

export function ComponentTooltip() {
  const { selectedComponent, components } = useSensorStore();

  if (!selectedComponent) {
    return null;
  }

  const componentInfo = componentDatabase[selectedComponent];
  const componentStatus = components.find((c) => c.filterId === selectedComponent);

  if (!componentInfo || !componentStatus) {
    return null;
  }

  return (
    <Card className="fixed bottom-6 right-6 w-80 p-4 border-2 border-primary bg-white shadow-xl z-50 max-h-96 overflow-y-auto">
      {/* Header */}
      <div className="mb-4 pb-4 border-b border-border">
        <h3 className="font-mono font-bold text-lg text-foreground">{componentInfo.name}</h3>
        <p className="text-xs text-muted-foreground mt-1">{componentInfo.description}</p>
      </div>

      {/* Status */}
      <div className="mb-4 p-3 bg-gray-50 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono text-muted-foreground">Status</span>
          <span
            className={`text-xs font-mono font-bold px-2 py-1 rounded ${
              componentStatus.status === 'active'
                ? 'bg-green-100 text-green-800'
                : componentStatus.status === 'warning'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {componentStatus.status.toUpperCase()}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <p className="text-muted-foreground">Efficiency</p>
            <p className="font-mono font-bold text-foreground">{componentStatus.efficiency}%</p>
          </div>
          <div>
            <p className="text-muted-foreground">Temperature</p>
            <p className="font-mono font-bold text-foreground">{componentStatus.temperature}°C</p>
          </div>
        </div>
      </div>

      {/* Function */}
      <div className="mb-4">
        <p className="text-xs font-mono font-semibold text-foreground mb-2">Function</p>
        <p className="text-xs text-muted-foreground leading-relaxed">{componentInfo.function}</p>
      </div>

      {/* Specifications */}
      <div>
        <p className="text-xs font-mono font-semibold text-foreground mb-2">Specifications</p>
        <div className="space-y-2">
          {Object.entries(componentInfo.specifications).map(([key, value]) => (
            <div key={key} className="flex justify-between text-xs">
              <span className="text-muted-foreground">{key}:</span>
              <span className="font-mono font-semibold text-foreground">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Health Indicator */}
      {componentStatus.efficiency < 85 && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-xs font-mono font-semibold text-yellow-900 mb-1">⚠ Maintenance Alert</p>
          <p className="text-xs text-yellow-800">
            Component efficiency is below optimal levels. Consider scheduling maintenance.
          </p>
        </div>
      )}
    </Card>
  );
}
