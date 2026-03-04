import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface InstructionStep {
  title: string;
  description: string;
  details: string[];
  icon: string;
}

export function Instructions() {
  const [expandedStep, setExpandedStep] = useState<number | null>(0);

  const steps: InstructionStep[] = [
    {
      title: 'Understanding the System',
      description: 'Learn about the Smart Exhaust Gas Cleaner architecture',
      icon: '🔍',
      details: [
        'The system consists of multiple filtration stages designed to remove harmful gases',
        'Pre-filters capture large particulates and protect downstream components',
        'SCR (Selective Catalytic Reduction) module converts NOx to harmless nitrogen',
        'Particulate filters remove fine particles from the exhaust stream',
        'Sensors continuously monitor gas concentrations at inlet and outlet',
      ],
    },
    {
      title: 'Starting the Simulation',
      description: 'How to begin the interactive simulation',
      icon: '▶️',
      details: [
        'Click the "Start" button in the header to begin the simulation',
        'The system will automatically generate realistic gas flow data',
        'Sensors will start reading and transmitting data to the control unit',
        'The 3D model will show the system in operation',
        'Real-time data will appear in the dashboard on the right side',
      ],
    },
    {
      title: 'Monitoring Sensor Data',
      description: 'Interpreting the real-time sensor readings',
      icon: '📊',
      details: [
        'NOx (Nitrogen Oxides): Target output should be < 100 ppm',
        'CO (Carbon Monoxide): Target output should be < 50 ppm',
        'CO₂ (Carbon Dioxide): Monitored for environmental impact',
        'Overall Efficiency: Shows the percentage of pollutants removed',
        'Temperature and Pressure: Critical for system performance',
      ],
    },
    {
      title: 'Exploring Components',
      description: 'Interact with individual system components',
      icon: '⚙️',
      details: [
        'Click on any component in the PCB diagram to select it',
        'View detailed information about the selected component',
        'Monitor efficiency and temperature of each filter stage',
        'Check component status (Active, Warning, or Inactive)',
        'Use this information to identify potential maintenance needs',
      ],
    },
    {
      title: 'Adjusting Simulation Parameters',
      description: 'Customize the simulation behavior',
      icon: '⚡',
      details: [
        'Use the Settings panel to adjust simulation speed',
        'Higher speeds (up to 3x) show faster system response',
        'Lower speeds (0.1x) allow detailed observation',
        'Pause the simulation at any time to examine current state',
        'Reset returns the system to initial conditions',
      ],
    },
    {
      title: 'Analyzing Performance',
      description: 'Evaluate system efficiency and health',
      icon: '📈',
      details: [
        'Watch the gas output trend chart for patterns',
        'Identify if efficiency is degrading over time',
        'Check component status indicators for warnings',
        'Monitor temperature trends to prevent overheating',
        'Use this data to optimize filter replacement schedules',
      ],
    },
    {
      title: 'Maintenance Indicators',
      description: 'Understanding maintenance requirements',
      icon: '🔧',
      details: [
        'Components show "Warning" status when efficiency drops below 85%',
        'Temperature warnings indicate potential thermal issues',
        'Regular monitoring helps prevent system failures',
        'Plan maintenance when multiple components show warnings',
        'Replace filters when efficiency drops significantly',
      ],
    },
    {
      title: 'Advanced Features',
      description: 'Exploring additional capabilities',
      icon: '🎯',
      details: [
        'Hover over PCB components to see connection details',
        'The 3D model shows internal component arrangement',
        'Rotate and zoom the 3D view for detailed inspection',
        'Compare before/after filtration in the visualization',
        'Export data for further analysis and reporting',
      ],
    },
  ];

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 p-6 overflow-y-auto">
      <div className="max-w-2xl mx-auto space-y-4">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-mono font-bold text-foreground">Interactive Guide - صنع من يوسف ماهر</h2>
          <p className="text-sm text-muted-foreground mt-2">
            Learn how to use the Smart Exhaust Gas Cleaner simulator - Made by Youssef Maher
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-3">
          {steps.map((step, idx) => (
            <Card
              key={idx}
              className="border-2 border-border overflow-hidden hover:border-primary/50 transition-colors cursor-pointer"
              onClick={() => setExpandedStep(expandedStep === idx ? null : idx)}
            >
              <div className="p-4 flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <span className="text-2xl">{step.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-mono font-bold text-foreground">{step.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                  </div>
                </div>
                <div className="ml-4">
                  {expandedStep === idx ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
              </div>

              {/* Expanded Content */}
              {expandedStep === idx && (
                <div className="border-t border-border bg-gray-50/50 p-4">
                  <ul className="space-y-2">
                    {step.details.map((detail, didx) => (
                      <li key={didx} className="flex gap-3 text-sm text-foreground">
                        <span className="text-primary font-bold">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Quick Reference */}
        <Card className="p-6 border-2 border-primary bg-blue-50 mt-8">
          <h3 className="font-mono font-bold text-foreground mb-4">Quick Reference</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-mono font-semibold text-foreground mb-2">Gas Thresholds</p>
              <div className="space-y-1 text-muted-foreground">
                <p>NOx: &lt; 100 ppm</p>
                <p>CO: &lt; 50 ppm</p>
                <p>CO₂: Monitor</p>
              </div>
            </div>
            <div>
              <p className="font-mono font-semibold text-foreground mb-2">Component Status</p>
              <div className="space-y-1 text-muted-foreground">
                <p>🟢 Active: &gt; 90% efficiency</p>
                <p>🟡 Warning: 70-90% efficiency</p>
                <p>🔴 Inactive: &lt; 70% efficiency</p>
              </div>
            </div>
            <div>
              <p className="font-mono font-semibold text-foreground mb-2">Temperature Ranges</p>
              <div className="space-y-1 text-muted-foreground">
                <p>Optimal: 320-360°C</p>
                <p>Warning: &gt; 380°C</p>
                <p>Critical: &gt; 400°C</p>
              </div>
            </div>
            <div>
              <p className="font-mono font-semibold text-foreground mb-2">Keyboard Shortcuts</p>
              <div className="space-y-1 text-muted-foreground">
                <p>Space: Start/Pause</p>
                <p>R: Reset System</p>
                <p>S: Settings</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Tips */}
        <Card className="p-4 border-2 border-border bg-yellow-50">
          <p className="text-sm font-mono font-semibold text-yellow-900 mb-2">💡 Pro Tips</p>
          <ul className="space-y-2 text-sm text-yellow-800">
            <li>• Start with simulation speed at 1x to understand the system behavior</li>
            <li>• Monitor the efficiency trend chart to identify degradation patterns</li>
            <li>• Use the PCB diagram to understand component interconnections</li>
            <li>• Regularly check component temperatures to prevent failures</li>
            <li>• Compare different simulation speeds to see system response times</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
