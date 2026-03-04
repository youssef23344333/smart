import { useEffect, useRef, useState } from 'react';
import { useSensorStore } from '@/lib/sensorStore';
import { Card } from '@/components/ui/card';

interface ComponentNode {
  id: string;
  name: string;
  x: number;
  y: number;
  color: string;
  size: number;
  icon: string;
  type: 'sensor' | 'controller' | 'pump' | 'valve' | 'filter';
}

interface Connection {
  from: string;
  to: string;
  color: string;
  label: string;
  type: 'data' | 'control' | 'fluid';
  active: boolean;
}

export function EnhancedPCB() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredComponent, setHoveredComponent] = useState<string | null>(null);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const { sensorData } = useSensorStore();

  const components: ComponentNode[] = [
    // Main Controller
    {
      id: 'mcu',
      name: 'Main Control Unit',
      x: 0.5,
      y: 0.5,
      color: '#2a2a2a',
      size: 50,
      icon: '🖥️',
      type: 'controller',
    },

    // Sensors (Input)
    {
      id: 'nox-sensor',
      name: 'NOx Sensor',
      x: 0.15,
      y: 0.25,
      color: '#ff6b6b',
      size: 35,
      icon: '🔴',
      type: 'sensor',
    },
    {
      id: 'co-sensor',
      name: 'CO Sensor',
      x: 0.85,
      y: 0.25,
      color: '#4a90e2',
      size: 35,
      icon: '🔵',
      type: 'sensor',
    },
    {
      id: 'co2-sensor',
      name: 'CO₂ Sensor',
      x: 0.5,
      y: 0.1,
      color: '#27ae60',
      size: 35,
      icon: '🟢',
      type: 'sensor',
    },
    {
      id: 'temp-sensor',
      name: 'Temperature',
      x: 0.15,
      y: 0.75,
      color: '#ff9800',
      size: 30,
      icon: '🌡️',
      type: 'sensor',
    },
    {
      id: 'pressure-sensor',
      name: 'Pressure',
      x: 0.85,
      y: 0.75,
      color: '#9c27b0',
      size: 30,
      icon: '📊',
      type: 'sensor',
    },

    // Pumps (Output Control)
    {
      id: 'pump-1',
      name: 'Urea Pump',
      x: 0.2,
      y: 0.65,
      color: '#ff9800',
      size: 32,
      icon: '💧',
      type: 'pump',
    },
    {
      id: 'pump-2',
      name: 'Coolant Pump',
      x: 0.8,
      y: 0.65,
      color: '#00bcd4',
      size: 32,
      icon: '❄️',
      type: 'pump',
    },

    // Valves (Control)
    {
      id: 'valve-1',
      name: 'Control Valve 1',
      x: 0.35,
      y: 0.85,
      color: '#9c27b0',
      size: 28,
      icon: '🚪',
      type: 'valve',
    },
    {
      id: 'valve-2',
      name: 'Control Valve 2',
      x: 0.65,
      y: 0.85,
      color: '#9c27b0',
      size: 28,
      icon: '🚪',
      type: 'valve',
    },

    // Filters
    {
      id: 'filter-1',
      name: 'Pre-Filter',
      x: 0.3,
      y: 0.4,
      color: '#673ab7',
      size: 30,
      icon: '🔽',
      type: 'filter',
    },
    {
      id: 'filter-2',
      name: 'SCR Module',
      x: 0.7,
      y: 0.4,
      color: '#673ab7',
      size: 30,
      icon: '⚗️',
      type: 'filter',
    },
  ];

  const connections: Connection[] = [
    // Sensor to Controller
    { from: 'nox-sensor', to: 'mcu', color: '#ff6b6b', label: 'NOx Data', type: 'data', active: sensorData.noxInput > 0 },
    { from: 'co-sensor', to: 'mcu', color: '#4a90e2', label: 'CO Data', type: 'data', active: sensorData.coInput > 0 },
    { from: 'co2-sensor', to: 'mcu', color: '#27ae60', label: 'CO₂ Data', type: 'data', active: sensorData.co2Input > 0 },
    { from: 'temp-sensor', to: 'mcu', color: '#ff9800', label: 'Temp', type: 'data', active: true },
    { from: 'pressure-sensor', to: 'mcu', color: '#9c27b0', label: 'Pressure', type: 'data', active: true },

    // Controller to Filters
    { from: 'mcu', to: 'filter-1', color: '#673ab7', label: 'Control', type: 'control', active: true },
    { from: 'mcu', to: 'filter-2', color: '#673ab7', label: 'Control', type: 'control', active: true },

    // Controller to Pumps
    { from: 'mcu', to: 'pump-1', color: '#ff9800', label: 'Urea Control', type: 'control', active: true },
    { from: 'mcu', to: 'pump-2', color: '#00bcd4', label: 'Coolant Control', type: 'control', active: true },

    // Controller to Valves
    { from: 'mcu', to: 'valve-1', color: '#9c27b0', label: 'Valve 1', type: 'control', active: true },
    { from: 'mcu', to: 'valve-2', color: '#9c27b0', label: 'Valve 2', type: 'control', active: true },

    // Filters to Pumps
    { from: 'filter-1', to: 'pump-1', color: '#ff9800', label: 'Flow', type: 'fluid', active: true },
    { from: 'filter-2', to: 'pump-2', color: '#00bcd4', label: 'Flow', type: 'fluid', active: true },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas with gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#f8f9fa');
    gradient.addColorStop(1, '#e9ecef');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Draw grid pattern
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i < width; i += 25) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
    for (let i = 0; i < height; i += 25) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i);
      ctx.stroke();
    }

    // Draw connections with arrows and labels
    connections.forEach((conn) => {
      const fromComp = components.find((c) => c.id === conn.from);
      const toComp = components.find((c) => c.id === conn.to);
      if (!fromComp || !toComp) return;

      const fromX = fromComp.x * width;
      const fromY = fromComp.y * height;
      const toX = toComp.x * width;
      const toY = toComp.y * height;

      // Draw line with animation effect
      ctx.strokeStyle = conn.active ? conn.color : '#d0d0d0';
      ctx.lineWidth = conn.active ? 2.5 : 1.5;
      ctx.setLineDash(conn.type === 'fluid' ? [8, 4] : conn.type === 'control' ? [5, 3] : []);

      // Curved path with bezier
      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      const midX = (fromX + toX) / 2;
      const midY = (fromY + toY) / 2;
      const offsetX = (toY - fromY) * 0.15;
      const offsetY = (fromX - toX) * 0.15;
      ctx.quadraticCurveTo(midX + offsetX, midY + offsetY, toX, toY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw arrow head
      if (conn.active) {
        const angle = Math.atan2(toY - fromY, toX - fromX);
        const arrowSize = 8;
        ctx.fillStyle = conn.color;
        ctx.beginPath();
        ctx.moveTo(toX, toY);
        ctx.lineTo(toX - arrowSize * Math.cos(angle - Math.PI / 6), toY - arrowSize * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(toX - arrowSize * Math.cos(angle + Math.PI / 6), toY - arrowSize * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();
      }

      // Draw label with background
      if (conn.active) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.strokeStyle = conn.color;
        ctx.lineWidth = 1;
        const labelWidth = conn.label.length * 4 + 8;
        const labelHeight = 16;
        ctx.fillRect(midX - labelWidth / 2, midY - labelHeight / 2 - 5, labelWidth, labelHeight);
        ctx.strokeRect(midX - labelWidth / 2, midY - labelHeight / 2 - 5, labelWidth, labelHeight);

        ctx.fillStyle = conn.color;
        ctx.font = 'bold 10px "IBM Plex Mono"';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(conn.label, midX, midY - 5);
      }
    });

    // Draw components
    components.forEach((comp) => {
      const x = comp.x * width;
      const y = comp.y * height;
      const isSelected = selectedComponent === comp.id;
      const isHovered = hoveredComponent === comp.id;

      // Draw shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.beginPath();
      ctx.arc(x + 2, y + 2, comp.size + 2, 0, Math.PI * 2);
      ctx.fill();

      // Draw component circle with gradient
      const compGradient = ctx.createRadialGradient(x - comp.size / 3, y - comp.size / 3, 0, x, y, comp.size);
      compGradient.addColorStop(0, comp.color);
      compGradient.addColorStop(1, adjustColor(comp.color, -30));
      ctx.fillStyle = compGradient;
      ctx.beginPath();
      ctx.arc(x, y, comp.size, 0, Math.PI * 2);
      ctx.fill();

      // Draw border
      ctx.strokeStyle = isSelected ? '#000' : isHovered ? comp.color : 'rgba(0, 0, 0, 0.2)';
      ctx.lineWidth = isSelected ? 3 : isHovered ? 2 : 1;
      ctx.beginPath();
      ctx.arc(x, y, comp.size, 0, Math.PI * 2);
      ctx.stroke();

      // Draw icon
      ctx.font = `${comp.size * 0.8}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(comp.icon, x, y);

      // Draw label below
      ctx.fillStyle = '#333';
      ctx.font = 'bold 11px "IBM Plex Mono"';
      ctx.textAlign = 'center';
      ctx.fillText(comp.name, x, y + comp.size + 18);

      // Draw type indicator
      if (isHovered || isSelected) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(x - 40, y - comp.size - 25, 80, 20);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 9px "IBM Plex Mono"';
        ctx.fillText(comp.type.toUpperCase(), x, y - comp.size - 15);
      }
    });
  }, [hoveredComponent, selectedComponent, sensorData, components, connections]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    for (const comp of components) {
      const dist = Math.sqrt((comp.x - x) ** 2 + (comp.y - y) ** 2);
      if (dist < 0.06) {
        setSelectedComponent(comp.id);
        return;
      }
    }
    setSelectedComponent(null);
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    for (const comp of components) {
      const dist = Math.sqrt((comp.x - x) ** 2 + (comp.y - y) ** 2);
      if (dist < 0.06) {
        setHoveredComponent(comp.id);
        return;
      }
    }
    setHoveredComponent(null);
  };

  const selectedComp = components.find((c) => c.id === selectedComponent);

  return (
    <div className="w-full h-full flex flex-col bg-white">
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-border bg-gradient-to-r from-blue-50 to-purple-50">
          <h3 className="text-sm font-mono font-bold text-foreground">Advanced PCB Circuit Diagram</h3>
          <p className="text-xs text-muted-foreground mt-1">Interactive component visualization with real-time connections</p>
        </div>

        <div className="flex-1 flex items-center justify-center p-4 overflow-auto">
          <canvas
            ref={canvasRef}
            width={800}
            height={500}
            onClick={handleCanvasClick}
            onMouseMove={handleCanvasMouseMove}
            onMouseLeave={() => setHoveredComponent(null)}
            className="border-2 border-border rounded-lg cursor-pointer shadow-lg"
            style={{ maxHeight: '100%', maxWidth: '100%' }}
          />
        </div>
      </div>

      {/* Component Details Panel */}
      {selectedComp && (
        <Card className="m-4 p-4 border-2 border-primary bg-gradient-to-r from-blue-50 to-purple-50 shadow-lg">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase">Component</p>
              <p className="text-lg font-mono font-bold text-foreground mt-1 flex items-center gap-2">
                <span className="text-2xl">{selectedComp.icon}</span>
                {selectedComp.name}
              </p>
            </div>
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase">Type</p>
              <p className="text-sm font-mono font-bold text-primary mt-1 uppercase">{selectedComp.type}</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

// Helper function to adjust color brightness
function adjustColor(color: string, percent: number): string {
  const num = parseInt(color.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.max(0, Math.min(255, (num >> 16) + amt));
  const G = Math.max(0, Math.min(255, (num >> 8 & 0x00FF) + amt));
  const B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));
  return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}
