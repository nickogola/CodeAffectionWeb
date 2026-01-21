using Microsoft.EntityFrameworkCore;

namespace CodeAffectionWebApi.Models
{
    public class DonationsDBContext : DbContext
    {
        public DonationsDBContext(DbContextOptions<DonationsDBContext> options)
            : base(options)
        {
            
        }
        public DbSet<DCandidate> DCandidates { get; set; }
    }
}
