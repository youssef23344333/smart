import { useEffect, useState } from 'react';
import { useSensorStore } from '@/lib/sensorStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Download, Copy, Check } from 'lucide-react';

export function DataExport() {
  const { sensorData, components } = useSensorStore();
  const [copied, setCopied] = useState(false);
  const [dataHistory, setDataHistory] = useState<any[]>([]);

  useEffect(() => {
    setDataHistory((prev) => [
      ...prev.slice(-99),
      {
        timestamp: new Date().toISOString(),
        ...sensorData,
      },
    ]);
  }, [sensorData]);

  const generateReport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      systemStatus: {
        efficiency: sensorData.efficiency,
        temperature: sensorData.temperature,
        pressure: sensorData.pressure,
        flowRate: sensorData.flowRate,
      },
      sensorReadings: {
        nox: {
          input: sensorData.noxInput,
          output: sensorData.noxOutput,
          reduction: Math.round(((sensorData.noxInput - sensorData.noxOutput) / sensorData.noxInput) * 100),
        },
        co: {
          input: sensorData.coInput,
          output: sensorData.coOutput,
          reduction: Math.round(((sensorData.coInput - sensorData.coOutput) / sensorData.coInput) * 100),
        },
        co2: {
          input: sensorData.co2Input,
          output: sensorData.co2Output,
          reduction: Math.round(((sensorData.co2Input - sensorData.co2Output) / sensorData.co2Input) * 100),
        },
      },
      componentStatus: components.map((c) => ({
        name: c.name,
        status: c.status,
        efficiency: c.efficiency,
        temperature: c.temperature,
      })),
      dataHistory: dataHistory,
    };

    return JSON.stringify(report, null, 2);
  };

  const handleCopyToClipboard = () => {
    const report = generateReport();
    navigator.clipboard.writeText(report);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJSON = () => {
    const report = generateReport();
    const blob = new Blob([report], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `exhaust-cleaner-report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadCSV = () => {
    const headers = [
      'Timestamp',
      'NOx Input (ppm)',
      'NOx Output (ppm)',
      'CO Input (ppm)',
      'CO Output (ppm)',
      'CO2 Input (ppm)',
      'CO2 Output (ppm)',
      'Temperature (°C)',
      'Pressure (bar)',
      'Flow Rate (m³/h)',
      'Efficiency (%)',
    ];

    const rows = dataHistory.map((entry) => [
      entry.timestamp,
      entry.noxInput,
      entry.noxOutput,
      entry.coInput,
      entry.coOutput,
      entry.co2Input,
      entry.co2Output,
      entry.temperature,
      entry.pressure,
      entry.flowRate,
      entry.efficiency,
    ]);

    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `exhaust-cleaner-data-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <Card className="p-4 border-2 border-border">
        <h3 className="font-mono font-bold text-foreground mb-4">Data Export & Reporting</h3>

        <div className="grid grid-cols-3 gap-3">
          <Button
            onClick={handleCopyToClipboard}
            variant="outline"
            className="gap-2 font-mono text-xs"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy JSON
              </>
            )}
          </Button>

          <Button
            onClick={handleDownloadJSON}
            variant="outline"
            className="gap-2 font-mono text-xs"
          >
            <Download className="w-4 h-4" />
            JSON Report
          </Button>

          <Button
            onClick={handleDownloadCSV}
            variant="outline"
            className="gap-2 font-mono text-xs"
          >
            <Download className="w-4 h-4" />
            CSV Data
          </Button>
        </div>

        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-900">
          <p className="font-mono font-semibold mb-1">📊 Data Summary</p>
          <p>Records: {dataHistory.length} | Timestamp: {new Date().toLocaleTimeString()}</p>
        </div>
      </Card>
    </div>
  );
}
