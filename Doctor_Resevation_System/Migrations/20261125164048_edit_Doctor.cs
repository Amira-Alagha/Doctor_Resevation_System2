using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Doctor_Resevation_System.Migrations
{
    /// <inheritdoc />
    public partial class edit_Doctor : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_DoctorSchedule_DoctorId",
                table: "DoctorSchedule");

            migrationBuilder.CreateIndex(
                name: "IX_DoctorSchedule_DoctorId",
                table: "DoctorSchedule",
                column: "DoctorId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_DoctorSchedule_DoctorId",
                table: "DoctorSchedule");

            migrationBuilder.CreateIndex(
                name: "IX_DoctorSchedule_DoctorId",
                table: "DoctorSchedule",
                column: "DoctorId",
                unique: true);
        }
    }
}
