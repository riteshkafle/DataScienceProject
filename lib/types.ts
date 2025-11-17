// lib/types.ts
export type StateSummary = {
    stateCode: string;      // e.g. "CA"
    name: string;           // e.g. "California"
    violentCrimeRate: number;   // per 100k
    propertyCrimeRate: number;  // per 100k
    overallCrimeRate?: number;
    safeScore: number;          // 0–100 (higher = safer)
  };
  
  export type CrimeTypeStat = {
    type: string;
    ratePer100k: number;
  };
  
  export type StateCrimeStats = {
    stateCode: string;
    year?: number;
    crimeTypes: CrimeTypeStat[];
    timeSeries?: { year: number; violentCrimeRate: number; propertyCrimeRate: number }[];
  };
  