
import React, { useState, useEffect } from 'react';
import { Printer, Sun, RotateCcw, Save } from 'lucide-react';
import { AppState, InspectionItemData, StringData } from './types';
import { Section } from './components/Section';
import { ChecklistItem } from './components/ChecklistItem';
import { StringTestTable } from './components/StringTestTable';
import { SignaturePad } from './components/SignaturePad';
import { InstallPrompt } from './components/InstallPrompt';

// Initial Data Factories
const createChecklist = (items: string[]): InspectionItemData[] => 
  items.map(label => ({
    id: Math.random().toString(36).substr(2, 9),
    label,
    status: null,
    comments: '',
    hasPhoto: false
  }));

const createStrings = (count: number): StringData[] => 
  Array.from({ length: count }, (_, i) => ({
    id: i,
    moduleQuantity: '',
    vocStc: '',
    iscStc: '',
    wiringType: '',
    phaseMm2: '',
    earthMm2: '',
    testVoc: '',
    testIsc: '',
    irradiance: '',
    polarityCheck: false,
    insulationTestVoltage: '',
    insulationPosEarth: '',
    insulationNegEarth: '',
    earthContinuity: false,
    switchgearFunction: false,
    inverterMakeModel: '',
    inverterSerial: '',
    inverterFunction: false,
    lossOfMains: false,
    comments: ''
  }));

const DEFAULT_STATE: AppState = {
  general: {
    siteName: '', date: new Date().toISOString().split('T')[0], address: '', inspector: '',
    clientRef: '', circuitsInspected: '', genReading: '', genMeterMake: '',
    genMeterSerial: '', inverterMake: '', inverterSerial: '', solarPanelMake: '',
    solarPanelCount: '', mountingKit: ''
  },
  checklists: {
    site: createChecklist([
      'Visual check of modules from ground level (slipped modules, damage, soiling, etc.)',
      'Visual check for signs of structural distress (especially after inclement weather)',
      'Check for shading from vegetation growth (recommend reduction if needed)',
      'Emergency shutdown procedure visible and correct'
    ]),
    mechanical: createChecklist([
      'Module clamps secure (check torque of random sample)',
      'Mounting rails secure and free of distortion (including fixing brackets)',
      'Array frame and materials are corrosion-proof',
      'Array frame correctly fixed and stable; roof fixings are weatherproof',
      'Adequate ventilation provided behind array',
      'Cable entry points are weatherproof',
      'Modules are clean (note if shallow pitch or in dusty/soiled environment)'
    ]),
    inverter: createChecklist([
      'Visual check of inverter (indication of fault, damage, or water ingress)',
      'Inverter(s) mounted securely',
      'Inverter(s) ventilated (unobstructed airflow, fans operating)',
      'Externally mounted inverter(s) free of signs of water ingress',
      'AC & DC isolators (functional check, no damage or ingress)',
      'DC junction boxes, where present (no damage or ingress)',
      'Integrity of fuses and surge protectors, where present',
      'DC connectors (secure, free of damage, supported away from pooling water)',
      'DC components rated for continuous DC operation',
      'DC components rated for current and voltage maxima',
      'Protection by use of Class II or equivalent insulation adopted on DC side',
      'DC switch disconnector fitted to DC side of inverter'
    ]),
    cabling: createChecklist([
      'Cables adequately supported and free of damage',
      'Wiring systems selected to withstand external influences (wind, temp, UV)',
      'PV cables selected and erected to minimize risk of earth faults/short-circuits',
      'Area of all wiring loops kept as small as possible',
      'Array frame equipotential bonding installed (per local codes)'
    ]),
    performance: createChecklist([
      'Recorded generation is increasing (check meter/monitoring)',
      'Generation in line with performance estimation (if available)',
      'Inverter fault log(s) checked and cleared',
      'AC voltage at inverter(s) (assess risk of overvoltage)',
      'String Insulation Resistance test (Riso)',
      'Potential Induced Degradation (PID) test (if applicable)',
      'RCD check (if inverter lacks simple separation, RCD must be Type B)',
      'Means of isolating the inverter provided on the AC side'
    ]),
    labelling: createChecklist([
      'Inverter protection settings programmed to local regulations',
      'All labelling and signage present and correct? (including system schematic)',
      'All circuits, protective devices, switches and terminals suitably labelled',
      'DC junction boxes carry a warning label (live parts)',
      'Main AC isolator clearly labelled',
      'Dual supply warning labels fitted at point of interconnection',
      'Single line wiring diagram displayed on site',
      'Inverter protection settings and installer details displayed on site',
      'All signs and labels suitably affixed and durable'
    ])
  },
  strings: createStrings(6), // Default to 6 string slots
  summaryComments: '',
  signature: null
};

