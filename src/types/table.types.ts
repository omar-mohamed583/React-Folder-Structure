export interface MonthlyTrainingStats {
  month: string;
  trainers: number;
  newTrainers: number;
  students: number;
  completionRate: number;
  passRate: number;
  placementRate: number;
  satisfaction: number;
}

export interface Column<T> {
  key: keyof T;
  header: string;
}

export interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  striped?: boolean;
}
