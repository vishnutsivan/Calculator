using Calculator.Domain.Enums;
using Calculator.Domain.Interfaces.Probability;

namespace Calculator.Service.Probability;

public class CombinedWithStrategy : ICalculationStrategy
{
    public ProbabilityFunction Type => ProbabilityFunction.CombinedWith;

    public double Calculate(double a, double b)
    {
        return a * b;
    }
}