const App: React.FC = () => {
  // Load from localStorage if available, otherwise use default
  const [formData, setFormData] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem('pv_inspection_data');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load saved data", e);
    }
    return DEFAULT_STATE;
  });

  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Auto-save effect
  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('pv_inspection_data', JSON.stringify(formData));
      setLastSaved(new Date());
    }, 1000); // Debounce save by 1 second

    return () => clearTimeout(timer);
  }, [formData]);

  const updateGeneral = (field: keyof AppState['general'], value: string) => {
    setFormData(prev => ({ ...prev, general: { ...prev.general, [field]: value } }));
  };

  const updateChecklist = (category: keyof AppState['checklists'], updatedItem: InspectionItemData) => {
    setFormData(prev => ({
      ...prev,
      checklists: {
        ...prev.checklists,
        [category]: prev.checklists[category].map(item => item.id === updatedItem.id ? updatedItem : item)
      }
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    if (confirm("Start a new inspection? This will clear all current data.")) {
      setFormData(DEFAULT_STATE);
      localStorage.removeItem('pv_inspection_data');
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="min-h-screen pb-20 bg-slate-50">
      {/* Install Prompt for iOS Users */}
      <InstallPrompt />

      {/* Header */}
      <header className="bg-slate-900 text-white sticky top-0 z-40 shadow-md no-print pt-[env(safe-area-inset-top)] transition-all">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-green-500 p-2 rounded-lg shadow-lg shadow-green-900/20">
               <Sun size={22} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none">PV Inspect</h1>
              <div className="flex items-center gap-2">
                 <p className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">Professional</p>
                 {lastSaved && <p className="text-[10px] text-green-400 flex items-center gap-1"><Save size={10} /> Saved</p>}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
             <button 
              onClick={handleReset}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-md font-medium flex items-center gap-2 transition-colors text-sm active:scale-95"
              title="New Inspection"
            >
              <RotateCcw size={16} />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <button 
              onClick={handlePrint}
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors shadow-lg shadow-blue-900/20 active:transform active:scale-95"
            >
              <Printer size={18} />
              <span className="hidden sm:inline">Save Report</span>
            </button>
          </div>
        </div>
      </header>

      {/* Print Header */}
      <div className="hidden print-only p-8 pb-4 border-b-2 border-black mb-4">
          <div className="flex justify-between items-start">
             <h1 className="text-2xl font-bold uppercase">Photovoltaic (PV) System Inspection Form</h1>
             <div className="text-right">
                <p className="font-bold text-lg">Form 0001</p>
             </div>
          </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 pt-6 pb-[env(safe-area-inset-bottom)]">
        
        {/* 1. General Information */}
        <Section title="1. General Information">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Site Name" value={formData.general.siteName} onChange={(v) => updateGeneral('siteName', v)} />
            <Input label="Date" type="date" value={formData.general.date} onChange={(v) => updateGeneral('date', v)} />
            <Input label="Installation Address" value={formData.general.address} onChange={(v) => updateGeneral('address', v)} />
            <Input label="Inspector" value={formData.general.inspector} onChange={(v) => updateGeneral('inspector', v)} />
            <Input label="Client / Reference" value={formData.general.clientRef} onChange={(v) => updateGeneral('clientRef', v)} />
            <Input label="Circuits Inspected" value={formData.general.circuitsInspected} onChange={(v) => updateGeneral('circuitsInspected', v)} />
            <Input label="Generation Reading" value={formData.general.genReading} onChange={(v) => updateGeneral('genReading', v)} />
            <Input label="Gen Meter Make" value={formData.general.genMeterMake} onChange={(v) => updateGeneral('genMeterMake', v)} />
            <Input label="Gen Meter Serial No" value={formData.general.genMeterSerial} onChange={(v) => updateGeneral('genMeterSerial', v)} />
            <Input label="Inverter Make" value={formData.general.inverterMake} onChange={(v) => updateGeneral('inverterMake', v)} />
            <Input label="Inverter Serial Number" value={formData.general.inverterSerial} onChange={(v) => updateGeneral('inverterSerial', v)} />
            <Input label="Make of Solar Panel" value={formData.general.solarPanelMake} onChange={(v) => updateGeneral('solarPanelMake', v)} />
            <Input label="No. of Solar Panels" value={formData.general.solarPanelCount} onChange={(v) => updateGeneral('solarPanelCount', v)} />
            <Input label="Mounting Kit" value={formData.general.mountingKit} onChange={(v) => updateGeneral('mountingKit', v)} />
          </div>
        </Section>

        {/* 2. Checklists */}
        <Section title="A. General Site & Visual Inspection">
          {formData.checklists.site.map(item => (
            <ChecklistItem key={item.id} item={item} onChange={(u) => updateChecklist('site', u)} />
          ))}
        </Section>

        <Section title="B. PV Array & Mechanical Installation">
          {formData.checklists.mechanical.map(item => (
            <ChecklistItem key={item.id} item={item} onChange={(u) => updateChecklist('mechanical', u)} />
          ))}
        </Section>

        <Section title="C. Inverter & DC Components">
          {formData.checklists.inverter.map(item => (
            <ChecklistItem key={item.id} item={item} onChange={(u) => updateChecklist('inverter', u)} />
          ))}
        </Section>

        <Section title="D. Cabling & Wiring">
          {formData.checklists.cabling.map(item => (
            <ChecklistItem key={item.id} item={item} onChange={(u) => updateChecklist('cabling', u)} />
          ))}
        </Section>

        <Section title="E. System Performance & Electrical Testing">
          {formData.checklists.performance.map(item => (
            <ChecklistItem key={item.id} item={item} onChange={(u) => updateChecklist('performance', u)} />
          ))}
        </Section>

        <Section title="F. Labelling & Documentation">
          {formData.checklists.labelling.map(item => (
            <ChecklistItem key={item.id} item={item} onChange={(u) => updateChecklist('labelling', u)} />
          ))}
        </Section>

        {/* 3. String Tests */}
        <Section title="String Testing & Measurements">
           <StringTestTable strings={formData.strings} onChange={(newStrings) => setFormData(prev => ({...prev, strings: newStrings}))} />
        </Section>

        {/* 4. Summary & Signature */}
        <Section title="3. Engineer's Summary & Sign-off">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Engineer's Summary Comments</label>
              <textarea
                value={formData.summaryComments}
                onChange={(e) => setFormData(prev => ({ ...prev, summaryComments: e.target.value }))}
                className="w-full border border-slate-300 rounded-lg p-4 min-h-[150px] focus:ring-2 focus:ring-blue-500 outline-none shadow-inner bg-white"
                placeholder="Enter overall system assessment..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Inspector Signature</label>
              {formData.signature ? (
                 <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 relative group">
                    <img src={formData.signature} alt="Signature" className="max-h-[100px]" />
                    <button 
                      onClick={() => setFormData(prev => ({ ...prev, signature: null }))}
                      className="absolute top-2 right-2 text-red-500 text-xs hover:underline opacity-0 group-hover:opacity-100 transition-opacity no-print"
                    >
                      Remove
                    </button>
                 </div>
              ) : (
                 <SignaturePad onSave={(sig) => setFormData(prev => ({ ...prev, signature: sig }))} />
              )}
            </div>
          </div>
        </Section>

        {/* Footer for Print */}
        <div className="hidden print-only text-center text-xs text-gray-500 mt-8 border-t pt-4">
           <p>Generated via SolarPVInspect App</p>
        </div>

      </main>
    </div>
  );
};

const Input = ({ label, value, onChange, type = "text" }: { label: string, value: string, onChange: (val: string) => void, type?: string }) => (
  <div className="flex flex-col">
    <label className="text-sm font-medium text-slate-600 mb-1">{label}</label>
    <input 
      type={type} 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      className="border border-slate-300 bg-white rounded-lg p-3 text-base focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
    />
  </div>
);

export default App;
