using Calculator.Domain.Enums;

namespace Calculator.Domain.Interfaces.Probability;

public interface ICalculationStrategy
{
    ProbabilityFunction Type { get; }
    double Calculate(double a, double b);
}
