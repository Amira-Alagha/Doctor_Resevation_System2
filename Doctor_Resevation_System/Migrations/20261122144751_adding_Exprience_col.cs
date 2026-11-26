using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Doctor_Resevation_System.Migrations
{
    /// <inheritdoc />
    public partial class adding_Exprience_col : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "Experience",
                table: "Doctors",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Experience",
                table: "Doctors");
        }
    }
}
