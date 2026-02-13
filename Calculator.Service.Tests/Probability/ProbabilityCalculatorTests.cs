using Calculator.Domain.Enums;
using Calculator.Domain.Interfaces.Probability;
using Calculator.Service.Probability;
using Microsoft.Extensions.Logging;
using Moq;

namespace Calculator.Service.Tests.Probability
{
    [TestClass]
    public sealed class ProbabilityCalculatorTests
    {
        [TestMethod]
        public void Calculate_UsesCorrectStrategy()
        {
            var strategyMock = new Mock<ICalculationStrategy>();
            strategyMock.Setup(s => s.Type)
                .Returns(ProbabilityFunction.Either);

            strategyMock.Setup(s => s.Calculate(0.5, 0.5))
                .Returns(0.75);

            var strategies = new List<ICalculationStrategy>
            {
                strategyMock.Object
            };

            var loggerMock = new Mock<ILogger<ProbabilityCalculator>>();

            var calculator = new ProbabilityCalculator(
                loggerMock.Object,
                strategies);

            var result = calculator.Calculate(
                0.5, 0.5, ProbabilityFunction.Either);

            Assert.AreEqual(0.75, result);

            strategyMock.Verify(
                s => s.Calculate(0.5, 0.5),
                Times.Once);
        }
    }
}
