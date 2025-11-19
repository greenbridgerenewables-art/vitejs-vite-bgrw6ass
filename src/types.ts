export interface GeneralInfo {
  siteName: string;
  date: string;
  address: string;
  inspector: string;
  clientRef: string;
  circuitsInspected: string;
  genReading: string;
  genMeterMake: string;
  genMeterSerial: string;
  inverterMake: string;
  inverterSerial: string;
  solarPanelMake: string;
  solarPanelCount: string;
  mountingKit: string;
}

export type InspectionStatus = 'Pass' | 'Fail' | 'NA' | null;

export interface InspectionItemData {
  id: string;
  label: string;
  status: InspectionStatus;
  comments: string;
  hasPhoto: boolean; 
  photo?: string; // Base64 encoded image string
}

export interface StringData {
  id: number;
  moduleQuantity: string;
  vocStc: string;
  iscStc: string;
  wiringType: string;
  phaseMm2: string;
  earthMm2: string;
  testVoc: string;
  testIsc: string;
  irradiance: string;
  polarityCheck: boolean;
  insulationTestVoltage: string;
  insulationPosEarth: string;
  insulationNegEarth: string;
  earthContinuity: boolean;
  switchgearFunction: boolean;
  inverterMakeModel: string;
  inverterSerial: string;
  inverterFunction: boolean;
  lossOfMains: boolean;
  comments: string;
}

export interface AppState {
  general: GeneralInfo;
  checklists: {
    site: InspectionItemData[];
    mechanical: InspectionItemData[];
    inverter: InspectionItemData[];
    cabling: InspectionItemData[];
    performance: InspectionItemData[];
    labelling: InspectionItemData[];
  };
  strings: StringData[];
  summaryComments: string;
  signature: string | null;
}