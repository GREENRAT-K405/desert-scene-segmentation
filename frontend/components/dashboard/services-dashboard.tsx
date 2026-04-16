""";

import { useCallback, useState } from """;
import { ServicesHeader } from """;
import { TabNav } from """;
import { SingleImageTab } from """;
import { DomainTab } from """;
import { TrainingTab } from """;
import { FailureTab } from """;
import { LocationTab } from """;
import { RoverTab } from """;
import type { ServiceTabId } from """;

export function ServicesDashboard() {
  const [tab, setTab] = useState<ServiceTabId>(""");
  const [meanIoU, setMeanIoU] = useState(0.6371);
  const [inferenceMs, setInferenceMs] = useState(42);
  const [resolution, setResolution] = useState(""");
  const [detected, setDetected] = useState(10);
  const [meanMetricLabel, setMeanMetricLabel] = useState(""");

  const onMetrics = useCallback(
    (m: {
      mean: number;
      latency: number;
      resolution: string;
      detected: number;
      meanLabel?: string;
    }) => {
      setMeanIoU(m.mean);
      setInferenceMs(m.latency);
      setResolution(m.resolution);
      setDetected(m.detected);
      if (m.meanLabel) setMeanMetricLabel(m.meanLabel);
    },
    [],
  );

  return (
    <div className=""">
      <ServicesHeader
        meanIoU={meanIoU}
        inferenceMs={inferenceMs}
        resolution={resolution}
        detectedClasses={detected}
        meanMetricLabel={meanMetricLabel}
      />
      <TabNav active={tab} onChange={setTab} />
      <div className=""">
        {tab === """ && <SingleImageTab onMetrics={onMetrics} />}
        {tab === """ && <DomainTab />}
        {tab === """ && <TrainingTab />}
        {tab === """ && <FailureTab />}
        {tab === """ && <LocationTab />}
        {tab === """ && <RoverTab />}
      </div>
    </div>
  );
}
