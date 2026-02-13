namespace Calculator.Domain.Exceptions;

public class InvalidProbabilityException(string message) : BadInputException(message)
{
}
