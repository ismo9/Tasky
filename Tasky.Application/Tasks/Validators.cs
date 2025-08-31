using FluentValidation;
using Tasky.Application.Tasks.Commands;

namespace Tasky.Application.Tasks.Validators
{
    public class CreateTaskCommandValidator : AbstractValidator<CreateTaskCommand>
    {
        public CreateTaskCommandValidator()
        {
            RuleFor(x => x.Request.Title).NotEmpty().MaximumLength(100);
            RuleFor(x => x.Request.Description).NotEmpty().MaximumLength(500);
            RuleFor(x => x.Request.Status).NotEmpty().Must(BeAValidStatus).WithMessage("Invalid status");
        }
        private bool BeAValidStatus(string status) =>
            status == "Pending" || status == "InProgress" || status == "Completed";
    }

    public class UpdateTaskStatusCommandValidator : AbstractValidator<UpdateTaskStatusCommand>
    {
        public UpdateTaskStatusCommandValidator()
        {
            RuleFor(x => x.Request.Id).NotEmpty();
            RuleFor(x => x.Request.Status).NotEmpty().Must(BeAValidStatus).WithMessage("Invalid status");
        }
        private bool BeAValidStatus(string status) =>
            status == "Pending" || status == "InProgress" || status == "Completed";
    }
}
