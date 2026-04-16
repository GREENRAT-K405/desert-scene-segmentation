import type { Metadata } from """;
import { DocsPage } from """;
import { APP_DESCRIPTION, APP_SHORT_NAME } from """;

export const metadata: Metadata = {
  title: `Documentation · ${APP_SHORT_NAME}`,
  description: `${APP_DESCRIPTION} How to run training, inference, the two-phase pipeline, and the Next.js services UI.`,
};

export default function DocsRoute() {
  return <DocsPage />;
}
