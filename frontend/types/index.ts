export interface ClassMetric {
  class_id: number;
  name: string;
  color: string;
  percent: number;
  pixels: number;
  iou: number;
  confidence: number;
}

export interface MissionBriefing {
  timestamp: string;
  risk_level: """ | """ | """ | """;
  traversable_pct: number;
  obstacle_pct: number;
  caution_pct: number;
  sky_pct: number;
  recommended_speed_kmh: number;
  safe_corridor: """ | """ | """;
  corridor_pcts: { left: number; center: number; right: number };
  hazards: string[];
  hazard_labels: string[];
  mission_summary: string;
}

export interface AnalysisMetrics {
  clsMap: Uint8Array;
  conf: Float32Array;
  overlay: ImageData;
  heatmap: ImageData;
  dist: ClassMetric[];
  mean: number;
  detected: number;
  boxes: { x: number; y: number; w: number; h: number }[];
}

export interface LocationWeather {
  temp_c: number;
  apparent_temp_c?: number;
  humidity_pct: number;
  wind_kmh: number;
  wind_direction_deg?: number;
  weather_code: number;
  summary: string;
  observed_at: string;
}

export interface LocationData {
  name: string;
  lat: number;
  lon: number;
  elevation: number;
  type: string;
  xtile: number;
  ytile: number;
  country?: string;
  region?: string;
  weather?: LocationWeather | null;
}

export interface TrainingHistory {
  train_loss: number[];
  val_loss: number[];
  val_mean_iou: number[];
  total_epochs: number;
  training_time_hours: number | null;
}

export interface Milestone {
  epoch: number;
  note: string;
  value?: number;
}

export interface TelemetryData {
  speed_kmh: number;
  heading: string | number;
  corridor: """ | """ | """;
  confidence: number;
  traversable_pct: number;
  timestamp: string;
  frame_index: number;
}

export interface NavigationEntry {
  timestamp: string;
  command: {
    speed_kmh: number;
    heading: string;
    corridor: string;
  };
  confidence: number;
  result: """ | """ | """;
  duration_seconds: number;
}

export interface FailureCase {
  rank: number;
  imageId: string;
  difficulty: number;
  confidence: number;
  reason: string;
}

export interface FailureConfusedPairRow {
  class_a: string;
  class_b: string;
  confused_pixels: number;
}

export interface FailureHardestImage {
  rank: number;
  filename: string;
  difficulty_score: number;
  mean_conf: number;
  uncertain_pct: number;
  confused_pairs: FailureConfusedPairRow[];
  pred_distribution: Record<string, number>;
  output_dir: string;
}

export interface FailureAnalysisSummary {
  total_images_analyzed: number;
  global_mean_confidence: number;
  global_uncertain_pct: number;
  global_top_confused_pairs: {
    pair: string;
    total_confused_pixels: number;
  }[];
  failure_patterns: {
    high_uncertainty_images: number;
    low_confidence_images: number;
    moderate_difficulty: number;
    well_predicted: number;
  };
  hardest_images: FailureHardestImage[];
  hardest_images_list: string[];
}

export type ServiceTabId =
  | """
  | """
  | """
  | """
  | """
  | """;

export interface InferSuccessResponse {
  ok: true;
  width: number;
  height: number;
  inference_ms: number;
  input_png_base64?: string;
  blend_png_base64?: string;
  overlay_png_base64: string;
  heatmap_png_base64: string;
  cls_map_b64: string;
  distribution: ClassMetric[];
  mean_confidence: number;
  detected: number;
  analysis_mode: string;
  model_backend?: string;
}

export interface InferErrorResponse {
  ok: false;
  error: string;
}

export type InferApiResponse = InferSuccessResponse | InferErrorResponse;

export interface RoverPlanPoint {
  x: number;
  y: number;
}

export interface RoverPlanSuccessResponse {
  ok: true;
  segmentation_mask: string;
  width: number;
  height: number;
  path_points: RoverPlanPoint[];
  traversable_pct: number;
  navigation_command: {
    speed_kmh: number;
    heading: string;
    corridor: string;
  };
  confidence: number;
  risk: string;
  inference_ms?: number;
  source_image: string;
  frame_index: number;
  total_images: number;
}

export interface RoverPlanErrorResponse {
  ok: false;
  error: string;
}

export type RoverPlanResponse = RoverPlanSuccessResponse | RoverPlanErrorResponse;
