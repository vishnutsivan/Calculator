using Calculator.Domain.Enums;
using System.ComponentModel.DataAnnotations;

namespace Calculator.Server.DTOs
{
    public class ProbabilityRequestDto
    {
        [Required]
        [Range(0, 1, ErrorMessage = "Probability must be between 0 and 1.")]
        public double ProbabilityA { get; set; }

        [Required]
        [Range(0, 1, ErrorMessage = "Probability must be between 0 and 1.")]
        public double ProbabilityB { get; set; }

        [Required]
        public ProbabilityFunction Function { get; set; }
    }
}
