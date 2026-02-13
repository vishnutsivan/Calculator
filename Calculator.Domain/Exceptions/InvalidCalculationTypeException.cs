namespace Calculator.Domain.Exceptions;

public class InvalidCalculationTypeException(string message) : BadInputException(message)
{
}