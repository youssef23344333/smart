import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ExhaustSystem3D } from '@/components/ExhaustSystem3D';
import { Dashboard } from '@/components/Dashboard';
import { EnhancedPCB } from '@/components/EnhancedPCB';
import { Instructions } from '@/components/Instructions';
import { ComponentTooltip } from '@/components/ComponentTooltip';
import { AnimatedGuide } from '@/components/AnimatedGuide';
import { useSensorStore } from '@/lib/sensorStore';
import { simulationEngine } from '@/lib/simulationEngine';
import { useLanguage } from '@/contexts/LanguageContext';
import { Play, Pause, RotateCcw, Settings, HelpCircle, Globe } from 'lucide-react';

export default function Home() {
  const [activeView, setActiveView] = useState<'landing' | 'interactive'>('landing');
  const [showSettings, setShowSettings] = useState(false);
  const [activeTab, setActiveTab] = useState('3d');
  const [showGuide, setShowGuide] = useState(false);
  const { isSimulating, simulationSpeed, setSimulationSpeed, startSimulation, stopSimulation } = useSensorStore();
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    return () => {
      simulationEngine.stop();
    };
  }, []);

  const handleStartSimulation = () => {
    simulationEngine.start();
  };

  const handleStopSimulation = () => {
    simulationEngine.stop();
  };

  const handleReset = () => {
    simulationEngine.reset();
  };

  if (activeView === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        {/* Navigation */}
        <nav className="border-b border-gray-700 bg-black/40 backdrop-blur">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center font-mono font-bold text-white">
                ⚙
              </div>
              <h1 className="text-xl font-mono font-bold">Smart Exhaust Cleaner</h1>
            </div>
            <div className="text-xs font-mono text-gray-400">صنع من يوسف ماهر</div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/112524238/ENzhj3BH8oD9AuCszEWnUB/hero-exhaust-system-ktAkVkSHCkoo9WEWDHYogx.webp"
              alt="Hero"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900"></div>
          </div>

          <div className="relative container mx-auto px-4 py-20 md:py-32">
            <div className="max-w-2xl">
              <div className="mb-6 inline-block">
                <span className="px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-mono">
                  Advanced Emission Control System
                </span>
              </div>

              <h2 className="text-4xl md:text-6xl font-mono font-bold mb-6 leading-tight">
                Smart Exhaust Gas Cleaner
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mt-2">
                  صنع من يوسف ماهر
                </span>
              </h2>

              <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-xl">
                Experience an interactive 3D visualization of advanced exhaust gas cleaning technology. Monitor real-time sensor data, explore internal components, and understand the complete filtration process.
              </p>

              <div className="flex gap-4 flex-wrap">
                <Button
                  onClick={() => setActiveView('interactive')}
                  className="px-8 py-6 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-mono font-bold rounded-lg shadow-lg hover:shadow-xl transition-all"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start Interactive Simulation
                </Button>
                <Button
                  variant="outline"
                  className="px-8 py-6 border-blue-500/30 text-blue-300 hover:bg-blue-500/10 font-mono font-bold rounded-lg"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="container mx-auto px-4 py-20">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔬',
                title: 'Real-Time Monitoring',
                description: 'Track NOx, CO, and CO₂ levels with live sensor data visualization',
              },
              {
                icon: '🎯',
                title: '3D Component View',
                description: 'Explore internal architecture with interactive 3D model and component details',
              },
              {
                icon: '📊',
                title: 'Performance Analytics',
                description: 'Analyze filtration efficiency and system performance metrics',
              },
            ].map((feature, idx) => (
              <Card key={idx} className="p-6 bg-gray-800/50 border-gray-700 hover:border-blue-500/50 transition-colors">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="font-mono font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Gas Flow Visualization */}
        <div className="container mx-auto px-4 py-12">
          <Card className="p-8 bg-gray-800/50 border-gray-700 overflow-hidden">
            <h3 className="font-mono font-bold text-white mb-6">Filtration Process</h3>
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/112524238/ENzhj3BH8oD9AuCszEWnUB/gas-flow-visualization-6FYbo6uEGjKKFuv7CaLHeB.webp"
              alt="Gas Flow"
              className="w-full rounded-lg"
            />
          </Card>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-700 bg-black/40 backdrop-blur mt-20">
          <div className="container mx-auto px-4 py-8 text-center text-gray-400 text-sm font-mono">
            <p>صنع من يوسف ماهر | Smart Exhaust Gas Cleaner - Advanced Emission Control Technology</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => setActiveView('landing')}
              className="text-sm font-mono"
            >
              ← Back
            </Button>
            <h1 className="text-xl font-mono font-bold text-foreground">Interactive Simulator</h1>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={isSimulating ? handleStopSimulation : handleStartSimulation}
              className={`gap-2 font-mono ${
                isSimulating
                  ? 'bg-orange-500 hover:bg-orange-600'
                  : 'bg-green-500 hover:bg-green-600'
              }`}
            >
              {isSimulating ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Start
                </>
              )}
            </Button>

            <Button
              onClick={handleReset}
              variant="outline"
              className="gap-2 font-mono"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>

            <Button
              onClick={() => setShowGuide(true)}
              variant="outline"
              className="gap-2 font-mono"
            >
              <HelpCircle className="w-4 h-4" />
              Guide
            </Button>

            <Button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              variant="outline"
              className="gap-2 font-mono"
            >
              <Globe className="w-4 h-4" />
              {language === 'en' ? 'العربية' : 'English'}
            </Button>

            <Button
              onClick={() => setShowSettings(!showSettings)}
              variant="outline"
              className="gap-2 font-mono"
            >
              <Settings className="w-4 h-4" />
              Settings
            </Button>
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="border-t border-border bg-gray-50 p-4">
            <div className="container mx-auto">
              <div className="flex items-center gap-4">
                <label className="text-sm font-mono text-foreground">Simulation Speed:</label>
                <input
                  type="range"
                  min="0.1"
                  max="3"
                  step="0.1"
                  value={simulationSpeed}
                  onChange={(e) => setSimulationSpeed(parseFloat(e.target.value))}
                  className="w-32"
                />
                <span className="text-sm font-mono text-muted-foreground">{simulationSpeed.toFixed(1)}x</span>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content with Tabs */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full flex flex-col">
          <TabsList className="w-full rounded-none border-b border-border bg-white px-4 py-0 h-12 justify-start">
            <TabsTrigger value="3d" className="font-mono">
              3D Model
            </TabsTrigger>
            <TabsTrigger value="pcb" className="font-mono">
              PCB Diagram
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="font-mono">
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="instructions" className="font-mono">
              Guide
            </TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-hidden">
            <TabsContent value="3d" className="w-full h-full m-0">
              <ExhaustSystem3D />
            </TabsContent>

            <TabsContent value="pcb" className="w-full h-full m-0">
              <EnhancedPCB />
            </TabsContent>

            <TabsContent value="dashboard" className="w-full h-full m-0">
              <Dashboard />
            </TabsContent>

            <TabsContent value="instructions" className="w-full h-full m-0">
              <Instructions />
            </TabsContent>
          </div>
        </Tabs>
        <ComponentTooltip />
        <AnimatedGuide isOpen={showGuide} onClose={() => setShowGuide(false)} language={language} />
      </div>
    </div>
  );
}
