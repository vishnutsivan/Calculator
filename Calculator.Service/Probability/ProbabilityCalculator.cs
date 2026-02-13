using Microsoft.Extensions.Logging;
using Calculator.Domain.Enums;
using Calculator.Domain.Exceptions;
using Calculator.Domain.Interfaces.Probability;

namespace Calculator.Service.Probability;

public class ProbabilityCalculator(
    ILogger<ProbabilityCalculator> logger,
    IEnumerable<ICalculationStrategy> strategies) : IProbabilityCalculator
{
    public double Calculate(double a, double b, ProbabilityFunction type)
    {
        Validate(a);
        Validate(b);

        var strategy = strategies.FirstOrDefault(s => s.Type == type)
            ?? throw new InvalidCalculationTypeException("Invalid calculation type.");

        var result = strategy.Calculate(a, b);

        logger.LogInformation(
            "Calculation performed. Type: {Type}, A: {A}, B: {B}, Result: {Result}",
            type, a, b, result);

        return result;
    }

    private static void Validate(double value)
    {
        if (value < 0 || value > 1)
            throw new InvalidProbabilityException(
                "Probability must be between 0 and 1.");
    }
}
