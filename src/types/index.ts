export interface Todo {
  id: number;
  content: string;
  completed: boolean;
  priority: number;
}

export interface TimerTick {
  state: string;
  remaining_time: number;
}

export interface AppUsage {
  app_name: string;
  usage_seconds: number;
}
