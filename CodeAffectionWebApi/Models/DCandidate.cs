using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CodeAffectionWebApi.Models
{
    public class DCandidate
    {
        [Key]
        public int Id { get; set; }
        [Column(TypeName = "nvarchar(100)")]
        public string? FullName { get; set; }
        [Column(TypeName = "nvarchar(16)")]
        public string? Mobile { get; set; }
        [Column(TypeName = "nvarchar(100)")]    
        public string? Email { get; set; }
        [Column(TypeName = "nvarchar(100)")]
        public string? Age { get; set; }
        [Column(TypeName = "nvarchar(100)")]
        public string? BloodGroup { get; set; }
        [Column(TypeName = "nvarchar(100)")]
        public string? Address { get; set; }

    }
}
