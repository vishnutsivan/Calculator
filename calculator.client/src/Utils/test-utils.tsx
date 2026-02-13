import { render } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";

export default function renderWithProviders(ui: React.ReactElement) {
  return render(
    <MantineProvider env="test">
      {ui}
    </MantineProvider>
  );
}