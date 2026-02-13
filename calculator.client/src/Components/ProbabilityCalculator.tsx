import {
  Alert,
  Button,
  Card,
  NumberInput,
  Select,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useState } from "react";

import { ApiError } from "@/Common/Errors/ApiError";
import { ProbabilityFunction } from "@/Models/Probability/ProbabilityRequest";
import probabilityCalculatorApiService from "@/Services/Api/ProbabilityCalculatorApiService";

interface ProbabilityRequest {
  probabilityA: number | "";
  probabilityB: number | "";
  function: string | null;
}

const availableFunctions = [
  {
    value: String(ProbabilityFunction.CombinedWith),
    label: "Combined With",
  },
  {
    value: String(ProbabilityFunction.Either),
    label: "Either",
  },
];

export default function ProbabilityCalculator() {
  const [result, setResult] = useState<number | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const form = useForm<ProbabilityRequest>({
    initialValues: {
      probabilityA: "",
      probabilityB: "",
      function: null,
    },
    validate: {
      probabilityA: (value) => {
        if (value === "") return "Probability A is required";
        if (value < 0 || value > 1)
          return "Probability must be between 0 and 1";

        return null;
      },
      probabilityB: (value) => {
        if (value === "") return "Probability B is required";
        if (value < 0 || value > 1)
          return "Probability must be between 0 and 1";
        return null;
      },
      function: (value) => (value ? null : "Please select a calculation type"),
    },
  });

  const handleSubmit = async (values: ProbabilityRequest) => {
    setServerError(null);
    setResult(null);
    setLoading(true);

    try {
      console.log("Submitting form with values:", values);
      const response = await probabilityCalculatorApiService.calculate({
        probabilityA: values.probabilityA as number,
        probabilityB: values.probabilityB as number,
        function: Number(values.function) as ProbabilityFunction,
      });

      setResult(response.result);
    } catch (error) {
      if (error instanceof ApiError) {
        setServerError(error.message);
      } else {
        setServerError("An unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="lg"
      withBorder
      style={{ maxWidth: 450, margin: "40px auto" }}
    >
      <form onSubmit={form.onSubmit(handleSubmit)} role="form">
        <Stack>
          <Title order={3}>Probability Calculator</Title>

          <NumberInput
            name="probabilityA"
            label="Probability A"
            placeholder="Enter value between 0 and 1"
            min={0}
            max={1}
            step={0.01}
            {...form.getInputProps("probabilityA")}
          />

          <NumberInput
            name="probabilityB"
            label="Probability B"
            placeholder="Enter value between 0 and 1"
            min={0}
            max={1}
            step={0.01}
            {...form.getInputProps("probabilityB")}
          />

          <Select
            name="function"
            label="Function"
            placeholder="Select function"
            data={availableFunctions}
            {...form.getInputProps("function")}
          />

          <Button type="submit" loading={loading}>
            Calculate
          </Button>

          {serverError && <Alert color="red">{serverError}</Alert>}

          {result !== null && !loading && (
            <Card withBorder radius="md" padding="sm">
              <Text fw={500}>Result:</Text>
              <Text size="lg" data-testid="result">
                {result}
              </Text>
            </Card>
          )}
        </Stack>
      </form>
    </Card>
  );
}
