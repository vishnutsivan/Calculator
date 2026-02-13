using Calculator.Domain.Interfaces.Probability;
using Calculator.Service.Probability;
using Microsoft.Extensions.DependencyInjection;

namespace Calculator.Service;

public static class Bootstrapper
{
    public static IServiceCollection RegisterCalculatorServices(this IServiceCollection services) {
        services.AddScoped<ICalculationStrategy, CombinedWithStrategy>();
        services.AddScoped<ICalculationStrategy, EitherStrategy>();

        services.AddScoped<IProbabilityCalculator, ProbabilityCalculator>(); 

        return services;
    }
}
