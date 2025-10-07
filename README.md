# Azure Functions CPF Validator

This project is an Azure Functions application that provides an HTTP endpoint to validate Brazilian CPF (Cadastro de Pessoas Físicas) numbers.

## Project Structure

```
azure-functions-cpf-validator
├── src
│   ├── ValidateCpfFunction
│   │   ├── index.ts          # Azure Function to validate CPF
│   │   └── function.json     # Configuration for the Azure Function
│   └── utils
│       └── cpfValidator.ts    # Utility for CPF validation
├── host.json                 # Configuration for Azure Functions host
├── local.settings.json        # Local settings for development
├── package.json               # npm dependencies and scripts
├── tsconfig.json             # TypeScript configuration
└── README.md                  # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (version 14.x or later)
- Azure Functions Core Tools
- TypeScript

### Installation

1. Clone the repository:

   ```
   git clone https://github.com/yourusername/azure-functions-cpf-validator.git
   cd azure-functions-cpf-validator
   ```

2. Install the dependencies:

   ```
   npm install
   ```

### Running the Function Locally

1. Start the Azure Functions host:

   ```
   func start
   ```

2. The function will be available at `http://localhost:7071/api/ValidateCpf`.

### Testing the Function

You can test the function using tools like Postman or curl. Send a POST request to the endpoint with a JSON body containing the CPF number:

```json
{
  "cpf": "12345678909"
}
```

### License

This project is licensed under the MIT License. See the LICENSE file for details.