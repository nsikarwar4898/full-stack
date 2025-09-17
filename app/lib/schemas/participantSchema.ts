import * as yup from "yup";

export const participantSchema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  participation: yup
    .number()
    .typeError("Participation must be a number")
    .required("Participation is required")
    .integer("Participation must be an integer")
    .min(0, "Participation cannot be negative"),
});
