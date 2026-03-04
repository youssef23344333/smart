import { useEffect, useRef, useState } from 'react';
import { useSensorStore } from '@/lib/sensorStore';
import { Card } from '@/components/ui/card';

interface ConnectionLine {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color: string;
  label: string;
  active: boolean;
}

export function PCBVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredComponent, setHoveredComponent] = useState<string | null>(null);
  const { sensorData, components, selectedComponent } = useSensorStore();

  const components_data = [
    { id: 'mcu', name: 'MCU', x: 0.5, y: 0.5, color: '#2a2a2a', size: 40 },
    { id: 'nox-sensor', name: 'NOx', x: 0.15, y: 0.3, color: '#ff6b6b', size: 30 },
    { id: 'co-sensor', name: 'CO', x: 0.85, y: 0.3, color: '#4a90e2', size: 30 },
    { id: 'co2-sensor', name: 'CO₂', x: 0.5, y: 0.15, color: '#27ae60', size: 30 },
    { id: 'pump-1', name: 'Pump 1', x: 0.15, y: 0.7, color: '#ff9800', size: 30 },
    { id: 'pump-2', name: 'Pump 2', x: 0.85, y: 0.7, color: '#ff9800', size: 30 },
    { id: 'valve-1', name: 'Valve 1', x: 0.3, y: 0.85, color: '#9c27b0', size: 25 },
    { id: 'valve-2', name: 'Valve 2', x: 0.7, y: 0.85, color: '#9c27b0', size: 25 },
  ];

  const connections: ConnectionLine[] = [
    {
      from: components_data[1],
      to: components_data[0],
      color: '#ff6b6b',
      label: 'NOx Data',
      active: sensorData.noxInput > 0,
    },
    {
      from: components_data[2],
      to: components_data[0],
      color: '#4a90e2',
      label: 'CO Data',
      active: sensorData.coInput > 0,
    },
    {
      from: components_data[3],
      to: components_data[0],
      color: '#27ae60',
      label: 'CO₂ Data',
      active: sensorData.co2Input > 0,
    },
    {
      from: components_data[0],
      to: components_data[4],
      color: '#ff9800',
      label: 'Control',
      active: true,
    },
    {
      from: components_data[0],
      to: components_data[5],
      color: '#ff9800',
      label: 'Control',
      active: true,
    },
    {
      from: components_data[0],
      to: components_data[6],
      color: '#9c27b0',
      label: 'Control',
      active: true,
    },
    {
      from: components_data[0],
      to: components_data[7],
      color: '#9c27b0',
      label: 'Control',
      active: true,
    },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, width, height);

    // Draw grid pattern
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i < width; i += 20) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
    for (let i = 0; i < height; i += 20) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i);
      ctx.stroke();
    }

    // Draw connections
    connections.forEach((conn) => {
      const fromX = conn.from.x * width;
      const fromY = conn.from.y * height;
      const toX = conn.to.x * width;
      const toY = conn.to.y * height;

      // Draw line
      ctx.strokeStyle = conn.active ? conn.color : '#cccccc';
      ctx.lineWidth = conn.active ? 2 : 1;
      ctx.setLineDash(conn.active ? [] : [5, 5]);

      ctx.beginPath();
      ctx.moveTo(fromX, fromY);

      // Curved path
      const midX = (fromX + toX) / 2;
      const midY = (fromY + toY) / 2;
      ctx.quadraticCurveTo(midX, midY, toX, toY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw label
      if (conn.active) {
        ctx.fillStyle = conn.color;
        ctx.font = '10px "IBM Plex Mono"';
        ctx.textAlign = 'center';
        ctx.fillText(conn.label, midX, midY - 5);
      }
    });

    // Draw components
    components_data.forEach((comp) => {
      const x = comp.x * width;
      const y = comp.y * height;
      const isSelected = selectedComponent === comp.id;
      const isHovered = hoveredComponent === comp.id;

      // Draw component circle
      ctx.fillStyle = comp.color;
      ctx.beginPath();
      ctx.arc(x, y, comp.size, 0, Math.PI * 2);
      ctx.fill();

      // Draw border if selected or hovered
      if (isSelected || isHovered) {
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, comp.size + 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw label
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 12px "IBM Plex Mono"';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(comp.name, x, y);
    });
  }, [hoveredComponent, selectedComponent, sensorData, connections]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    for (const comp of components_data) {
      const dist = Math.sqrt((comp.x - x) ** 2 + (comp.y - y) ** 2);
      if (dist < 0.05) {
        const store = useSensorStore.getState();
        store.selectComponent(comp.id);
        return;
      }
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    for (const comp of components_data) {
      const dist = Math.sqrt((comp.x - x) ** 2 + (comp.y - y) ** 2);
      if (dist < 0.05) {
        setHoveredComponent(comp.id);
        return;
      }
    }
    setHoveredComponent(null);
  };

  const selectedComponentData = components_data.find((c) => c.id === selectedComponent);
  const selectedComponentStatus = components.find((c) => c.filterId === selectedComponent);

  return (
    <div className="w-full h-full flex flex-col bg-white">
      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-mono font-bold text-foreground">PCB Circuit Diagram</h3>
          <p className="text-xs text-muted-foreground mt-1">Click on components to view details</p>
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <canvas
            ref={canvasRef}
            width={600}
            height={400}
            onClick={handleCanvasClick}
            onMouseMove={handleCanvasMouseMove}
            onMouseLeave={() => setHoveredComponent(null)}
            className="border-2 border-border rounded-lg cursor-pointer max-w-full"
            style={{ maxHeight: '100%' }}
          />
        </div>
      </div>

      {/* Component Details */}
      {selectedComponentData && selectedComponentStatus && (
        <Card className="m-4 p-4 border-2 border-primary bg-blue-50">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-mono text-muted-foreground">Component</p>
              <p className="text-sm font-mono font-bold text-foreground mt-1">
                {selectedComponentData.name}
              </p>
            </div>
            <div>
              <p className="text-xs font-mono text-muted-foreground">Status</p>
              <p
                className={`text-sm font-mono font-bold mt-1 ${
                  selectedComponentStatus.status === 'active'
                    ? 'text-green-600'
                    : selectedComponentStatus.status === 'warning'
                    ? 'text-yellow-600'
                    : 'text-red-600'
                }`}
              >
                {selectedComponentStatus.status.toUpperCase()}
              </p>
            </div>
            <div>
              <p className="text-xs font-mono text-muted-foreground">Efficiency</p>
              <p className="text-sm font-mono font-bold text-foreground mt-1">
                {selectedComponentStatus.efficiency}%
              </p>
            </div>
            <div>
              <p className="text-xs font-mono text-muted-foreground">Temperature</p>
              <p className="text-sm font-mono font-bold text-foreground mt-1">
                {selectedComponentStatus.temperature}°C
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
