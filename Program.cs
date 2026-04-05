var builder = WebApplication.CreateBuilder(args);

// intregistram serviciile pentru Controllere
builder.Services.AddControllers();
builder.Services.AddOpenApi();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact",
        policy => policy.WithOrigins("http://localhost:5173")
                        .AllowAnyHeader()
                        .AllowAnyMethod());
});

var app = builder.Build();
// Configuram http requesturile pentru dezvoltare
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors("AllowReact");
app.UseHttpsRedirection();

// Mapam rutele pentru controllere
app.MapControllers();

app.Run();