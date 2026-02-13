using Calculator.Domain.Interfaces.Probability;
using Calculator.Server.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace Calculator.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProbabilityController(IProbabilityCalculator service) : ControllerBase
{
    [HttpPost("calculate")]
    public ProbabilityResultDto Calculate(ProbabilityRequestDto request)
    {
        var result = service.Calculate(request.ProbabilityA, request.ProbabilityB, request.Function);
        return new ProbabilityResultDto { Result = result };
    }
}
