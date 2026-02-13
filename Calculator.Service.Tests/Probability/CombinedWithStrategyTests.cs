using Calculator.Service.Probability;

namespace Calculator.Service.Tests.Probability;

[TestClass]
public class CombinedWithStrategyTests
{
    [TestMethod]
    public void Calculate_ReturnsCorrectResult()
    {
        var strategy = new CombinedWithStrategy();

        var result = strategy.Calculate(0.5, 0.5);

        Assert.AreEqual(0.25, result);
    }
}
