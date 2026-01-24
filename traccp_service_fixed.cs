using Keesa_pay.Controllers.Application;
using Keesa_pay.Dto;
using Keesa_pay.Model.Terms;
using Microsoft.EntityFrameworkCore;

namespace Keesa_pay.service.Traccp
{
    public class traccp_service : Itraccp
    {
        private readonly ApplicationDbcontext _context;
        public traccp_service(ApplicationDbcontext context)
        {
            _context = context;
        }
        
        public async Task<ServiceResult<traccp>> CreateTraccp(traccp traccp)
        {
            if (traccp == null)
            {
                return new ServiceResult<traccp>
                {
                    Success = false,
                    Status = -1,
                    Message = "Traccp data is null",
                    Data = null
                };
            }
            
            var existing = await _context.traccp_table.FirstOrDefaultAsync(a => a.traccp_code == traccp.traccp_code);
            if (existing == null)
            {
                traccp.traccp_id = Guid.CreateVersion7();
                traccp.traccp_code = traccp.traccp_code ?? string.Empty;
                traccp.traccp_description = traccp.traccp_description ?? string.Empty;
                await _context.traccp_table.AddAsync(traccp);
                await _context.SaveChangesAsync();

                return new ServiceResult<traccp>
                {
                    Success = true,
                    Status = 2,
                    Message = "Traccp created successfully",
                    Data = traccp
                };
            }
            else
            {
                // If exists, update it
                existing.traccp_code = traccp.traccp_code ?? string.Empty;
                existing.traccp_description = traccp.traccp_description ?? string.Empty;
                _context.traccp_table.Update(existing);
                await _context.SaveChangesAsync(); // ✅ FIX: Added SaveChangesAsync before returning
                
                return new ServiceResult<traccp>
                {
                    Success = true,
                    Status = 1,
                    Message = "Updated",
                    Data = existing
                };
            }
        }
        
        public async Task<ServiceResult<traccp>> UpdateTraccp(Guid traccp_id, traccp traccp)
        {
            if (traccp == null)
            {
                return new ServiceResult<traccp>
                {
                    Success = false,
                    Status = -1,
                    Message = "Traccp data is null",
                    Data = null
                };
            }
            
            var existingTraccp = await _context.traccp_table.FindAsync(traccp_id);
            if (existingTraccp == null)
            {
                return new ServiceResult<traccp>
                {
                    Success = false,
                    Status = -1,
                    Message = "Traccp not found",
                    Data = null
                };
            }
            
            existingTraccp.traccp_code = traccp.traccp_code ?? existingTraccp.traccp_code;
            existingTraccp.traccp_description = traccp.traccp_description ?? existingTraccp.traccp_description;
            _context.traccp_table.Update(existingTraccp);
            await _context.SaveChangesAsync();
            
            return new ServiceResult<traccp>
            {
                Success = true,
                Status = 1,
                Message = "Traccp updated successfully",
                Data = existingTraccp
            };
        }
        
        public async Task<ServiceResult<List<traccp>>> GetTraccp()
        {
            var traccpList = await _context.traccp_table.ToListAsync();
            return new ServiceResult<List<traccp>>
            {
                Success = true,
                Status = 1,
                Message = "Traccp list retrieved successfully",
                Data = traccpList
            };
        }
        
        public async Task<ServiceResult<traccp>> GetTraccpById(Guid traccp_id)
        {
            var traccp = await _context.traccp_table.FirstOrDefaultAsync(a => a.traccp_id == traccp_id);
            if (traccp == null)
            {
                return new ServiceResult<traccp>
                {
                    Success = false,
                    Status = -1,
                    Message = "Traccp not found",
                    Data = null
                };
            }
            return new ServiceResult<traccp>
            {
                Success = true,
                Status = 1,
                Message = "Traccp retrieved successfully",
                Data = traccp
            };
        }
        
        public async Task<ServiceResult<traccp>> GetTraccpByCode(string traccp_code)
        {
            if (string.IsNullOrEmpty(traccp_code))
            {
                return new ServiceResult<traccp>
                {
                    Success = false,
                    Status = -1,
                    Message = "Traccp code cannot be null or empty",
                    Data = null
                };
            }
            
            var traccp = await _context.traccp_table.FirstOrDefaultAsync(a => a.traccp_code == traccp_code);
            if (traccp == null)
            {
                return new ServiceResult<traccp>
                {
                    Success = false,
                    Status = -1,
                    Message = "Traccp not found",
                    Data = null
                };
            }
            return new ServiceResult<traccp>
            {
                Success = true,
                Status = 1,
                Message = "Traccp retrieved successfully",
                Data = traccp
            };
        }
    }
}