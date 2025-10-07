import { AzureFunction, Context, HttpRequest } from "@azure/functions";
import { isValidCpf } from "../../utils/cpfValidator";

const validateCpf: AzureFunction = async (context: Context, req: HttpRequest): Promise<void> => {
    const cpf = req.query.cpf || (req.body && req.body.cpf);

    if (!cpf) {
        context.res = {
            status: 400,
            body: "Please provide a CPF number."
        };
        return;
    }

    const isValid = isValidCpf(cpf);

    context.res = {
        status: 200,
        body: {
            cpf: cpf,
            isValid: isValid
        }
    };
};

export default validateCpf;