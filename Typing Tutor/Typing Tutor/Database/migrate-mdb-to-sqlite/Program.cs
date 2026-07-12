// One-time tool: builds ../TouchTyping.db from ../schema.sql + data.sql (data.sql is generated
// by export-mdb-data.ps1 from the original Access TouchTyping.mdb). Run with `dotnet run`
// from this directory.

using Microsoft.Data.Sqlite;
using System.Security.Cryptography;

var scriptDir = Directory.GetCurrentDirectory();
var databaseDir = Directory.GetParent(scriptDir)!.FullName;
var schemaPath = Path.Combine(databaseDir, "schema.sql");
var dataPath = Path.Combine(scriptDir, "data.sql");
var dbPath = Path.Combine(databaseDir, "TouchTyping.db");

if (File.Exists(dbPath))
    File.Delete(dbPath);

using var connection = new SqliteConnection($"Data Source={dbPath}");
connection.Open();

// schema.sql has no transaction of its own; data.sql brings its own BEGIN/COMMIT.
ExecuteScript(connection, File.ReadAllText(schemaPath));
ExecuteScript(connection, File.ReadAllText(dataPath));

Console.WriteLine($"Built {dbPath}");

// The migrated Users.Password values are still plaintext from the original .mdb; hash them here
// with the same PBKDF2 scheme BussinessLayer.PasswordHasher uses, so the app never has to handle
// plaintext passwords at runtime.
var users = new List<(string Username, string Password)>();
using (var readCmd = connection.CreateCommand())
{
    readCmd.CommandText = "SELECT Username, Password FROM Users";
    using var reader = readCmd.ExecuteReader();
    while (reader.Read())
        users.Add((reader.GetString(0), reader.GetString(1)));
}
foreach (var (username, plaintext) in users)
{
    var updateCmd = connection.CreateCommand();
    updateCmd.CommandText = "UPDATE Users SET Password = @Password WHERE Username = @Username";
    updateCmd.Parameters.AddWithValue("@Password", HashPassword(plaintext));
    updateCmd.Parameters.AddWithValue("@Username", username);
    updateCmd.ExecuteNonQuery();
}
Console.WriteLine($"Hashed {users.Count} user passwords");

foreach (var table in new[] { "Users", "Skills", "UserSkills", "Tests", "Files", "ManageOptions", "Usersettings", "TestDifficultKeys", "PracticeDifficultKeys", "DifficultKeys" })
{
    var cmd = connection.CreateCommand();
    cmd.CommandText = $"SELECT COUNT(*) FROM {table}";
    Console.WriteLine($"{table}: {cmd.ExecuteScalar()} rows");
}

static void ExecuteScript(SqliteConnection connection, string script)
{
    var cmd = connection.CreateCommand();
    cmd.CommandText = script;
    cmd.ExecuteNonQuery();
}

// Mirrors BussinessLayer.PasswordHasher.Hash exactly.
static string HashPassword(string password)
{
    const int saltSize = 16;
    const int hashSize = 32;
    const int iterations = 100_000;
    byte[] salt = RandomNumberGenerator.GetBytes(saltSize);
    byte[] hash = Rfc2898DeriveBytes.Pbkdf2(password, salt, iterations, HashAlgorithmName.SHA256, hashSize);
    return $"{iterations}.{Convert.ToBase64String(salt)}.{Convert.ToBase64String(hash)}";
}
