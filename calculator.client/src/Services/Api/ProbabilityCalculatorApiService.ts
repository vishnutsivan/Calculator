import { ApiError } from "../../Common/Errors/ApiError";

import type { ProbabilityRequest } from "../../Models/Probability/ProbabilityRequest";
import type { ProbabilityResult } from "../../Models/Probability/ProbabilityResult";

import { BaseApiService } from "./BaseApiService";

 class ProbabilityCalculatorApiService extends BaseApiService {
  async calculate(request: ProbabilityRequest): Promise<ProbabilityResult> {
    const response = await fetch(`${this.baseUrl}/probability/calculate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(
        data.error || "An error occurred while calculating probability.",
        response.status
      );
    }

    return data as ProbabilityResult;
  }
}

const probabilityCalculatorApiService = new ProbabilityCalculatorApiService();
export default probabilityCalculatorApiService;