import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calculator, Blocks, PaintBucket, Ruler, Package, Grid3x3, Download, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

interface CalculationResult {
  id: string;
  type: string;
  timestamp: string;
  inputs: any;
  results: any;
}

export function MaterialsCalculatorView() {
  const [calculations, setCalculations] = useState<CalculationResult[]>([]);

  // Estado para Concreto
  const [concrete, setConcrete] = useState({
    length: '',
    width: '',
    height: '',
    mixType: '1:2:3',
  });

  // Estado para Ladrillos
  const [brick, setBrick] = useState({
    length: '',
    height: '',
    brickType: 'comun',
  });

  // Estado para Mortero
  const [mortar, setMortar] = useState({
    area: '',
    thickness: '0.015',
    mixRatio: '1:4',
  });

  // Estado para Acero
  const [steel, setSteel] = useState({
    diameter: '12',
    quantity: '',
    length: '',
  });

  // Estado para Pintura
  const [paint, setPaint] = useState({
    area: '',
    coats: '2',
    paintType: 'latex',
  });

  // Estado para Pisos
  const [flooring, setFlooring] = useState({
    length: '',
    width: '',
    tileSize: '0.40',
    wasteFactor: '10',
  });

  const [concreteResult, setConcreteResult] = useState<any>(null);
  const [brickResult, setBrickResult] = useState<any>(null);
  const [mortarResult, setMortarResult] = useState<any>(null);
  const [steelResult, setSteelResult] = useState<any>(null);
  const [paintResult, setPaintResult] = useState<any>(null);
  const [flooringResult, setFlooringResult] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem('construction_calculations');
    if (stored) {
      try {
        setCalculations(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading calculations:', e);
      }
    }
  }, []);

  const calculateConcrete = () => {
    const length = parseFloat(concrete.length);
    const width = parseFloat(concrete.width);
    const height = parseFloat(concrete.height);

    if (!length || !width || !height) {
      toast.error('Por favor ingresa todas las dimensiones');
      return;
    }

    const volume = length * width * height;
    
    let cementBags = 0;
    let sandM3 = 0;
    let gravelM3 = 0;

    switch (concrete.mixType) {
      case '1:2:3':
        cementBags = volume * 7.5;
        sandM3 = volume * 0.50;
        gravelM3 = volume * 0.75;
        break;
      case '1:2:2':
        cementBags = volume * 8.5;
        sandM3 = volume * 0.50;
        gravelM3 = volume * 0.50;
        break;
      case '1:3:4':
        cementBags = volume * 6;
        sandM3 = volume * 0.60;
        gravelM3 = volume * 0.80;
        break;
    }

    const water = volume * 200;

    const result = {
      volume: volume.toFixed(2),
      cementBags: Math.ceil(cementBags),
      cementKg: Math.ceil(cementBags * 50),
      sand: sandM3.toFixed(2),
      gravel: gravelM3.toFixed(2),
      water: water.toFixed(0),
    };

    saveCalculation('Concreto', concrete, result);
    toast.success('Cálculo realizado correctamente');
    return result;
  };

  const calculateBrick = () => {
    const length = parseFloat(brick.length);
    const height = parseFloat(brick.height);

    if (!length || !height) {
      toast.error('Por favor ingresa todas las dimensiones');
      return;
    }

    const area = length * height;
    let bricksPerM2 = 0;
    let mortarM3PerM2 = 0;

    switch (brick.brickType) {
      case 'comun':
        bricksPerM2 = 70;
        mortarM3PerM2 = 0.02;
        break;
      case 'bloque':
        bricksPerM2 = 12.5;
        mortarM3PerM2 = 0.015;
        break;
      case 'hueco':
        bricksPerM2 = 16;
        mortarM3PerM2 = 0.018;
        break;
    }

    const totalBricks = area * bricksPerM2;
    const totalBricksWithWaste = totalBricks * 1.1;
    const mortarVolume = area * mortarM3PerM2;
    
    const cementBags = mortarVolume * 6;
    const sandM3 = mortarVolume * 1.05;

    const result = {
      area: area.toFixed(2),
      bricks: Math.ceil(totalBricksWithWaste),
      bricksNoWaste: Math.ceil(totalBricks),
      mortar: mortarVolume.toFixed(3),
      cementBags: Math.ceil(cementBags),
      sand: sandM3.toFixed(2),
    };

    saveCalculation('Ladrillos', brick, result);
    toast.success('Cálculo realizado correctamente');
    return result;
  };

  const calculateMortar = () => {
    const area = parseFloat(mortar.area);
    const thickness = parseFloat(mortar.thickness);

    if (!area) {
      toast.error('Por favor ingresa el área');
      return;
    }

    const volume = area * thickness;
    
    let cementBags = 0;
    let sandM3 = 0;

    switch (mortar.mixRatio) {
      case '1:3':
        cementBags = volume * 8;
        sandM3 = volume * 1.05;
        break;
      case '1:4':
        cementBags = volume * 6;
        sandM3 = volume * 1.05;
        break;
      case '1:5':
        cementBags = volume * 5;
        sandM3 = volume * 1.05;
        break;
    }

    const water = volume * 180;

    const result = {
      volume: volume.toFixed(3),
      cementBags: Math.ceil(cementBags),
      cementKg: Math.ceil(cementBags * 50),
      sand: sandM3.toFixed(2),
      water: water.toFixed(0),
    };

    saveCalculation('Mortero', mortar, result);
    toast.success('Cálculo realizado correctamente');
    return result;
  };

  const calculateSteel = () => {
    const diameter = parseFloat(steel.diameter);
    const quantity = parseFloat(steel.quantity);
    const length = parseFloat(steel.length);

    if (!diameter || !quantity || !length) {
      toast.error('Por favor ingresa todos los datos');
      return;
    }

    const radius = (diameter / 1000) / 2;
    const area = Math.PI * radius * radius;
    const volume = area * length;
    const weightPerBar = volume * 7850;
    const totalWeight = weightPerBar * quantity;

    const theoreticalWeights: { [key: string]: number } = {
      '6': 0.222,
      '8': 0.395,
      '10': 0.617,
      '12': 0.888,
      '16': 1.578,
      '20': 2.466,
      '25': 3.854,
    };

    const result = {
      weightPerBar: weightPerBar.toFixed(2),
      totalWeight: totalWeight.toFixed(2),
      totalBars: quantity,
      totalLength: (quantity * length).toFixed(2),
      theoreticalWeight: theoreticalWeights[diameter.toString()]
        ? (theoreticalWeights[diameter.toString()] * length * quantity).toFixed(2)
        : totalWeight.toFixed(2),
    };

    saveCalculation('Acero', steel, result);
    toast.success('Cálculo realizado correctamente');
    return result;
  };

  const calculatePaint = () => {
    const area = parseFloat(paint.area);
    const coats = parseFloat(paint.coats);

    if (!area || !coats) {
      toast.error('Por favor ingresa todos los datos');
      return;
    }

    let rendimiento = 10;
    switch (paint.paintType) {
      case 'latex':
        rendimiento = 10;
        break;
      case 'esmalte':
        rendimiento = 12;
        break;
      case 'texturada':
        rendimiento = 8;
        break;
    }

    const litersPerCoat = area / rendimiento;
    const totalLiters = litersPerCoat * coats;
    const gallons = totalLiters / 3.785;

    const result = {
      area: area.toFixed(2),
      litersPerCoat: litersPerCoat.toFixed(2),
      totalLiters: totalLiters.toFixed(2),
      gallons: gallons.toFixed(2),
      coats: coats,
      rendimiento: rendimiento,
    };

    saveCalculation('Pintura', paint, result);
    toast.success('Cálculo realizado correctamente');
    return result;
  };

  const calculateFlooring = () => {
    const length = parseFloat(flooring.length);
    const width = parseFloat(flooring.width);
    const tileSize = parseFloat(flooring.tileSize);
    const wasteFactor = parseFloat(flooring.wasteFactor);

    if (!length || !width) {
      toast.error('Por favor ingresa las dimensiones');
      return;
    }

    const area = length * width;
    const tileArea = tileSize * tileSize;
    const tilesNeeded = area / tileArea;
    const tilesWithWaste = tilesNeeded * (1 + wasteFactor / 100);

    const adhesiveKg = area * 5;
    const groutKg = area * 0.5;

    const result = {
      area: area.toFixed(2),
      tilesNeeded: Math.ceil(tilesNeeded),
      tilesWithWaste: Math.ceil(tilesWithWaste),
      wasteFactor: wasteFactor,
      adhesiveKg: Math.ceil(adhesiveKg),
      groutKg: Math.ceil(groutKg),
      tileSize: (tileSize * 100).toFixed(0),
    };

    saveCalculation('Pisos', flooring, result);
    toast.success('Cálculo realizado correctamente');
    return result;
  };

  const saveCalculation = (type: string, inputs: any, results: any) => {
    const calculation: CalculationResult = {
      id: String(Date.now()),
      type,
      timestamp: new Date().toISOString(),
      inputs,
      results,
    };

    const updated = [calculation, ...calculations].slice(0, 20);
    setCalculations(updated);
    localStorage.setItem('construction_calculations', JSON.stringify(updated));
  };

  const exportCalculations = () => {
    const dataStr = JSON.stringify(calculations, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `calculos-materiales-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Cálculos exportados correctamente');
  };

  const clearCalculations = () => {
    setCalculations([]);
    localStorage.removeItem('construction_calculations');
    toast.success('Historial eliminado');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Calculadora de Materiales</h2>
          <p className="text-muted-foreground">
            Calcula cantidades precisas de materiales para tu obra
          </p>
        </div>
        {calculations.length > 0 && (
          <div className="flex gap-2">
            <Button onClick={exportCalculations} variant="outline" size="sm">
              <Download className="size-4 mr-2" />
              Exportar
            </Button>
            <Button onClick={clearCalculations} variant="outline" size="sm">
              <Trash2 className="size-4 mr-2" />
              Limpiar
            </Button>
          </div>
        )}
      </div>

      <Tabs defaultValue="concrete" className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
          <TabsTrigger value="concrete">
            <Calculator className="size-4 mr-2" />
            <span className="hidden sm:inline">Concreto</span>
          </TabsTrigger>
          <TabsTrigger value="brick">
            <Blocks className="size-4 mr-2" />
            <span className="hidden sm:inline">Ladrillos</span>
          </TabsTrigger>
          <TabsTrigger value="mortar">
            <Package className="size-4 mr-2" />
            <span className="hidden sm:inline">Mortero</span>
          </TabsTrigger>
          <TabsTrigger value="steel">
            <Ruler className="size-4 mr-2" />
            <span className="hidden sm:inline">Acero</span>
          </TabsTrigger>
          <TabsTrigger value="paint">
            <PaintBucket className="size-4 mr-2" />
            <span className="hidden sm:inline">Pintura</span>
          </TabsTrigger>
          <TabsTrigger value="flooring">
            <Grid3x3 className="size-4 mr-2" />
            <span className="hidden sm:inline">Pisos</span>
          </TabsTrigger>
        </TabsList>

        {/* CONCRETO */}
        <TabsContent value="concrete" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cálculo de Concreto</CardTitle>
                <CardDescription>
                  Calcula la cantidad de cemento, arena y grava necesaria
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="concrete-length">Largo (m)</Label>
                    <Input
                      id="concrete-length"
                      type="number"
                      step="0.01"
                      value={concrete.length}
                      onChange={(e) => setConcrete({ ...concrete, length: e.target.value })}
                      placeholder="5.0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="concrete-width">Ancho (m)</Label>
                    <Input
                      id="concrete-width"
                      type="number"
                      step="0.01"
                      value={concrete.width}
                      onChange={(e) => setConcrete({ ...concrete, width: e.target.value })}
                      placeholder="4.0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="concrete-height">Espesor (m)</Label>
                    <Input
                      id="concrete-height"
                      type="number"
                      step="0.01"
                      value={concrete.height}
                      onChange={(e) => setConcrete({ ...concrete, height: e.target.value })}
                      placeholder="0.10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="concrete-mix">Dosificación</Label>
                  <Select value={concrete.mixType} onValueChange={(value) => setConcrete({ ...concrete, mixType: value })}>
                    <SelectTrigger id="concrete-mix">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1:2:3">1:2:3 (Uso general - 210 kg/cm²)</SelectItem>
                      <SelectItem value="1:2:2">1:2:2 (Alta resistencia - 280 kg/cm²)</SelectItem>
                      <SelectItem value="1:3:4">1:3:4 (Baja resistencia - 140 kg/cm²)</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    Cemento : Arena : Grava
                  </p>
                </div>
                <Button onClick={() => setConcreteResult(calculateConcrete())} className="w-full">
                  <Calculator className="size-4 mr-2" />
                  Calcular
                </Button>
              </CardContent>
            </Card>

            {concreteResult && (
              <Card className="border-2 border-primary">
                <CardHeader>
                  <CardTitle>Resultados - Concreto</CardTitle>
                  <Badge className="w-fit">Volumen: {concreteResult.volume} m³</Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Cemento</p>
                      <p className="text-xl font-semibold text-blue-900">{concreteResult.cementBags} bolsas</p>
                      <p className="text-xs text-blue-700">({concreteResult.cementKg} kg)</p>
                    </div>
                    <div className="p-3 bg-amber-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Arena</p>
                      <p className="text-xl font-semibold text-amber-900">{concreteResult.sand} m³</p>
                    </div>
                    <div className="p-3 bg-slate-100 rounded-lg">
                      <p className="text-muted-foreground mb-1">Grava</p>
                      <p className="text-xl font-semibold text-slate-900">{concreteResult.gravel} m³</p>
                    </div>
                    <div className="p-3 bg-cyan-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Agua</p>
                      <p className="text-xl font-semibold text-cyan-900">{concreteResult.water} L</p>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-xs text-blue-900">
                      <strong>Nota:</strong> Agrega 5-10% adicional para desperdicio y variaciones.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* LADRILLOS */}
        <TabsContent value="brick" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cálculo de Ladrillos</CardTitle>
                <CardDescription>
                  Calcula ladrillos y mortero para muros
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="brick-length">Largo del Muro (m)</Label>
                    <Input
                      id="brick-length"
                      type="number"
                      step="0.01"
                      value={brick.length}
                      onChange={(e) => setBrick({ ...brick, length: e.target.value })}
                      placeholder="10.0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brick-height">Altura (m)</Label>
                    <Input
                      id="brick-height"
                      type="number"
                      step="0.01"
                      value={brick.height}
                      onChange={(e) => setBrick({ ...brick, height: e.target.value })}
                      placeholder="2.5"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="brick-type">Tipo de Ladrillo</Label>
                  <Select value={brick.brickType} onValueChange={(value) => setBrick({ ...brick, brickType: value })}>
                    <SelectTrigger id="brick-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="comun">Ladrillo Común (25×12×5 cm) - 70 ud/m²</SelectItem>
                      <SelectItem value="bloque">Bloque de Hormigón (40×20×20 cm) - 12.5 ud/m²</SelectItem>
                      <SelectItem value="hueco">Ladrillo Hueco (30×20×15 cm) - 16 ud/m²</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={() => setBrickResult(calculateBrick())} className="w-full">
                  <Calculator className="size-4 mr-2" />
                  Calcular
                </Button>
              </CardContent>
            </Card>

            {brickResult && (
              <Card className="border-2 border-primary">
                <CardHeader>
                  <CardTitle>Resultados - Ladrillos</CardTitle>
                  <Badge className="w-fit">Área: {brickResult.area} m²</Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Ladrillos</p>
                      <p className="text-xl font-semibold text-orange-900">{brickResult.bricks} unidades</p>
                      <p className="text-xs text-orange-700">+10% desperdicio</p>
                    </div>
                    <div className="p-3 bg-slate-100 rounded-lg">
                      <p className="text-muted-foreground mb-1">Mortero</p>
                      <p className="text-xl font-semibold text-slate-900">{brickResult.mortar} m³</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Cemento</p>
                      <p className="text-xl font-semibold text-blue-900">{brickResult.cementBags} bolsas</p>
                    </div>
                    <div className="p-3 bg-amber-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Arena</p>
                      <p className="text-xl font-semibold text-amber-900">{brickResult.sand} m³</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* MORTERO */}
        <TabsContent value="mortar" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cálculo de Mortero</CardTitle>
                <CardDescription>
                  Para tarrajeos, revoques y enlucidos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="mortar-area">Área a cubrir (m²)</Label>
                  <Input
                    id="mortar-area"
                    type="number"
                    step="0.01"
                    value={mortar.area}
                    onChange={(e) => setMortar({ ...mortar, area: e.target.value })}
                    placeholder="25.0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mortar-thickness">Espesor</Label>
                  <Select value={mortar.thickness} onValueChange={(value) => setMortar({ ...mortar, thickness: value })}>
                    <SelectTrigger id="mortar-thickness">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0.010">1.0 cm (Tarrajeo fino)</SelectItem>
                      <SelectItem value="0.015">1.5 cm (Tarrajeo estándar)</SelectItem>
                      <SelectItem value="0.020">2.0 cm (Tarrajeo grueso)</SelectItem>
                      <SelectItem value="0.025">2.5 cm (Nivelación)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mortar-ratio">Dosificación</Label>
                  <Select value={mortar.mixRatio} onValueChange={(value) => setMortar({ ...mortar, mixRatio: value })}>
                    <SelectTrigger id="mortar-ratio">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1:3">1:3 (Alta resistencia)</SelectItem>
                      <SelectItem value="1:4">1:4 (Uso general)</SelectItem>
                      <SelectItem value="1:5">1:5 (Baja resistencia)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={() => setMortarResult(calculateMortar())} className="w-full">
                  <Calculator className="size-4 mr-2" />
                  Calcular
                </Button>
              </CardContent>
            </Card>

            {mortarResult && (
              <Card className="border-2 border-primary">
                <CardHeader>
                  <CardTitle>Resultados - Mortero</CardTitle>
                  <Badge className="w-fit">Volumen: {mortarResult.volume} m³</Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Cemento</p>
                      <p className="text-xl font-semibold text-blue-900">{mortarResult.cementBags} bolsas</p>
                      <p className="text-xs text-blue-700">({mortarResult.cementKg} kg)</p>
                    </div>
                    <div className="p-3 bg-amber-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Arena</p>
                      <p className="text-xl font-semibold text-amber-900">{mortarResult.sand} m³</p>
                    </div>
                    <div className="p-3 bg-cyan-50 rounded-lg col-span-2">
                      <p className="text-muted-foreground mb-1">Agua</p>
                      <p className="text-xl font-semibold text-cyan-900">{mortarResult.water} litros</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* ACERO */}
        <TabsContent value="steel" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cálculo de Acero</CardTitle>
                <CardDescription>
                  Calcula el peso de barras de acero corrugado
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="steel-diameter">Diámetro (mm)</Label>
                  <Select value={steel.diameter} onValueChange={(value) => setSteel({ ...steel, diameter: value })}>
                    <SelectTrigger id="steel-diameter">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="6">6mm (1/4") - 0.222 kg/m</SelectItem>
                      <SelectItem value="8">8mm (5/16") - 0.395 kg/m</SelectItem>
                      <SelectItem value="10">10mm (3/8") - 0.617 kg/m</SelectItem>
                      <SelectItem value="12">12mm (1/2") - 0.888 kg/m</SelectItem>
                      <SelectItem value="16">16mm (5/8") - 1.578 kg/m</SelectItem>
                      <SelectItem value="20">20mm (3/4") - 2.466 kg/m</SelectItem>
                      <SelectItem value="25">25mm (1") - 3.854 kg/m</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="steel-quantity">Cantidad</Label>
                    <Input
                      id="steel-quantity"
                      type="number"
                      value={steel.quantity}
                      onChange={(e) => setSteel({ ...steel, quantity: e.target.value })}
                      placeholder="50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="steel-length">Longitud (m)</Label>
                    <Input
                      id="steel-length"
                      type="number"
                      step="0.01"
                      value={steel.length}
                      onChange={(e) => setSteel({ ...steel, length: e.target.value })}
                      placeholder="6.0"
                    />
                  </div>
                </div>
                <Button onClick={() => setSteelResult(calculateSteel())} className="w-full">
                  <Calculator className="size-4 mr-2" />
                  Calcular
                </Button>
              </CardContent>
            </Card>

            {steelResult && (
              <Card className="border-2 border-primary">
                <CardHeader>
                  <CardTitle>Resultados - Acero</CardTitle>
                  <Badge className="w-fit">Diámetro: {steel.diameter} mm</Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 bg-slate-100 rounded-lg">
                      <p className="text-muted-foreground mb-1">Peso Total</p>
                      <p className="text-2xl font-semibold text-slate-900">{steelResult.totalWeight} kg</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Peso por Barra</p>
                      <p className="text-xl font-semibold">{steelResult.weightPerBar} kg</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Total Barras</p>
                      <p className="text-xl font-semibold">{steelResult.totalBars} ud</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Longitud Total</p>
                      <p className="text-xl font-semibold">{steelResult.totalLength} m</p>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-xs text-blue-900">
                      <strong>Peso teórico:</strong> {steelResult.theoreticalWeight} kg (según tablas estándar)
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* PINTURA */}
        <TabsContent value="paint" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cálculo de Pintura</CardTitle>
                <CardDescription>
                  Calcula la cantidad de pintura necesaria
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="paint-area">Área a pintar (m²)</Label>
                  <Input
                    id="paint-area"
                    type="number"
                    step="0.01"
                    value={paint.area}
                    onChange={(e) => setPaint({ ...paint, area: e.target.value })}
                    placeholder="50.0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paint-coats">Número de Manos</Label>
                  <Select value={paint.coats} onValueChange={(value) => setPaint({ ...paint, coats: value })}>
                    <SelectTrigger id="paint-coats">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 mano</SelectItem>
                      <SelectItem value="2">2 manos (recomendado)</SelectItem>
                      <SelectItem value="3">3 manos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paint-type">Tipo de Pintura</Label>
                  <Select value={paint.paintType} onValueChange={(value) => setPaint({ ...paint, paintType: value })}>
                    <SelectTrigger id="paint-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="latex">Látex - 10 m²/L</SelectItem>
                      <SelectItem value="esmalte">Esmalte - 12 m²/L</SelectItem>
                      <SelectItem value="texturada">Texturada - 8 m²/L</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={() => setPaintResult(calculatePaint())} className="w-full">
                  <Calculator className="size-4 mr-2" />
                  Calcular
                </Button>
              </CardContent>
            </Card>

            {paintResult && (
              <Card className="border-2 border-primary">
                <CardHeader>
                  <CardTitle>Resultados - Pintura</CardTitle>
                  <Badge className="w-fit">Área: {paintResult.area} m²</Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Total Litros</p>
                      <p className="text-2xl font-semibold text-purple-900">{paintResult.totalLiters} L</p>
                    </div>
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <p className="text-muted-foreground mb-1">Galones</p>
                      <p className="text-2xl font-semibold text-purple-900">{paintResult.gallons} gal</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Por Mano</p>
                      <p className="text-xl font-semibold">{paintResult.litersPerCoat} L</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Rendimiento</p>
                      <p className="text-xl font-semibold">{paintResult.rendimiento} m²/L</p>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-xs text-blue-900">
                      <strong>Nota:</strong> {paintResult.coats} mano(s) de pintura. Superficie preparada y sellada.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* PISOS */}
        <TabsContent value="flooring" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Cálculo de Pisos/Cerámicos</CardTitle>
                <CardDescription>
                  Calcula cantidad de cerámicos y materiales de instalación
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="flooring-length">Largo (m)</Label>
                    <Input
                      id="flooring-length"
                      type="number"
                      step="0.01"
                      value={flooring.length}
                      onChange={(e) => setFlooring({ ...flooring, length: e.target.value })}
                      placeholder="5.0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="flooring-width">Ancho (m)</Label>
                    <Input
                      id="flooring-width"
                      type="number"
                      step="0.01"
                      value={flooring.width}
                      onChange={(e) => setFlooring({ ...flooring, width: e.target.value })}
                      placeholder="4.0"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="flooring-tile">Tamaño de Cerámico</Label>
                  <Select value={flooring.tileSize} onValueChange={(value) => setFlooring({ ...flooring, tileSize: value })}>
                    <SelectTrigger id="flooring-tile">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0.30">30×30 cm</SelectItem>
                      <SelectItem value="0.40">40×40 cm</SelectItem>
                      <SelectItem value="0.45">45×45 cm</SelectItem>
                      <SelectItem value="0.50">50×50 cm</SelectItem>
                      <SelectItem value="0.60">60×60 cm</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="flooring-waste">Desperdicio (%)</Label>
                  <Select value={flooring.wasteFactor} onValueChange={(value) => setFlooring({ ...flooring, wasteFactor: value })}>
                    <SelectTrigger id="flooring-waste">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5% (instalación sencilla)</SelectItem>
                      <SelectItem value="10">10% (estándar)</SelectItem>
                      <SelectItem value="15">15% (patrones complejos)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={() => setFlooringResult(calculateFlooring())} className="w-full">
                  <Calculator className="size-4 mr-2" />
                  Calcular
                </Button>
              </CardContent>
            </Card>

            {flooringResult && (
              <Card className="border-2 border-primary">
                <CardHeader>
                  <CardTitle>Resultados - Pisos</CardTitle>
                  <Badge className="w-fit">Área: {flooringResult.area} m²</Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 bg-emerald-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Cerámicos</p>
                      <p className="text-2xl font-semibold text-emerald-900">{flooringResult.tilesWithWaste} ud</p>
                      <p className="text-xs text-emerald-700">+{flooringResult.wasteFactor}% desperdicio</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Tamaño</p>
                      <p className="text-xl font-semibold">{flooringResult.tileSize}×{flooringResult.tileSize} cm</p>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <p className="text-muted-foreground mb-1">Adhesivo</p>
                      <p className="text-xl font-semibold text-orange-900">{flooringResult.adhesiveKg} kg</p>
                    </div>
                    <div className="p-3 bg-slate-100 rounded-lg">
                      <p className="text-muted-foreground mb-1">Fragüe</p>
                      <p className="text-xl font-semibold text-slate-900">{flooringResult.groutKg} kg</p>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-xs text-blue-900">
                      <strong>Sin desperdicio:</strong> {flooringResult.tilesNeeded} cerámicos
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* Historial de Cálculos */}
      {calculations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Historial de Cálculos</CardTitle>
            <CardDescription>
              Últimos {calculations.length} cálculos realizados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[300px]">
              <div className="space-y-2">
                {calculations.map((calc) => (
                  <div
                    key={calc.id}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Badge variant="outline">{calc.type}</Badge>
                      <div>
                        <p className="text-sm font-medium">
                          {new Date(calc.timestamp).toLocaleString('es-ES')}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {Object.keys(calc.results).length} valores calculados
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  );
}