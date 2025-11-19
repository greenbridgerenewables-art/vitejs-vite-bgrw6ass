import React, { useState } from 'react';
import { StringData } from '../types';
import { ChevronDown, ChevronUp, Copy } from 'lucide-react';

interface StringTestTableProps {
  strings: StringData[];
  onChange: (strings: StringData[]) => void;
}

export const StringTestTable: React.FC<StringTestTableProps> = ({ strings, onChange }) => {
  const [activeStringIndex, setActiveStringIndex] = useState(0);

  const updateString = (index: number, field: keyof StringData, value: any) => {
    const newStrings = [...strings];
    newStrings[index] = { ...newStrings[index], [field]: value };
    onChange(newStrings);
  };
  
  const copyFromPrevious = (index: number) => {
    if (index === 0) return;
    const prev = strings[index - 1];
    const newStrings = [...strings];
    // Copy relevant fields but keep unique ones (like serials?) - User can edit if needed
    newStrings[index] = { 
      ...prev, 
      id: strings[index].id, // keep ID
      inverterSerial: '', // Usually unique
    };
    onChange(newStrings);
  };

  return (
    <div>
      {/* Mobile/Tablet Tabs */}
      <div className="flex overflow-x-auto gap-2 mb-4 pb-2 no-print">
        {strings.map((str, idx) => (
          <button
            key={str.id}
            onClick={() => setActiveStringIndex(idx)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeStringIndex === idx
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            String {idx + 1}
          </button>
        ))}
      </div>

      {/* Active String Form Card */}
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 no-print">
        <div className="flex justify-between items-center mb-4">
           <h3 className="font-bold text-lg text-slate-800">String {activeStringIndex + 1} Data</h3>
           {activeStringIndex > 0 && (
             <button 
               onClick={() => copyFromPrevious(activeStringIndex)}
               className="text-sm text-blue-600 flex items-center gap-1 hover:underline"
             >
               <Copy size={14} /> Copy from String {activeStringIndex}
             </button>
           )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          <div className="space-y-4">
            <h4 className="font-semibold text-slate-500 text-xs uppercase">Array Specs</h4>
            <Input label="Module Quantity" value={strings[activeStringIndex].moduleQuantity} onChange={(v) => updateString(activeStringIndex, 'moduleQuantity', v)} type="number" />
            <div className="grid grid-cols-2 gap-2">
              <Input label="VOC (STC)" value={strings[activeStringIndex].vocStc} onChange={(v) => updateString(activeStringIndex, 'vocStc', v)} />
              <Input label="ISC (STC)" value={strings[activeStringIndex].iscStc} onChange={(v) => updateString(activeStringIndex, 'iscStc', v)} />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-slate-500 text-xs uppercase">Wiring</h4>
            <Input label="Type" value={strings[activeStringIndex].wiringType} onChange={(v) => updateString(activeStringIndex, 'wiringType', v)} />
            <div className="grid grid-cols-2 gap-2">
               <Input label="Phase (mm²)" value={strings[activeStringIndex].phaseMm2} onChange={(v) => updateString(activeStringIndex, 'phaseMm2', v)} />
               <Input label="Earth (mm²)" value={strings[activeStringIndex].earthMm2} onChange={(v) => updateString(activeStringIndex, 'earthMm2', v)} />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-slate-500 text-xs uppercase">Measured Values</h4>
            <div className="grid grid-cols-3 gap-2">
              <Input label="VOC (V)" value={strings[activeStringIndex].testVoc} onChange={(v) => updateString(activeStringIndex, 'testVoc', v)} />
              <Input label="ISC (A)" value={strings[activeStringIndex].testIsc} onChange={(v) => updateString(activeStringIndex, 'testIsc', v)} />
              <Input label="Irradiance" value={strings[activeStringIndex].irradiance} onChange={(v) => updateString(activeStringIndex, 'irradiance', v)} />
            </div>
            <Toggle label="Polarity Correct?" checked={strings[activeStringIndex].polarityCheck} onChange={(v) => updateString(activeStringIndex, 'polarityCheck', v)} />
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-slate-500 text-xs uppercase">Insulation Resistance</h4>
            <Input label="Test Voltage (V)" value={strings[activeStringIndex].insulationTestVoltage} onChange={(v) => updateString(activeStringIndex, 'insulationTestVoltage', v)} />
            <div className="grid grid-cols-2 gap-2">
               <Input label="Pos-Earth (MΩ)" value={strings[activeStringIndex].insulationPosEarth} onChange={(v) => updateString(activeStringIndex, 'insulationPosEarth', v)} />
               <Input label="Neg-Earth (MΩ)" value={strings[activeStringIndex].insulationNegEarth} onChange={(v) => updateString(activeStringIndex, 'insulationNegEarth', v)} />
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-4 pt-4 border-t border-slate-200">
             <h4 className="font-semibold text-slate-500 text-xs uppercase">Inverter & Functional Checks</h4>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <Input label="Inverter Make/Model" value={strings[activeStringIndex].inverterMakeModel} onChange={(v) => updateString(activeStringIndex, 'inverterMakeModel', v)} />
               <Input label="Inverter Serial" value={strings[activeStringIndex].inverterSerial} onChange={(v) => updateString(activeStringIndex, 'inverterSerial', v)} />
             </div>
             <div className="flex flex-wrap gap-4">
                <Toggle label="Earth Continuity?" checked={strings[activeStringIndex].earthContinuity} onChange={(v) => updateString(activeStringIndex, 'earthContinuity', v)} />
                <Toggle label="Switchgear OK?" checked={strings[activeStringIndex].switchgearFunction} onChange={(v) => updateString(activeStringIndex, 'switchgearFunction', v)} />
                <Toggle label="Inverter OK?" checked={strings[activeStringIndex].inverterFunction} onChange={(v) => updateString(activeStringIndex, 'inverterFunction', v)} />
                <Toggle label="Loss of Mains Passed?" checked={strings[activeStringIndex].lossOfMains} onChange={(v) => updateString(activeStringIndex, 'lossOfMains', v)} />
             </div>
             <Input label="Comments" value={strings[activeStringIndex].comments} onChange={(v) => updateString(activeStringIndex, 'comments', v)} />
          </div>
        </div>
      </div>

      {/* Print View Table - Hidden on screen, shown on print */}
      <div className="hidden print-only">
         <table className="w-full text-xs border-collapse border border-black table-fixed">
            <thead>
              <tr className="bg-gray-200">
                 <th className="border border-black p-1 text-left w-32">ITEM</th>
                 {strings.map((s, i) => <th key={i} className="border border-black p-1 text-center">STRING {i + 1}</th>)}
              </tr>
            </thead>
            <tbody>
               <tr>
                 <td className="border border-black p-1 font-bold">Module Qty</td>
                 {strings.map((s,i) => <td key={i} className="border border-black p-1 text-center">{s.moduleQuantity}</td>)}
               </tr>
               <tr>
                 <td className="border border-black p-1 font-bold">VOC (STC)</td>
                 {strings.map((s,i) => <td key={i} className="border border-black p-1 text-center">{s.vocStc}</td>)}
               </tr>
               <tr>
                 <td className="border border-black p-1 font-bold">ISC (STC)</td>
                 {strings.map((s,i) => <td key={i} className="border border-black p-1 text-center">{s.iscStc}</td>)}
               </tr>
               <tr>
                 <td className="border border-black p-1 font-bold">Measured VOC</td>
                 {strings.map((s,i) => <td key={i} className="border border-black p-1 text-center">{s.testVoc}</td>)}
               </tr>
               <tr>
                 <td className="border border-black p-1 font-bold">Measured ISC</td>
                 {strings.map((s,i) => <td key={i} className="border border-black p-1 text-center">{s.testIsc}</td>)}
               </tr>
               <tr>
                 <td className="border border-black p-1 font-bold">Polarity OK?</td>
                 {strings.map((s,i) => <td key={i} className="border border-black p-1 text-center">{s.polarityCheck ? 'Yes' : 'No'}</td>)}
               </tr>
               <tr>
                 <td className="border border-black p-1 font-bold">Riso Pos-Earth</td>
                 {strings.map((s,i) => <td key={i} className="border border-black p-1 text-center">{s.insulationPosEarth}</td>)}
               </tr>
               <tr>
                 <td className="border border-black p-1 font-bold">Riso Neg-Earth</td>
                 {strings.map((s,i) => <td key={i} className="border border-black p-1 text-center">{s.insulationNegEarth}</td>)}
               </tr>
                <tr>
                 <td className="border border-black p-1 font-bold">Inverter Serial</td>
                 {strings.map((s,i) => <td key={i} className="border border-black p-1 text-center break-all">{s.inverterSerial}</td>)}
               </tr>
            </tbody>
         </table>
      </div>
    </div>
  );
};

// Helper Components specific to this file
const Input = ({ label, value, onChange, type = "text" }: { label: string, value: string, onChange: (val: string) => void, type?: string }) => (
  <div className="flex flex-col">
    <label className="text-xs font-medium text-slate-500 mb-1">{label}</label>
    <input 
      type={type} 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      className="border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
    />
  </div>
);

const Toggle = ({ label, checked, onChange }: { label: string, checked: boolean, onChange: (val: boolean) => void }) => (
   <label className="flex items-center gap-2 cursor-pointer border border-slate-200 rounded p-2 bg-white hover:bg-slate-50">
     <input 
       type="checkbox" 
       checked={checked} 
       onChange={(e) => onChange(e.target.checked)}
       className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
     />
     <span className="text-sm font-medium text-slate-700">{label}</span>
   </label>
);