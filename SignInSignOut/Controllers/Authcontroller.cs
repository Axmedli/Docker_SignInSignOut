using AuthApi.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AuthApi.Models;

namespace AuthApi.Controllers;

[ApiController]
[Route("auth")]
public class AuthController(AppDbContext db) : ControllerBase
{
    [HttpPost("register")]
    public async Task<IActionResult> Register(string email, string password)
    {
        if (await db.Users.AnyAsync(u => u.Email == email))
            return BadRequest("Bu email artıq var.");

        db.Users.Add(new User { Email = email, Password = BCrypt.Net.BCrypt.HashPassword(password) });
        await db.SaveChangesAsync();
        return Ok("Qeydiyyat uğurlu oldu.");
    }

    [HttpPost("signin")]
    public async Task<IActionResult> SignIn(string email, string password)
    {
        var user = await db.Users.FirstOrDefaultAsync(u => u.Email == email);
        if (user is null || !BCrypt.Net.BCrypt.Verify(password, user.Password))
            return Unauthorized("Email və ya şifrə yanlışdır.");

        return Ok(new { email = user.Email });
    }

    [HttpPost("signout")]
    public new IActionResult SignOut()
    {
        return Ok("Çıxış uğurlu oldu.");
    }
}