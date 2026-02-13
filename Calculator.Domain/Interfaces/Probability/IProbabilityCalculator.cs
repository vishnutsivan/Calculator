using Calculator.Domain.Enums;

namespace Calculator.Domain.Interfaces.Probability;

public interface IProbabilityCalculator
{
    double Calculate(double a, double b, ProbabilityFunction type);
}
