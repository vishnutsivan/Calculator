namespace Calculator.Domain.Exceptions;

public class BadInputException(string message) : Exception(message)
{
}
