using Calculator.Domain.Enums;
using Calculator.Domain.Interfaces.Probability;

namespace Calculator.Service.Probability;

public class EitherStrategy : ICalculationStrategy
{
    public ProbabilityFunction Type => ProbabilityFunction.Either;
    public double Calculate(double a, double b)
    {
        return a + b - (a * b);
    }
}
