
using Serilog;
using Calculator.Service;

var builder = WebApplication.CreateBuilder(args);

builder.Host.UseSerilog((context, configuration) =>
{
    configuration.ReadFrom.Configuration(context.Configuration);
});

builder.Services
    .RegisterCalculatorServices()
    .AddControllers();

var allowedOrigins = builder.Configuration["AllowedOrigins"];
if (!string.IsNullOrEmpty(allowedOrigins))
    builder.Services.AddCors(options =>
    {
        options.AddPolicy("AllowOrigins",
        policy =>
        {
            policy
                .WithOrigins(allowedOrigins)
                .WithMethods("GET", "POST")
                .AllowAnyHeader();
        });
});


var app = builder.Build();

if (!string.IsNullOrEmpty(allowedOrigins))
    app.UseCors("AllowOrigins");

app.UseHttpsRedirection();

app.MapControllers();

app.Run();
