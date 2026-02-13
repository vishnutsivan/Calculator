using Calculator.Service.Probability;

namespace Calculator.Service.Tests.Probability;


[TestClass]
public class EitherStrategyTests
{
    [TestMethod]
    public void Calculate_ReturnsCorrectResult()
    {
        var strategy = new EitherStrategy();

        var result = strategy.Calculate(0.5, 0.5);

        Assert.AreEqual(0.75, result);
    }
}
