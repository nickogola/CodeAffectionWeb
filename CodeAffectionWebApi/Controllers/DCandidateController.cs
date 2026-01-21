using CodeAffectionWebApi.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;

namespace CodeAffectionWebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DCandidateController : ControllerBase
    {
        private readonly ILogger<DCandidateController> _logger;
        private readonly DonationsDBContext _context;
        public DCandidateController(ILogger<DCandidateController> logger, DonationsDBContext context)
        {
            _logger = logger;
            _context = context;
        }

        //GET: api/DCandidate
        [HttpGet]
        public async Task<IActionResult> Get()
        {
            return Ok(await _context.DCandidates.ToListAsync());
        }

        //GET : api/DCandidate/5
        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var candidate = await _context.DCandidates.FindAsync(id);
            if (candidate == null)
            {
                return NotFound();
            }
            return Ok(candidate);
        }

        //PUT: api/DCandidate/5
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, DCandidate candidate)
        {
            candidate.Id = id;

            _context.Entry(candidate).State = EntityState.Modified;
            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!CandidateExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }
            return NoContent();
        }

        //POST: api/DCandidate
        [HttpPost]
        public async Task<IActionResult> Post([FromBody] DCandidate candidate)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            candidate.Id = 0;
            _context.DCandidates.Add(candidate);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(Get), new { id = candidate.Id }, candidate);
        }

        //DELETE: api/DCandidate/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var candidate = await _context.DCandidates.FindAsync(id);
            if (candidate == null)
            {
                return NotFound();
            }
            _context.DCandidates.Remove(candidate);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        private bool CandidateExists(int id)
        {
            if(_context.DCandidates == null)
            {
                return false;
            }
            return _context.DCandidates.Any(e => e.Id == id);
        }
    }
}