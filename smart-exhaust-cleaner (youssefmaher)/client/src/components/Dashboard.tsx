import { useSensorStore } from '@/lib/sensorStore';
import { Card } from '@/components/ui/card';
import { DataExport } from '@/components/DataExport';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useEffect, useState } from 'react';

export function Dashboard() {
  const { sensorData, components } = useSensorStore();
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    setChartData((prev) => [
      ...prev.slice(-19),
      {
        time: new Date().toLocaleTimeString(),
        nox: sensorData.noxOutput,
        co: sensorData.coOutput,
        co2: sensorData.co2Output,
      },
    ]);
  }, [sensorData]);

  const activeComponents = components.filter((c) => c.status === 'active').length;
  const warningComponents = components.filter((c) => c.status === 'warning').length;

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 p-6 overflow-y-auto">
      <div className="space-y-6">
        {/* Header */}
        <div className="border-b border-border pb-4">
          <h2 className="text-2xl font-bold font-mono text-foreground">System Dashboard</h2>
          <p className="text-sm text-muted-foreground mt-1">Real-time monitoring and analytics</p>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* NOx Sensor */}
          <Card className="p-4 border-2 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase">NOx Output</p>
                <p className="text-2xl font-bold font-mono text-foreground mt-1">
                  {sensorData.noxOutput} <span className="text-xs">ppm</span>
                </p>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-[#ff6b6b] flex items-center justify-center bg-red-50">
                <span className="text-lg font-bold text-[#ff6b6b]">N</span>
              </div>
            </div>
            <div className="mt-3 text-xs text-muted-foreground">
              Input: {sensorData.noxInput} ppm
            </div>
          </Card>

          {/* CO Sensor */}
          <Card className="p-4 border-2 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase">CO Output</p>
                <p className="text-2xl font-bold font-mono text-foreground mt-1">
                  {sensorData.coOutput} <span className="text-xs">ppm</span>
                </p>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-[#4a90e2] flex items-center justify-center bg-blue-50">
                <span className="text-lg font-bold text-[#4a90e2]">C</span>
              </div>
            </div>
            <div className="mt-3 text-xs text-muted-foreground">
              Input: {sensorData.coInput} ppm
            </div>
          </Card>

          {/* CO2 Sensor */}
          <Card className="p-4 border-2 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase">CO₂ Output</p>
                <p className="text-2xl font-bold font-mono text-foreground mt-1">
                  {sensorData.co2Output} <span className="text-xs">ppm</span>
                </p>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-[#27ae60] flex items-center justify-center bg-green-50">
                <span className="text-lg font-bold text-[#27ae60]">CO₂</span>
              </div>
            </div>
            <div className="mt-3 text-xs text-muted-foreground">
              Input: {sensorData.co2Input} ppm
            </div>
          </Card>

          {/* Efficiency */}
          <Card className="p-4 border-2 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase">Overall Efficiency</p>
                <p className="text-2xl font-bold font-mono text-foreground mt-1">
                  {sensorData.efficiency}%
                </p>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center bg-blue-50">
                <span className="text-lg font-bold text-primary">✓</span>
              </div>
            </div>
          </Card>

          {/* Temperature */}
          <Card className="p-4 border-2 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase">Temperature</p>
                <p className="text-2xl font-bold font-mono text-foreground mt-1">
                  {sensorData.temperature}°C
                </p>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-orange-500 flex items-center justify-center bg-orange-50">
                <span className="text-lg font-bold text-orange-500">🌡</span>
              </div>
            </div>
          </Card>

          {/* Pressure */}
          <Card className="p-4 border-2 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-mono text-muted-foreground uppercase">Pressure</p>
                <p className="text-2xl font-bold font-mono text-foreground mt-1">
                  {sensorData.pressure} <span className="text-xs">bar</span>
                </p>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-purple-500 flex items-center justify-center bg-purple-50">
                <span className="text-lg font-bold text-purple-500">P</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Gas Output Chart */}
        {chartData.length > 0 && (
          <Card className="p-4 border-2 border-border">
            <h3 className="text-sm font-mono font-bold text-foreground mb-4">Gas Output Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="nox" stroke="#ff6b6b" strokeWidth={2} dot={false} name="NOx (ppm)" />
                <Line type="monotone" dataKey="co" stroke="#4a90e2" strokeWidth={2} dot={false} name="CO (ppm)" />
                <Line type="monotone" dataKey="co2" stroke="#27ae60" strokeWidth={2} dot={false} name="CO₂ (ppm)" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        )}

        {/* Component Status */}
        <Card className="p-4 border-2 border-border">
          <h3 className="text-sm font-mono font-bold text-foreground mb-4">Component Status</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Active Components</span>
              <span className="font-mono font-bold text-foreground">{activeComponents}/{components.length}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all"
                style={{ width: `${(activeComponents / components.length) * 100}%` }}
              ></div>
            </div>
            {warningComponents > 0 && (
              <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
                ⚠ {warningComponents} component(s) in warning state
              </div>
            )}
          </div>
        </Card>

        {/* Data Export */}
        <DataExport />

        {/* Component Details */}
        <Card className="p-4 border-2 border-border">
          <h3 className="text-sm font-mono font-bold text-foreground mb-4">Component Details</h3>
          <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto">
            {components.map((comp) => (
              <div key={comp.filterId} className="flex items-center justify-between p-2 bg-gray-50 rounded border border-border text-xs">
                <div className="flex-1">
                  <p className="font-mono font-semibold text-foreground">{comp.name}</p>
                  <p className="text-muted-foreground">Efficiency: {comp.efficiency}% | Temp: {comp.temperature}°C</p>
                </div>
                <div
                  className={`px-2 py-1 rounded font-mono text-xs font-bold ${
                    comp.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : comp.status === 'warning'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {comp.status.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}